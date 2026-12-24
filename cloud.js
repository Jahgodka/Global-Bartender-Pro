// --- Konfiguracja ---
const SDK_BASE = "https://www.gstatic.com/firebasejs/13.2.0";

const firebaseConfig = {
    apiKey: "AIzaSyCUTogIl_i77qfCQN7mm-aIEZt3GJBx6AY",
    authDomain: "bartender-game-e4296.firebaseapp.com",
    projectId: "bartender-game-e4296",
    storageBucket: "bartender-game-e4296.firebasestorage.app",
    messagingSenderId: "960575262142",
    appId: "1:960575262142:web:86ebebf278d36c9b4f7def"
};

const TIMEOUT_MS = 8000;
const LOCAL_KEY = (barId) => `gbp_scores_${barId}`;

let fs = null;
let db = null;
let online = false;

export function isCloudOnline() {
    return online;
}

function withTimeout(promise, ms) {
    return Promise.race([
        promise,
        new Promise((_, reject) => setTimeout(() => reject(Object.assign(new Error("timeout"), { code: "timeout" })), ms))
    ]);
}

function describeError(err) {
    const code = err?.code || "";
    const msg = String(err?.message || "");
    if (err?.stage === "pobieranie SDK") return "nie pobrano Firebase";
    if (code === "permission-denied") return "brak uprawnień (reguły)";
    if (code === "not-found" || /does not exist/i.test(msg)) return "baza Firestore nie istnieje";
    if (code === "failed-precondition") return "baza nie jest gotowa";
    if (code === "timeout" || code === "unavailable") return "brak połączenia";
    if (err instanceof TypeError && /fetch/i.test(msg)) return "zablokowane połączenie";
    return (code || msg || "nieznany błąd").slice(0, 60);
}

// --- Połączenie ---
let connecting = null;

export function connectCloud(onStatus) {
    if (online) return Promise.resolve();
    connecting ??= initCloud(onStatus).finally(() => { connecting = null; });
    return connecting;
}

async function step(stage, promise) {
    try {
        return await withTimeout(promise, TIMEOUT_MS);
    } catch (err) {
        err.stage = stage;
        throw err;
    }
}

async function initCloud(onStatus) {
    onStatus("connecting", "łączenie…");
    try {
        const appMod = await step("pobieranie SDK", import(`${SDK_BASE}/firebase-app.js`));
        fs = await step("pobieranie SDK", import(`${SDK_BASE}/firebase-firestore-lite.js`));
        const app = appMod.initializeApp(firebaseConfig);
        db = fs.getFirestore(app);

        const probe = fs.query(fs.collection(db, "leaderboards", "london", "scores"), fs.limit(1));
        await step("odczyt testowy", fs.getDocs(probe));

        online = true;
        onStatus("online", "online");
    } catch (err) {
        online = false;
        console.warn("[Chmura] Tryb lokalny:", err);
        onStatus("error", describeError(err), `${err?.stage || "?"}: ${err?.code || ""} ${err?.message || err}`.trim());
    }
}

// --- Zapis lokalny ---
function readLocal(barId) {
    try {
        return JSON.parse(localStorage.getItem(LOCAL_KEY(barId)) || "[]");
    } catch (_) {
        return [];
    }
}

function writeLocal(barId, record) {
    try {
        const rows = readLocal(barId);
        rows.push(record);
        rows.sort((a, b) => b.score - a.score);
        localStorage.setItem(LOCAL_KEY(barId), JSON.stringify(rows.slice(0, 15)));
    } catch (_) {}
}

// --- Wyniki ---
export async function saveScore(barId, name, shift) {
    const { id, score, orders } = shift;
    try {
        if (!online) throw Object.assign(new Error("offline"), { code: "unavailable" });
        await withTimeout(fs.setDoc(fs.doc(db, "leaderboards", barId, "scores", id), {
            name,
            score,
            orders,
            createdAt: fs.serverTimestamp()
        }), TIMEOUT_MS);
        return null;
    } catch (err) {
        if (shift.timedOut && err?.code === "permission-denied") return null;
        console.error("[Chmura] Błąd zapisu:", err);
        if (err?.code === "timeout") shift.timedOut = true;
        if (!shift.savedLocally) {
            writeLocal(barId, { name, score, orders, createdAt: Date.now() });
            shift.savedLocally = true;
        }
        return describeError(err);
    }
}

export async function fetchScores(barId) {
    const normalizeLocal = () => readLocal(barId).slice(0, 10).map(r => ({
        name: r.name,
        score: r.score,
        date: r.createdAt ? new Date(r.createdAt) : null
    }));

    if (online && db) {
        try {
            const q = fs.query(
                fs.collection(db, "leaderboards", barId, "scores"),
                fs.orderBy("score", "desc"),
                fs.limit(10)
            );
            const snap = await withTimeout(fs.getDocs(q), TIMEOUT_MS);
            const rows = [];
            snap.forEach(doc => {
                const d = doc.data();
                rows.push({ name: d.name, score: d.score, date: d.createdAt?.toDate ? d.createdAt.toDate() : null });
            });
            return { rows, where: "cloud" };
        } catch (err) {
            console.error("[Chmura] Błąd odczytu:", err);
            return { rows: normalizeLocal(), where: "local", error: describeError(err) };
        }
    }
    return { rows: normalizeLocal(), where: "local" };
}
