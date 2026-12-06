import { useEffect, useRef } from "react";
import { useMotion } from "../lib/motion";

// A glass ball that trails the mouse: clear in the middle, rainbow at the rim, with a moving glimmer.
// It is decoration only. It never takes clicks, the real pointer stays visible, and it rests just
// below and to the right of the pointer so the thing being pointed at is not covered. It only exists
// for a mouse or trackpad with motion allowed, and three.js is not fetched until the mouse first moves.
const REST = 36; // px from the pointer tip to the ball's centre, on each axis

const VERT = `
varying vec3 vN;
void main() {
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec3 vN;
uniform float uTime;
uniform vec2 uLean;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec3 n = normalize(vN);
  float facing = max(n.z, 0.0);
  float rim = pow(1.0 - facing, 1.55);
  // soap-film colour: the hue runs across the ball, bends at the rim and drifts slowly
  float film = n.x * 0.55 + n.y * 0.8 + rim * 1.15 + sin(n.y * 5.0 + uTime * 0.9) * 0.08
    + uTime * 0.07 + dot(uLean, n.xy) * 0.5;
  vec3 rainbow = 0.5 + 0.5 * cos(6.28318 * (film + vec3(0.0, 0.33, 0.67)));
  // window light, top left, sliding a little as the ball moves
  vec3 light = normalize(vec3(-0.5 - uLean.x * 0.5, 0.65 + uLean.y * 0.5, 0.75));
  float glint = pow(max(dot(reflect(-light, n), vec3(0.0, 0.0, 1.0)), 0.0), 70.0);
  float bounce = pow(max(dot(reflect(-normalize(vec3(0.6, -0.55, 0.6)), n), vec3(0.0, 0.0, 1.0)), 0.0), 18.0) * 0.3;
  // glimmer: a few points that wink on and off
  vec2 cell = floor(n.xy * 9.0 + uTime * 0.25);
  float wink = step(0.93, hash(cell)) * pow(0.5 + 0.5 * sin(uTime * 5.0 + hash(cell + 3.1) * 40.0), 6.0);
  float spark = wink * smoothstep(0.5, 0.0, length(fract(n.xy * 9.0 + uTime * 0.25) - 0.5)) * (0.35 + rim);
  // a second, finer band of colour so the rim reads as a film and not one flat hue
  vec3 sheen = 0.5 + 0.5 * cos(6.28318 * (film * 2.3 + rim + vec3(0.1, 0.45, 0.8)));
  vec3 colour = mix(rainbow, sheen, 0.35) * (0.55 + rim * 1.25) + vec3(rim * rim * 0.35) + glint * 1.3 + bounce + spark * 1.4;
  float alpha = clamp(0.16 + rim * 0.95 + glint + bounce * 0.7 + spark, 0.0, 0.97);
  gl_FragColor = vec4(colour, alpha);
}`;

const CursorOrb = () => {
  const root = useRef(null);
  const canvas = useRef(null);
  const { motionOk } = useMotion();

  useEffect(() => {
    const el = root.current;
    if (
      !motionOk ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return undefined;
    let dead = false;
    let frame = 0;
    let draw = null;
    let loading = false;
    let seen = false;
    let press = 1;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      // a soft spring: the ball lags, overshoots a touch and settles
      vel.x = (vel.x + (target.x - pos.x) * 0.09) * 0.74;
      vel.y = (vel.y + (target.y - pos.y) * 0.09) * 0.74;
      pos.x += vel.x;
      pos.y += vel.y;
      const speed = Math.hypot(vel.x, vel.y);
      const stretch = Math.min(speed / 90, 0.22);
      const turn = Math.atan2(vel.y, vel.x);
      el.style.transform =
        `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) rotate(${turn.toFixed(3)}rad) ` +
        `scale(${((1 + stretch) * press).toFixed(3)}, ${((1 - stretch) * press).toFixed(3)}) rotate(${(-turn).toFixed(3)}rad)`;
      if (draw)
        draw(
          now / 1000,
          Math.max(-1, Math.min(1, vel.x / 40)),
          Math.max(-1, Math.min(1, -vel.y / 40)),
        );
    };

    const load = () => {
      if (loading) return;
      loading = true;
      import("../lib/three-lite.js").then((THREE) => {
        if (dead) return;
        let renderer;
        try {
          renderer = new THREE.WebGLRenderer({
            canvas: canvas.current,
            antialias: true,
            alpha: true,
          });
        } catch {
          return; // no WebGL: there is simply no ball
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(el.offsetWidth, el.offsetHeight, false);
        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(
          -1.08,
          1.08,
          1.08,
          -1.08,
          0.1,
          10,
        );
        camera.position.z = 3;
        const uniforms = {
          uTime: { value: 0 },
          uLean: { value: new THREE.Vector2() },
        };
        const ball = new THREE.Mesh(
          new THREE.SphereGeometry(1, 48, 32),
          new THREE.ShaderMaterial({
            uniforms,
            vertexShader: VERT,
            fragmentShader: FRAG,
            transparent: true,
          }),
        );
        scene.add(ball);
        draw = (t, lx, ly) => {
          uniforms.uTime.value = t;
          uniforms.uLean.value.set(lx, ly);
          renderer.render(scene, camera);
        };
        el.dataset.ready = "1";
        cleanup = () => {
          ball.geometry.dispose();
          ball.material.dispose();
          renderer.dispose();
        };
      });
    };
    let cleanup = () => {};

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      target.x = e.clientX + REST;
      target.y = e.clientY + REST;
      if (!seen) {
        seen = true;
        pos.x = target.x;
        pos.y = target.y;
        load();
      }
      el.dataset.on = "1";
      if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const onOut = (e) => {
      if (!e.relatedTarget) el.dataset.on = "0";
    };
    const onDown = () => (press = 0.82);
    const onUp = () => (press = 1);
    const onHide = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onOut);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("visibilitychange", onHide);
    return () => {
      dead = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onOut);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("visibilitychange", onHide);
      el.dataset.on = "0";
      delete el.dataset.ready;
      cleanup();
    };
  }, [motionOk]);

  return (
    <div className="orb" aria-hidden="true" ref={root}>
      <canvas ref={canvas} />
    </div>
  );
};

export default CursorOrb;
