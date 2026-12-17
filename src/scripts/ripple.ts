/**
 * Work cards: on fine pointers a single OGL canvas moves into the hovered card and draws its loop
 * through a ripple lens that follows the cursor; a round follower says "Watch".
 * Touch / reduced motion / no WebGL: loops simply play while the card is in view or hovered.
 */
import { Renderer, Program, Mesh, Triangle, Texture } from "ogl";
import { gsap, reduce, coarse } from "srabon-ui/js/motion.js";

const vertex = /* glsl */ `
attribute vec2 uv; attribute vec2 position; varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position, 0.0, 1.0); }`;
const fragment = /* glsl */ `
precision highp float;
uniform sampler2D tMap; uniform vec2 uMouse; uniform float uTime; uniform float uStrength; uniform float uAspect;
uniform vec2 uFit;
varying vec2 vUv;
void main() {
  vec2 p = vUv - uMouse; p.x *= uAspect;
  float d = length(p);
  vec2 dir = d > 0.0001 ? p / d : vec2(0.0); dir.x /= uAspect;
  float rings = sin(d * 46.0 - uTime * 5.2) * exp(-d * 6.0);
  float lens = smoothstep(0.32, 0.0, d);
  vec2 off = dir * (rings * 0.010 + lens * 0.035 * d) * uStrength;
  // contain: the clip keeps its own shape inside the 16:9 frame; outside it stays transparent (the blurred poster shows)
  vec2 base = (vUv - 0.5) * uFit + 0.5;
  float inside = step(0.0, base.x) * step(base.x, 1.0) * step(0.0, base.y) * step(base.y, 1.0);
  vec2 uv = base - off;
  float r = texture2D(tMap, uv - off * 0.6).r;
  float g = texture2D(tMap, uv).g;
  float b = texture2D(tMap, uv + off * 0.6).b;
  vec3 col = vec3(r, g, b) * (1.0 + lens * 0.08 * uStrength);
  gl_FragColor = vec4(col * inside, inside);
}`;

function playIn(card: HTMLElement) {
  const v = card.querySelector<HTMLVideoElement>(".wk-video")!;
  if (!v.src) { v.src = v.dataset.src!; }
  v.play().then(() => card.classList.add("playing")).catch(() => {});
  return v;
}
function stop(card: HTMLElement) {
  const v = card.querySelector<HTMLVideoElement>(".wk-video")!;
  card.classList.remove("playing");
  setTimeout(() => { if (!card.classList.contains("playing")) v.pause(); }, 600);
}

export function initWorkCards(root: ParentNode = document) {
  const cards = [...root.querySelectorAll<HTMLElement>("[data-wk]")];
  if (!cards.length) return;

  // touch, reduced motion: play what is on screen
  if (coarse || reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? playIn(e.target as HTMLElement) : stop(e.target as HTMLElement))), { threshold: 0.6 });
    cards.forEach((c) => io.observe(c));
    return;
  }

  let renderer: Renderer | null = null;
  try { renderer = new Renderer({ dpr: Math.min(devicePixelRatio, 1.5), alpha: true, antialias: false }); } catch { renderer = null; }

  const state = { mx: 0.5, my: 0.5, tx: 0.5, ty: 0.5, strength: 0 };
  let current: HTMLElement | null = null, video: HTMLVideoElement | null = null, raf = 0;

  if (renderer) {
    const gl = renderer.gl;
    const texture = new Texture(gl, { generateMipmaps: false, minFilter: gl.LINEAR, magFilter: gl.LINEAR, wrapS: gl.CLAMP_TO_EDGE, wrapT: gl.CLAMP_TO_EDGE });
    const program = new Program(gl, { vertex, fragment, uniforms: {
      tMap: { value: texture }, uMouse: { value: [0.5, 0.5] }, uTime: { value: 0 }, uStrength: { value: 0 }, uAspect: { value: 16 / 9 }, uFit: { value: [1, 1] },
    } });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.style.opacity = "0";

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!current || !video) return;
      state.mx += (state.tx - state.mx) * 0.12; state.my += (state.ty - state.my) * 0.12;
      program.uniforms.uMouse.value = [state.mx, state.my];
      program.uniforms.uTime.value = t / 1000;
      program.uniforms.uStrength.value = state.strength;
      if (video.readyState >= 2) {
        // fit the clip's own shape into the frame (portrait Canvas loops stay portrait, landscape stays full)
        const fa = program.uniforms.uAspect.value as number;
        const va = video.videoWidth && video.videoHeight ? video.videoWidth / video.videoHeight : fa;
        program.uniforms.uFit.value = va < fa ? [fa / va, 1] : [1, va / fa];
        texture.image = video; texture.needsUpdate = true; renderer!.render({ scene: mesh }); canvas.style.opacity = "1";
      }
    };

    cards.forEach((card) => {
      const frame = card.querySelector<HTMLElement>("[data-wk-frame]")!;
      card.addEventListener("pointerenter", (e) => {
        current = card;
        const r = frame.getBoundingClientRect();
        renderer!.setSize(r.width, r.height);
        program.uniforms.uAspect.value = r.width / r.height;
        state.tx = state.mx = (e.clientX - r.left) / r.width;
        state.ty = state.my = 1 - (e.clientY - r.top) / r.height;
        canvas.style.opacity = "0";
        frame.appendChild(canvas);
        video = playIn(card);
        gsap.to(state, { strength: 1, duration: 0.9, ease: "expo.out" });
        if (!raf) raf = requestAnimationFrame(tick);
      });
      card.addEventListener("pointermove", (e) => {
        const r = frame.getBoundingClientRect();
        state.tx = (e.clientX - r.left) / r.width;
        state.ty = 1 - (e.clientY - r.top) / r.height;
      });
      card.addEventListener("pointerleave", () => {
        gsap.to(state, { strength: 0, duration: 0.5, ease: "expo.out" });
        stop(card);
        if (current === card) {
          gsap.to(canvas, { opacity: 0, duration: 0.4, onComplete: () => { if (current === card) { current = null; cancelAnimationFrame(raf); raf = 0; canvas.remove(); } } });
        }
      });
    });
  } else {
    cards.forEach((card) => {
      card.addEventListener("pointerenter", () => playIn(card));
      card.addEventListener("pointerleave", () => stop(card));
    });
  }
  initFollower();
}

let followerReady = false;
export function initFollower() {
  if (followerReady || reduce || coarse) return;
  const f = document.querySelector<HTMLElement>("[data-follower]");
  if (!f) return;
  followerReady = true;
  const label = f.querySelector("span")!;
  const x = gsap.quickTo(f, "x", { duration: 0.55, ease: "expo.out" });
  const y = gsap.quickTo(f, "y", { duration: 0.55, ease: "expo.out" });
  let seen = false;
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    if (!seen) { gsap.set(f, { x: e.clientX, y: e.clientY }); seen = true; }
    x(e.clientX); y(e.clientY);
  }, { passive: true });
  document.querySelectorAll<HTMLElement>("[data-follow]").forEach((el) => {
    el.addEventListener("pointerenter", (e) => {
      if ((e as PointerEvent).pointerType !== "mouse") return;
      label.textContent = el.dataset.follow || "Watch";
      gsap.to(f, { scale: 1, opacity: 1, duration: 0.5, ease: "expo.out" });
    });
    el.addEventListener("pointerleave", () => gsap.to(f, { scale: 0, opacity: 0, duration: 0.4, ease: "expo.out" }));
  });
}
