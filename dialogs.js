// --- Jak klient mówi na drinka ---
const NICKNAMES = {
    "Royal Gin & Tonic": ["gin z tonikiem", "dżinik z tonikiem"],
    "Rob Roy": ["Rob Roya"],
    "Whisky Sour": ["whisky sour", "łyskacza na kwaśno"],
    "Tom Collins": ["Toma Collinsa", "Tomka Collinsa"],
    "Negroni": ["negroni", "negronka"],
    "Bramble": ["Bramble", "to z jeżynami"],
    "Blue Hawaii": ["Blue Hawaii", "to niebieskie"],
    "Piña Colada": ["piña coladę", "pinakoladkę"],
    "Tropical Sunrise": ["Tropical Sunrise", "ten wschód słońca"],
    "Hawaiian Daiquiri": ["daiquiri", "dajkirkę"],
    "Mai Tai": ["Mai Tai", "majtaja"],
    "Painkiller": ["Painkillera", "painkillerka"],
    "Cyber Midori Sour": ["Midori Sour", "to zielone kwaśne"],
    "Shibuya Matcha Fizz": ["matcha fizz", "matchę z prądem"],
    "Tokyo Highball": ["highballa", "hajbolka"],
    "Sakura Lychee": ["Sakurę", "to różowe z liczi"],
    "Kyoto Sour": ["Kyoto Sour", "whisky ze śliwką"],
    "Ume Soda": ["ume z sodą", "śliwkę z bąbelkami"],
    "Szarlotka": ["szarlotkę", "szarloteczkę"],
    "Wściekły Pies": ["wściekłego psa", "wściekłego pieska"],
    "Wiśniowy Sour": ["wiśniowego soura", "wisienkę na kwaśno"],
    "Miodowa Lemoniada": ["miodową lemoniadę", "lemoniadkę z miodem"],
    "Pigwowy Hejnał": ["Pigwowy Hejnał", "hejnalik z pigwy"],
    "Malinowy Krakus": ["Malinowego Krakusa", "krakuska z maliną"]
};

// --- Teksty o drinku ---
const DRINK_LINES = {
    "Royal Gin & Tonic": ["Gin z tonikiem, cytrynka, lód. Bez kombinowania.", "Dżinik z tonikiem. Tylko nie wstrząsaj, bo gaz ucieknie."],
    "Rob Roy": ["Rob Roya poproszę. Bez lodu, szkoda miejsca w szklance.", "Whisky z wermutem. Rob Roy się to chyba nazywa."],
    "Whisky Sour": ["Łyskacza na kwaśno. I porządnie tym potrząśnij.", "Whisky sour. Ma mnie wykrzywić."],
    "Tom Collins": ["Tomka Collinsa poproszę. Dużo bąbelków!", "Coś z ginem, cytryną i gazowaną. Tom jakiś tam."],
    "Negroni": ["Negronka poproszę. Im bardziej gorzkie, tym lepiej.", "Negroni. Wszystkiego po tyle samo i gotowe."],
    "Bramble": ["To z jeżynami poproszę. Zawsze zapominam nazwy.", "Bramble. Babcia robiła z jeżyn dżem, ale to lepsze."],
    "Blue Hawaii": ["To niebieskie poproszę. Nie wiem co to, ale ładne.", "Blue Hawaii. Niech mi język zsinieje."],
    "Piña Colada": ["Pinakoladkę! Z parasolką, inaczej się nie liczy.", "Coś z kokosem i ananasem. W końcu urlop."],
    "Tropical Sunrise": ["Sunrise poproszę. Tylko nie mieszaj, bo zrobi się bury.", "Na prawdziwy wschód słońca nie wstanę, więc chociaż w szklance."],
    "Hawaiian Daiquiri": ["Dajkirkę poproszę. Bez lodu, bo zęby bolą.", "Daiquiri. Małe, kwaśne i po krzyku."],
    "Mai Tai": ["Majtaja poproszę. Tak, wiem, jak to brzmi.", "Mai Tai. Jasny rum, ciemny rum, byle rum."],
    "Painkiller": ["Spiekło mnie na plaży. Painkillera, może przejdzie.", "Głowa boli po wczorajszym. Painkillerka poproszę."],
    "Cyber Midori Sour": ["To zielone, co prawie świeci. Midori jakieś.", "Midori Sour poproszę. Byle było kwaśne."],
    "Shibuya Matcha Fizz": ["Herbatkę poproszę. No wiesz, tę z sake.", "Matchę, ale taką z procentami."],
    "Tokyo Highball": ["Highballa. Whisky, gazowana i do domu.", "Hajbolka poproszę. Nie mieszaj, bąbelki mają zostać."],
    "Sakura Lychee": ["Sakurę poproszę. Słodkie i różowe, nie oceniaj.", "To z liczi, bez lodu. Pachnie jak perfumy, ale dobre."],
    "Kyoto Sour": ["Kyoto Sour. To jak whisky sour, tylko ze śliwką.", "Whisky, yuzu, śliwka. I potrząśnij, nie żałuj."],
    "Ume Soda": ["Śliwkę z gazowaną, bez cudowania.", "Ume z sodą. Dwa składniki, dasz radę."],
    "Szarlotka": ["Szarloteczkę poproszę. Tę do picia, nie do jedzenia.", "Wódka z trawą i sok jabłkowy. Klasyka z akademika."],
    "Wściekły Pies": ["Wściekłego pieska na odwagę.", "Wściekłego psa. Ostrego kropelkę, nie pół butelki!"],
    "Wiśniowy Sour": ["Wisienkę na kwaśno, dobrze wstrząśniętą.", "Coś na wiśniówce, byle nie smakowało jak syrop na kaszel."],
    "Miodowa Lemoniada": ["Lemoniadkę z miodem. Na gardło, oczywiście.", "Coś z miodem i cytryną, bo chyba mnie bierze."],
    "Pigwowy Hejnał": ["To z pigwy. Hejnał czy jak mu tam.", "Pigwowy Hejnał, bez lodu. Tylko nie urwij w połowie."],
    "Malinowy Krakus": ["Krakuska poproszę. Podobno wchodzi jak kompocik.", "To malinowe z gazem. Koledzy polecali."]
};

// --- Teksty klientów ---
const CUSTOMER_LINES = {
    "Lord Arthur": ["Dobry wieczór. Dla mnie {d}.", "Poproszę {d}. I proszę nie żałować.", "{D} proszę. Tylko cicho, żona myśli, że jestem w klubie."],
    "Detektyw Sherlock": ["Dedukuję, że zaraz dostanę {d}.", "{D}. Elementarne.", "Trop się urwał, więc poproszę {d}."],
    "Pani Margaret": ["Kochaneczku, zrób mi {d}.", "Lekarz zabronił, więc szybciutko {d}.", "{D} poproszę. Wnuczek prowadzi."],
    "Kibic Dave": ["Siema! {D} i wracam na mecz.", "Wygraliśmy! {D} dla mnie!", "Dawaj {d}, zaraz druga połowa."],
    "Surfer Kai": ["Stary, ale była fala! Daj {d}.", "Luz, nie spieszy mi się. {D} poproszę.", "{D} i jestem w raju."],
    "Turystka Moana": ["Mam wakacje! Poproszę {d}.", "{D} proszę. Najpierw zdjęcie, potem piję.", "Koleżanka brała {d}, ja też chcę."],
    "Kapitan Jack": ["Ahoj! {D} dla kapitana.", "Statek poczeka. Najpierw {d}.", "Trzy tygodnie na morzu. Lej {d}!"],
    "Pan Zbyszek z wycieczki": ["Pan po polsku mówi? To {d} poproszę.", "Mam all inclusive. {D} proszę!", "Żona nie patrzy. Szybko, {d}!"],
    "Haker Akira": ["{D}. Płacę krypto.", "Nie śpię od wtorku. Daj {d}.", "Kompiluje się, mam pięć minut. {D}."],
    "DJ Yumi": ["Gram za dziesięć minut, dawaj {d}!", "Co? Nie słyszę! {D} poproszę!", "Set skończony, czas na {d}."],
    "Salaryman Kenji": ["Szef już poszedł. Poproszę {d}.", "Koniec nadgodzin. {D}, błagam.", "{D} poproszę. Da się na fakturę?"],
    "Kucharka Hana": ["Cały dzień przy garach. Zrób mi {d}.", "Ja gotuję, ty mieszasz. {D} poproszę.", "Poproszę {d}. Będę oceniać."],
    "Smok Wawelski": ["Owcy dziś nie było, to chociaż {d}.", "Poproszę {d}. Tylko bez siarki.", "Pali mnie w gardle. Dawaj {d}!"],
    "Babcia Halina": ["Jadłeś coś dzisiaj, dziecko? No to zrób mi {d}.", "Na krążenie. {D} poproszę.", "{D}, złociutki. Tylko porządnie, nie po łebkach."],
    "Góral Staszek": ["Hej! Dej {d}, bo mnie suszy.", "Prosto z Tater żem przyjechoł na {d}.", "Ino chyżo! {D} poproszę."],
    "Studentka Ola": ["Sesja zdana! {D} poproszę.", "Mam dwie dychy. Starczy na {d}?", "Poproszę {d}. Jutro mam na ósmą, trudno."],
    "Pan Janusz": ["Panie kierowniku, {d} raz!", "{D} poproszę. A jakaś promocja jest?", "Szwagier robi lepsze, ale niech będzie. {D}."]
};

// --- Reakcje ---
const WAITING = ["Halo, żyjesz tam?", "To będzie dzisiaj czy jutro?", "Zaraz wejdę za ten bar!", "Ja się tu starzeję.", "Długo jeszcze?", "Rośnie mi tu broda."];
const LEAVING = ["Dobra, idę do konkurencji.", "Szkoda gadać. Wychodzę.", "Tyle czekania na nic!"];
const SERVED = [
    ["Co to ma być?", "Fuj! Tym się myje okna.", "To chyba nie moje."],
    ["No, da się wypić.", "Piło się gorsze.", "Szału nie ma."],
    ["O, dobre!", "Smaczne, nie powiem.", "No i elegancko."],
    ["Petarda!", "O kurczę, jakie dobre!", "Jeszcze raz to samo!"]
];

// --- Losowanie ---
const recent = [];

function pick(list) {
    const fresh = list.filter(l => !recent.includes(l));
    const pool = fresh.length ? fresh : list;
    const line = pool[Math.floor(Math.random() * pool.length)];
    recent.push(line);
    if (recent.length > 12) recent.shift();
    return line;
}

export function orderLine(customer, recipe) {
    const own = CUSTOMER_LINES[customer.name];
    const names = NICKNAMES[recipe.name];
    if (Math.random() < 0.4) return pick(DRINK_LINES[recipe.name]);
    const name = names[Math.floor(Math.random() * names.length)];
    const upper = name[0].toUpperCase() + name.slice(1);
    return pick(own).replace("{d}", name).replace("{D}", upper);
}

export const waitingLine = () => pick(WAITING);
export const leavingLine = () => pick(LEAVING);
export const servedLine = (stars) => pick(SERVED[stars]);
