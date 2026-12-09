<script>
  import { onMount } from "svelte";
  import * as THREE from "three";

  /**
   * Three.js 3D Revolving Frosted Glass Door
   * Three architectural glass wings spaced 120° around a central vertical pivot,
   * each housing a dedicated live 3D WebGL animation:
   *   0: AI Employees    — 3D orbital neural constellation + live light pulses
   *   1: Custom Software — 3D layered isometric glass UI stack + blueprint core
   *   2: AI Audits       — 3D laser-scanned ascending efficiency bars + harmonic wave
   */

  let {
    variant = "light",
    activeIndex = $bindable(0),
    paused = false,
  } = $props();

  const STEP_ANGLE = (Math.PI * 2) / 3;
  // Slight perspective angle so the active front wing catches sunset light while
  // the two rear wings fan out sculpturally behind it.
  const FRONT_OFFSET = -0.44;

  let canvasEl = $state(null);
  let hoveredIndex = $state(-1);
  let isDragging = $state(false);
  let webglReady = $state(true);

  // Continuous rotation state (unwrapped radians so revolving always takes shortest path)
  let targetSteps = 0;
  let currentAngle = FRONT_OFFSET;
  let targetAngle = FRONT_OFFSET;
  let dragVelocity = 0;
  let userPaused = false;
  let idleTimer = 0;
  let darkUniformTarget = $derived(variant === "dark" ? 1.0 : 0.0);

  export function goToIndex(idx) {
    const wrappedCurrent = ((targetSteps % 3) + 3) % 3;
    let delta = idx - wrappedCurrent;
    if (delta > 1) delta -= 3;
    if (delta < -1) delta += 3;
    targetSteps += delta;
    targetAngle = FRONT_OFFSET - targetSteps * STEP_ANGLE;
    activeIndex = ((targetSteps % 3) + 3) % 3;
    idleTimer = 0;
  }

  export function stepBy(dir) {
    targetSteps += dir;
    targetAngle = FRONT_OFFSET - targetSteps * STEP_ANGLE;
    activeIndex = ((targetSteps % 3) + 3) % 3;
    idleTimer = 0;
  }

  onMount(() => {
    if (!canvasEl) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      webglReady = false;
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 60);
    camera.position.set(0, 0.06, 7.6);
    camera.lookAt(0, -0.04, 0);

    // Subtle warm sunset & turquoise scene lighting for architectural metallic trims
    const ambient = new THREE.AmbientLight(0xffe6d4, 0.8);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xffbe7a, 1.8);
    sunLight.position.set(4.5, 2.2, 4.0);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x52e6dc, 0.9);
    rimLight.position.set(-3.0, -1.5, 3.0);
    scene.add(rimLight);

    // Master anchor positioned in the exact open floor zone of the 16:9 room
    const anchor = new THREE.Group();
    anchor.position.set(1.52, -0.1, 0);
    scene.add(anchor);

    // Grounded circular floor track + soft reflection glow on the concrete floor
    const floorShadowMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uDark: { value: darkUniformTarget },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uDark;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float baseShadow = smoothstep(1.0, 0.15, r) * 0.34;
          float goldGlow = smoothstep(0.85, 0.1, length(p - vec2(-0.18, 0.12))) * (0.28 - 0.12 * uDark);
          float tealGlow = smoothstep(0.82, 0.12, length(p - vec2(0.28, -0.18))) * (0.22 + 0.08 * uDark);
          vec3 col = mix(vec3(0.06, 0.04, 0.04), vec3(1.0, 0.68, 0.36), goldGlow * 1.4);
          col = mix(col, vec3(0.24, 0.88, 0.84), tealGlow * 1.3);
          float ring = smoothstep(0.025, 0.0, abs(r - 0.72)) * 0.32;
          col += vec3(1.0, 0.86, 0.74) * ring;
          float alpha = clamp(baseShadow + goldGlow * 0.55 + tealGlow * 0.55 + ring, 0.0, 0.52);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const floorDisc = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), floorShadowMat);
    floorDisc.rotation.x = -Math.PI / 2;
    floorDisc.position.y = -1.72;
    anchor.add(floorDisc);

    // Central brushed architectural pivot column
    const pivotMat = new THREE.MeshStandardMaterial({
      color: 0xd8cec6,
      metalness: 0.85,
      roughness: 0.28,
    });
    const pivotMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 3.42, 24), pivotMat);
    anchor.add(pivotMesh);

    const revolverGroup = new THREE.Group();
    revolverGroup.rotation.y = currentAngle;
    anchor.add(revolverGroup);

    // Custom frosted sunset glass shader (per wing)
    const GLASS_VERT = `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `;

    const GLASS_FRAG = `
      uniform float uTime;
      uniform float uDark;
      uniform float uActive;
      uniform float uHover;
      uniform vec3 uAccent;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
        float fresnel = pow(1.0 - ndotv, 2.2);

        // Warm architectural sunset smoked-frosted glass (Light) vs midnight glass (Dark)
        // Richer smoked warm center lets the luminous 3D animations pop sharply over the bright sunset sky
        vec3 lightBase = mix(
          vec3(0.34, 0.24, 0.24),
          vec3(0.56, 0.42, 0.38),
          smoothstep(0.0, 1.0, vUv.y)
        );
        lightBase = mix(lightBase, vec3(0.24, 0.46, 0.48), smoothstep(0.55, 0.0, vUv.y) * 0.28);

        vec3 darkBase = mix(
          vec3(0.11, 0.14, 0.20),
          vec3(0.22, 0.27, 0.35),
          smoothstep(0.0, 1.0, vUv.y)
        );

        vec3 glassColor = mix(lightBase, darkBase, uDark);

        // Iconic diagonal golden-hour light streak sweeping smoothly across frosted glass
        float streakPos = vUv.x * 1.15 - vUv.y * 0.82 + sin(uTime * 0.35) * 0.04;
        float streakCore = exp(-pow((streakPos - 0.14) * 9.5, 2.0));
        float streakHalo = exp(-pow((streakPos - 0.14) * 3.2, 2.0));
        vec3 streakCol = mix(vec3(1.0, 0.80, 0.48), vec3(0.98, 0.46, 0.66), smoothstep(0.35, 0.75, vUv.y));
        glassColor += streakCol * (streakCore * 0.56 + streakHalo * 0.20) * (1.0 - 0.45 * uDark);

        // Subtle frosted micro-grain
        float grain = (hash(floor(vUv * 260.0)) - 0.5) * 0.032;
        glassColor += grain;

        // Edge refraction + prismatic lit border glow
        float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        float rim = smoothstep(0.032, 0.0, edgeDist);
        float innerGlow = smoothstep(0.16, 0.0, edgeDist) * (0.14 + 0.18 * uActive + 0.12 * uHover);

        vec3 rimColor = mix(vec3(1.0, 0.90, 0.80), uAccent, 0.48 + 0.36 * uActive + 0.16 * uHover);
        glassColor += rimColor * (rim * (0.72 + 0.42 * uActive + 0.3 * uHover) + innerGlow);
        glassColor += vec3(1.0, 0.92, 0.86) * fresnel * (0.34 + 0.16 * uActive);

        // Translucent frosted opacity: rich architectural glass depth so 3D holograms stay vivid
        float baseAlpha = mix(0.40, 0.54, uActive) + fresnel * 0.22 + rim * 0.36 + streakCore * 0.18;
        baseAlpha = clamp(baseAlpha + uHover * 0.06, 0.32, 0.88);

        gl_FragColor = vec4(glassColor, baseAlpha);
      }
    `;

    const WING_W = 1.62;
    const WING_H = 3.24;
    const WING_OFFSET_X = WING_W * 0.5 + 0.025;

    const ACCENT_HEX = [0xf472b6, 0x38e8de, 0xfbbf24];
    const wingUniforms = [];
    const hitMeshes = [];
    const wingEdgeMats = [];

    // Per-wing animation update hooks
    const animators = [];

    for (let i = 0; i < 3; i++) {
      const wingPivot = new THREE.Group();
      wingPivot.rotation.y = i * STEP_ANGLE;
      revolverGroup.add(wingPivot);

      const accentColor = new THREE.Color(ACCENT_HEX[i]);
      const uniforms = {
        uTime: { value: 0 },
        uDark: { value: darkUniformTarget },
        uActive: { value: i === 0 ? 1.0 : 0.0 },
        uHover: { value: 0.0 },
        uAccent: { value: accentColor },
      };
      wingUniforms.push(uniforms);

      // Frosted glass pane
      const paneGeo = new THREE.PlaneGeometry(WING_W, WING_H, 1, 1);
      const paneMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms,
        vertexShader: GLASS_VERT,
        fragmentShader: GLASS_FRAG,
      });
      const paneMesh = new THREE.Mesh(paneGeo, paneMat);
      paneMesh.position.set(WING_OFFSET_X, 0, 0);
      paneMesh.userData.wingIndex = i;
      wingPivot.add(paneMesh);
      hitMeshes.push(paneMesh);

      // Subtle architectural metallic bottom shoe + crisp lit glass perimeter frame
      const shoeMat = new THREE.MeshStandardMaterial({
        color: 0xd4cbc2,
        metalness: 0.88,
        roughness: 0.24,
      });
      const bottomShoe = new THREE.Mesh(new THREE.BoxGeometry(WING_W + 0.02, 0.036, 0.044), shoeMat);
      bottomShoe.position.set(WING_OFFSET_X, -WING_H * 0.5 - 0.015, 0);
      wingPivot.add(bottomShoe);

      const frameEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(WING_W, WING_H, 0.024));
      const frameMat = new THREE.LineBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.45,
      });
      wingEdgeMats.push(frameMat);
      const frameLines = new THREE.LineSegments(frameEdges, frameMat);
      frameLines.position.set(WING_OFFSET_X, 0, 0);
      wingPivot.add(frameLines);

      // Dedicated 3D animation container anchored to the center of this glass wing
      const artGroup = new THREE.Group();
      artGroup.position.set(WING_OFFSET_X, 0.14, 0);
      wingPivot.add(artGroup);

      if (i === 0) {
        // ═════════════════════════════════════════════════════════════════
        // WING 0: AI EMPLOYEES — 3D Orbital Neural Constellation & Signals
        // ═════════════════════════════════════════════════════════════════
        const neuralGroup = new THREE.Group();
        artGroup.add(neuralGroup);

        const nodeCount = 24;
        const baseNodes = [];
        const nodeMeshes = [];
        const nodeGeo = new THREE.SphereGeometry(0.024, 12, 12);

        for (let n = 0; n < nodeCount; n++) {
          // Fibonacci sphere distribution compressed slightly in Z so it hugs the glass cleanly
          const phi = Math.acos(1 - (2 * (n + 0.5)) / nodeCount);
          const theta = Math.PI * (1 + Math.sqrt(5)) * n;
          const r = 0.44 + (n % 3) * 0.07;
          const bx = r * Math.sin(phi) * Math.cos(theta);
          const by = r * Math.cos(phi) * 1.12;
          const bz = r * Math.sin(phi) * Math.sin(theta) * 0.34;
          baseNodes.push({ bx, by, bz, phase: n * 0.7 });

          const nColor = n % 3 === 0 ? 0xf472b6 : n % 3 === 1 ? 0x38e8de : 0xffd28a;
          const mat = new THREE.MeshBasicMaterial({
            color: nColor,
            transparent: true,
            opacity: 0.92,
          });
          const m = new THREE.Mesh(nodeGeo, mat);
          m.position.set(bx, by, bz);
          neuralGroup.add(m);
          nodeMeshes.push(m);
        }

        // Precompute nearby synaptic edges
        const edgePairs = [];
        for (let a = 0; a < nodeCount; a++) {
          for (let b = a + 1; b < nodeCount; b++) {
            const dx = baseNodes[a].bx - baseNodes[b].bx;
            const dy = baseNodes[a].by - baseNodes[b].by;
            const dz = baseNodes[a].bz - baseNodes[b].bz;
            if (Math.hypot(dx, dy, dz) < 0.56) {
              edgePairs.push([a, b]);
            }
          }
        }

        const linePositions = new Float32Array(edgePairs.length * 6);
        const lineGeo = new THREE.BufferGeometry();
        lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
        const lineMat = new THREE.LineBasicMaterial({
          color: 0xffc6de,
          transparent: true,
          opacity: 0.45,
        });
        const synapticLines = new THREE.LineSegments(lineGeo, lineMat);
        neuralGroup.add(synapticLines);

        // Glowing pulse beads racing along synaptic edges
        const pulseCount = Math.min(10, edgePairs.length);
        const pulseMeshes = [];
        const pulseGeo = new THREE.SphereGeometry(0.018, 8, 8);
        for (let p = 0; p < pulseCount; p++) {
          const pMat = new THREE.MeshBasicMaterial({
            color: p % 2 === 0 ? 0x38e8de : 0xffd28a,
            transparent: true,
            opacity: 0.95,
          });
          const pm = new THREE.Mesh(pulseGeo, pMat);
          neuralGroup.add(pm);
          pulseMeshes.push({ mesh: pm, edgeIdx: (p * 3) % edgePairs.length, speed: 0.45 + (p % 3) * 0.22, offset: p * 0.37 });
        }

        // Two delicate intersecting orbital halo rings
        const ringMat1 = new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.52 });
        const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.0045, 8, 72), ringMat1);
        ring1.rotation.x = 1.08;
        neuralGroup.add(ring1);

        const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x38e8de, transparent: true, opacity: 0.46 });
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.004, 8, 72), ringMat2);
        ring2.rotation.y = 0.85;
        ring2.rotation.x = -0.65;
        neuralGroup.add(ring2);

        animators.push((t, energy) => {
          neuralGroup.rotation.y = Math.sin(t * 0.35) * 0.25;
          ring1.rotation.z = t * (0.32 + energy * 0.25);
          ring2.rotation.z = -t * (0.28 + energy * 0.22);

          for (let n = 0; n < nodeCount; n++) {
            const b = baseNodes[n];
            const drift = 0.032 * (1 + energy * 0.4);
            nodeMeshes[n].position.set(
              b.bx + Math.sin(t * 0.9 + b.phase) * drift,
              b.by + Math.cos(t * 0.8 + b.phase) * drift,
              b.bz + Math.sin(t * 0.7 + b.phase * 1.3) * drift * 0.6
            );
            const pulseScale = 0.88 + 0.32 * Math.sin(t * 2.2 + b.phase);
            nodeMeshes[n].scale.setScalar(pulseScale);
          }

          const posAttr = lineGeo.attributes.position;
          for (let e = 0; e < edgePairs.length; e++) {
            const [a, b] = edgePairs[e];
            const pa = nodeMeshes[a].position;
            const pb = nodeMeshes[b].position;
            posAttr.setXYZ(e * 2, pa.x, pa.y, pa.z);
            posAttr.setXYZ(e * 2 + 1, pb.x, pb.y, pb.z);
          }
          posAttr.needsUpdate = true;

          for (const p of pulseMeshes) {
            const [a, b] = edgePairs[p.edgeIdx];
            const frac = (t * p.speed + p.offset) % 1;
            p.mesh.position.lerpVectors(nodeMeshes[a].position, nodeMeshes[b].position, frac);
          }
          lineMat.opacity = 0.36 + energy * 0.28;
        });
      } else if (i === 1) {
        // ═════════════════════════════════════════════════════════════════
        // WING 1: CUSTOM SOFTWARE — 3D Isometric Glass Layers & Blueprint Core
        // ═════════════════════════════════════════════════════════════════
        const swGroup = new THREE.Group();
        artGroup.add(swGroup);

        // 3 floating stacked holographic UI planes in 3D depth
        const layers = [];
        const layerSpecs = [
          { w: 0.96, h: 0.64, z: -0.1, color: 0xffb85c, opacity: 0.24 },
          { w: 0.84, h: 0.56, z: 0.04, color: 0x38e8de, opacity: 0.3 },
          { w: 0.66, h: 0.42, z: 0.18, color: 0xfff3e6, opacity: 0.34 },
        ];

        for (let l = 0; l < layerSpecs.length; l++) {
          const spec = layerSpecs[l];
          const lg = new THREE.Group();
          lg.position.z = spec.z;

          const fill = new THREE.Mesh(
            new THREE.PlaneGeometry(spec.w, spec.h),
            new THREE.MeshBasicMaterial({
              color: spec.color,
              transparent: true,
              opacity: spec.opacity,
              side: THREE.DoubleSide,
              depthWrite: false,
            })
          );
          lg.add(fill);

          const border = new THREE.LineSegments(
            new THREE.EdgesGeometry(new THREE.PlaneGeometry(spec.w, spec.h)),
            new THREE.LineBasicMaterial({
              color: spec.color,
              transparent: true,
              opacity: 0.86,
            })
          );
          lg.add(border);

          // Minimal UI wire-bars inside the middle & front layers
          if (l === 1) {
            const bar1 = new THREE.Mesh(
              new THREE.PlaneGeometry(spec.w * 0.55, 0.025),
              new THREE.MeshBasicMaterial({ color: 0x38e8de, transparent: true, opacity: 0.8, side: THREE.DoubleSide })
            );
            bar1.position.set(-spec.w * 0.14, spec.h * 0.22, 0.005);
            lg.add(bar1);

            const bar2 = new THREE.Mesh(
              new THREE.PlaneGeometry(spec.w * 0.72, 0.016),
              new THREE.MeshBasicMaterial({ color: 0xfff5ec, transparent: true, opacity: 0.6, side: THREE.DoubleSide })
            );
            bar2.position.set(-spec.w * 0.06, spec.h * 0.06, 0.005);
            lg.add(bar2);
          }

          swGroup.add(lg);
          layers.push({ group: lg, baseZ: spec.z, idx: l });
        }

        // Precision rotating wireframe architectural core (icosahedron)
        const coreGeo = new THREE.IcosahedronGeometry(0.24, 0);
        const coreWire = new THREE.LineSegments(
          new THREE.EdgesGeometry(coreGeo),
          new THREE.LineBasicMaterial({ color: 0x38e8de, transparent: true, opacity: 0.92 })
        );
        coreWire.position.set(0, -0.58, 0.06);
        swGroup.add(coreWire);

        // Orbiting modular code blocks around the core
        const modules = [];
        const modGeo = new THREE.BoxGeometry(0.085, 0.085, 0.085);
        for (let m = 0; m < 4; m++) {
          const edges = new THREE.LineSegments(
            new THREE.EdgesGeometry(modGeo),
            new THREE.LineBasicMaterial({
              color: m % 2 === 0 ? 0xffd28a : 0xf472b6,
              transparent: true,
              opacity: 0.85,
            })
          );
          swGroup.add(edges);
          modules.push({ mesh: edges, angleOffset: (m * Math.PI) / 2 });
        }

        animators.push((t, energy) => {
          const tilt = 0.22 + energy * 0.08;
          swGroup.rotation.y = Math.sin(t * 0.45) * tilt;
          swGroup.rotation.x = Math.cos(t * 0.38) * 0.09;

          for (const layer of layers) {
            layer.group.position.z =
              layer.baseZ + Math.sin(t * 1.1 + layer.idx * 0.9) * (0.04 + energy * 0.03);
            layer.group.position.y =
              0.24 + Math.cos(t * 0.8 + layer.idx * 0.7) * 0.025;
          }

          coreWire.rotation.y = t * (0.55 + energy * 0.4);
          coreWire.rotation.x = t * 0.35;

          for (const mod of modules) {
            const a = t * (0.7 + energy * 0.3) + mod.angleOffset;
            mod.mesh.position.set(
              Math.cos(a) * 0.48,
              -0.58 + Math.sin(a * 1.5) * 0.08,
              0.06 + Math.sin(a) * 0.22
            );
            mod.mesh.rotation.x = t * 0.8;
            mod.mesh.rotation.y = t * 0.6;
          }
        });
      } else {
        // ═════════════════════════════════════════════════════════════════
        // WING 2: AI AUDITS — 3D Laser-Scanned Ascending Bars & Harmonic Wave
        // ═════════════════════════════════════════════════════════════════
        const auditGroup = new THREE.Group();
        artGroup.add(auditGroup);

        const barCount = 7;
        const bars = [];
        const barSpacing = 0.145;
        const barBaseY = -0.34;

        for (let b = 0; b < barCount; b++) {
          const h = 0.26 + b * 0.135;
          const x = (b - (barCount - 1) / 2) * barSpacing;
          const g = new THREE.Group();
          g.position.set(x, barBaseY + h * 0.5, 0.02);

          const fillMat = new THREE.MeshBasicMaterial({
            color: b >= 4 ? 0x38e8de : 0xffd28a,
            transparent: true,
            opacity: 0.38,
            depthWrite: false,
          });
          const boxGeo = new THREE.BoxGeometry(0.085, h, 0.085);
          const mesh = new THREE.Mesh(boxGeo, fillMat);
          g.add(mesh);

          const edgeMat = new THREE.LineBasicMaterial({
            color: b >= 4 ? 0x38e8de : 0xffdfaa,
            transparent: true,
            opacity: 0.85,
          });
          const wire = new THREE.LineSegments(new THREE.EdgesGeometry(boxGeo), edgeMat);
          g.add(wire);

          auditGroup.add(g);
          bars.push({ group: g, fillMat, edgeMat, baseH: h, x, idx: b });
        }

        // Horizontal 3D laser scan plane sweeping smoothly across the efficiency bars
        const scanMat = new THREE.MeshBasicMaterial({
          color: 0x38e8de,
          transparent: true,
          opacity: 0.72,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const scanBeam = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.018), scanMat);
        scanBeam.position.set(0, 0.1, 0.1);
        auditGroup.add(scanBeam);

        const scanHaloMat = new THREE.MeshBasicMaterial({
          color: 0xf472b6,
          transparent: true,
          opacity: 0.22,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const scanHalo = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.12), scanHaloMat);
        scanHalo.position.set(0, 0.1, 0.09);
        auditGroup.add(scanHalo);

        // Live 3D glowing harmonic sine wave beneath the bars
        const wavePts = 56;
        const wavePositions = new Float32Array(wavePts * 3);
        const waveGeo = new THREE.BufferGeometry();
        waveGeo.setAttribute("position", new THREE.BufferAttribute(wavePositions, 3));
        const waveLine = new THREE.Line(
          waveGeo,
          new THREE.LineBasicMaterial({ color: 0x38e8de, transparent: true, opacity: 0.88 })
        );
        waveLine.position.set(0, -0.64, 0.06);
        auditGroup.add(waveLine);

        animators.push((t, energy) => {
          auditGroup.rotation.y = Math.sin(t * 0.4) * 0.18;

          const scanY = -0.28 + ((Math.sin(t * (1.25 + energy * 0.4)) + 1) * 0.5) * 1.1;
          scanBeam.position.y = scanY;
          scanHalo.position.y = scanY;

          for (const bar of bars) {
            const topY = barBaseY + bar.baseH;
            const dist = Math.abs(scanY - topY);
            const hit = Math.max(0, 1 - dist * 2.2);
            const breathe = 1 + Math.sin(t * 1.5 + bar.idx * 0.55) * 0.06 + hit * 0.14;
            bar.group.scale.y = breathe;
            bar.group.position.y = barBaseY + (bar.baseH * breathe) * 0.5;
            bar.fillMat.opacity = 0.28 + hit * 0.45 + energy * 0.12;
            bar.edgeMat.opacity = 0.65 + hit * 0.35;
          }

          const wp = waveGeo.attributes.position;
          for (let k = 0; k < wavePts; k++) {
            const u = k / (wavePts - 1);
            const wx = (u - 0.5) * 1.12;
            const wy =
              Math.sin(u * Math.PI * 3.0 - t * (2.2 + energy * 0.8)) * 0.08 * Math.sin(u * Math.PI);
            const wz = Math.cos(u * Math.PI * 2.0 - t * 1.4) * 0.05;
            wp.setXYZ(k, wx, wy, wz);
          }
          wp.needsUpdate = true;
        });
      }
    }

    // Raycasting & drag-to-revolve pointer physics
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownX = 0;
    let pointerLastX = 0;
    let pointerMoved = false;

    function updatePointerNDC(e) {
      const rect = canvasEl.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    }

    function pickWing(e) {
      updatePointerNDC(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      return hits.length > 0 ? hits[0].object.userData.wingIndex : -1;
    }

    function onPointerMove(e) {
      if (isDragging) {
        const dx = e.clientX - pointerLastX;
        if (Math.abs(e.clientX - pointerDownX) > 6) pointerMoved = true;
        pointerLastX = e.clientX;
        const deltaAngle = dx * 0.0065;
        currentAngle += deltaAngle;
        targetAngle = currentAngle;
        dragVelocity = deltaAngle;
        idleTimer = 0;
        return;
      }
      const hit = pickWing(e);
      hoveredIndex = hit;
      userPaused = hit !== -1;
      canvasEl.style.cursor = hit !== -1 ? "grab" : "default";
    }

    function onPointerDown(e) {
      const hit = pickWing(e);
      if (hit === -1) return;
      isDragging = true;
      pointerDownX = e.clientX;
      pointerLastX = e.clientX;
      pointerMoved = false;
      dragVelocity = 0;
      userPaused = true;
      idleTimer = 0;
      canvasEl.setPointerCapture?.(e.pointerId);
      canvasEl.style.cursor = "grabbing";
    }

    function onPointerUp(e) {
      if (!isDragging) return;
      isDragging = false;
      userPaused = false;
      canvasEl.style.cursor = hoveredIndex !== -1 ? "grab" : "default";

      if (!pointerMoved) {
        const hit = pickWing(e);
        if (hit !== -1) {
          if (hit === activeIndex) {
            stepBy(1);
          } else {
            goToIndex(hit);
          }
        }
      } else {
        // Snap smoothly to nearest wing considering momentum
        const projected = currentAngle + dragVelocity * 10;
        const nearestSteps = Math.round((FRONT_OFFSET - projected) / STEP_ANGLE);
        targetSteps = nearestSteps;
        targetAngle = FRONT_OFFSET - targetSteps * STEP_ANGLE;
        activeIndex = ((targetSteps % 3) + 3) % 3;
      }
    }

    function onPointerLeave() {
      if (!isDragging) {
        hoveredIndex = -1;
        userPaused = false;
      }
    }

    canvasEl.addEventListener("pointermove", onPointerMove);
    canvasEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    canvasEl.addEventListener("pointerleave", onPointerLeave);

    function resize() {
      if (!canvasEl) return;
      const w = canvasEl.clientWidth || 1280;
      const h = canvasEl.clientHeight || 720;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvasEl);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let smoothDark = darkUniformTarget;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      // Smooth theme transition inside shaders
      smoothDark += (darkUniformTarget - smoothDark) * Math.min(1, dt * 6);
      floorShadowMat.uniforms.uDark.value = smoothDark;
      floorShadowMat.uniforms.uTime.value = elapsed;

      // Gentle ambient auto-revolve every 7.5s when idle
      if (!prefersReducedMotion && !userPaused && !paused && !isDragging) {
        idleTimer += dt;
        if (idleTimer > 7.5) {
          stepBy(1);
        }
      }

      // Silky architectural revolving-door spring damping
      if (!isDragging) {
        if (prefersReducedMotion) {
          currentAngle = targetAngle;
        } else {
          currentAngle += (targetAngle - currentAngle) * Math.min(1, dt * 4.6);
        }
      }

      // Subtle living breathing sway on the assembly
      const sway = prefersReducedMotion || isDragging ? 0 : Math.sin(elapsed * 0.42) * 0.025;
      revolverGroup.rotation.y = currentAngle + sway;

      // Update per-wing shaders & live 3D animations
      for (let i = 0; i < 3; i++) {
        const isFront = i === activeIndex ? 1.0 : 0.0;
        const isHov = i === hoveredIndex ? 1.0 : 0.0;
        const u = wingUniforms[i];
        u.uTime.value = elapsed;
        u.uDark.value = smoothDark;
        u.uActive.value += (isFront - u.uActive.value) * Math.min(1, dt * 6);
        u.uHover.value += (isHov - u.uHover.value) * Math.min(1, dt * 8);

        wingEdgeMats[i].opacity = 0.28 + u.uActive.value * 0.48 + u.uHover.value * 0.24;

        animators[i]?.(elapsed, u.uActive.value * 0.7 + u.uHover.value * 0.5);
      }

      renderer.render(scene, camera);
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvasEl?.removeEventListener("pointermove", onPointerMove);
      canvasEl?.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      canvasEl?.removeEventListener("pointerleave", onPointerLeave);
      renderer.dispose();
    };
  });
</script>

{#if webglReady}
  <canvas
    bind:this={canvasEl}
    class="revolver-canvas"
    aria-label="Interactive 3D revolving frosted glass panels showcasing AI Employees, Custom Software, and AI Audits"
  ></canvas>
{/if}

<style>
  .revolver-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    z-index: 2;
    pointer-events: auto;
    touch-action: pan-y;
  }
</style>
