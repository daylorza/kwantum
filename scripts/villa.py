"""Cut a silent 10-second dusk loop from the local film master."""
from pathlib import Path
from subprocess import run

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'static/assets'
FFMPEG = ['ffmpeg', '-v', 'error', '-y']

# Use the blue-hour shot, before the cut to daylight. Dissolve the tail into
# the first second so playback can continue forwards through the loop point.
for suffix, width, crf in [('', 1440, 21), ('-mobile', 960, 25)]:
    loop = (
        '[0:v]trim=1:11,setpts=PTS-STARTPTS[body];'
        '[0:v]trim=0:1,setpts=PTS-STARTPTS[head];'
        '[body][head]xfade=duration=1:offset=9,'
        f'fps=24,scale={width}:-2:flags=lanczos,format=yuv420p[v]'
    )
    run([*FFMPEG, '-i', ROOT / 'assets/video/glass-house-master.mp4', '-filter_complex', loop,
         '-map', '[v]', '-an', '-map_metadata', '-1', '-c:v', 'libx264',
         '-crf', str(crf), '-preset', 'slow', '-movflags', '+faststart',
         OUT / f'video/glass-house{suffix}.mp4'], check=True)

run([*FFMPEG, '-i', OUT / 'video/glass-house.mp4', '-frames:v', '1',
     '-q:v', '2', OUT / 'images/hero-real-estate-villa.jpg'], check=True)
