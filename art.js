let uid = 0;
const nextId = (p) => `${p}${++uid}`;

// --- Butelki ---
const BOTTLES = {
    spirit: {
        body: "M24,28 C24,38 13,42 13,58 L13,96 Q13,106 23,106 L37,106 Q47,106 47,96 L47,58 C47,42 36,38 36,28 L36,16 L24,16Z",
        cap: `<rect x="22" y="6" width="16" height="13" rx="4"/>`,
        label: [16, 66, 28, 24]
    },
    whisky: {
        body: "M24,34 C24,40 10,42 10,54 L10,94 Q10,106 22,106 L38,106 Q50,106 50,94 L50,54 C50,42 36,40 36,34 L36,24 L24,24Z",
        cap: `<circle cx="30" cy="15" r="9"/><rect x="24" y="20" width="12" height="7" rx="2"/>`,
        label: [15, 64, 30, 26]
    },
    wine: {
        body: "M25,34 C25,48 14,52 14,68 L14,97 Q14,106 23,106 L37,106 Q46,106 46,97 L46,68 C46,52 35,48 35,34 L35,14 L25,14Z",
        cap: `<rect x="23.5" y="4" width="13" height="22" rx="4"/>`,
        label: [16, 72, 28, 22]
    },
    juice: {
        body: "M20,28 C20,36 11,40 11,54 C11,62 15,64 15,70 C15,76 11,78 11,86 L11,94 Q11,106 23,106 L37,106 Q49,106 49,94 L49,86 C49,78 45,76 45,70 C45,64 49,62 49,54 C49,40 40,36 40,28Z",
        cap: `<rect x="17" y="17" width="26" height="13" rx="5"/>`,
        label: null
    },
    syrup: {
        body: "M25,30 C25,46 9,56 9,80 C9,97 18,106 30,106 C42,106 51,97 51,80 C51,56 35,46 35,30 L35,22 L25,22Z",
        cap: `<path d="M22,24 Q22,14 27,13 L27,8 Q34,3 41,8 L38,12 L33,11 L33,13 Q38,14 38,24Z"/>`,
        label: [17, 72, 26, 18]
    },
    soda: {
        body: "M25,26 C25,42 16,46 16,60 L16,98 Q16,106 24,106 L36,106 Q44,106 44,98 L44,60 C44,46 35,42 35,26 L35,18 L25,18Z",
        cap: `<path d="M22,20 Q22,11 30,11 Q38,11 38,20 Q30,23 22,20Z"/>`,
        label: [17, 66, 26, 18]
    },
    liqueur: {
        body: "M25,36 C25,42 7,48 7,74 C7,96 17,106 30,106 C43,106 53,96 53,74 C53,48 35,42 35,36 L35,24 L25,24Z",
        cap: `<path d="M23,26 L23,17 Q23,8 30,8 Q37,8 37,17 L37,26 Q30,29 23,26Z"/>`,
        label: [15, 66, 30, 22]
    },
    sake: {
        body: "M22,22 C27,32 24,38 19,46 C12,56 11,66 11,82 C11,99 18,106 30,106 C42,106 49,99 49,82 C49,66 48,56 41,46 C36,38 33,32 38,22 Q30,18 22,22Z",
        cap: `<ellipse cx="30" cy="21" rx="8.5" ry="3.4"/>`,
        label: [18, 62, 24, 26]
    }
};

function bottleInner({ shape, color }) {
    const b = BOTTLES[shape] || BOTTLES.spirit;
    const clip = nextId("bt");
    const label = b.label
        ? `<rect x="${b.label[0]}" y="${b.label[1]}" width="${b.label[2]}" height="${b.label[3]}" rx="5" fill="var(--c-paper)"/>
           <rect x="${b.label[0] + 5}" y="${b.label[1] + b.label[3] / 2 - 4}" width="${b.label[2] - 10}" height="3" rx="1.5" fill="var(--c-ink)" opacity=".55"/>
           <rect x="${b.label[0] + 8}" y="${b.label[1] + b.label[3] / 2 + 2}" width="${b.label[2] - 16}" height="2.4" rx="1.2" fill="var(--c-ink)" opacity=".3"/>`
        : "";
    return `
        <clipPath id="${clip}"><path d="${b.body}"/></clipPath>
        <path d="${b.body}" fill="${color}"/>
        <g clip-path="url(#${clip})">
            ${label}
            <rect x="37" y="0" width="24" height="110" fill="#1a0d08" opacity=".16"/>
            <rect x="0" y="98" width="60" height="12" fill="#1a0d08" opacity=".14"/>
        </g>
        <path d="M18,60 Q17.5,76 18.5,92" stroke="#fff" stroke-width="3.6" stroke-linecap="round" fill="none" opacity=".5"/>
        <g class="cap" fill="var(--c-cap)">${b.cap}</g>`;
}

export function bottleSVG(bottle) {
    return `<svg viewBox="0 0 60 110" class="bottle-art" aria-hidden="true">${bottleInner(bottle)}</svg>`;
}

export function shelfBottle(bottle, x, y, scale) {
    return `<g transform="translate(${x - 30 * scale},${y - 106 * scale}) scale(${scale})">${bottleInner(bottle)}</g>`;
}

export function iceSVG() {
    const cube = (x, y, r) => `
        <g transform="translate(${x},${y}) rotate(${r})">
            <rect x="-13" y="-13" width="26" height="26" rx="7" fill="#dbeef6"/>
            <path d="M-13,3 Q0,9 13,3 L13,6 Q13,13 6,13 L-6,13 Q-13,13 -13,6Z" fill="#a9cbdc"/>
            <path d="M-7,-7 Q-3,-9 2,-8" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>
        </g>`;
    return `<svg viewBox="0 0 60 110" class="bottle-art" aria-hidden="true">${cube(17, 90, -8)}${cube(44, 91, 7)}${cube(31, 65, 14)}</svg>`;
}

// --- Dodatki do szkła ---
const GARNISH = {
    none: () => "",
    lemon: () => citrus("#f2cf3b", "#fbeaa0"),
    lime: () => citrus("#7fae3c", "#d3e7a0"),
    orange: () => citrus("#e98a2b", "#f9c987"),
    apple: () => `<path d="M-11,-2 Q-12,12 0,12 Q12,12 11,-2 Q6,-7 0,-4 Q-6,-7 -11,-2Z" fill="#c8463a"/><path d="M-5,-1 Q-6,8 0,9 Q6,8 5,-1Z" fill="#f6e7c4"/><path d="M0,-4 Q1,-10 5,-11" stroke="#5b3a1f" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    cherry: () => `<path d="M0,4 Q2,-12 12,-16" stroke="#5f7a35" stroke-width="2" fill="none" stroke-linecap="round"/><circle cy="7" r="7" fill="#a81f33"/><circle cx="-2.5" cy="4.5" r="1.8" fill="#fff" opacity=".6"/>`,
    berry: () => `<g fill="#4c2547"><circle cx="-4" cy="4" r="4.6"/><circle cx="4" cy="4" r="4.6"/><circle cx="0" cy="-2" r="4.6"/><circle cx="0" cy="9" r="4.6"/></g><path d="M-6,-7 Q0,-13 6,-7 Q0,-4 -6,-7Z" fill="#6c9148"/>`,
    mint: () => `<g fill="#5b9a52"><path d="M0,8 Q-16,6 -13,-8 Q0,-7 0,8Z"/><path d="M0,8 Q16,6 13,-8 Q0,-7 0,8Z"/><path d="M0,4 Q-8,-8 0,-18 Q8,-8 0,4Z"/></g>`,
    umbrella: () => `<path d="M0,-12 L8,22" stroke="#c79a5e" stroke-width="2.4" stroke-linecap="round"/><path d="M-19,-4 Q-10,-24 4,-22 Q17,-20 19,-8 Q12,-12 7,-6 Q1,-12 -5,-4 Q-12,-10 -19,-4Z" fill="var(--c-accent-2)"/><path d="M-5,-4 Q-6,-16 3,-22 Q9,-16 7,-6 Q1,-12 -5,-4Z" fill="var(--c-paper)"/>`,
    pineapple: () => `<path d="M-12,8 Q0,-18 12,8 Q0,14 -12,8Z" fill="#f0c23d"/><path d="M-12,8 Q0,14 12,8 Q0,18 -12,8Z" fill="#a8762c"/><path d="M-2,-7 Q-10,-14 -8,-20 Q-1,-16 0,-9 Q2,-18 9,-20 Q9,-12 2,-7Z" fill="#5d8f45"/>`,
    blossom: () => `<g fill="#f3b3c8"><circle cy="-6" r="5"/><circle cx="6" cy="-2" r="5"/><circle cx="4" cy="5" r="5"/><circle cx="-4" cy="5" r="5"/><circle cx="-6" cy="-2" r="5"/></g><circle r="3" fill="#d9698c"/>`,
    chili: () => `<path d="M-6,-8 Q8,-6 9,6 Q9,14 15,17 Q0,18 -4,6 Q-6,-1 -6,-8Z" fill="#c42f24"/><path d="M-7,-6 Q-6,-13 0,-14" stroke="#5f7a35" stroke-width="3" fill="none" stroke-linecap="round"/>`
};

function citrus(rind, flesh) {
    const spokes = [0, 60, 120].map(a => `<path d="M-8,0 L8,0" transform="rotate(${a})" stroke="${rind}" stroke-width="1.4"/>`).join("");
    return `<circle r="11" fill="${rind}"/><circle r="8.6" fill="${flesh}"/>${spokes}`;
}

// --- Gotowy drink ---
const GLASSES = {
    highball: { cup: "M22,14 L27,100 Q28,108 36,108 L64,108 Q72,108 73,100 L78,14Z", top: 14, bottom: 108, rim: 76, stem: "" },
    rocks: { cup: "M15,46 L20,98 Q21,108 31,108 L69,108 Q79,108 80,98 L85,46Z", top: 46, bottom: 108, rim: 82, stem: "" },
    coupe: { cup: "M10,28 Q12,66 50,68 Q88,66 90,28Z", top: 28, bottom: 68, rim: 84, stem: `<path d="M47,66 L47,102 Q30,103 28,108 L72,108 Q70,103 53,102 L53,66Z"/>` },
    hurricane: { cup: "M24,8 C20,34 38,42 36,58 C34,72 26,78 32,90 Q36,96 50,96 Q64,96 68,90 C74,78 66,72 64,58 C62,42 80,34 76,8Z", top: 8, bottom: 96, rim: 72, stem: `<path d="M46,94 L46,102 Q32,103 30,108 L70,108 Q68,103 54,102 L54,94Z"/>` },
    shot: { cup: "M32,54 L37,102 Q38,108 44,108 L56,108 Q62,108 63,102 L68,54Z", top: 54, bottom: 108, rim: 66, stem: "" }
};

export function drinkSVG({ glass, garnish, ice }, layers, layered) {
    const g = GLASSES[glass] || GLASSES.highball;
    const clip = nextId("dc");
    const grad = nextId("dg");
    const surface = g.top + (g.bottom - g.top) * 0.16;
    let stops;
    if (layered && layers.length > 1) {
        const total = layers.reduce((a, l) => a + l.weight, 0);
        let acc = 0;
        stops = layers.map(l => {
            const mid = (acc + l.weight / 2) / total;
            acc += l.weight;
            return `<stop offset="${mid.toFixed(2)}" stop-color="${l.color}"/>`;
        }).join("");
    } else {
        stops = `<stop offset="0" stop-color="${layers[0].color}"/>`;
    }
    const cubes = ice
        ? [[40, 10, -12], [58, 16, 10], [47, 29, 22]].map(([x, dy, r]) =>
            `<rect x="-7.5" y="-7.5" width="15" height="15" rx="4.5" fill="#fff" opacity=".45" transform="translate(${x},${surface + dy}) rotate(${r})"/>`).join("")
        : "";
    return `
<svg viewBox="-6 ${g.top - 28} 116 ${140 - g.top}" class="drink-art" aria-hidden="true">
    <defs>
        <clipPath id="${clip}"><path d="${g.cup}"/></clipPath>
        <linearGradient id="${grad}" x1="0" y1="1" x2="0" y2="0">${stops}</linearGradient>
    </defs>
    <g fill="#cfdde0" opacity=".9">${g.stem}</g>
    <path d="${g.cup}" fill="#dfe9ea" opacity=".45"/>
    <g clip-path="url(#${clip})">
        <rect x="0" y="${surface}" width="110" height="${g.bottom - surface}" fill="url(#${grad})"/>
        <rect x="0" y="${surface}" width="110" height="3" fill="#fff" opacity=".35"/>
        ${cubes}
        <rect x="62" y="0" width="60" height="110" fill="#1a0d08" opacity=".08"/>
    </g>
    <path d="M${100 - g.rim + 10},${surface + 6} L${100 - g.rim + 11.5},${Math.min(g.bottom - 16, surface + 34)}" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".55"/>
    <path d="${g.cup}" fill="none" stroke="#fff" stroke-width="2" opacity=".75"/>
    <g transform="translate(${g.rim},${g.top + 1})">${(GARNISH[garnish] || GARNISH.none)()}</g>
</svg>`;
}
