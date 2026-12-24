// --- Mimika ---
export function setMood(root, mood) {
    if (!root) return;
    root.dataset.mood = mood;
    root.querySelectorAll("[data-show]").forEach(el => {
        el.style.display = el.dataset.show.split(" ").includes(mood) ? "" : "none";
    });
}

const shade = (d, o = 0.12) => `<path d="${d}" fill="#2a0f08" opacity="${o}"/>`;
const shine = (d, o = 0.22) => `<path d="${d}" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity="${o}"/>`;

// --- Włosy ---
const HAIR_BACK = {
    long: (c) => `<path d="M100,24 C52,24 42,64 44,104 C45,136 34,158 42,186 C62,196 80,186 88,172 L112,172 C120,186 138,196 158,186 C166,158 155,136 156,104 C158,64 148,24 100,24Z" fill="${c}"/>`,
    bun: (c) => `<circle cx="100" cy="20" r="19" fill="${c}"/>${shade("M106,3 Q124,12 117,31 Q110,38 102,38 Q114,24 106,3Z")}`,
    pony: (c) => `<path d="M136,40 C176,38 182,86 166,122 C160,134 148,128 150,116 C154,92 150,74 132,66Z" fill="${c}"/>`
};

const FRINGE = "M53,94 C44,48 66,22 102,22 C138,22 156,50 147,94 C146,80 140,68 128,60 C110,66 88,64 72,56 C62,66 56,78 53,94Z";
const HAIR = {
    short: (c) => `<path d="${FRINGE}" fill="${c}"/>${shine("M74,38 Q86,30 102,30")}`,
    neat: (c) => `<path d="M53,92 C44,46 68,20 108,22 C142,24 156,52 147,92 C145,78 140,68 133,60 C112,64 90,58 78,46 C72,60 60,70 53,92Z" fill="${c}"/>${shine("M92,34 Q108,29 122,36")}`,
    long: (c) => `<path d="M52,96 C44,48 66,24 100,24 C134,24 156,48 148,96 C146,76 132,62 108,46 C96,64 62,70 52,96Z" fill="${c}"/>${shine("M70,42 Q80,33 94,31")}`,
    bun: (c) => `<path d="M53,92 C44,50 66,28 100,28 C134,28 156,50 147,92 C143,72 126,60 100,50 C74,60 57,72 53,92Z" fill="${c}"/>${shine("M72,46 Q82,37 94,35")}`,
    pony: (c) => `<path d="M53,94 C44,48 66,24 102,24 C138,24 156,50 147,94 C146,78 138,64 122,56 C108,70 70,64 53,94Z" fill="${c}"/>${shine("M72,42 Q84,32 100,31")}`,
    spiky: (c) => `<path d="M53,94 C43,76 44,58 52,50 C48,38 58,28 68,31 C70,18 86,14 93,22 C101,9 117,13 119,23 C130,17 142,25 141,36 C152,40 156,52 149,62 C152,74 149,86 147,94 C145,80 140,72 133,66 C126,74 117,70 113,62 C106,72 95,71 91,62 C85,71 75,70 71,63 C61,70 56,82 53,94Z" fill="${c}"/>${shine("M78,34 Q88,28 98,30")}`,
    curly: (c) => `<g fill="${c}"><circle cx="58" cy="70" r="14"/><circle cx="62" cy="48" r="17"/><circle cx="82" cy="34" r="18"/><circle cx="106" cy="30" r="18"/><circle cx="128" cy="40" r="18"/><circle cx="142" cy="58" r="15"/><circle cx="145" cy="76" r="11"/></g>${shine("M78,28 Q86,22 96,23")}`,
    bald: (c) => `<path d="M53,104 C46,90 48,74 56,68 C60,78 58,92 57,104Z" fill="${c}"/><path d="M147,104 C154,90 152,74 144,68 C140,78 142,92 143,104Z" fill="${c}"/>${shine("M84,50 Q92,45 102,46", 0.4)}`,
    none: () => ""
};

// --- Nakrycia głowy ---
const HAT_BACK = {
    hood: (o) => `<path d="M100,8 C40,8 34,70 38,120 C40,150 52,176 70,182 L130,182 C148,176 160,150 162,120 C166,70 160,8 100,8Z" fill="${o}"/>${shade("M100,18 C52,18 46,72 50,118 C53,150 70,168 100,168 C130,168 147,150 150,118 C154,72 148,18 100,18Z", 0.35)}`
};

const HAT = {
    tophat: () => `<path d="M64,46 C66,24 62,4 62,-10 Q100,-20 138,-10 C138,4 134,24 136,46Z" fill="#2b2a2d"/><path d="M64,34 Q100,44 136,34 L136,48 L64,48Z" fill="var(--c-accent-2)"/><path d="M40,48 Q38,40 52,42 Q100,54 148,42 Q162,40 160,48 Q150,62 100,62 Q50,62 40,48Z" fill="#232225"/>${shine("M74,-4 Q75,12 76,26", 0.14)}`,
    deerstalker: () => `<path d="M50,62 C46,24 72,8 100,8 C128,8 154,24 150,62 Q100,48 50,62Z" fill="#93754a"/><g stroke="#6d5431" stroke-width="2.6" fill="none" opacity=".8"><path d="M64,26 Q100,40 136,26"/><path d="M53,46 Q100,62 147,46"/><path d="M80,12 Q76,34 78,54"/><path d="M120,12 Q124,34 122,54"/></g><path d="M44,64 Q50,50 100,50 Q150,50 156,64 Q150,76 134,69 Q100,60 66,69 Q50,76 44,64Z" fill="#7b6039"/><path d="M100,10 Q86,-4 82,5 Q84,14 100,12 Q116,14 118,5 Q114,-4 100,10Z" fill="#6d5431"/>`,
    cap: () => `<path d="M52,60 C48,24 72,10 100,10 C130,10 152,26 148,60 Q100,46 52,60Z" fill="var(--c-accent-2)"/>${shade("M116,13 C140,20 152,34 148,60 Q138,56 126,54 Q132,30 116,13Z")}<path d="M48,60 Q60,48 104,49 Q160,50 172,66 Q172,74 160,72 Q120,60 60,68 Q46,70 48,60Z" fill="var(--c-accent-2)"/>${shade("M48,60 Q60,48 104,49 Q160,50 172,66 Q172,74 160,72 Q120,60 60,68 Q46,70 48,60Z", 0.25)}<circle cx="100" cy="11" r="4.5" fill="var(--c-paper)"/>`,
    captain: () => `<path d="M44,40 C36,16 64,0 100,0 C136,0 164,16 156,40 Q150,54 142,54 L58,54 Q50,54 44,40Z" fill="#f4efe3"/>${shade("M120,3 C150,10 162,24 156,40 Q150,54 142,54 L126,54 Q142,30 120,3Z", 0.08)}<path d="M56,48 Q100,40 144,48 L146,62 Q100,52 54,62Z" fill="#26344f"/><path d="M58,62 Q100,50 142,62 Q138,76 100,72 Q62,76 58,62Z" fill="#1b2539"/><circle cx="100" cy="36" r="8" fill="var(--c-accent)"/><path d="M100,30 L100,42 M95,38 Q100,44 105,38" stroke="#26344f" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    flower: () => `<g transform="translate(142,62)"><g fill="#e8617f"><ellipse cy="-11" rx="8" ry="10"/><ellipse cy="-11" rx="8" ry="10" transform="rotate(72)"/><ellipse cy="-11" rx="8" ry="10" transform="rotate(144)"/><ellipse cy="-11" rx="8" ry="10" transform="rotate(216)"/><ellipse cy="-11" rx="8" ry="10" transform="rotate(288)"/></g><circle r="5" fill="#f4c04a"/></g>`,
    headphones: () => `<path d="M48,98 C36,36 66,10 100,10 C134,10 164,36 152,98" fill="none" stroke="#2c2646" stroke-width="10" stroke-linecap="round"/><rect x="36" y="80" width="21" height="40" rx="10" fill="var(--c-accent)"/><rect x="143" y="80" width="21" height="40" rx="10" fill="var(--c-accent)"/>`,
    hood: () => "",
    goral: () => `<ellipse cx="100" cy="54" rx="66" ry="12" fill="#23211f"/><path d="M60,52 C58,20 74,6 100,6 C126,6 142,20 140,52 Q100,62 60,52Z" fill="#2c2a27"/><path d="M60,42 Q100,54 140,42 L140,52 Q100,62 60,52Z" fill="var(--c-accent-2)"/><g fill="#f3ead6"><circle cx="70" cy="49" r="3"/><circle cx="85" cy="52" r="3"/><circle cx="100" cy="53" r="3"/><circle cx="115" cy="52" r="3"/><circle cx="130" cy="49" r="3"/></g><path d="M134,44 C146,24 160,10 172,2 C170,22 156,40 138,50Z" fill="#efe7d6"/><path d="M138,46 Q154,26 168,8" stroke="#a89f8c" stroke-width="1.6" fill="none"/>`,
    kerchief: () => `<path d="M100,14 C52,14 40,56 46,104 C48,128 62,146 80,156 C62,136 57,112 58,92 C62,66 80,54 100,54 C120,54 138,66 142,92 C143,112 138,136 120,156 C138,146 152,128 154,104 C160,56 148,14 100,14Z" fill="var(--c-accent-2)"/><g fill="var(--c-paper)" opacity=".9"><circle cx="72" cy="42" r="4"/><circle cx="100" cy="32" r="4"/><circle cx="128" cy="42" r="4"/><circle cx="54" cy="74" r="4"/><circle cx="146" cy="74" r="4"/><circle cx="55" cy="108" r="4"/><circle cx="145" cy="108" r="4"/></g><path d="M100,158 Q78,148 74,164 Q80,178 100,164 Q120,178 126,164 Q122,148 100,158Z" fill="var(--c-accent-2)"/>${shade("M100,158 Q78,148 74,164 Q80,178 100,164 Q120,178 126,164 Q122,148 100,158Z", 0.18)}`,
    beanie: () => `<path d="M52,64 C46,20 74,6 100,6 C126,6 154,20 148,64Z" fill="var(--c-accent-3)"/><path d="M47,58 Q100,40 153,58 Q157,74 149,76 Q100,58 51,76 Q43,74 47,58Z" fill="var(--c-accent-3)"/>${shade("M47,58 Q100,40 153,58 Q157,74 149,76 Q100,58 51,76 Q43,74 47,58Z", 0.2)}<circle cx="100" cy="4" r="11" fill="var(--c-paper)"/>`,
    horns: () => `<path d="M62,46 C50,36 44,20 48,4 C62,10 76,24 80,38Z" fill="#ead9ae"/><path d="M138,46 C150,36 156,20 152,4 C138,10 124,24 120,38Z" fill="#ead9ae"/><g fill="#d98a3a"><path d="M88,38 Q92,16 100,12 Q108,16 112,38Z"/></g>`
};

// --- Ubrania ---
const BODY = "M12,250 C10,204 34,182 76,170 Q100,182 124,170 C166,182 190,204 188,250Z";
const TOP = {
    suit: (c, look) => `<path d="${BODY}" fill="${c}"/><path d="M78,169 Q100,184 122,169 L116,250 L84,250Z" fill="#f4efe3"/>${look.tie ? `<path d="M93,184 Q100,180 107,184 L105,194 L111,236 L100,250 L89,236 L95,194Z" fill="var(--c-accent-2)"/>` : ""}<path d="M76,170 C68,176 62,184 64,192 L90,250 L62,250 L50,186Z" fill="${c}"/><path d="M124,170 C132,176 138,184 136,192 L110,250 L138,250 L150,186Z" fill="${c}"/>${shade("M76,170 C68,176 62,184 64,192 L90,250 L80,250 L56,196 Q58,180 76,170Z", 0.25)}${shade("M124,170 C132,176 138,184 136,192 L110,250 L120,250 L144,196 Q142,180 124,170Z", 0.25)}`,
    tee: (c) => `<path d="${BODY}" fill="${c}"/>${shade("M76,170 Q100,200 124,170 L130,172 Q100,212 70,172Z", 0.2)}`,
    dress: (c, look) => `<path d="M12,250 C10,204 34,182 76,170 Q100,182 124,170 C166,182 190,204 188,250Z" fill="${look.skin}" class="skin"/><path d="M22,250 C24,220 40,200 60,196 Q100,226 140,196 C160,200 176,220 178,250Z" fill="${c}"/>`,
    hawaiian: (c) => `<path d="${BODY}" fill="${c}"/><g fill="var(--c-paper)" opacity=".8"><path d="M40,214 q8,-14 16,0 q-8,10 -16,0Z"/><path d="M144,214 q8,-14 16,0 q-8,10 -16,0Z"/><path d="M58,238 q8,-14 16,0 q-8,10 -16,0Z"/><path d="M126,238 q8,-14 16,0 q-8,10 -16,0Z"/></g><path d="M74,170 Q86,190 100,206 Q114,190 126,170 L138,180 Q124,200 100,216 Q76,200 62,180Z" fill="${c}"/>${shade("M74,170 Q86,190 100,206 Q114,190 126,170 L138,180 Q124,200 100,216 Q76,200 62,180Z", 0.18)}`,
    hoodie: (c) => `<path d="${BODY}" fill="${c}"/>${shade("M64,176 Q100,214 136,176 Q142,190 132,200 Q100,222 68,200 Q58,190 64,176Z", 0.25)}<path d="M86,204 L84,234 M114,204 L116,234" stroke="var(--c-paper)" stroke-width="4" stroke-linecap="round"/>`,
    coat: (c) => `<path d="${BODY}" fill="${c}"/>${shade("M74,170 Q60,186 66,204 L98,220 L98,250 L102,250 L102,220 L134,204 Q140,186 126,170 Q112,190 100,196 Q88,190 74,170Z", 0.22)}<g fill="var(--c-accent)"><circle cx="112" cy="234" r="4"/><circle cx="88" cy="234" r="4"/></g>`,
    vest: (c) => `<path d="${BODY}" fill="#f4efe3"/><path d="M50,184 C40,200 40,226 42,250 L98,250 L98,222 L74,174Z" fill="${c}"/><path d="M150,184 C160,200 160,226 158,250 L102,250 L102,222 L126,174Z" fill="${c}"/>${shade("M150,184 C160,200 160,226 158,250 L138,250 Q146,214 136,178Z", 0.18)}<g fill="var(--c-accent)"><circle cx="93" cy="236" r="3.4"/></g>`
};

const ACC_BODY = {
    pearls: () => [-32, -21, -10, 0, 10, 21, 32].map(x => `<circle cx="${100 + x}" cy="${190 - (x * x) / 68}" r="5.4" fill="#fbf6ea"/><circle cx="${98.6 + x}" cy="${188.6 - (x * x) / 68}" r="1.6" fill="#fff"/>`).join(""),
    lei: () => [-40, -30, -20, -10, 0, 10, 20, 30, 40].map((x, i) => `<circle cx="${100 + x}" cy="${206 - (x * x) / 46}" r="8" fill="${["#e8617f", "#f4c04a", "#f3ead6"][i % 3]}"/>`).join(""),
    scarf: () => `<path d="M60,164 Q100,188 140,164 Q148,178 142,188 Q100,212 58,188 Q52,178 60,164Z" fill="var(--c-accent-2)"/><path d="M112,194 L134,188 L142,244 Q130,250 118,246Z" fill="var(--c-accent-2)"/><g stroke="var(--c-paper)" stroke-width="7" stroke-linecap="round"><path d="M76,178 L74,190 M98,184 L98,198 M121,179 L124,191 M121,218 L138,215 M122,234 L141,231"/></g>`,
    bowtie: () => `<path d="M100,186 Q80,170 74,178 Q71,190 76,200 Q84,202 100,190 Q116,202 124,200 Q129,190 126,178 Q120,170 100,186Z" fill="#2b2320"/><rect x="94" y="181" width="12" height="13" rx="5" fill="#453831"/>`,
    parzenica: () => `<g fill="none" stroke="var(--c-accent-2)" stroke-width="4" stroke-linecap="round"><path d="M50,206 q10,-12 18,0 q-8,14 -18,0Z"/><path d="M150,206 q-10,-12 -18,0 q8,14 18,0Z"/></g>`,
    belly: () => `<path d="M58,250 C58,214 76,196 100,196 C124,196 142,214 142,250Z" fill="#e6d59a"/><path d="M62,226 Q100,238 138,226 M60,244 Q100,254 140,244" stroke="#b79f5c" stroke-width="3" fill="none"/>`
};

// --- Dodatki na twarz ---
const ACC_FACE = {
    monocle: () => `<circle cx="121" cy="98" r="15" fill="#fff" opacity=".18"/><circle cx="121" cy="98" r="15" fill="none" stroke="#c9a45c" stroke-width="3.4"/><path d="M135,104 Q146,132 138,168" stroke="#c9a45c" stroke-width="2" fill="none"/>`,
    glasses: () => `<g fill="#fff" fill-opacity=".16" stroke="#3b3230" stroke-width="3.4"><rect x="64" y="84" width="31" height="27" rx="12"/><rect x="105" y="84" width="31" height="27" rx="12"/></g><path d="M95,95 Q100,91 105,95" stroke="#3b3230" stroke-width="3.4" fill="none"/>`,
    sunglasses: () => `<path d="M60,86 Q78,81 97,87 L103,87 Q122,81 140,86 Q142,113 122,113 Q106,113 103,96 Q100,92 97,96 Q94,113 78,113 Q58,113 60,86Z" fill="#262229"/><path d="M68,92 Q74,89 81,90 M111,92 Q117,89 124,90" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".45" fill="none"/>`
};

const FACE_LOWER = {
    mustache: (c) => `<path d="M100,122 C92,114 76,116 70,130 C82,135 94,132 100,127 C106,132 118,135 130,130 C124,116 108,114 100,122Z" fill="${c}"/>`,
    handlebar: (c) => `<path d="M100,121 C90,112 74,116 66,126 C62,131 55,129 54,122 C48,134 62,142 76,137 C88,134 96,130 100,126 C104,130 112,134 124,137 C138,142 152,134 146,122 C145,129 138,131 134,126 C126,116 110,112 100,121Z" fill="${c}"/>`,
    beard: (c) => `<path d="M54,100 C54,150 72,174 100,174 C128,174 146,150 146,100 C142,120 130,124 118,119 C108,114 92,114 82,119 C70,124 58,120 54,100Z" fill="${c}"/>${shade("M146,100 C146,150 128,174 100,174 C126,162 136,140 138,116 Q144,110 146,100Z", 0.1)}`,
    pipe: () => `<path d="M112,136 Q132,142 140,150" stroke="#5a3a24" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M133,144 L155,144 Q157,166 144,166 Q132,166 133,144Z" fill="#6d4529"/>`,
    lips: () => `<path d="M90,136 Q95,131 100,134 Q105,131 110,136 Q100,141 90,136Z" fill="#b8484e" data-show="neutral"/>`,
    snout: () => `<g fill="#2f4a2c"><ellipse cx="91" cy="113" rx="3.4" ry="4.2"/><ellipse cx="109" cy="113" rx="3.4" ry="4.2"/></g>`
};

const HEAD = {
    human: "M56,88 C54,52 74,34 100,34 C126,34 146,52 144,88 C143,126 124,154 100,154 C76,154 57,126 56,88Z",
    round: "M52,92 C50,54 72,34 100,34 C128,34 150,54 148,92 C148,130 128,156 100,156 C72,156 52,130 52,92Z",
    dragon: "M58,82 C56,50 76,32 100,32 C124,32 144,50 142,82 C141,94 150,104 150,122 C150,146 128,158 100,158 C72,158 50,146 50,122 C50,104 59,94 58,82Z"
};

// --- Twarz ---
function eyes(look) {
    const eye = (x) => `
        <ellipse cx="${x}" cy="98" rx="9.6" ry="9" fill="#fdf8ef"/>
        <circle cx="${x}" cy="99" r="5.6" fill="${look.eye || "#5b3a24"}"/>
        <circle cx="${x}" cy="99" r="2.9" fill="#1b120e"/>
        <circle cx="${x + 2}" cy="96.6" r="1.8" fill="#fff"/>
        <path d="M${x - 10.5},96 Q${x},84.5 ${x + 10.5},96" stroke="#3a241b" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        ${look.lashes ? `<path d="M${x - 10},95 L${x - 14},91 M${x + 10},95 L${x + 14},91" stroke="#3a241b" stroke-width="2.4" stroke-linecap="round"/>` : ""}`;
    return `<g class="eyes">${eye(79)}${eye(121)}</g>`;
}

function brows(color) {
    return `<g stroke="${color}" stroke-width="5" stroke-linecap="round" fill="none">
        <path data-show="neutral" d="M69,80 Q78,75 89,78 M111,78 Q122,75 131,80"/>
        <path data-show="happy delight shock" d="M68,76 Q77,67 89,72 M111,72 Q123,67 132,76"/>
        <path data-show="annoyed" d="M69,77 Q80,77 90,82 M110,78 Q121,72 132,76"/>
        <path data-show="angry" d="M68,74 Q80,77 91,85 M109,85 Q120,77 132,74"/>
        <path data-show="sad disgust" d="M68,82 Q78,75 88,73 M112,73 Q122,75 132,82"/>
    </g>`;
}

function mouth() {
    const open = "#6d1f26";
    return `
    <g stroke="#6b2a22" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path data-show="neutral" d="M90,136 Q100,139 110,136"/>
        <path data-show="happy" d="M84,132 Q100,147 116,132"/>
        <path data-show="annoyed" d="M89,139 Q99,133 111,137"/>
        <path data-show="sad" d="M88,141 Q100,131 112,141"/>
        <path data-show="disgust" d="M84,137 Q90,131 96,137 Q102,143 108,137 Q112,133 117,137"/>
    </g>
    <g data-show="delight"><path d="M80,130 Q100,126 120,130 Q118,152 100,152 Q82,152 80,130Z" fill="${open}"/><path d="M83,130 Q100,127 117,130 L116,136 Q100,133 84,136Z" fill="#fdf8ef"/><path d="M90,148 Q100,140 110,148 Q105,152 100,152 Q95,152 90,148Z" fill="#d9666a"/></g>
    <g data-show="angry"><path d="M85,143 Q86,130 100,130 Q114,130 115,143 Q100,138 85,143Z" fill="${open}"/><path d="M89,133 Q100,129 111,133 L112,137 Q100,134 88,137Z" fill="#fdf8ef"/></g>
    <ellipse data-show="shock" cx="100" cy="138" rx="8" ry="10" fill="${open}"/>
    <path data-show="disgust" d="M97,139 Q96,154 102,155 Q109,154 107,140Z" fill="#d9666a"/>`;
}

// --- Postać ---
function person(look, extra = {}) {
    const acc = look.acc || [];
    const dragon = look.head === "dragon";
    const pick = (map) => acc.filter(a => map[a]).map(a => map[a](look.facial || look.hair)).join("");
    const brow = look.brow || look.hair;
    const skin = look.skin;

    return `
<svg viewBox="0 -20 200 262" class="char-svg" style="--skin:${skin}" aria-hidden="true">
    ${HAT_BACK[look.hat] ? HAT_BACK[look.hat](look.outfit) : ""}
    ${HAIR_BACK[look.hairStyle] ? HAIR_BACK[look.hairStyle](look.hair) : ""}
    ${(TOP[look.top] || TOP.tee)(look.outfit, look)}
    <path class="skin" d="M80,140 L79,168 Q100,190 121,168 L120,140Z" fill="${skin}"/>
    ${shade("M80,142 L79.5,158 Q102,174 120.5,152 L120,140Z", 0.16)}
    ${pick(ACC_BODY)}
    ${dragon ? `<path d="M56,84 C38,74 28,78 24,92 C36,100 48,100 58,98Z M144,84 C162,74 172,78 176,92 C164,100 152,100 142,98Z" fill="${skin}" class="skin"/>`
        : `<g class="skin" fill="${skin}"><ellipse cx="55" cy="102" rx="9" ry="12"/><ellipse cx="145" cy="102" rx="9" ry="12"/></g>${shade("M50,102 Q55,94 59,102 Q57,110 53,109Z", 0.16)}${shade("M150,102 Q145,94 141,102 Q143,110 147,109Z", 0.16)}`}
    <path class="skin" d="${HEAD[look.head] || HEAD.human}" fill="${skin}"/>
    ${dragon ? "" : shade("M118,37 C138,46 146,64 144,90 C143,126 124,154 100,154 C122,142 134,118 133,88 C132,62 128,48 118,37Z", 0.08)}
    <g data-show="happy delight" fill="#e2574c" opacity=".28"><ellipse cx="68" cy="118" rx="9" ry="6"/><ellipse cx="132" cy="118" rx="9" ry="6"/></g>
    ${acc.includes("sunglasses") ? "" : eyes(look)}
    ${look.wrinkles ? `<path d="M64,110 Q72,115 80,112 M120,112 Q128,115 136,110" stroke="#2a0f08" stroke-width="2" stroke-linecap="round" fill="none" opacity=".2"/>` : ""}
    ${dragon ? "" : `<path d="M99,100 C97,110 92,115 96,119 Q100,122 106,118" stroke="#7a2f1a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".45"/>`}
    ${brows(brow)}
    ${extra.face || ""}
    ${acc.includes("beard") ? FACE_LOWER.beard(look.facial || look.hair) : ""}
    ${mouth()}
    ${acc.filter(a => FACE_LOWER[a] && a !== "beard").map(a => FACE_LOWER[a](look.facial || look.hair)).join("")}
    ${extra.hair || (HAIR[look.hairStyle] || HAIR.short)(look.hair)}
    ${pick(ACC_FACE)}
    ${HAT[look.hat] ? HAT[look.hat]() : ""}
    ${extra.front || ""}
</svg>`;
}

export function customerSVG(look) {
    return person(look);
}

// --- Barman ---
const SHAKER = `
    <g class="shaker-hold">
        <path d="M20,250 C22,222 44,206 74,206 L82,226 C62,230 54,238 52,250Z" fill="#f4efe3"/>
        <path d="M180,250 C178,222 156,206 126,206 L118,226 C138,230 146,238 148,250Z" fill="#f4efe3"/>
        <path d="M84,190 Q84,178 100,178 Q116,178 116,190 L118,240 Q118,250 100,250 Q82,250 82,240Z" fill="#b9c3c7"/>
        <path d="M86,186 Q88,170 100,168 Q112,170 114,186Z" fill="#d5dde0"/>
        <rect x="94" y="158" width="12" height="13" rx="5" fill="#b9c3c7"/>
        <path d="M90,194 L89,238" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
        <g class="skin" fill="#f0cdb2"><rect x="70" y="204" width="24" height="24" rx="11"/><rect x="106" y="204" width="24" height="24" rx="11"/></g>
    </g>`;

export function bartenderSVG() {
    const hair = "#33241d";
    return person({
        skin: "#f0cdb2", hair, hairStyle: "neat", facial: hair,
        acc: ["bowtie", "handlebar"], top: "vest", outfit: "var(--c-accent-2)"
    }, {
        hair: `<g class="hair-normal">${HAIR.neat(hair)}</g><g class="hair-spiky"><path d="M52,96 C44,78 38,58 30,44 Q50,48 56,56 C54,38 52,22 46,8 Q66,20 74,36 C78,18 84,4 92,-10 Q102,8 104,30 C112,14 122,4 134,-4 Q134,16 128,36 C138,26 150,20 164,18 Q154,34 148,50 C156,50 164,52 172,58 Q158,66 150,78 L148,96 C142,76 128,64 100,60 C74,64 58,76 52,96Z" fill="${hair}"/></g>`,
        face: `<g class="soot" fill="#2b211d" opacity=".62"><ellipse cx="74" cy="118" rx="15" ry="9"/><ellipse cx="129" cy="112" rx="12" ry="8"/><ellipse cx="104" cy="68" rx="17" ry="7"/><ellipse cx="112" cy="146" rx="9" ry="5"/></g>`,
        front: `<path data-show="shock sad" d="M150,66 Q160,80 152,87 Q142,82 150,66Z" fill="#8fd0e8"/>${SHAKER}`
    });
}
