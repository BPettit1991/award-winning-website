import { useEffect, useRef, useState } from "react";
import { HERO_SIGN, RAINBOW } from "../content";
import { useMotion } from "../lib/motion";

const BALLOONS = [
  [-4.3, 4.3, -1.6, 4], [-2.9, 5.5, -2.4, 0], [-4.9, 6.2, -3.0, 2], [4.3, 4.1, -1.4, 5],
  [3.1, 5.6, -2.6, 1], [4.8, 6.4, -3.2, 3], [-0.9, 6.3, -3.4, 2], [1.3, 6.7, -3.8, 0],
];

// Flat rainbow that is always in the HTML. It is the poster while WebGL loads,
// the fallback when WebGL is unavailable, and what crawlers and no-JS visitors get.
const Poster = () => (
  <svg className="stage-poster" viewBox="0 0 800 520" aria-hidden="true" focusable="false">
    {RAINBOW.map((c, i) => (
      <path
        key={c}
        d={`M ${130 + i * 34} 440 A ${270 - i * 34} ${270 - i * 34} 0 0 1 ${670 - i * 34} 440`}
        fill="none"
        stroke={c}
        strokeWidth="30"
        strokeLinecap="round"
      />
    ))}
  </svg>
);

// The logo as a neon sign. Unlit glass sits underneath; each part lights on its own clock (see index.css).
const at = ([x, y, w]) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%` });
const NeonSign = () => (
  <div className="neon" role="img" aria-label={HERO_SIGN.label}>
    <img className="neon-off" src={`${HERO_SIGN.dir}off.webp`} alt="" width={HERO_SIGN.width} height={HERO_SIGN.height} />
    {HERO_SIGN.parts.map((p) => (
      <span
        key={p.id}
        className={p.blip ? "neon-part neon-blip" : "neon-part"}
        style={{ "--d": `${p.at}s`, "--f": `${p.flutter}s`, "--g": `${p.breathe}s` }}
      >
        <img className="neon-glow" src={`${HERO_SIGN.dir}${p.id}-glow.webp`} alt="" style={at(p.glow)} />
        <img className="neon-tube" src={`${HERO_SIGN.dir}${p.id}.webp`} alt="" style={at(p.tube)} />
      </span>
    ))}
    <span className="neon-sheen" style={{ "--mask": `url(${HERO_SIGN.dir}off.webp)` }}>
      <i />
    </span>
  </div>
);

const RainbowStage = ({ progressRef }) => {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const api = useRef(null);
  const [live, setLive] = useState(false);
  const { motionOk } = useMotion();

  useEffect(() => {
    if (HERO_SIGN) return;
    let dead = false;
    let cleanup = () => {};

    import("../lib/three-lite.js").then((THREE) => {
      if (dead || !canvas.current) return;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: canvas.current, antialias: true, alpha: true });
      } catch {
        return; // no WebGL: the SVG poster stays
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
      scene.add(new THREE.HemisphereLight(0xffffff, 0xe6dcef, 1.5));
      const sun = new THREE.DirectionalLight(0xffffff, 2.1);
      sun.position.set(4, 10, 7);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
      sun.shadow.radius = 6;
      scene.add(sun);

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.16 }));
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);

      const rig = new THREE.Group();
      scene.add(rig);
      const grey = new THREE.Color("#cfc9d4");
      const arcs = RAINBOW.map((hex, i) => {
        const r = 3.7 - i * 0.52;
        const mat = new THREE.MeshStandardMaterial({ color: grey.clone(), roughness: 0.62, metalness: 0 });
        const mesh = new THREE.Mesh(new THREE.TorusGeometry(r, 0.25, 24, 120, Math.PI), mat);
        mesh.castShadow = true;
        const pivot = new THREE.Group();
        pivot.add(mesh);
        rig.add(pivot);
        return { pivot, mat, target: new THREE.Color(hex), i };
      });

      const ballGeo = new THREE.SphereGeometry(0.46, 32, 24);
      const balloons = BALLOONS.map(([x, y, z, c], n) => {
        const mat = new THREE.MeshStandardMaterial({ color: grey.clone(), roughness: 0.22, metalness: 0.05 });
        const mesh = new THREE.Mesh(ballGeo, mat);
        mesh.scale.set(1, 1.18, 1);
        mesh.castShadow = true;
        mesh.position.set(x, y, z);
        scene.add(mesh);
        return { mesh, mat, base: [x, y, z], target: new THREE.Color(RAINBOW[c]), n };
      });

      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const state = { motion: false, visible: true, raf: 0, start: 0 };
      const ease = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

      const frame = (now) => {
        // intro: 0 → 1 over 2.4s. With motion off it is already complete.
        const intro = state.motion ? (now - state.start) / 2400 : 1;
        const p = state.motion ? progressRef.current : 0;
        const t = state.motion ? now / 1000 : 0;
        pointer.x += (pointer.tx - pointer.x) * 0.06;
        pointer.y += (pointer.ty - pointer.y) * 0.06;

        arcs.forEach(({ pivot, mat, target, i }) => {
          const k = ease(intro * 1.9 - i * 0.14); // arcs rise one after another
          const fan = (i - 2.5) * 0.4 * p; // scroll fans the arcs out in depth
          pivot.rotation.x = (-Math.PI / 2) * (1 - k) + fan;
          mat.color.copy(grey).lerp(target, ease(intro * 1.9 - 0.5 - i * 0.14));
        });
        balloons.forEach(({ mesh, mat, base, target, n }) => {
          const k = ease(intro * 1.5 - 0.35 - n * 0.05);
          mesh.position.set(
            base[0] + Math.sin(t * 0.5 + n) * 0.12,
            base[1] * k - (1 - k) * 1.5 + Math.sin(t * 0.8 + n * 1.7) * 0.14 + p * (1.2 + n * 0.25),
            base[2]
          );
          mat.color.copy(grey).lerp(target, k);
        });
        rig.rotation.y = pointer.x * 0.22 + p * 0.95;
        rig.rotation.x = pointer.y * 0.06;
        camera.position.set(pointer.x * 0.5, 2.8 + p * 1.6, 15.5 - p * 1.5);
        camera.lookAt(0, 2.7, 0);
        renderer.render(scene, camera);
      };

      const loop = (now) => {
        frame(now);
        state.raf = state.motion && state.visible ? requestAnimationFrame(loop) : 0;
      };
      const kick = () => {
        if (!state.raf) state.raf = requestAnimationFrame(loop);
      };

      const resize = () => {
        const { width, height } = wrap.current.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        // keep the full rainbow in frame on tall, narrow stages
        const fit = (2 * Math.atan(4.9 / 15.5 / camera.aspect) * 180) / Math.PI;
        camera.fov = Math.max(30, fit);
        camera.updateProjectionMatrix();
        kick();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(wrap.current);
      const io = new IntersectionObserver(([e]) => {
        state.visible = e.isIntersecting;
        if (state.visible) kick();
      });
      io.observe(wrap.current);
      const onMove = (e) => {
        pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      api.current = {
        setMotion: (on) => {
          state.motion = on;
          if (on && !state.start) state.start = performance.now();
          if (!on) pointer.tx = pointer.ty = pointer.x = pointer.y = 0;
          kick();
        },
      };
      api.current.setMotion(document.documentElement.dataset.motion === "on");
      resize();
      setLive(true);

      cleanup = () => {
        cancelAnimationFrame(state.raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        scene.traverse((o) => {
          o.geometry?.dispose();
          o.material?.dispose();
        });
        renderer.dispose();
        api.current = null;
      };
    });

    return () => {
      dead = true;
      cleanup();
    };
  }, [progressRef]);

  useEffect(() => {
    api.current?.setMotion(motionOk);
  }, [motionOk, live]);

  return (
    <div ref={wrap} className="stage" data-live={live}>
      {HERO_SIGN ? (
        <NeonSign />
      ) : (
        <>
          <Poster />
          <canvas ref={canvas} className="stage-canvas" aria-hidden="true" />
        </>
      )}
    </div>
  );
};

export default RainbowStage;
