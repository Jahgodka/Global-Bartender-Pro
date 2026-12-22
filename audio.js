// --- Stan ---
const MUTE_KEY = "gbp_muted";
let ctx = null;
let master = null;
let noiseBuffer = null;
let pourNode = null;
let muted = false;

try { muted = localStorage.getItem(MUTE_KEY) === "1"; } catch (_) {}

export const isMuted = () => muted;

export function setMuted(value) {
    muted = value;
    try { localStorage.setItem(MUTE_KEY, value ? "1" : "0"); } catch (_) {}
    if (master) master.gain.value = muted ? 0 : 0.6;
    if (muted) pourStop();
}

export function unlockAudio() {
    if (ctx) {
        if (ctx.state === "suspended") ctx.resume();
        return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.6;
    master.connect(ctx.destination);
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
}

// --- Klocki ---
function tone(freq, start, dur, { type = "sine", vol = 0.3, slideTo = null } = {}) {
    const t = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.05);
}

function noise(start, dur, { type = "bandpass", freq = 1000, q = 1, vol = 0.3, sweepTo = null } = {}) {
    const t = ctx.currentTime + start;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(master);
    src.start(t);
    src.stop(t + dur + 0.05);
}

// --- Dźwięki ---
const SOUNDS = {
    click: () => tone(900, 0, 0.05, { type: "square", vol: 0.06 }),
    ice: () => { tone(2200, 0, 0.12, { vol: 0.15 }); tone(2900, 0.06, 0.1, { vol: 0.12 }); tone(1800, 0.13, 0.1, { vol: 0.1 }); },
    shake: () => noise(0, 0.07, { type: "highpass", freq: 2500, vol: 0.25 }),
    good: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.22, { type: "triangle", vol: 0.25 })),
    ok: () => [523, 659].forEach((f, i) => tone(f, i * 0.1, 0.2, { type: "triangle", vol: 0.22 })),
    bad: () => { tone(220, 0, 0.35, { type: "sawtooth", vol: 0.12, slideTo: 110 }); },
    explode: () => { noise(0, 0.7, { type: "lowpass", freq: 3000, sweepTo: 80, vol: 0.9 }); tone(90, 0, 0.5, { vol: 0.5, slideTo: 40 }); },
    leave: () => { tone(440, 0, 0.18, { type: "square", vol: 0.08 }); tone(330, 0.18, 0.18, { type: "square", vol: 0.08 }); tone(220, 0.36, 0.3, { type: "square", vol: 0.08 }); },
    ding: () => tone(1320, 0, 0.5, { vol: 0.2 }),
    fanfare: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.25, { type: "triangle", vol: 0.25 })),
    pop: () => tone(600, 0, 0.08, { vol: 0.15, slideTo: 1200 })
};

export function play(name) {
    if (!ctx || muted || !SOUNDS[name]) return;
    try { SOUNDS[name](); } catch (_) {}
}

// --- Nalewanie ---
export function pourStart() {
    if (!ctx || muted || pourNode) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 700;
    f.Q.value = 2;
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 7;
    lfoGain.gain.value = 250;
    lfo.connect(lfoGain).connect(f.frequency);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.08);
    src.connect(f).connect(g).connect(master);
    src.start();
    lfo.start();
    pourNode = { src, lfo, g };
}

export function pourStop() {
    if (!pourNode || !ctx) return;
    const { src, lfo, g } = pourNode;
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
    src.stop(ctx.currentTime + 0.1);
    lfo.stop(ctx.currentTime + 0.1);
    pourNode = null;
}
