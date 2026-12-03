/**
 * Rain ambience made in the browser (Web Audio): filtered noise for the wash plus random drops.
 * Off by default; the choice is remembered for the session. Other players (case cuts) listen for
 * "srabon:sound" to know whether to play with sound.
 */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let dropTimer = 0;

function build() {
  ctx = new AudioContext();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  // two seconds of brown-ish noise, looped
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.035 * white) / 1.035;
      d[i] = last * 3.2 + white * 0.08;
    }
  }
  const src = ctx.createBufferSource();
  src.buffer = buf; src.loop = true;
  const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2400;
  const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 180;
  const wash = ctx.createGain(); wash.gain.value = 0.55;
  src.connect(hp).connect(lp).connect(wash).connect(master);
  src.start();
}

function drop() {
  if (!ctx || !master) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  const pan = ctx.createStereoPanner();
  o.type = "sine";
  const f = 1400 + Math.random() * 2600;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f * 0.45, t + 0.05);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.05 + Math.random() * 0.05, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
  pan.pan.value = Math.random() * 1.6 - 0.8;
  o.connect(g).connect(pan).connect(master);
  o.start(t); o.stop(t + 0.09);
  dropTimer = window.setTimeout(drop, 30 + Math.random() * 140);
}

export function soundOn() { return sessionStorage.getItem("srabon:sound") === "1"; }

export function setSound(on: boolean) {
  sessionStorage.setItem("srabon:sound", on ? "1" : "0");
  document.querySelectorAll<HTMLButtonElement>("[data-sound]").forEach((b) => {
    b.setAttribute("aria-pressed", String(on));
    const t = b.querySelector(".txt"); if (t) t.textContent = on ? "Sound on" : "Sound off";
  });
  if (on) {
    if (!ctx) build();
    ctx!.resume();
    master!.gain.cancelScheduledValues(ctx!.currentTime);
    master!.gain.setTargetAtTime(ambience, ctx!.currentTime, 0.6);
    clearTimeout(dropTimer); drop();
  } else if (ctx && master) {
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
    clearTimeout(dropTimer);
  }
  window.dispatchEvent(new CustomEvent("srabon:sound", { detail: on }));
}

/** Duck the rain while a video with its own music plays. */
let ambience = 0.32;
export function duck(down: boolean) {
  ambience = down ? 0.06 : 0.32;
  if (ctx && master && soundOn()) master.gain.setTargetAtTime(ambience, ctx.currentTime, 0.4);
}

export function initSound() {
  const on = soundOn();
  document.querySelectorAll<HTMLButtonElement>("[data-sound]").forEach((b) => {
    b.setAttribute("aria-pressed", String(on));
    const t = b.querySelector(".txt"); if (t) t.textContent = on ? "Sound on" : "Sound off";
    b.addEventListener("click", () => setSound(!soundOn()));
  });
  // browsers need a gesture before audio: resume on the first one
  if (on) {
    const resume = () => { setSound(true); removeEventListener("pointerdown", resume); removeEventListener("keydown", resume); };
    addEventListener("pointerdown", resume, { once: true });
    addEventListener("keydown", resume, { once: true });
  }
}
