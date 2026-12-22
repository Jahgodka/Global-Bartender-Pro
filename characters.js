// --- Mimika ---
export function setMood(root, mood) {
    if (!root) return;
    root.dataset.mood = mood;
    root.querySelectorAll("[data-show]").forEach(el => {
        el.style.display = el.dataset.show.split(" ").includes(mood) ? "" : "none";
    });
}

const OUT = 'stroke="#222" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';

// --- Klient: części ---
const HAIR = {
    short: (c) => `<path d="M34,54 Q30,24 60,24 Q90,24 86,54 Q78,38 60,40 Q42,38 34,54Z" fill="${c}"/>`,
    neat: (c) => `<path d="M34,52 Q32,22 62,24 Q90,26 86,52 Q80,34 52,36 Q44,40 34,52Z" fill="${c}"/><path d="M52,36 L50,28" stroke="#000" stroke-opacity=".25" stroke-width="2"/>`,
    bun: (c) => `<circle cx="60" cy="22" r="11" fill="${c}" ${OUT}/><path d="M34,56 Q30,26 60,28 Q90,26 86,56 Q78,40 60,42 Q42,40 34,56Z" fill="${c}"/>`,
    long: (c) => `<path d="M30,100 Q24,60 34,40 Q44,22 60,24 Q76,22 86,40 Q96,60 90,100 L82,100 Q86,62 76,46 Q60,38 44,46 Q34,62 38,100Z" fill="${c}"/>`,
    spiky: (c) => `<path d="M34,54 L30,34 L42,40 L44,20 L54,34 L60,16 L66,34 L76,20 L78,40 L90,34 L86,54 Q76,40 60,42 Q44,40 34,54Z" fill="${c}"/>`
};

const HAT_BACK = {
    hood: () => `<path d="M22,118 Q12,26 60,18 Q108,26 98,118Z" fill="#2b2b2b" ${OUT}/>`
};

const HAT = {
    tophat: () => `<rect x="40" y="0" width="40" height="32" rx="2" fill="#111"/><rect x="40" y="22" width="40" height="7" fill="#8b0000"/><rect x="28" y="30" width="64" height="7" rx="3" fill="#111"/>`,
    deerstalker: () => `<path d="M32,46 Q32,16 60,16 Q88,16 88,46Z" fill="#8a6d3b" ${OUT}/><path d="M40,22 L80,42 M80,22 L40,42 M60,16 L60,46" stroke="#5c4524" stroke-width="2"/><path d="M28,46 L92,46 L86,53 L34,53Z" fill="#6f5530" ${OUT}/><circle cx="60" cy="15" r="3" fill="#5c4524"/>`,
    cap: () => `<path d="M33,44 Q33,18 60,18 Q87,18 87,44Z" fill="#c8102e" ${OUT}/><path d="M58,44 L98,44 Q98,51 88,51 L58,51Z" fill="#9e0d24" ${OUT}/><circle cx="60" cy="18" r="3" fill="#fff"/>`,
    captain: () => `<path d="M28,38 Q28,12 60,10 Q92,12 92,38Z" fill="#fafafa" ${OUT}/><rect x="30" y="35" width="60" height="9" rx="3" fill="#111"/><path d="M52,24 L60,18 L68,24 L60,30Z" fill="#f5b942"/>`,
    flower: () => `<g transform="translate(84,40)"><circle cx="0" cy="-7" r="5" fill="#ff6fa8"/><circle cx="7" cy="-2" r="5" fill="#ff6fa8"/><circle cx="4" cy="6" r="5" fill="#ff6fa8"/><circle cx="-4" cy="6" r="5" fill="#ff6fa8"/><circle cx="-7" cy="-2" r="5" fill="#ff6fa8"/><circle r="3.5" fill="#ffd93d"/></g>`,
    headphones: () => `<path d="M30,64 Q28,12 60,12 Q92,12 90,64" fill="none" stroke="#222" stroke-width="6"/><rect x="22" y="54" width="14" height="22" rx="5" fill="#ff2a85" ${OUT}/><rect x="84" y="54" width="14" height="22" rx="5" fill="#ff2a85" ${OUT}/>`,
    hood: () => ``
};

const ACC_BODY = {
    pearls: () => [40, 48, 56, 64, 72, 80].map((x, i) => `<circle cx="${x}" cy="${110 + (i === 0 || i === 5 ? -2 : i === 1 || i === 4 ? 1 : 3)}" r="3.4" fill="#fdfdfd" stroke="#bbb"/>`).join(""),
    lei: () => [36, 44, 52, 60, 68, 76, 84].map((x, i) => `<circle cx="${x}" cy="${112 + Math.round(Math.sin(i / 6 * Math.PI) * 6)}" r="5" fill="${["#ff6fa8", "#ffd93d", "#ff8c42", "#c56cf0"][i % 4]}"/>`).join(""),
    scarf: () => `<path d="M34,104 Q60,116 86,104 L86,114 Q60,126 34,114Z" fill="#c8102e" ${OUT}/><path d="M46,108 L46,120 M60,111 L60,123 M74,108 L74,120" stroke="#fff" stroke-width="4"/><rect x="66" y="112" width="12" height="30" fill="#c8102e" ${OUT}/>`,
    tie: () => `<path d="M48,104 L60,114 L72,104" fill="#fff" ${OUT}/><path d="M57,112 L63,112 L67,138 L60,146 L53,138Z" fill="#c0392b" ${OUT}/>`
};

const ACC_FACE = {
    monocle: () => `<circle cx="71" cy="62" r="9" fill="rgba(200,230,255,.35)" stroke="#d4a017" stroke-width="2.5"/><path d="M80,64 Q86,84 82,104" stroke="#d4a017" stroke-width="1.5" fill="none"/>`,
    glasses: () => `<rect x="39" y="55" width="18" height="14" rx="4" fill="rgba(255,255,255,.2)" stroke="#333" stroke-width="2.5"/><rect x="63" y="55" width="18" height="14" rx="4" fill="rgba(255,255,255,.2)" stroke="#333" stroke-width="2.5"/><path d="M57,61 L63,61" stroke="#333" stroke-width="2.5"/>`,
    sunglasses: () => `<rect x="37" y="54" width="21" height="14" rx="6" fill="#111"/><rect x="62" y="54" width="21" height="14" rx="6" fill="#111"/><path d="M58,59 L62,59" stroke="#111" stroke-width="3"/><path d="M41,57 L47,57" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`,
    mustache: () => `<path d="M60,80 Q48,76 42,84 Q52,86 60,82 Q68,86 78,84 Q72,76 60,80Z" fill="#cfcfcf"/>`,
    beard: () => `<path d="M34,74 Q36,112 60,114 Q84,112 86,74 Q80,92 60,92 Q40,92 34,74Z" fill="#efefef" ${OUT}/>`,
    pipe: () => `<path d="M66,88 Q78,92 82,98" stroke="#5a3a1a" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="78" y="94" width="10" height="11" rx="3" fill="#5a3a1a"/>`
};

const FACE_LAYER = new Set(["mustache", "beard", "pipe"]);

// --- Klient ---
export function customerSVG(look) {
    const acc = look.acc || [];
    const eyesHidden = acc.includes("sunglasses");
    const faceAcc = acc.filter(a => ACC_FACE[a] && !FACE_LAYER.has(a)).map(a => ACC_FACE[a]()).join("");
    const lowerFaceAcc = acc.filter(a => FACE_LAYER.has(a)).map(a => ACC_FACE[a]()).join("");
    const bodyAcc = acc.filter(a => ACC_BODY[a]).map(a => ACC_BODY[a]()).join("");

    return `
<svg viewBox="0 0 120 160" class="char-svg" aria-hidden="true">
    ${look.hat && HAT_BACK[look.hat] ? HAT_BACK[look.hat]() : ""}
    <path d="M14,162 L22,116 Q60,100 98,116 L106,162Z" fill="${look.outfit}" ${OUT}/>
    <rect x="52" y="94" width="16" height="14" fill="${look.skin}"/>
    ${bodyAcc}
    ${look.hairStyle === "long" ? HAIR.long(look.hair) : ""}
    <rect class="face" x="34" y="30" width="52" height="70" rx="24" fill="${look.skin}" ${OUT}/>
    ${look.hairStyle !== "long" ? (HAIR[look.hairStyle] || HAIR.short)(look.hair) : `<path d="M36,50 Q38,28 60,28 Q82,28 84,50 Q74,38 60,40 Q46,38 36,50Z" fill="${look.hair}"/>`}
    <g data-show="happy delight">
        <ellipse cx="42" cy="78" rx="6" ry="3.5" fill="#ff7b7b" opacity=".45"/>
        <ellipse cx="78" cy="78" rx="6" ry="3.5" fill="#ff7b7b" opacity=".45"/>
    </g>
    ${eyesHidden ? "" : `<g class="eyes">
        <circle cx="49" cy="62" r="6" fill="#fff" stroke="#222" stroke-width="2"/>
        <circle cx="71" cy="62" r="6" fill="#fff" stroke="#222" stroke-width="2"/>
        <circle cx="49" cy="63" r="2.4" fill="#111"/>
        <circle cx="71" cy="63" r="2.4" fill="#111"/>
    </g>`}
    <g stroke="#222" stroke-width="3" stroke-linecap="round" fill="none">
        <path data-show="neutral" d="M41,50 L56,50 M64,50 L79,50"/>
        <path data-show="happy delight shock" d="M41,48 Q48,43 56,47 M64,47 Q72,43 79,48"/>
        <path data-show="annoyed angry" d="M41,46 L56,52 M64,52 L79,46"/>
        <path data-show="sad disgust" d="M41,52 L56,47 M64,47 L79,52"/>
    </g>
    ${faceAcc}
    ${lowerFaceAcc}
    <g stroke="#222" stroke-width="3" stroke-linecap="round" fill="none">
        <path data-show="neutral" d="M52,86 L68,86"/>
        <path data-show="happy" d="M50,83 Q60,93 70,83"/>
        <path data-show="delight" d="M48,82 Q60,100 72,82Z" fill="#7a1020"/>
        <path data-show="annoyed" d="M51,88 Q60,84 69,88"/>
        <path data-show="angry sad" d="M50,90 Q60,80 70,90"/>
        <ellipse data-show="shock" cx="60" cy="87" rx="5" ry="6" fill="#7a1020"/>
        <path data-show="disgust" d="M48,87 Q52,82 56,87 Q60,92 64,87 Q68,82 72,87"/>
    </g>
    <path data-show="disgust" d="M58,92 Q60,104 62,92" fill="#7ed957" stroke="#3a8f2a" stroke-width="1.5"/>
    ${look.hat && HAT[look.hat] ? HAT[look.hat]() : ""}
</svg>`;
}

// --- Barman ---
export function bartenderSVG() {
    return `
<svg viewBox="0 0 140 190" class="char-svg" aria-hidden="true">
    <path class="vest" d="M25,192 L35,120 Q70,110 105,120 L115,192Z" fill="#8b0000" ${OUT}/>
    <path d="M50,120 L70,165 L90,120Z" fill="#ffffff"/>
    <polygon points="58,122 82,134 82,122 58,134" fill="#111"/>
    <rect class="face" x="44" y="30" width="52" height="85" rx="24" fill="#f2d2bd" stroke="#222" stroke-width="3"/>
    <path class="hair-normal" d="M44,50 Q40,20 70,25 Q100,20 96,50 Q80,35 70,42 Q60,35 44,50Z" fill="#222"/>
    <path class="hair-spiky" d="M44,52 L36,24 L52,36 L54,10 L64,32 L72,6 L78,32 L90,12 L90,38 L104,28 L96,52 Q80,36 70,42 Q60,36 44,52Z" fill="#222"/>
    <g class="eyes">
        <circle cx="58" cy="65" r="7" fill="#fff" stroke="#222" stroke-width="2"/>
        <circle cx="82" cy="65" r="7" fill="#fff" stroke="#222" stroke-width="2"/>
        <circle cx="58" cy="65" r="2.5" fill="#111"/>
        <circle cx="82" cy="65" r="2.5" fill="#111"/>
    </g>
    <g stroke="#222" stroke-width="3.5" stroke-linecap="round" fill="none">
        <path data-show="neutral" d="M49,54 Q57,52 65,54 M75,54 Q83,52 91,54"/>
        <path data-show="happy delight shock" d="M49,50 Q57,44 65,49 M75,49 Q83,44 91,50"/>
        <path data-show="sad" d="M49,55 L65,50 M75,50 L91,55"/>
        <path data-show="angry" d="M49,50 L65,57 M75,57 L91,50"/>
    </g>
    <g class="soot" fill="#222" opacity=".75">
        <ellipse cx="54" cy="82" rx="8" ry="5"/><ellipse cx="86" cy="76" rx="6" ry="4"/><ellipse cx="70" cy="44" rx="9" ry="4"/><circle cx="62" cy="100" r="3"/>
    </g>
    <path d="M70,88 Q50,82 40,94 Q55,98 70,91 Q85,98 100,94 Q90,82 70,88Z" fill="#1a1a1a"/>
    <g stroke="#222" stroke-width="3" stroke-linecap="round" fill="none">
        <path data-show="neutral" d="M60,102 Q70,102 80,102"/>
        <path data-show="happy" d="M58,100 Q70,112 82,100"/>
        <path data-show="delight" d="M56,99 Q70,118 84,99Z" fill="#7a1020"/>
        <path data-show="sad angry" d="M58,106 Q70,95 82,106"/>
        <ellipse data-show="shock" cx="70" cy="103" rx="6" ry="7" fill="#7a1020"/>
    </g>
    <path data-show="shock sad" d="M100,50 Q104,58 100,62 Q96,58 100,50Z" fill="#7fd3ff" stroke="#2a8fc9" stroke-width="1.5"/>
</svg>`;
}
