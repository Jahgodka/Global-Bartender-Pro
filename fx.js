// --- Pomocnicze ---
export function restartAnim(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
}

export function centerOf(el, relativeTo) {
    const r = el.getBoundingClientRect();
    const p = relativeTo.getBoundingClientRect();
    return { x: r.left + r.width / 2 - p.left, y: r.top + r.height / 2 - p.top };
}

// --- Cząsteczki ---
export function burst(layer, x, y, color, count = 14, spread = 90) {
    for (let i = 0; i < count; i++) {
        const p = document.createElement("span");
        p.className = "particle";
        const angle = Math.random() * Math.PI * 2;
        const dist = spread * (0.4 + Math.random() * 0.8);
        p.style.left = `${x}px`;
        p.style.top = `${y}px`;
        p.style.background = color;
        p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        p.style.setProperty("--dy", `${Math.sin(angle) * dist - 30}px`);
        p.style.setProperty("--s", (0.6 + Math.random() * 0.9).toFixed(2));
        layer.appendChild(p);
        p.addEventListener("animationend", () => p.remove());
    }
}

export function popText(layer, x, y, text, cls = "") {
    const el = document.createElement("div");
    el.className = `pop-text ${cls}`;
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    layer.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
}

// --- Konfetti ---
export function confetti(count = 70) {
    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    const css = getComputedStyle(document.body);
    const colors = ["--c-accent", "--c-accent-2", "--c-accent-3", "--c-paper"].map(v => css.getPropertyValue(v).trim() || "#ffffff");
    for (let i = 0; i < count; i++) {
        const c = document.createElement("span");
        c.className = "confetti";
        c.style.left = `${Math.random() * 100}%`;
        c.style.background = colors[i % colors.length];
        c.style.animationDelay = `${Math.random() * 0.6}s`;
        c.style.animationDuration = `${1.6 + Math.random() * 1.2}s`;
        c.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);
        c.style.setProperty("--drift", `${Math.random() * 120 - 60}px`);
        layer.appendChild(c);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 3600);
}

// --- Kolory ---
function hexToRgb(hex) {
    const h = hex.replace("#", "");
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
}

function rgbToHex(rgb) {
    return "#" + rgb.map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
}

export function mixColors(parts) {
    const total = parts.reduce((a, p) => a + p.weight, 0);
    if (!total) return "#ffffff";
    const acc = [0, 0, 0];
    parts.forEach(p => hexToRgb(p.color).forEach((v, i) => { acc[i] += Math.log(Math.max(v, 8)) * p.weight / total; }));
    return rgbToHex(acc.map(v => Math.min(255, Math.exp(v))));
}

export function lerpColor(a, b, t) {
    const ca = hexToRgb(a);
    const cb = hexToRgb(b);
    return rgbToHex(ca.map((v, i) => v + (cb[i] - v) * t));
}
