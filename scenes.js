import { shelfBottle } from "./art.js";

const stars = (list, o = 0.7) => list.map(([x, y, r], i) => `<circle class="twinkle" style="animation-delay:${(i % 5) * 0.6}s" cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${o}"/>`).join("");
const windows = (x, y, cols, rows, dx, dy, c, skip = 3) => {
    let out = "";
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) if ((r * 5 + k * 3 + cols) % skip) out += `<rect x="${x + k * dx}" y="${y + r * dy}" width="${dx * 0.5}" height="${dy * 0.5}" rx="1" fill="${c}"/>`;
    return out;
};

// --- Szyld ---
function sign(lvl, y, { board, edge, text, rope, size = 14, tilt = 0, cls = "" }) {
    const w = lvl.pub.length * size * 0.66 + 34;
    const x = 200 - w / 2;
    return `<g class="bar-sign ${cls}" transform="rotate(${tilt} 200 ${y})">
        <path d="M${x + 18},-20 L${x + 18},${y} M${x + w - 18},-20 L${x + w - 18},${y}" stroke="${rope}" stroke-width="2.4"/>
        <rect x="${x}" y="${y}" width="${w}" height="34" rx="12" fill="${board}"/>
        <rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="26" rx="9" fill="none" stroke="${edge}" stroke-width="1.6"/>
        <text x="200" y="${y + 22}" text-anchor="middle" font-size="${size}" fill="${text}" class="sign-text">${lvl.pub}</text>
    </g>`;
}

// --- Deszcz ---
function rain() {
    const drop = (i, near) => {
        const x = 132 + (i * 61.8) % 176;
        const time = near ? 0.72 + (i % 4) * 0.07 : 1.15 + (i % 5) * 0.09;
        const delay = -((i * 0.377) % time);
        return `<path class="drop" style="animation-duration:${time.toFixed(2)}s;animation-delay:${delay.toFixed(2)}s" d="M${x.toFixed(1)},136 l${near ? "-3.2,13" : "-1.8,7.5"}"/>`;
    };
    const drip = (x, time, delay) => `<path class="drip" style="animation-duration:${time}s;animation-delay:${delay}s" d="M${x},160 q-2.6,6 0,7.6 q2.6,-1.6 0,-7.6Z"/>`;
    return `
        <g stroke="#c3d2d6" stroke-width=".9" stroke-linecap="round" opacity=".4">${Array.from({ length: 22 }, (_, i) => drop(i, false)).join("")}</g>
        <g stroke="#dfe9ea" stroke-width="1.5" stroke-linecap="round" opacity=".55">${Array.from({ length: 13 }, (_, i) => drop(i + 0.5, true)).join("")}</g>
        <g fill="#e6eff0" opacity=".6">${drip(152, 7, -1)}${drip(181, 9.5, -6)}${drip(224, 8, -3.5)}${drip(251, 11, -8)}</g>`;
}

// --- Półki ---
function shelves(lvl, wood, dark) {
    const liquids = lvl.bottles.filter(b => b.type === "liquid");
    const place = (from, xs, y) => xs.map((x, i) => shelfBottle(liquids[(from + i) % liquids.length], x, y, 0.42)).join("");
    const board = (x, y) => `<rect x="${x}" y="${y}" width="104" height="7" rx="3.5" fill="${wood}"/><rect x="${x + 3}" y="${y + 7}" width="98" height="4" rx="2" fill="${dark}" opacity=".45"/><path d="M${x + 16},${y + 7} q0,10 -9,11 M${x + 88},${y + 7} q0,10 9,11" stroke="${dark}" stroke-width="3" stroke-linecap="round" fill="none"/>`;
    return `<g class="shelves">
        ${place(0, [22, 48, 74, 100], 178)}${board(8, 178)}
        ${place(4, [22, 48, 74, 100], 240)}${board(8, 240)}
        ${place(2, [300, 326, 352, 378], 178)}${board(288, 178)}
        ${place(6, [300, 326, 352, 378], 240)}${board(288, 240)}
    </g>`;
}

const SCENES = {
    // --- Londyn ---
    london: (lvl) => `
        <rect width="400" height="420" fill="var(--c-wall)"/>
        <g fill="var(--c-wall-2)">${Array.from({ length: 11 }, (_, i) => `<rect x="${i * 40 - 10}" width="18" height="300"/>`).join("")}</g>
        <rect width="400" height="16" fill="var(--c-trim)"/><rect y="16" width="400" height="5" rx="2.5" fill="var(--c-wood)"/>
        <g>
            <path d="M126,276 L126,176 Q126,146 156,146 L244,146 Q274,146 274,176 L274,276Z" fill="var(--c-wood)"/>
            <clipPath id="ldn-w"><path d="M135,268 L135,180 Q135,155 160,155 L240,155 Q265,155 265,180 L265,268Z"/></clipPath>
            <g clip-path="url(#ldn-w)">
                <rect x="130" y="150" width="140" height="124" fill="#4d6470"/>
                <rect x="130" y="206" width="140" height="70" fill="#6f7f80"/>
                <circle cx="238" cy="178" r="11" fill="#e9dfc0" opacity=".75"/>
                <path d="M130,250 Q150,238 168,244 L168,232 L180,232 L180,242 L196,242 L196,236 L212,236 L212,244 Q240,236 270,248 L270,276 L130,276Z" fill="#33444b"/>
                <path d="M186,276 L186,196 L184,192 L189,186 L193,172 L197,186 L202,192 L200,196 L200,276Z" fill="#2b3a41"/>
                <circle cx="193" cy="201" r="5" fill="#ecd9a0"/><path d="M193,201 L193,197.6 M193,201 L195.6,202" stroke="#2b3a41" stroke-width="1"/>
                ${rain()}
            </g>
            <path d="M200,155 L200,268 M135,212 L265,212" stroke="var(--c-wood)" stroke-width="5"/>
            <rect x="118" y="268" width="164" height="11" rx="5.5" fill="var(--c-wood)"/>
        </g>
        ${shelves(lvl, "var(--c-wood)", "#1d120b")}
        <rect y="292" width="400" height="128" fill="var(--c-trim)"/>
        <rect y="286" width="400" height="10" rx="5" fill="var(--c-wood)"/>
        <g fill="var(--c-wood-dark)" opacity=".7">${[14, 92, 170, 248, 326].map(x => `<rect x="${x}" y="310" width="62" height="90" rx="9"/>`).join("")}</g>
        ${[70, 330].map(x => `<path d="M${x},0 L${x},52" stroke="#1d120b" stroke-width="3"/><path d="M${x - 26},76 Q${x - 22},50 ${x},50 Q${x + 22},50 ${x + 26},76Z" fill="#3f6b55"/><ellipse class="lamp-glow" cx="${x}" cy="78" rx="21" ry="6" fill="#ffe3a0"/><path class="lamp-glow" d="M${x - 24},78 L${x - 66},210 L${x + 66},210 L${x + 24},78Z" fill="#ffd98a" fill-opacity=".09"/>`).join("")}
        ${sign(lvl, 78, { board: "#2a4636", edge: "#c9a45c", text: "#ecd6a2", rope: "#1d120b" })}`,

    // --- Hawaje ---
    hawaii: (lvl) => `
        <defs><linearGradient id="hw-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7f86"/><stop offset=".45" stop-color="#e59a6b"/><stop offset="1" stop-color="#f7cf8c"/></linearGradient></defs>
        <rect width="400" height="300" fill="url(#hw-sky)"/>
        <circle cx="200" cy="226" r="34" fill="#fbe3a4"/><circle cx="200" cy="226" r="46" fill="#fbe3a4" opacity=".25"/>
        <g fill="#fbe9c9" opacity=".5"><rect x="70" y="146" width="66" height="8" rx="4"/><rect x="92" y="157" width="40" height="6" rx="3"/><rect x="262" y="164" width="58" height="7" rx="3.5"/></g>
        <rect y="228" width="400" height="80" fill="#3c8f8d"/>
        <g class="waves" stroke="#d9efdc" stroke-width="3" stroke-linecap="round" opacity=".55"><path d="M176,238 h48 M184,250 h32 M96,246 h22 M280,242 h30 M140,262 h26 M246,264 h36"/></g>
        <path d="M-10,232 Q40,206 96,230 Z" fill="#2b6a5f"/>
        <path d="M0,300 Q90,264 200,276 Q310,264 400,298 L400,420 L0,420Z" fill="#e2bd81"/>
        <g fill="none" stroke="#5a3d22" stroke-linecap="round"><path d="M118,290 Q122,220 142,172" stroke-width="8"/><path d="M286,290 Q288,230 270,186" stroke-width="7"/></g>
        <g class="palm" style="transform-origin:142px 172px" fill="#1f5a48"><path d="M142,172 Q112,146 84,164 Q112,162 142,172Z"/><path d="M142,172 Q124,138 100,130 Q120,150 142,172Z"/><path d="M142,172 Q146,136 172,126 Q156,150 142,172Z"/><path d="M142,172 Q172,148 196,166 Q168,164 142,172Z"/><path d="M142,172 Q120,176 108,200 Q126,186 142,172Z"/><path d="M142,172 Q164,178 172,202 Q156,190 142,172Z"/></g>
        <g class="palm" style="transform-origin:270px 186px" fill="#256650"><path d="M270,186 Q244,164 222,180 Q246,178 270,186Z"/><path d="M270,186 Q256,156 236,152 Q254,166 270,186Z"/><path d="M270,186 Q276,156 298,150 Q284,168 270,186Z"/><path d="M270,186 Q298,168 316,184 Q294,182 270,186Z"/><path d="M270,186 Q290,192 296,214 Q282,202 270,186Z"/></g>
        ${shelves(lvl, "#b58850", "#4c3219")}
        <rect y="296" width="400" height="124" fill="var(--c-wood-dark)"/>
        ${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 30 - 6}" y="292" width="27" height="130" rx="13" fill="${i % 2 ? "#a67c46" : "#98703d"}"/><rect x="${i * 30 - 4}" y="${330 + (i % 3) * 14}" width="23" height="4" rx="2" fill="#6f4e28" opacity=".6"/>`).join("")}
        <g fill="#8d6a38">${Array.from({ length: 17 }, (_, i) => `<path d="M${i * 26 - 14},0 L${i * 26 + 18},0 L${i * 26 + 12},${88 + (i % 3) * 10} Q${i * 26 + 2},${100 + (i % 3) * 10} ${i * 26 - 8},${86 + (i % 3) * 10}Z" fill="${["#8d6a38", "#a17c45", "#7a5a2e"][i % 3]}"/>`).join("")}</g>
        <path d="M0,70 Q100,104 200,78 Q300,104 400,70" stroke="#4c3219" stroke-width="2" fill="none"/>
        ${[40, 95, 150, 250, 305, 360].map((x, i) => `<ellipse class="lamp-glow" style="animation-delay:${i * 0.4}s" cx="${x}" cy="${[96, 103, 100, 100, 103, 96][i]}" rx="8" ry="9.5" fill="${["#f2994a", "#f3d06b", "#d95745"][i % 3]}"/>`).join("")}
        ${sign(lvl, 74, { board: "#d9a864", edge: "#8a5e2c", text: "#4a2d14", rope: "#4c3219", tilt: -2 })}`,

    // --- Tokio ---
    tokyo: (lvl) => `
        <defs><linearGradient id="tk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17122f"/><stop offset="1" stop-color="#5a3a7c"/></linearGradient></defs>
        <rect width="400" height="420" fill="url(#tk-sky)"/>
        ${stars([[30, 40, 1.4], [84, 22, 1.1], [140, 52, 1.3], [230, 30, 1.2], [300, 54, 1.4], [366, 24, 1.1], [190, 90, 1], [330, 104, 1.1], [60, 100, 1.2]])}
        <circle cx="286" cy="128" r="24" fill="#f4e3ea" opacity=".9"/><circle cx="296" cy="122" r="20" fill="#3a2a5e" opacity=".35"/>
        <g fill="#2f2656"><rect x="-6" y="170" width="54" height="140" rx="5"/><rect x="60" y="146" width="44" height="170" rx="5"/><rect x="226" y="176" width="52" height="140" rx="5"/><rect x="316" y="150" width="46" height="170" rx="5"/><rect x="368" y="184" width="40" height="130" rx="5"/></g>
        <g opacity=".6">${windows(4, 180, 4, 9, 11, 11, "#f1c27a", 4)}${windows(66, 156, 3, 11, 12, 11, "#8fd3dc", 3)}${windows(232, 186, 4, 8, 11, 11, "#f1c27a", 3)}${windows(322, 160, 3, 11, 13, 11, "#e58aae", 4)}</g>
        <path d="M168,306 L184,172 L188,172 L190,120 L192,172 L196,172 L212,306 L203,306 Q190,250 177,306Z" fill="#d1546f"/><rect x="178" y="212" width="24" height="6" rx="3" fill="#f2dbe2"/><rect x="183" y="178" width="14" height="5" rx="2.5" fill="#f2dbe2"/>
        <g fill="#211a40"><rect x="26" y="222" width="52" height="100" rx="5"/><rect x="104" y="206" width="54" height="110" rx="5"/><rect x="214" y="220" width="60" height="100" rx="5"/><rect x="288" y="212" width="48" height="110" rx="5"/></g>
        <g opacity=".75">${windows(110, 216, 4, 7, 12, 12, "#f3cf8a", 3)}${windows(220, 230, 4, 6, 13, 12, "#8fd3dc", 4)}</g>
        ${shelves(lvl, "#4a4378", "#0e0b1c")}
        <rect y="300" width="400" height="120" fill="var(--c-trim)"/><rect y="292" width="400" height="10" rx="5" fill="#4a4378"/>
        <g fill="var(--c-wood-dark)" opacity=".6">${[10, 110, 210, 310].map(x => `<rect x="${x}" y="314" width="82" height="92" rx="10"/>`).join("")}</g>
        <path d="M0,22 Q200,58 400,22" stroke="#0e0b1c" stroke-width="2" fill="none"/>
        ${[44, 118, 282, 356].map((x, i) => { const y = [31, 41, 41, 31][i]; return `<path d="M${x},${y} v14" stroke="#0e0b1c" stroke-width="2"/><ellipse class="lamp-glow" style="animation-delay:${i * 0.5}s" cx="${x}" cy="${y + 34}" rx="18" ry="21" fill="${i % 2 ? "#e9dfe8" : "#e2557c"}"/><g stroke="#0e0b1c" stroke-opacity=".18" stroke-width="2" fill="none"><path d="M${x - 16},${y + 26} Q${x},${y + 31} ${x + 16},${y + 26} M${x - 17},${y + 36} Q${x},${y + 41} ${x + 17},${y + 36}"/></g><rect x="${x - 8}" y="${y + 11}" width="16" height="5" rx="2" fill="#0e0b1c"/><rect x="${x - 8}" y="${y + 53}" width="16" height="5" rx="2" fill="#0e0b1c"/>`; }).join("")}
        ${sign(lvl, 72, { board: "#17122f", edge: "#3aa9b8", text: "#bdeef2", rope: "#0e0b1c", cls: "neon" })}`,

    // --- Kraków ---
    krakow: (lvl) => {
        let bricks = "";
        for (let r = 0; r < 17; r++) for (let k = 0; k < 10; k++) {
            const shade = (r * 7 + k * 11) % 5;
            if (shade < 3) bricks += `<rect x="${k * 44 - (r % 2 ? 22 : 0)}" y="${r * 18}" width="40" height="14" rx="4" fill="${["#8f5145", "#7c4339", "#96594a"][shade]}"/>`;
        }
        return `
        <defs><linearGradient id="kr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#233454"/><stop offset="1" stop-color="#5c6f92"/></linearGradient></defs>
        <rect width="400" height="420" fill="var(--c-wall)"/>
        ${bricks}
        <path d="M118,280 L118,206 Q118,142 200,132 Q282,142 282,206 L282,280Z" fill="#d8bf98"/>
        <clipPath id="kr-w"><path d="M129,272 L129,208 Q129,152 200,143 Q271,152 271,208 L271,272Z"/></clipPath>
        <g clip-path="url(#kr-w)">
            <rect x="124" y="136" width="152" height="140" fill="url(#kr-sky)"/>
            ${stars([[146, 190, 1.2], [160, 172, 1], [236, 168, 1.2], [256, 196, 1], [222, 184, 0.9]], 0.8)}
            <path d="M246,176 a12,12 0 1 0 8,20 a10,10 0 1 1 -8,-20Z" fill="#f3e6bd"/>
            <g fill="#1c2740">
                <path d="M172,276 L172,196 L170,194 L176,184 L178,170 L181,158 L184,170 L186,184 L192,194 L190,196 L190,276Z"/>
                <path d="M170,190 l2,-9 l2,9Z M188,190 l2,-9 l2,9Z"/>
                <path d="M206,276 L206,210 Q206,202 210,200 Q208,192 216,188 L217,180 L218,188 Q226,192 224,200 Q228,202 228,210 L228,276Z"/>
                <path d="M184,276 L184,232 L199,214 L214,232 L214,276Z"/>
                <path d="M124,276 L124,246 L136,234 L148,246 L148,252 L160,240 L172,252 L172,276Z M228,276 L228,250 L242,238 L256,250 L268,240 L280,250 L280,276Z"/>
            </g>
            <g fill="#f0b95a"><rect x="178.5" y="202" width="5" height="9" rx="2.5"/><rect x="178.5" y="220" width="5" height="9" rx="2.5"/><rect x="214.5" y="216" width="5" height="9" rx="2.5"/><circle cx="199" cy="240" r="4.5"/><rect x="133" y="252" width="5" height="6" rx="1"/><rect x="154" y="256" width="5" height="6" rx="1"/><rect x="240" y="254" width="5" height="6" rx="1"/></g>
        </g>
        <rect x="110" y="270" width="180" height="12" rx="6" fill="#c9ad83"/>
        ${shelves(lvl, "#6b4430", "#23130f")}
        <rect y="300" width="400" height="120" fill="var(--c-trim)"/><rect y="292" width="400" height="11" rx="5.5" fill="var(--c-wood)"/>
        <g fill="#2f1d1a" opacity=".55">${[-14, 74, 162, 250, 338].map(x => `<ellipse cx="${x + 36}" cy="366" rx="38" ry="46"/>`).join("")}</g>
        <g fill="none" stroke="#8a6a4c" stroke-width="5" opacity=".55">${[22, 110, 198, 286, 374].map(x => `<ellipse cx="${x}" cy="366" rx="38" ry="46"/>`).join("")}</g>
        ${sign(lvl, 76, { board: "#3f2622", edge: "#d9a452", text: "#f5e1b5", rope: "#1e1412", size: 13 })}
        ${[[140, 24], [156, 16], [258, 20]].map(([x, h], n) => `<rect x="${x - 5}" y="${270 - h}" width="10" height="${h}" rx="3" fill="#efe2c4"/><path class="flame" style="transform-origin:${x}px ${270 - h}px;animation-delay:${n * 0.23}s" d="M${x},${254 - h} Q${x + 6},${264 - h} ${x},${270 - h} Q${x - 6},${264 - h} ${x},${254 - h}Z" fill="#f7b545"/><circle class="lamp-glow" cx="${x}" cy="${263 - h}" r="18" fill="#f7b545" fill-opacity=".16"/>`).join("")}`;
    }
};

let uid = 0;
export function sceneSVG(lvl) {
    const n = ++uid;
    const art = SCENES[lvl.id](lvl).replace(/\b(ldn-w|hw-sky|tk-sky|kr-sky|kr-w)\b/g, `$1-${n}`);
    return `<svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMax slice" class="scene-art" aria-hidden="true">${art}</svg>`;
}
