// --- Zmiana ---
export const SHIFT_ORDERS = 3;

// --- Bary ---
export const LEVELS = [
    {
        id: "london",
        name: "Londyn",
        themeClass: "theme-london",
        neonTitle: "THE CROWN PUB",
        patienceSec: 60,
        unlockScore: 1800,
        customers: [
            { name: "Lord Arthur", look: { skin: "#f1cdb4", hair: "#cfc8bd", hairStyle: "short", hat: "tophat", acc: ["monocle", "mustache"], top: "suit", tie: true, outfit: "#3a4350", wrinkles: true } },
            { name: "Detektyw Sherlock", look: { skin: "#eec6a6", hair: "#4a3226", hairStyle: "short", hat: "deerstalker", acc: ["pipe"], top: "coat", outfit: "#8a7350", eye: "#4d6a72" } },
            { name: "Pani Margaret", look: { skin: "#f3d3c0", hair: "#d8d2c9", hairStyle: "bun", acc: ["glasses", "pearls", "lips"], top: "tee", outfit: "#7f5a78", brow: "#a79f95", lashes: true, wrinkles: true } },
            { name: "Kibic Dave", look: { skin: "#e9b797", hair: "#a65a2c", hairStyle: "short", hat: "cap", acc: ["scarf"], top: "tee", outfit: "#5d6b63", head: "round", eye: "#4f7350" } }
        ],
        bottles: [
            { id: "gin", name: "London Gin", color: "#cbe0e5", tint: 0.12, shape: "spirit", type: "liquid" },
            { id: "tonic", name: "Tonik", color: "#e3eeee", tint: 0.08, shape: "soda", type: "liquid", fizzy: true },
            { id: "whisky", name: "Szkocka Whisky", color: "#c9782b", shape: "whisky", type: "liquid" },
            { id: "vermouth", name: "Słodki Wermut", color: "#7a2230", tint: 1.8, shape: "wine", type: "liquid" },
            { id: "lemon", name: "Sok z Cytryny", color: "#eed84e", shape: "juice", type: "liquid" },
            { id: "syrup", name: "Syrop Cukrowy", color: "#efe5bf", tint: 0.25, shape: "syrup", type: "liquid" },
            { id: "soda", name: "Woda Sodowa", color: "#dbe9eb", tint: 0.06, shape: "soda", type: "liquid", fizzy: true },
            { id: "bitter", name: "Czerwony Bitter", color: "#d0342b", tint: 2.6, shape: "liqueur", type: "liquid" },
            { id: "berry", name: "Likier Jeżynowy", color: "#5b2350", tint: 5, shape: "liqueur", type: "liquid" },
            { id: "ice", name: "Kostki Lodu", color: "#ffffff", type: "extra" }
        ],
        recipes: [
            { name: "Royal Gin & Tonic", hint: "„Coś klasycznego, gorzkawego i orzeźwiającego, proszę.”", liquids: { gin: 60, tonic: 100, lemon: 20 }, needIce: true, idealShake: [0, 20], glass: "highball", garnish: "lemon" },
            { name: "Rob Roy", hint: "„Mocno, szkocko i z nutą słodyczy. Bez lodu.”", liquids: { whisky: 90, vermouth: 45 }, needIce: false, idealShake: [60, 85], glass: "coupe", garnish: "cherry" },
            { name: "Whisky Sour", hint: "„Kwaśno-słodko, ale z charakterem.”", liquids: { whisky: 60, lemon: 30, syrup: 20 }, needIce: true, idealShake: [70, 92], glass: "rocks", garnish: "cherry" },
            { name: "Tom Collins", hint: "„Długi, musujący i lekko cytrusowy.”", liquids: { gin: 50, lemon: 25, syrup: 15, soda: 90 }, needIce: true, idealShake: [30, 50], glass: "highball", garnish: "lemon" },
            { name: "Negroni", hint: "„Trzy razy po równo i ma być gorzko.”", liquids: { gin: 40, vermouth: 40, bitter: 40 }, needIce: true, idealShake: [25, 45], glass: "rocks", garnish: "orange" },
            { name: "Bramble", hint: "„Jak spacer po angielskim ogrodzie. Z jeżynami.”", liquids: { gin: 50, lemon: 25, syrup: 10, berry: 15 }, needIce: true, idealShake: [65, 85], glass: "rocks", garnish: "berry" }
        ]
    },
    {
        id: "hawaii",
        name: "Hawaje",
        themeClass: "theme-hawaii",
        neonTitle: "ALOHA TIKI BAR",
        patienceSec: 52,
        unlockScore: 2100,
        customers: [
            { name: "Surfer Kai", look: { skin: "#d49a68", hair: "#e3bd62", hairStyle: "long", acc: ["sunglasses"], top: "tee", outfit: "#e08a45" } },
            { name: "Turystka Moana", look: { skin: "#b57a50", hair: "#3a2218", hairStyle: "long", hat: "flower", acc: ["lei", "lips"], top: "dress", outfit: "#2e8f82", lashes: true } },
            { name: "Kapitan Jack", look: { skin: "#dfa988", hair: "#e9e4da", hairStyle: "short", hat: "captain", acc: ["beard"], top: "coat", outfit: "#31466b", head: "round", brow: "#c9c2b4", eye: "#4a7a92" } },
            { name: "Pan Zbyszek z wycieczki", look: { skin: "#eaa587", hair: "#6b5140", hairStyle: "bald", acc: ["mustache", "glasses"], top: "hawaiian", outfit: "#cf5a47", head: "round" } }
        ],
        bottles: [
            { id: "rum", name: "Biały Rum", color: "#e2ebe6", tint: 0.12, shape: "spirit", type: "liquid" },
            { id: "darkrum", name: "Ciemny Rum", color: "#7b3f1d", tint: 1.2, shape: "whisky", type: "liquid" },
            { id: "curacao", name: "Blue Curaçao", color: "#2277c9", tint: 4, shape: "liqueur", type: "liquid" },
            { id: "pineapple", name: "Sok Ananasowy", color: "#f2cc4b", shape: "juice", type: "liquid" },
            { id: "coconut", name: "Mleczko Kokosowe", color: "#f8f1e2", shape: "juice", type: "liquid" },
            { id: "grenadine", name: "Grenadyna", color: "#c92546", tint: 3, shape: "syrup", type: "liquid" },
            { id: "lime", name: "Sok z Limonki", color: "#a9cf5c", shape: "juice", type: "liquid" },
            { id: "orange", name: "Sok Pomarańczowy", color: "#f09a35", shape: "juice", type: "liquid" },
            { id: "almond", name: "Syrop Migdałowy", color: "#e8d3ae", shape: "syrup", type: "liquid" },
            { id: "ice", name: "Kruszony Lód", color: "#ffffff", type: "extra" }
        ],
        recipes: [
            { name: "Blue Hawaii", hint: "„Chcę wypić kawałek oceanu!”", liquids: { rum: 50, curacao: 40, pineapple: 90 }, needIce: true, idealShake: [70, 90], glass: "hurricane", garnish: "pineapple" },
            { name: "Piña Colada", hint: "„Kremowo, tropikalnie i słodko.”", liquids: { rum: 60, pineapple: 90, coconut: 40 }, needIce: true, idealShake: [75, 95], glass: "hurricane", garnish: "umbrella" },
            { name: "Tropical Sunrise", hint: "„Zachód słońca w szklance. Tylko nie mieszaj kolorów!”", liquids: { grenadine: 15, orange: 110, rum: 40 }, needIce: true, idealShake: [0, 15], layered: true, glass: "highball", garnish: "orange" },
            { name: "Hawaiian Daiquiri", hint: "„Krótko, kwaśno i owocowo. Bez lodu.”", liquids: { rum: 60, lime: 25, pineapple: 30 }, needIce: false, idealShake: [72, 90], glass: "coupe", garnish: "lime" },
            { name: "Mai Tai", hint: "„Dwa rumy, bo jeden to za mało.”", liquids: { rum: 30, darkrum: 30, lime: 25, almond: 15 }, needIce: true, idealShake: [70, 88], glass: "rocks", garnish: "mint" },
            { name: "Painkiller", hint: "„Spaliłem się na raka. Potrzebuję czegoś na ból.”", liquids: { darkrum: 50, pineapple: 90, orange: 25, coconut: 25 }, needIce: true, idealShake: [60, 80], glass: "hurricane", garnish: "umbrella" }
        ]
    },
    {
        id: "tokyo",
        name: "Tokio",
        themeClass: "theme-tokyo",
        neonTitle: "CYBER SHIBUYA",
        patienceSec: 46,
        unlockScore: 2300,
        customers: [
            { name: "Haker Akira", look: { skin: "#eec8a8", hair: "#1f1b26", hairStyle: "spiky", hat: "hood", acc: ["sunglasses"], top: "hoodie", outfit: "#3b3654" } },
            { name: "DJ Yumi", look: { skin: "#f4d3be", hair: "#d9668f", hairStyle: "long", hat: "headphones", acc: ["lips"], top: "tee", outfit: "#6a5cc4", brow: "#8f3f60", lashes: true } },
            { name: "Salaryman Kenji", look: { skin: "#ebc29d", hair: "#241f22", hairStyle: "neat", acc: ["glasses"], top: "suit", tie: true, outfit: "#454c63" } },
            { name: "Kucharka Hana", look: { skin: "#f0cba9", hair: "#2a2126", hairStyle: "bun", acc: ["lips"], top: "coat", outfit: "#e9e4ee", lashes: true } }
        ],
        bottles: [
            { id: "sake", name: "Junmai Sake", color: "#e3e6ee", tint: 0.15, shape: "sake", type: "liquid" },
            { id: "midori", name: "Likier Melonowy", color: "#4fd06c", tint: 2.4, shape: "liqueur", type: "liquid" },
            { id: "yuzu", name: "Sok Yuzu", color: "#f0d63c", shape: "juice", type: "liquid" },
            { id: "matcha", name: "Syrop Matcha", color: "#5d8f3a", tint: 2.6, shape: "syrup", type: "liquid" },
            { id: "soda", name: "Woda Gazowana", color: "#dbe8ee", tint: 0.06, shape: "soda", type: "liquid", fizzy: true },
            { id: "jwhisky", name: "Japońska Whisky", color: "#c27628", shape: "whisky", type: "liquid" },
            { id: "plum", name: "Umeshu (śliwka)", color: "#c4823f", shape: "wine", type: "liquid" },
            { id: "lychee", name: "Likier Liczi", color: "#f3bccb", tint: 1.6, shape: "liqueur", type: "liquid" },
            { id: "ice", name: "Kule Lodu", color: "#ffffff", type: "extra" }
        ],
        recipes: [
            { name: "Cyber Midori Sour", hint: "„Neonowo zielony i kwaśny jak mój humor.”", liquids: { midori: 60, sake: 40, yuzu: 40 }, needIce: true, idealShake: [72, 90], glass: "rocks", garnish: "cherry" },
            { name: "Shibuya Matcha Fizz", hint: "„Zielona herbata, ale na imprezę.”", liquids: { sake: 50, matcha: 30, yuzu: 15, soda: 80 }, needIce: true, idealShake: [40, 58], glass: "highball", garnish: "mint" },
            { name: "Tokyo Highball", hint: "„Wysoki, gazowany, japoński klasyk po pracy.”", liquids: { jwhisky: 50, yuzu: 10, soda: 130 }, needIce: true, idealShake: [0, 12], glass: "highball", garnish: "lemon" },
            { name: "Sakura Lychee", hint: "„Słodko, kwiatowo i delikatnie. Bez lodu.”", liquids: { lychee: 40, sake: 50, plum: 25, yuzu: 10 }, needIce: false, idealShake: [65, 82], glass: "coupe", garnish: "blossom" },
            { name: "Kyoto Sour", hint: "„Whisky, ale po naszemu. Śliwka i cytrus.”", liquids: { jwhisky: 60, yuzu: 30, plum: 20 }, needIce: true, idealShake: [70, 86], glass: "rocks", garnish: "lemon" },
            { name: "Ume Soda", hint: "„Dwa składniki i bąbelki. Błagam, nie wstrząsaj.”", liquids: { plum: 60, soda: 110 }, needIce: true, idealShake: [0, 14], glass: "highball", garnish: "blossom" }
        ]
    },
    {
        id: "krakow",
        name: "Kraków",
        themeClass: "theme-krakow",
        neonTitle: "PIWNICA POD SMOKIEM",
        patienceSec: 40,
        unlockScore: null,
        customers: [
            { name: "Smok Wawelski", look: { skin: "#7da457", hair: "#4e6d38", hairStyle: "none", hat: "horns", acc: ["snout", "belly"], top: "tee", outfit: "#7da457", head: "dragon", eye: "#c9762a" } },
            { name: "Babcia Halina", look: { skin: "#f0ccb5", hair: "#ddd6cc", hairStyle: "bun", hat: "kerchief", acc: ["glasses", "lips"], top: "coat", outfit: "#6e5266", head: "round", brow: "#b3a99c", wrinkles: true } },
            { name: "Góral Staszek", look: { skin: "#dea583", hair: "#5a3b28", hairStyle: "short", hat: "goral", acc: ["handlebar", "parzenica"], top: "tee", outfit: "#eee2ca" } },
            { name: "Studentka Ola", look: { skin: "#f3d0ba", hair: "#a4512e", hairStyle: "pony", hat: "beanie", acc: ["lips"], top: "hoodie", outfit: "#4d6480", eye: "#4c7a58", lashes: true } },
            { name: "Pan Janusz", look: { skin: "#e8b193", hair: "#6d5a4c", hairStyle: "bald", acc: ["mustache"], top: "suit", outfit: "#6b6257", head: "round", wrinkles: true } }
        ],
        bottles: [
            { id: "vodka", name: "Czysta", color: "#d9e6ea", tint: 0.1, shape: "spirit", type: "liquid" },
            { id: "grass", name: "Wódka z Trawą", color: "#cfd07a", tint: 0.4, shape: "spirit", type: "liquid" },
            { id: "apple", name: "Sok Jabłkowy", color: "#e0ad3e", shape: "juice", type: "liquid" },
            { id: "cherry", name: "Wiśniówka", color: "#8e1c33", tint: 2.2, shape: "wine", type: "liquid" },
            { id: "honey", name: "Likier Miodowy", color: "#d98a22", tint: 1.4, shape: "liqueur", type: "liquid" },
            { id: "quince", name: "Pigwówka", color: "#e6b84d", shape: "wine", type: "liquid" },
            { id: "raspberry", name: "Syrop Malinowy", color: "#cf2f55", tint: 3, shape: "syrup", type: "liquid" },
            { id: "lemon", name: "Sok z Cytryny", color: "#eed84e", shape: "juice", type: "liquid" },
            { id: "hot", name: "Ostry Sos", color: "#c63a1c", tint: 2, shape: "soda", type: "liquid" },
            { id: "soda", name: "Woda Gazowana", color: "#dbe9eb", tint: 0.06, shape: "soda", type: "liquid", fizzy: true },
            { id: "ice", name: "Kostki Lodu", color: "#ffffff", type: "extra" }
        ],
        recipes: [
            { name: "Szarlotka", hint: "„Jak u babci, tylko że w szklance.”", liquids: { grass: 50, apple: 130 }, needIce: true, idealShake: [0, 15], glass: "highball", garnish: "apple" },
            { name: "Wściekły Pies", hint: "„Mały, warstwowy i ma palić. Bez lodu, bez mieszania!”", liquids: { raspberry: 20, vodka: 40, hot: 5 }, needIce: false, idealShake: [0, 8], layered: true, glass: "shot", garnish: "chili" },
            { name: "Wiśniowy Sour", hint: "„Ciemnoczerwony, kwaśny, porządnie wstrząśnięty.”", liquids: { cherry: 60, lemon: 30, honey: 15 }, needIce: true, idealShake: [72, 88], glass: "rocks", garnish: "cherry" },
            { name: "Miodowa Lemoniada", hint: "„Słodko od pszczół, kwaśno od cytryny i z gazem.”", liquids: { honey: 50, lemon: 25, soda: 90 }, needIce: true, idealShake: [30, 46], glass: "highball", garnish: "lemon" },
            { name: "Pigwowy Hejnał", hint: "„Żółty, elegancki i urwany w pół nuty. Bez lodu.”", liquids: { quince: 50, vodka: 20, apple: 40, lemon: 15 }, needIce: false, idealShake: [66, 82], glass: "coupe", garnish: "lemon" },
            { name: "Malinowy Krakus", hint: "„Trawa, maliny i bąbelki. Tak pije Kazimierz.”", liquids: { grass: 40, raspberry: 25, lemon: 20, soda: 90 }, needIce: true, idealShake: [38, 54], glass: "highball", garnish: "mint" }
        ]
    }
];
