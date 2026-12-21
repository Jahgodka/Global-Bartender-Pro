// --- Zmiana ---
export const SHIFT_ORDERS = 5;

// --- Bary ---
export const LEVELS = [
    {
        id: "london",
        name: "Londyn (Pub)",
        themeClass: "theme-london",
        neonTitle: "THE CROWN PUB",
        patienceSec: 60,
        unlockScore: 3000,
        customers: [
            { name: "Lord Arthur", avatar: "🎩" },
            { name: "Detektyw Sherlock", avatar: "🕵️‍♂️" },
            { name: "Pani Margaret", avatar: "👵" },
            { name: "Kibic Dave", avatar: "⚽" }
        ],
        bottles: [
            { id: "gin", name: "London Gin", color: "#a3e4ff", type: "liquid" },
            { id: "tonic", name: "Indian Tonic", color: "#e6f9ff", type: "liquid" },
            { id: "whisky", name: "Scotch Whisky", color: "#d47a1e", type: "liquid" },
            { id: "vermouth", name: "Słodki Wermut", color: "#7a1828", type: "liquid" },
            { id: "lemon", name: "Sok z Cytryny", color: "#f5e642", type: "liquid" },
            { id: "syrup", name: "Syrop Cukrowy", color: "#f7f1d0", type: "liquid" },
            { id: "soda", name: "Woda Sodowa", color: "#d6f5ff", type: "liquid" },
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
                hint: "„Mocno, szkocko i z nutą słodyczy. Bez lodu w szklance.”",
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
        unlockScore: 3500,
        customers: [
            { name: "Surfer Kai", avatar: "🏄‍♂️" },
            { name: "Turystka Moana", avatar: "🌺" },
            { name: "Kapitan Jack", avatar: "⛵" }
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
                hint: "„Coś z zachodem słońca w szklance. Tylko nie mieszaj kolorów!”",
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
            { name: "Haker Akira", avatar: "🕶️" },
            { name: "DJ Yumi", avatar: "🎧" },
            { name: "Salaryman Kenji", avatar: "💼" }
        ],
        bottles: [
            { id: "sake", name: "Junmai Sake", color: "#eef2ff", type: "liquid" },
            { id: "midori", name: "Likier Melonowy", color: "#1aff66", type: "liquid" },
            { id: "yuzu", name: "Sok Yuzu", color: "#ffe600", type: "liquid" },
            { id: "matcha", name: "Syrop Matcha", color: "#3b8c2a", type: "liquid" },
            { id: "soda", name: "Woda Gazowana", color: "#d6f5ff", type: "liquid" },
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
