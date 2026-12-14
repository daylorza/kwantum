"""Render the existing architectural still as a seamless 10s cinemagraph.

python scripts/villa.py (Pillow, NumPy and ffmpeg with libx264).
Coordinates use the original 16:9 villa, expressed in a 1920px frame.
"""
from pathlib import Path
from subprocess import Popen, PIPE, run

import numpy as np
from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1] / 'static/assets'
SIZE = (1920, 1080)
FRAMES = 240
source = Image.open(ROOT / 'images/hero-real-estate-villa.jpg').resize(SIZE, Image.Resampling.LANCZOS)
base = np.asarray(source, dtype=np.float32)
y, x = np.mgrid[:1080, :1920].astype(np.float32)


def mask(points, blur):
    layer = Image.new('L', SIZE)
    ImageDraw.Draw(layer).polygon(points, fill=255)
    return np.asarray(layer.filter(ImageFilter.GaussianBlur(blur)), dtype=np.float32) / 255


# Keep stone, deck, and horizon still. Only displace the water's reflections.
sea = mask([(0, 520), (850, 520), (700, 628), (700, 702), (1090, 703),
            (1040, 780), (1090, 822), (880, 909), (785, 930), (696, 1080), (0, 1080)], 10)
waves = (y * .089 + x * .006 + np.sin(y * .17 + x * .02))
depth = sea * np.clip((y - 510) / 275, 0, 1)
rooms = mask([(1201, 361), (1920, 355), (1920, 633), (1201, 628)], 4)
lights = []
for cx, cy in [(1230, 485), (1400, 515), (1650, 485), (1840, 512), (1080, 575)]:
    glow = np.exp(-((x - cx) / 156) ** 2 - ((y - cy) / 142) ** 2)
    lights.append(glow * (.32 + rooms * .68))


def frame(n):
    t = 2 * np.pi * n / FRAMES
    offset = depth * (1.65 * np.sin(waves + t * 2) + .78 * np.sin(y * .31 - x * .018 - t * 3))
    sample = np.clip(y + offset, 0, 1078.99)
    i = sample.astype(np.int32)
    mix = (sample - i).astype(np.float32)[:, :, None]
    pixels = base[i, cols] * (1 - mix) + base[i + 1, cols] * mix
    # Dusk falls and lifts while light travels across the glass, then the terrace.
    dusk = .5 - .5 * np.cos(t)
    pixels *= 1 - dusk * np.array([.39, .34, .16], dtype=np.float32)
    pixels += dusk * np.array([2, 3, 12], dtype=np.float32)
    for index, light in enumerate(lights):
        phase = (n / FRAMES * 5 - index - .5) * np.pi
        amplitude = .5 + .5 * np.cos(np.clip(phase, -np.pi, np.pi))
        if amplitude:
            pixels += light[:, :, None] * amplitude * np.array([88, 60, 29], dtype=np.float32)
    return np.clip(pixels, 0, 255).astype(np.uint8)


cols = np.arange(SIZE[0])
with Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-s', '1920x1080',
            '-pix_fmt', 'rgb24', '-r', '24', '-i', '-', '-an', '-pix_fmt', 'yuv420p',
            '-c:v', 'libx264', '-crf', '21', '-preset', 'slow', '-movflags', '+faststart',
            str(ROOT / 'video/glass-house.mp4')], stdin=PIPE) as encoder:
    for n in range(FRAMES):
        encoder.stdin.write(frame(n).tobytes())
    encoder.stdin.close()
    if encoder.wait():
        raise SystemExit(encoder.returncode)

run(['ffmpeg', '-v', 'error', '-y', '-i', str(ROOT / 'video/glass-house.mp4'),
     '-vf', 'scale=960:540', '-an', '-pix_fmt', 'yuv420p', '-c:v', 'libx264',
     '-crf', '22', '-preset', 'slow', '-movflags', '+faststart',
     str(ROOT / 'video/glass-house-mobile.mp4')], check=True)
