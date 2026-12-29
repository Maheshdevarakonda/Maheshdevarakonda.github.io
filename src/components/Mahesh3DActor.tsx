import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type Mood = 'calm' | 'curious' | 'happy' | 'surprised' | 'focused' | 'idle';

interface Mahesh3DActorProps {
  ctaHovered?: boolean;
  className?: string;
}

const VERTEX_SHADER = /* glsl */ `
  uniform sampler2D uDepthMap;
  uniform float uTime;
  uniform vec2 uLook;        // -1..1 normalized gaze
  uniform float uHeadRoll;
  uniform float uDepthScale;
  uniform float uBreath;
  uniform float uLean;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    float d = texture2D(uDepthMap, uv).r;
    vDepth = d;

    vec3 pos = position;

    // Anatomical head vs grounded shoulders mask (uv.y = 1 top, 0 bottom)
    float headMask = smoothstep(0.24, 0.44, uv.y);
    float chestMask = (1.0 - headMask) * smoothstep(0.02, 0.25, uv.y);

    // Subtle organic breathing in chest & shoulders
    pos.y += uBreath * 0.022 * chestMask + uBreath * 0.01 * headMask;
    pos.x *= 1.0 + uBreath * 0.008 * chestMask;

    // Real 3D relief displacement from sculpted facial depth map
    pos.z += d * uDepthScale;

    // Rotate head smoothly around anatomical neck pivot (0, -0.34, 0.12)
    vec3 pivot = vec3(0.0, -0.34, 0.10);
    vec3 rel = pos - pivot;

    float yaw = uLook.x * 0.24 * headMask + uLook.x * 0.05 * (1.0 - headMask);
    float pitch = uLook.y * 0.11 * headMask + uLook.y * 0.02 * (1.0 - headMask);
    float roll = uHeadRoll * headMask;

    // Yaw around Y
    float cy = cos(yaw);
    float sy = sin(yaw);
    rel = vec3(rel.x * cy + rel.z * sy, rel.y, -rel.x * sy + rel.z * cy);

    // Pitch around X
    float cx = cos(pitch);
    float sx = sin(pitch);
    rel = vec3(rel.x, rel.y * cx - rel.z * sx, rel.y * sx + rel.z * cx);

    // Roll around Z
    float cz = cos(roll);
    float sz = sin(roll);
    rel = vec3(rel.x * cz - rel.y * sz, rel.x * sz + rel.y * cz, rel.z);

    pos = rel + pivot;
    pos.z += uLean * 0.22 * (0.45 + 0.55 * headMask);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uMap;
  uniform sampler2D uDepthMap;
  uniform vec2 uLook;
  uniform float uBlink;       // 0 open .. 1 closed
  uniform float uBrowL;       // -1 furrowed .. +1 raised
  uniform float uBrowR;
  uniform float uSmile;       // 0 neutral .. 1 big warm smile
  uniform float uSmirk;       // asymmetric right lift
  uniform float uSurprise;    // 0 .. 1 mouth O-open
  uniform float uHappyGlow;   // 0 .. 1 warm sheen when hovering Contact

  varying vec2 vUv;
  varying float vDepth;

  // Rounded-box SDF for exact sunglasses lens masking
  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    vec2 uv = vUv;

    // 1. Gentle, natural 2.5D depth parallax (preserves exact face proportions!)
    float depthCentered = vDepth - 0.35;
    uv -= uLook * depthCentered * vec2(0.008, 0.005);

    // 2. Eyebrow warp (subtle natural lift/furrow)
    vec2 bLC = vec2(0.422, 0.640);
    vec2 bRC = vec2(0.578, 0.640);
    float bLw = exp(-dot((uv - bLC) / vec2(0.066, 0.036), (uv - bLC) / vec2(0.066, 0.036)));
    float bRw = exp(-dot((uv - bRC) / vec2(0.066, 0.036), (uv - bRC) / vec2(0.066, 0.036)));
    uv.y -= uBrowL * 0.009 * bLw;
    uv.y -= uBrowR * 0.009 * bRw;

    // 3. Mouth / smile elastic warp (exact corners at u=0.435/0.565, v=0.468)
    vec2 mLC = vec2(0.434, 0.468);
    vec2 mRC = vec2(0.566, 0.468);
    vec2 mC  = vec2(0.500, 0.456);
    float mLw = exp(-dot((uv - mLC) / vec2(0.044, 0.030), (uv - mLC) / vec2(0.044, 0.030)));
    float mRw = exp(-dot((uv - mRC) / vec2(0.044, 0.030), (uv - mRC) / vec2(0.044, 0.030)));
    float mCw = exp(-dot((uv - mC)  / vec2(0.052, 0.028), (uv - mC)  / vec2(0.052, 0.028)));

    // Gentle smile lifting mouth corners without distorting face
    uv.y -= (uSmile * 0.010) * (mLw + mRw);
    uv.y -= (uSmirk * 0.008) * mRw;
    uv.x += (uSmile * 0.005) * (mLw - mRw);

    // Subtle playful mouth drop on surprise
    float jawDrop = uSurprise * 0.010 * exp(-dot((uv - vec2(0.50, 0.440)) / vec2(0.044, 0.030), (uv - vec2(0.50, 0.440)) / vec2(0.044, 0.030)));
    uv.y += jawDrop;

    // 4. Subtle eye gaze shift strictly inside sunglasses lenses
    vec2 lLensC = vec2(0.422, 0.585);
    vec2 rLensC = vec2(0.578, 0.585);
    float lLensSdf = sdRoundBox(uv - lLensC, vec2(0.062, 0.039), 0.014);
    float rLensSdf = sdRoundBox(uv - rLensC, vec2(0.062, 0.039), 0.014);
    float inLensL = 1.0 - smoothstep(-0.004, 0.004, lLensSdf);
    float inLensR = 1.0 - smoothstep(-0.004, 0.004, rLensSdf);
    float inLens = max(inLensL, inLensR);

    // Inner eyeball area shifts slightly toward cursor (keeps frames razor sharp!)
    vec2 lInner = vec2(0.422, 0.585);
    vec2 rInner = vec2(0.578, 0.585);
    float pupilMask = max(
      exp(-dot((uv - lInner) / vec2(0.036, 0.025), (uv - lInner) / vec2(0.036, 0.025))),
      exp(-dot((uv - rInner) / vec2(0.036, 0.025), (uv - rInner) / vec2(0.036, 0.025)))
    ) * inLens;
    uv -= uLook * 0.011 * pupilMask;

    // Sample exact Pixar avatar artwork
    vec4 tex = texture2D(uMap, clamp(uv, 0.0, 1.0));
    if (tex.a < 0.01) discard;
    vec3 col = tex.rgb;

    // 5. Subtle natural blinking behind the dark sunglasses lenses
    if (uBlink > 0.01) {
      float lidTopL = 0.620 - uBlink * 0.068;
      float lidTopR = 0.620 - uBlink * 0.068;
      float blinkMaskL = inLensL * smoothstep(lidTopL - 0.008, lidTopL + 0.006, uv.y);
      float blinkMaskR = inLensR * smoothstep(lidTopR - 0.008, lidTopR + 0.006, uv.y);
      float blinkMask = max(blinkMaskL, blinkMaskR);
      // Warm eyelid shade viewed through dark tinted glass
      vec3 lidColor = vec3(0.24, 0.15, 0.11);
      col = mix(col, lidColor, blinkMask * 0.82);
    }

    // 6. Subtle playful O-mouth shadow cavity on surprise
    if (uSurprise > 0.02) {
      float oShape = exp(-dot((uv - vec2(0.50, 0.453)) / vec2(0.024, 0.018), (uv - vec2(0.50, 0.453)) / vec2(0.024, 0.018)));
      col = mix(col, vec3(0.11, 0.04, 0.04), oShape * uSurprise * 0.72);
    }

    // 7. Glossy moving glass glint across rectangular sunglasses lenses
    vec2 glintPos = vec2(uLook.x * 0.045, uLook.y * 0.025);
    float glintL = exp(-dot((uv - (lLensC + vec2(-0.018, 0.012) + glintPos * 0.45)) / vec2(0.045, 0.018), (uv - (lLensC + vec2(-0.018, 0.012) + glintPos * 0.45)) / vec2(0.045, 0.018)));
    float glintR = exp(-dot((uv - (rLensC + vec2(-0.018, 0.012) + glintPos * 0.45)) / vec2(0.045, 0.018), (uv - (rLensC + vec2(-0.018, 0.012) + glintPos * 0.45)) / vec2(0.045, 0.018)));
    col += vec3(0.76, 0.84, 0.90) * (glintL + glintR) * inLens * 0.16;

    // 8. Dynamic depth-gradient studio rim lighting following cursor
    float eps = 0.008;
    float dR = texture2D(uDepthMap, uv + vec2(eps, 0.0)).r;
    float dL = texture2D(uDepthMap, uv - vec2(eps, 0.0)).r;
    float dU = texture2D(uDepthMap, uv + vec2(0.0, eps)).r;
    float dD = texture2D(uDepthMap, uv - vec2(0.0, eps)).r;
    vec3 normal = normalize(vec3((dL - dR) * 5.0, (dD - dU) * 5.0, 1.0));
    vec3 lightDir = normalize(vec3(uLook.x * 0.75, uLook.y * 0.45 + 0.35, 0.65));
    float spec = pow(max(0.0, dot(reflect(-lightDir, normal), vec3(0.0, 0.0, 1.0))), 16.0);
    float edgeMask = smoothstep(0.18, 0.45, length(vec2(dL - dR, dD - dU)) * 22.0);
    col += vec3(0.73, 0.80, 0.85) * spec * edgeMask * 0.10;

    // Subtle soft lift when smiling at Contact Me CTA
    col += vec3(0.025, 0.022, 0.020) * uHappyGlow * (mCw + mLw + mRw);

    gl_FragColor = vec4(col, tex.a);
  }
`;

export function Mahesh3DActor({ ctaHovered = false, className = '' }: Mahesh3DActorProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const ctaHoveredRef = useRef(ctaHovered);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    ctaHoveredRef.current = ctaHovered;
  }, [ctaHovered]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 520;
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 20);
    camera.position.set(0, 0.0, 4.65);
    renderer.setSize(width, height);

    const loader = new THREE.TextureLoader();
    const colorTex = loader.load('/mahesh-avatar.png');
    // Keep NoColorSpace for raw ShaderMaterial so colors match the original artwork 100% (no double gamma / brown darkening!)
    colorTex.colorSpace = THREE.NoColorSpace;
    colorTex.minFilter = THREE.LinearFilter;
    colorTex.magFilter = THREE.LinearFilter;

    const depthTex = loader.load('/mahesh-avatar-depth.png');
    depthTex.minFilter = THREE.LinearFilter;
    depthTex.magFilter = THREE.LinearFilter;

    const uniforms = {
      uMap: { value: colorTex },
      uDepthMap: { value: depthTex },
      uTime: { value: 0 },
      uLook: { value: new THREE.Vector2(0, 0) },
      uHeadRoll: { value: 0 },
      uDepthScale: { value: 0.18 },
      uBreath: { value: 0 },
      uLean: { value: 0 },
      uBlink: { value: 0 },
      uBrowL: { value: 0 },
      uBrowR: { value: 0 },
      uSmile: { value: 0 },
      uSmirk: { value: 0 },
      uSurprise: { value: 0 },
      uHappyGlow: { value: 0 },
    };

    const geo = new THREE.PlaneGeometry(2.55, 2.55, 160, 160);
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, -0.1, 0);
    scene.add(mesh);

    // Film director cursor + emotion state
    const cursor = { nx: 0, ny: 0, lastX: 0, lastY: 0, speed: 0, lastMoveTime: performance.now() };
    const shakeHistory: number[] = [];
    let clickJoyTimer = 0;
    let surpriseTimer = 0;
    let nextBlinkAt = performance.now() + 2600;
    let blinkProgress = -1;

    const rig = {
      lookX: 0,
      lookY: 0,
      roll: 0,
      lean: 0,
      browL: 0,
      browR: 0,
      smile: 0,
      smirk: 0,
      surprise: 0,
      happyGlow: 0,
    };

    let mood: Mood = 'calm';

    const onMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      const dx = e.clientX - cursor.lastX;
      const dy = e.clientY - cursor.lastY;
      cursor.speed = Math.hypot(dx, dy);
      cursor.lastX = e.clientX;
      cursor.lastY = e.clientY;
      cursor.lastMoveTime = now;

      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.42;
      cursor.nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.48)));
      cursor.ny = Math.max(-1, Math.min(1, (cy - e.clientY) / (window.innerHeight * 0.50)));

      // Rapid zig-zag cursor shake → playful surprise reaction!
      if (Math.abs(dx) > 22) {
        shakeHistory.push(Math.sign(dx));
        if (shakeHistory.length > 8) shakeHistory.shift();
        let reversals = 0;
        for (let i = 1; i < shakeHistory.length; i++) {
          if (shakeHistory[i] !== shakeHistory[i - 1]) reversals++;
        }
        if (reversals >= 4) {
          surpriseTimer = 1.15;
          shakeHistory.length = 0;
          blinkProgress = 0;
        }
      }
    };

    const onClick = () => {
      clickJoyTimer = 1.45;
      blinkProgress = 0;
    };

    const onMouseLeave = () => {
      cursor.nx = 0;
      cursor.ny = 0;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    container.addEventListener('click', onClick);
    document.addEventListener('mouseleave', onMouseLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(100, entry.contentRect.width);
        const h = Math.max(100, entry.contentRect.height);
        camera.aspect = w / h;
        // Scale mesh cleanly so avatar never crops on narrow or tall viewports
        const fit = Math.min(1.02, w / h);
        mesh.scale.setScalar(0.92 + fit * 0.14);
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now / 1000;

      if (clickJoyTimer > 0) clickJoyTimer = Math.max(0, clickJoyTimer - dt);
      if (surpriseTimer > 0) surpriseTimer = Math.max(0, surpriseTimer - dt);
      cursor.speed *= 0.88;

      const idleMs = now - cursor.lastMoveTime;

      if (surpriseTimer > 0) {
        mood = 'surprised';
      } else if (ctaHoveredRef.current || clickJoyTimer > 0) {
        mood = 'happy';
      } else if (cursor.speed > 26) {
        mood = 'curious';
      } else if (idleMs > 4200) {
        mood = 'idle';
      } else if (cursor.ny < -0.45) {
        mood = 'focused';
      } else {
        mood = 'calm';
      }

      let tLookX = cursor.nx;
      let tLookY = cursor.ny;
      let tRoll = -cursor.nx * 0.06;
      let tLean = 0;
      let tBrowL = 0;
      let tBrowR = 0;
      let tSmile = 0.08;
      let tSmirk = 0;
      let tSurprise = 0;
      let tHappy = 0;

      if (mood === 'idle' && !prefersReducedMotion) {
        tLookX = Math.sin(t * 0.45) * 0.36;
        tLookY = Math.sin(t * 0.28) * 0.18;
        tRoll = Math.sin(t * 0.36) * 0.045;
      } else if (mood === 'curious') {
        tRoll += cursor.nx >= 0 ? -0.095 : 0.095;
        tBrowL = 0.72;
        tBrowR = -0.15;
        tSmirk = 0.65;
        tSmile = 0.25;
      } else if (mood === 'happy') {
        tBrowL = 0.45;
        tBrowR = 0.45;
        tSmile = 1.0;
        tLean = 0.45;
        tHappy = 1.0;
        if (clickJoyTimer > 0) {
          tLookY += Math.sin(t * 7.5) * 0.18;
        }
      } else if (mood === 'surprised') {
        tBrowL = 1.0;
        tBrowR = 1.0;
        tSmile = -0.1;
        tSurprise = 1.0;
        tLean = -0.35;
      } else if (mood === 'focused') {
        tBrowL = -0.35;
        tBrowR = -0.35;
        tSmile = 0.0;
      }

      const ease = prefersReducedMotion ? 1 : 0.085;
      rig.lookX = THREE.MathUtils.lerp(rig.lookX, tLookX, ease);
      rig.lookY = THREE.MathUtils.lerp(rig.lookY, tLookY, ease);
      rig.roll = THREE.MathUtils.lerp(rig.roll, tRoll, 0.08);
      rig.lean = THREE.MathUtils.lerp(rig.lean, tLean, 0.09);
      rig.browL = THREE.MathUtils.lerp(rig.browL, tBrowL, 0.14);
      rig.browR = THREE.MathUtils.lerp(rig.browR, tBrowR, 0.14);
      rig.smile = THREE.MathUtils.lerp(rig.smile, tSmile, 0.12);
      rig.smirk = THREE.MathUtils.lerp(rig.smirk, tSmirk, 0.12);
      rig.surprise = THREE.MathUtils.lerp(rig.surprise, tSurprise, 0.16);
      rig.happyGlow = THREE.MathUtils.lerp(rig.happyGlow, tHappy, 0.1);

      // Organic blinking
      let blinkVal = 0;
      if (!prefersReducedMotion) {
        if (now >= nextBlinkAt && blinkProgress < 0) {
          blinkProgress = 0;
          nextBlinkAt = now + 2600 + Math.random() * 2800;
        }
        if (blinkProgress >= 0) {
          blinkProgress += dt * 7.5;
          if (blinkProgress <= 1) {
            blinkVal = Math.sin(blinkProgress * Math.PI);
          } else {
            blinkProgress = -1;
          }
        }
      }

      uniforms.uTime.value = t;
      uniforms.uLook.value.set(rig.lookX, rig.lookY);
      uniforms.uHeadRoll.value = rig.roll;
      uniforms.uBreath.value = prefersReducedMotion ? 0 : Math.sin(t * 1.65);
      uniforms.uLean.value = rig.lean;
      uniforms.uBlink.value = blinkVal;
      uniforms.uBrowL.value = rig.browL;
      uniforms.uBrowR.value = rig.browR;
      uniforms.uSmile.value = rig.smile;
      uniforms.uSmirk.value = rig.smirk;
      uniforms.uSurprise.value = rig.surprise;
      uniforms.uHappyGlow.value = rig.happyGlow;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('click', onClick);
      document.removeEventListener('mouseleave', onMouseLeave);
      geo.dispose();
      mat.dispose();
      colorTex.dispose();
      depthTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <img
        src="/mahesh-avatar.png"
        alt="Mahesh Kumar Devarakonda 3D avatar"
        className="w-full h-full object-contain select-none"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      title="Move your cursor around, shake fast to surprise him, hover Contact Me or click him for a smile!"
      className={`relative w-full h-full cursor-pointer ${className}`}
      aria-label="Interactive living 3D portrait of Mahesh that follows your cursor, blinks, and reacts with expressions"
    />
  );
}
