// --- Zmiana ---
export const SHIFT_ORDERS = 3;

// --- Bary ---
export const LEVELS = [
    {
        id: "london",
        name: "Londyn (Pub)",
        themeClass: "theme-london",
        neonTitle: "THE CROWN PUB",
        patienceSec: 60,
        unlockScore: 1800,
        customers: [
            { name: "Lord Arthur", look: { skin: "#f2d2bd", hair: "#d9d9d9", hairStyle: "short", hat: "tophat", acc: ["monocle", "mustache"], outfit: "#2c3e50" } },
            { name: "Detektyw Sherlock", look: { skin: "#f0cdb0", hair: "#4a3020", hairStyle: "short", hat: "deerstalker", acc: ["pipe"], outfit: "#7a5c3a" } },
            { name: "Pani Margaret", look: { skin: "#f3d6c6", hair: "#c4c4c4", hairStyle: "bun", acc: ["glasses", "pearls"], outfit: "#8e44ad" } },
            { name: "Kibic Dave", look: { skin: "#e9b99a", hair: "#c0662b", hairStyle: "short", hat: "cap", acc: ["scarf"], outfit: "#c8102e" } }
        ],
        bottles: [
            { id: "gin", name: "London Gin", color: "#a3e4ff", type: "liquid" },
            { id: "tonic", name: "Indian Tonic", color: "#e6f9ff", type: "liquid", fizzy: true },
            { id: "whisky", name: "Scotch Whisky", color: "#d47a1e", type: "liquid" },
            { id: "vermouth", name: "Słodki Wermut", color: "#7a1828", type: "liquid" },
            { id: "lemon", name: "Sok z Cytryny", color: "#f5e642", type: "liquid" },
            { id: "syrup", name: "Syrop Cukrowy", color: "#f7f1d0", type: "liquid" },
            { id: "soda", name: "Woda Sodowa", color: "#d6f5ff", type: "liquid", fizzy: true },
            { id: "ice", name: "Kostki Lodu", color: "#ffffff", type: "extra", icon: "🧊" }
        ],
        recipes: [
            {
                name: "Royal Gin & Tonic",
                hint: "„Coś klasycznego, gorzkawego i orzeźwiającego, proszę.”",
                liquids: { gin: 60, tonic: 100, lemon: 20 },
                needIce: true,
                idealShake: [0, 20]
            },
            {
                name: "Rob Roy",
                hint: "„Mocno, szkocko i z nutą słodyczy. Bez lodu.”",
                liquids: { whisky: 90, vermouth: 45 },
                needIce: false,
                idealShake: [60, 85]
            },
            {
                name: "Whisky Sour",
                hint: "„Kwaśno-słodko, ale z charakterem.”",
                liquids: { whisky: 60, lemon: 30, syrup: 20 },
                needIce: true,
                idealShake: [70, 92]
            },
            {
                name: "Tom Collins",
                hint: "„Długi, musujący i lekko cytrusowy.”",
                liquids: { gin: 50, lemon: 25, syrup: 15, soda: 90 },
                needIce: true,
                idealShake: [30, 50]
            }
        ]
    },
    {
        id: "hawaii",
        name: "Hawaje (Tiki)",
        themeClass: "theme-hawaii",
        neonTitle: "ALOHA TIKI BAR",
        patienceSec: 50,
        unlockScore: 2100,
        customers: [
            { name: "Surfer Kai", look: { skin: "#d9a066", hair: "#f2d16b", hairStyle: "long", acc: ["sunglasses"], outfit: "#ff9f43" } },
            { name: "Turystka Moana", look: { skin: "#b8794a", hair: "#2b1a10", hairStyle: "long", hat: "flower", acc: ["lei"], outfit: "#2ec4b6" } },
            { name: "Kapitan Jack", look: { skin: "#e0b090", hair: "#eeeeee", hairStyle: "short", hat: "captain", acc: ["beard"], outfit: "#1f3a93" } }
        ],
        bottles: [
            { id: "rum", name: "Biały Rum", color: "#f0f7f7", type: "liquid" },
            { id: "curacao", name: "Blue Curaçao", color: "#0077ff", type: "liquid" },
            { id: "pineapple", name: "Sok Ananasowy", color: "#ffd93d", type: "liquid" },
            { id: "coconut", name: "Mleczko Kokos.", color: "#fff8eb", type: "liquid" },
            { id: "grenadine", name: "Grenadyna", color: "#eb1c48", type: "liquid" },
            { id: "lime", name: "Sok z Limonki", color: "#b6e35a", type: "liquid" },
            { id: "orange", name: "Sok Pomarańcz.", color: "#ffa632", type: "liquid" },
            { id: "ice", name: "Kruszony Lód", color: "#ffffff", type: "extra", icon: "🧊" }
        ],
        recipes: [
            {
                name: "Blue Hawaii",
                hint: "„Chcę wypić kawałek oceanu!”",
                liquids: { rum: 50, curacao: 40, pineapple: 90 },
                needIce: true,
                idealShake: [70, 90]
            },
            {
                name: "Piña Colada",
                hint: "„Kremowo, tropikalnie i słodko.”",
                liquids: { rum: 60, pineapple: 90, coconut: 40 },
                needIce: true,
                idealShake: [75, 95]
            },
            {
                name: "Tropical Sunrise",
                hint: "„Zachód słońca w szklance. Tylko nie mieszaj kolorów!”",
                liquids: { rum: 40, orange: 110, grenadine: 15 },
                needIce: true,
                idealShake: [0, 15]
            },
            {
                name: "Hawaiian Daiquiri",
                hint: "„Krótko, kwaśno i owocowo. Bez lodu.”",
                liquids: { rum: 60, lime: 25, pineapple: 30 },
                needIce: false,
                idealShake: [72, 90]
            }
        ]
    },
    {
        id: "tokyo",
        name: "Tokio (Neon)",
        themeClass: "theme-tokyo",
        neonTitle: "CYBER SHIBUYA",
        patienceSec: 42,
        unlockScore: null,
        customers: [
            { name: "Haker Akira", look: { skin: "#f1c9a5", hair: "#111111", hairStyle: "spiky", hat: "hood", acc: ["sunglasses"], outfit: "#2b2b2b" } },
            { name: "DJ Yumi", look: { skin: "#f6d5c0", hair: "#ff6fb5", hairStyle: "long", hat: "headphones", outfit: "#6c5ce7" } },
            { name: "Salaryman Kenji", look: { skin: "#efc7a3", hair: "#151515", hairStyle: "neat", acc: ["glasses", "tie"], outfit: "#34495e" } }
        ],
        bottles: [
            { id: "sake", name: "Junmai Sake", color: "#eef2ff", type: "liquid" },
            { id: "midori", name: "Likier Melonowy", color: "#1aff66", type: "liquid" },
            { id: "yuzu", name: "Sok Yuzu", color: "#ffe600", type: "liquid" },
            { id: "matcha", name: "Syrop Matcha", color: "#3b8c2a", type: "liquid" },
            { id: "soda", name: "Woda Gazowana", color: "#d6f5ff", type: "liquid", fizzy: true },
            { id: "jwhisky", name: "Japońska Whisky", color: "#c8781a", type: "liquid" },
            { id: "plum", name: "Umeshu", color: "#c98a3c", type: "liquid" },
            { id: "lychee", name: "Likier Liczi", color: "#ffd6e0", type: "liquid" },
            { id: "ice", name: "Kulki Lodu", color: "#ffffff", type: "extra", icon: "🧊" }
        ],
        recipes: [
            {
                name: "Cyber Midori Sour",
                hint: "„Neonowo zielony i kwaśny jak mój humor.”",
                liquids: { midori: 60, sake: 40, yuzu: 40 },
                needIce: true,
                idealShake: [72, 90]
            },
            {
                name: "Shibuya Matcha Fizz",
                hint: "„Zielona herbata, ale na imprezę.”",
                liquids: { sake: 50, matcha: 30, yuzu: 15, soda: 80 },
                needIce: true,
                idealShake: [40, 58]
            },
            {
                name: "Tokyo Highball",
                hint: "„Wysoki, gazowany, japoński klasyk po pracy.”",
                liquids: { jwhisky: 50, soda: 130, yuzu: 10 },
                needIce: true,
                idealShake: [0, 12]
            },
            {
                name: "Sakura Lychee",
                hint: "„Słodko, kwiatowo i delikatnie. Bez lodu.”",
                liquids: { lychee: 40, sake: 50, plum: 25, yuzu: 10 },
                needIce: false,
                idealShake: [65, 82]
            }
        ]
    }
];
