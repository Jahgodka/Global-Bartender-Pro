import { LEVELS, SHIFT_ORDERS } from "./levels.js";
import { initCloud, saveScore, fetchScores, isCloudOnline } from "./cloud.js";

// --- Ustawienia ---
const CONFIG = {
    MAX_GLASS_ML: 200,
    POUR_STEP_ML: 5,
    POUR_TICK_MS: 85,
    SHAKE_THRESHOLD: 13,
    SHAKE_COOLDOWN_MS: 120,
    SHAKE_STEP: 5,
    BUTTON_SHAKE_STEP: 8,
    STIR_STEP_PER_TURN: 10,
    EXPLODE_AT: 100,
    MEMORY_BONUS: 0.25,
    SPEED_BONUS_MAX: 0.2,
    STREAK_THRESHOLD: 700
};

// --- Postęp gracza ---
const PROGRESS_KEY = "gbp_progress_v1";

function loadProgress() {
    let p = { unlocked: 0, best: {} };
    try {
        p = { ...p, ...JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}") };
    } catch (_) {}
    if (new URLSearchParams(location.search).get("unlock") === "all") {
        p.unlocked = LEVELS.length - 1;
    }
    return p;
}

function saveProgress() {
    try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (_) {}
}

const progress = loadProgress();

// --- Stan gry ---
const state = {
    levelIndex: 0,
    shiftScore: 0,
    orderNo: 0,
    streak: 0,
    selectedBottleIndex: 0,
    currentOrder: null,
    lastRecipeName: null,
    orderActive: false,
    memoryBonusActive: true,
    pouredLiquids: {},
    hasIce: false,
    shakeAmount: 0,
    exploded: false,
    idealNotified: false,
    overNotified: false,
    isPouring: false,
    pourInterval: null,
    lastShakeTs: 0,
    patienceTotalMs: 0,
    patienceLeftMs: 0,
    lastTickTs: 0,
    pendingShift: null,
    leaderboardBar: 0
};

// --- Elementy DOM ---
const $ = (id) => document.getElementById(id);
const els = {
    cloudStatus: $("cloud-status"),
    levelSelect: $("level-select"),
    scoreDisplay: $("score-display"),
    orderDisplay: $("order-display"),
    streakDisplay: $("streak-display"),
    customerAvatar: $("customer-avatar"),
    customerName: $("customer-name"),
    targetDrinkName: $("target-drink-name"),
    targetDrinkHint: $("target-drink-hint"),
    memoryBonusTag: $("memory-bonus-tag"),
    patienceFill: $("patience-fill"),
    patienceText: $("patience-text"),
    barNeonTitle: $("bar-neon-title"),
    currentVolume: $("current-volume"),
    liquidLayers: $("liquid-layers"),
    iceCubesLayer: $("ice-cubes-layer"),
    pourStream: $("pour-stream"),
    stirPad: $("stir-pad"),
    shakerIcon: $("shaker-icon"),
    shakeIdealZone: $("shake-ideal-zone"),
    shakeProgress: $("shake-progress"),
    shakePercent: $("shake-percent"),
    sensorDebug: $("sensor-debug"),
    bartenderSpeech: $("bartender-speech"),
    bartenderMouth: $("bartender-mouth"),
    bottlesTrack: $("bottles-track"),
    selectedBottleLabel: $("selected-bottle-label"),
    mixTagsList: $("mix-tags-list"),
    btnPour: $("btn-pour"),
    btnShake: $("btn-shake"),
    btnServe: $("btn-serve"),
    btnDump: $("btn-dump"),
    recipeDrawer: $("recipe-drawer"),
    drawerHandle: $("drawer-handle"),
    recipesListContainer: $("recipes-list-container"),
    resultModal: $("result-modal"),
    btnNextOrder: $("btn-next-order"),
    shiftModal: $("shift-modal"),
    leaderboardModal: $("leaderboard-modal"),
    leaderboardTabs: $("leaderboard-tabs"),
    leaderboardTbody: $("leaderboard-tbody"),
    leaderboardStatus: $("leaderboard-status"),
    saveForm: $("save-score-form"),
    saveFormNote: $("save-form-note"),
    playerNameInput: $("player-name-input")
};

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[ch]);
}

const currentLevel = () => LEVELS[state.levelIndex];
const isModalOpen = () =>
    [els.resultModal, els.shiftModal, els.leaderboardModal].some(m => !m.classList.contains("hidden"));

// --- Start i zmiany ---
function initGame() {
    renderLevelSelect();
    setupEventListeners();
    setupAccelerometer();
    setupStirPad();
    setupDrawerGestures();
    loadLevel(0);
    setInterval(tickPatience, 100);
    initCloud(setCloudBadge);
    registerServiceWorker();
}

function setCloudBadge(status, text, detail = "") {
    els.cloudStatus.textContent = `Chmura: ${text}`;
    els.cloudStatus.className = `status-badge ${status === "online" ? "online" : status === "error" ? "error" : "offline"}`;
    els.cloudStatus.title = detail;
}

function renderLevelSelect() {
    els.levelSelect.innerHTML = LEVELS.map((lvl, i) => {
        const locked = i > progress.unlocked;
        return `<option value="${i}" ${locked ? "disabled" : ""}>${i + 1}. ${escapeHtml(lvl.name)}${locked ? " – zablokowany" : ""}</option>`;
    }).join("");
    els.levelSelect.value = String(state.levelIndex);
}

function loadLevel(index) {
    if (index > progress.unlocked) return;
    state.levelIndex = index;
    const lvl = currentLevel();

    const currentLayout = Array.from(document.body.classList).find(c => c.startsWith("layout-")) || "layout-auto";
    document.body.className = `${lvl.themeClass} ${currentLayout}`;
    els.barNeonTitle.textContent = lvl.neonTitle;
    els.levelSelect.value = String(index);

    renderBottlesCarousel(lvl.bottles);
    renderRecipesDrawer(lvl.recipes, lvl.bottles);
    selectBottle(0);
    els.bottlesTrack.scrollLeft = 0;

    state.shiftScore = 0;
    state.orderNo = 0;
    state.streak = 0;
    state.lastRecipeName = null;
    nextOrder();
}

function nextOrder() {
    if (state.orderNo >= SHIFT_ORDERS) {
        endShift();
        return;
    }
    state.orderNo++;
    resetGlass();

    const lvl = currentLevel();
    const customer = lvl.customers[Math.floor(Math.random() * lvl.customers.length)];
    const pool = lvl.recipes.filter(r => r.name !== state.lastRecipeName);
    const recipe = pool[Math.floor(Math.random() * pool.length)];
    state.lastRecipeName = recipe.name;

    state.currentOrder = recipe;
    state.memoryBonusActive = true;
    state.patienceTotalMs = lvl.patienceSec * 1000;
    state.patienceLeftMs = state.patienceTotalMs;
    state.lastTickTs = performance.now();
    state.orderActive = true;

    els.customerAvatar.textContent = customer.avatar;
    els.customerName.textContent = customer.name;
    els.targetDrinkName.textContent = recipe.name;
    els.targetDrinkHint.textContent = recipe.hint;
    els.memoryBonusTag.textContent = "Premia pamięciowa +25%";
    els.memoryBonusTag.classList.remove("lost");

    updateIdealZone();
    updateHud();
    updatePatienceBar();
    setBartenderMood("neutral", "Co podać?");
}

function endShift() {
    state.orderActive = false;
    stopPouring();
    const lvl = currentLevel();
    const score = state.shiftScore;

    const prevBest = progress.best[lvl.id] || 0;
    const isRecord = score > prevBest;
    if (isRecord) progress.best[lvl.id] = score;

    let unlockedNow = false;
    const nextIndex = state.levelIndex + 1;
    if (lvl.unlockScore !== null && score >= lvl.unlockScore && progress.unlocked < nextIndex) {
        progress.unlocked = nextIndex;
        unlockedNow = true;
    }
    saveProgress();
    renderLevelSelect();

    state.pendingShift = { barIndex: state.levelIndex, score, orders: SHIFT_ORDERS, saved: false };

    $("shift-title").textContent = `Koniec zmiany – ${lvl.name}`;
    $("shift-score").textContent = `${score} pkt`;
    let info = isRecord ? `Nowy rekord baru! (poprzedni: ${prevBest} pkt)` : `Rekord baru: ${progress.best[lvl.id]} pkt`;
    if (unlockedNow) {
        info += `<br>Odblokowano: <strong>${escapeHtml(LEVELS[nextIndex].name)}</strong>`;
    } else if (lvl.unlockScore !== null && progress.unlocked < nextIndex) {
        info += `<br>Do kolejnego baru brakuje ${lvl.unlockScore - score} pkt (próg: ${lvl.unlockScore}).`;
    }
    $("shift-info").innerHTML = info;
    $("btn-shift-next-bar").classList.toggle("hidden", !(nextIndex < LEVELS.length && nextIndex <= progress.unlocked));
    els.shiftModal.classList.remove("hidden");
    setBartenderMood(isRecord ? "happy" : "neutral", "Koniec zmiany!");
}

function updateHud() {
    els.scoreDisplay.textContent = state.shiftScore;
    els.orderDisplay.textContent = `${state.orderNo}/${SHIFT_ORDERS}`;
    els.streakDisplay.textContent = state.streak;
}

// --- Cierpliwość klienta ---
function tickPatience() {
    const now = performance.now();
    const dt = now - state.lastTickTs;
    state.lastTickTs = now;
    if (!state.orderActive || isModalOpen() || document.hidden) return;

    state.patienceLeftMs = Math.max(0, state.patienceLeftMs - dt);
    updatePatienceBar();
    if (state.patienceLeftMs <= 0) customerLeft();
}

function updatePatienceBar() {
    const ratio = state.patienceTotalMs ? state.patienceLeftMs / state.patienceTotalMs : 1;
    els.patienceFill.style.width = `${ratio * 100}%`;
    els.patienceFill.classList.toggle("warn", ratio < 0.5 && ratio >= 0.2);
    els.patienceFill.classList.toggle("danger", ratio < 0.2);
    els.patienceText.textContent = `${Math.ceil(state.patienceLeftMs / 1000)} s`;
}

function customerLeft() {
    state.orderActive = false;
    stopPouring();
    state.streak = 0;
    updateHud();
    vibrateDevice([80, 50, 80]);
    setBartenderMood("sad", "Klient wyszedł…");
    showResultModal("😤", "Klient wyszedł!", "Zabrakło mu cierpliwości. +0 pkt", "");
}

// --- Karuzela i księga ---
function renderBottlesCarousel(bottles) {
    els.bottlesTrack.innerHTML = "";
    bottles.forEach((bottle, idx) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "bottle-card";
        card.dataset.index = idx;
        card.innerHTML = bottle.type === "extra"
            ? `<div class="extra-icon">${bottle.icon}</div><div class="bottle-name">${escapeHtml(bottle.name)}</div>`
            : `<div class="bottle-shape" style="background:${bottle.color};"></div><div class="bottle-name">${escapeHtml(bottle.name)}</div>`;
        card.addEventListener("click", () => selectBottle(idx));
        els.bottlesTrack.appendChild(card);
    });
}

function selectBottle(idx) {
    const bottle = currentLevel().bottles[idx];
    state.selectedBottleIndex = idx;
    els.selectedBottleLabel.textContent = `Wybrano: ${bottle.name}`;
    els.bottlesTrack.querySelectorAll(".bottle-card").forEach((c, i) => c.classList.toggle("selected", i === idx));
}

function describeShake([lo, hi]) {
    if (lo === 0) return `Nie wstrząsać (max ${hi}%)`;
    return `${lo}% – ${hi}%`;
}

function renderRecipesDrawer(recipes, bottles) {
    const bottleMap = Object.fromEntries(bottles.map(b => [b.id, b.name]));
    els.recipesListContainer.innerHTML = recipes.map(r => {
        const ingRows = Object.entries(r.liquids)
            .map(([id, ml]) => `<div class="recipe-ing-row"><span>${escapeHtml(bottleMap[id])}</span><strong>${ml} ml</strong></div>`)
            .join("");
        return `
            <div class="recipe-card">
                <h3>${escapeHtml(r.name)}</h3>
                ${ingRows}
                <div class="recipe-ing-row"><span>Lód</span><strong>${r.needIce ? "Tak" : "Bez lodu"}</strong></div>
                <div class="recipe-ing-row"><span>Mieszanie</span><strong>${describeShake(r.idealShake)}</strong></div>
            </div>`;
    }).join("");
}

function openRecipeDrawer() {
    els.recipeDrawer.classList.add("open");
    if (state.orderActive && state.memoryBonusActive) {
        state.memoryBonusActive = false;
        els.memoryBonusTag.textContent = "Premia pamięciowa utracona";
        els.memoryBonusTag.classList.add("lost");
        updateIdealZone();
    }
}

function closeRecipeDrawer() {
    els.recipeDrawer.classList.remove("open");
}

function updateIdealZone() {
    const recipe = state.currentOrder;
    if (!recipe || state.memoryBonusActive) {
        els.shakeIdealZone.classList.add("hidden");
        return;
    }
    const [lo, hi] = recipe.idealShake;
    els.shakeIdealZone.style.left = `${lo}%`;
    els.shakeIdealZone.style.width = `${hi - lo}%`;
    els.shakeIdealZone.title = `Strefa idealnego wymieszania (${lo}–${hi}%)`;
    els.shakeIdealZone.classList.remove("hidden");
}

// --- Nalewanie i mieszanie ---
function getTotalVolume() {
    return Object.values(state.pouredLiquids).reduce((acc, v) => acc + v, 0);
}

function startPouring(e) {
    if (e) e.preventDefault();
    if (!state.orderActive) return;
    const bottle = currentLevel().bottles[state.selectedBottleIndex];

    if (bottle.type === "extra") {
        if (!state.hasIce) {
            state.hasIce = true;
            els.iceCubesLayer.innerHTML = "<span>🧊</span><span>🧊</span><span>🧊</span>";
            vibrateDevice(30);
            setBartenderMood("neutral", "Lód w szklance!");
            updateGlassVisuals();
        }
        return;
    }

    if (state.isPouring || getTotalVolume() >= CONFIG.MAX_GLASS_ML) return;
    state.isPouring = true;
    els.pourStream.style.backgroundColor = bottle.color;
    els.pourStream.classList.remove("hidden");

    state.pourInterval = setInterval(() => {
        if (!state.orderActive || getTotalVolume() >= CONFIG.MAX_GLASS_ML) {
            stopPouring();
            if (state.orderActive) setBartenderMood("shock", "Pełna szklanka!");
            return;
        }
        state.pouredLiquids[bottle.id] = (state.pouredLiquids[bottle.id] || 0) + CONFIG.POUR_STEP_ML;
        updateGlassVisuals();
    }, CONFIG.POUR_TICK_MS);
}

function stopPouring() {
    if (!state.isPouring && !state.pourInterval) return;
    state.isPouring = false;
    clearInterval(state.pourInterval);
    state.pourInterval = null;
    els.pourStream.classList.add("hidden");
}

function addShakeEnergy(amount) {
    if (!state.orderActive) return;
    if (getTotalVolume() === 0) {
        setBartenderMood("sad", "Najpierw coś nalej!");
        return;
    }
    if (state.exploded) return;

    state.shakeAmount = Math.min(CONFIG.EXPLODE_AT, state.shakeAmount + amount);
    els.shakeProgress.style.width = `${state.shakeAmount}%`;
    els.shakePercent.textContent = `${Math.round(state.shakeAmount)}%`;

    els.shakerIcon.classList.add("shaking");
    clearTimeout(addShakeEnergy._t);
    addShakeEnergy._t = setTimeout(() => els.shakerIcon.classList.remove("shaking"), 250);

    const [lo, hi] = state.currentOrder.idealShake;
    if (state.shakeAmount >= CONFIG.EXPLODE_AT) {
        state.exploded = true;
        vibrateDevice([120, 60, 180]);
        setBartenderMood("shock", "BUM! Shaker wybuchł!");
    } else if (state.shakeAmount > hi && !state.overNotified) {
        state.overNotified = true;
        setBartenderMood("shock", lo === 0 ? "Tego się nie wstrząsa!" : "Za długo! Podawaj!");
    } else if (lo > 0 && state.shakeAmount >= lo && state.shakeAmount <= hi && !state.idealNotified) {
        state.idealNotified = true;
        vibrateDevice(40);
        setBartenderMood("happy", "Idealnie! Podawaj!");
    }
}

function updateGlassVisuals() {
    const bottleMap = Object.fromEntries(currentLevel().bottles.map(b => [b.id, b]));
    els.currentVolume.textContent = getTotalVolume();

    els.liquidLayers.innerHTML = "";
    Object.entries(state.pouredLiquids).forEach(([id, ml]) => {
        const layer = document.createElement("div");
        layer.className = "liquid-layer";
        layer.style.height = `${(ml / CONFIG.MAX_GLASS_ML) * 100}%`;
        layer.style.backgroundColor = bottleMap[id]?.color || "#fff";
        els.liquidLayers.appendChild(layer);
    });

    const tags = Object.entries(state.pouredLiquids)
        .map(([id, ml]) => `<span class="mix-pill">${escapeHtml(bottleMap[id]?.name)}: ${ml} ml</span>`);
    if (state.hasIce) tags.push(`<span class="mix-pill">Lód</span>`);
    els.mixTagsList.innerHTML = tags.length ? tags.join("") : "Pusto (0 ml)";
}

function resetGlass() {
    stopPouring();
    state.pouredLiquids = {};
    state.hasIce = false;
    state.shakeAmount = 0;
    state.exploded = false;
    state.idealNotified = false;
    state.overNotified = false;
    els.iceCubesLayer.innerHTML = "";
    els.shakeProgress.style.width = "0%";
    els.shakePercent.textContent = "0%";
    updateGlassVisuals();
}

// --- Ocena drinka ---
function evaluateDrink() {
    if (!state.orderActive) return;
    const recipe = state.currentOrder;
    if (getTotalVolume() === 0) {
        setBartenderMood("sad", "Pusta szklanka?!");
        return;
    }
    state.orderActive = false;
    stopPouring();

    let volumeDiffPenalty = 0;
    const allIds = new Set([...Object.keys(recipe.liquids), ...Object.keys(state.pouredLiquids)]);
    allIds.forEach(id => {
        volumeDiffPenalty += Math.abs((recipe.liquids[id] || 0) - (state.pouredLiquids[id] || 0));
    });
    const proportionScore = Math.max(0, 100 - volumeDiffPenalty);
    const iceScore = recipe.needIce === state.hasIce ? 100 : 0;

    let shakeScore;
    const [lo, hi] = recipe.idealShake;
    if (state.exploded) {
        shakeScore = 0;
    } else if (state.shakeAmount >= lo && state.shakeAmount <= hi) {
        shakeScore = 100;
    } else {
        const dist = state.shakeAmount < lo ? lo - state.shakeAmount : state.shakeAmount - hi;
        shakeScore = Math.max(0, Math.round(100 - dist * 3));
    }

    let basePoints = Math.round(proportionScore * 6 + shakeScore * 2.5 + iceScore * 1.5);
    if (state.exploded) basePoints = Math.round(basePoints * 0.25);

    const memoryBonus = state.memoryBonusActive ? Math.round(basePoints * CONFIG.MEMORY_BONUS) : 0;
    const speedRatio = state.patienceLeftMs / state.patienceTotalMs;
    const speedBonus = Math.round(basePoints * CONFIG.SPEED_BONUS_MAX * speedRatio);
    const totalEarned = basePoints + memoryBonus + speedBonus;

    if (totalEarned >= CONFIG.STREAK_THRESHOLD) {
        state.streak++;
        setBartenderMood("happy", "Mistrzostwo świata!");
    } else {
        state.streak = 0;
        setBartenderMood("sad", "Mogło być lepiej…");
    }

    state.shiftScore += totalEarned;
    updateHud();

    showResultModal(
        totalEarned >= 900 ? "🤩" : totalEarned >= 500 ? "🙂" : "🤢",
        `Zdobyto +${totalEarned} pkt!`,
        state.exploded ? "Shaker eksplodował od zbyt mocnego wstrząsania!" : `Klient ocenił Twój drink (${recipe.name}).`,
        `
        <div>Proporcje: <strong>${proportionScore}%</strong></div>
        <div>Wymieszanie: <strong>${shakeScore}%</strong></div>
        <div>Lód: <strong>${iceScore === 100 ? "poprawnie" : "błąd"}</strong></div>
        <div>Premia pamięciowa: <strong>+${memoryBonus} pkt</strong></div>
        <div>Premia za szybkość: <strong>+${speedBonus} pkt</strong></div>`
    );
}

function showResultModal(emoji, title, comment, breakdownHtml) {
    $("result-emoji").textContent = emoji;
    $("result-title").textContent = title;
    $("result-comment").textContent = comment;
    const breakdown = $("result-breakdown");
    breakdown.innerHTML = breakdownHtml;
    breakdown.classList.toggle("hidden", !breakdownHtml);
    els.btnNextOrder.textContent = state.orderNo >= SHIFT_ORDERS ? "Zakończ zmianę" : "Następne zamówienie";
    els.resultModal.classList.remove("hidden");
}

function setBartenderMood(mood, speechText) {
    els.bartenderSpeech.textContent = speechText;
    const mouths = {
        happy: "M58,100 Q70,112 82,100",
        sad: "M58,106 Q70,95 82,106",
        shock: "M65,98 A6,6 0 1,0 75,98 A6,6 0 1,0 65,98",
        neutral: "M60,102 Q70,102 80,102"
    };
    els.bartenderMouth.setAttribute("d", mouths[mood] || mouths.neutral);
}

// --- Sensory i gesty ---
function vibrateDevice(pattern) {
    if (typeof navigator.vibrate === "function") {
        try { navigator.vibrate(pattern); } catch (_) {}
    }
}

function setupAccelerometer() {
    window.addEventListener("devicemotion", handleMotionEvent);
}

let lastDebugTs = 0;
function handleMotionEvent(event) {
    let force = null;
    const a = event.acceleration;
    if (a && a.x !== null) {
        force = Math.hypot(a.x, a.y, a.z);
    } else {
        const g = event.accelerationIncludingGravity;
        if (!g || g.x === null) return;
        force = Math.abs(Math.hypot(g.x, g.y, g.z) - 9.81);
    }

    const now = performance.now();
    if (now - lastDebugTs > 250) {
        lastDebugTs = now;
        els.sensorDebug.textContent = `Ruch: ${force.toFixed(1)} m/s²`;
    }
    if (force > CONFIG.SHAKE_THRESHOLD && now - state.lastShakeTs > CONFIG.SHAKE_COOLDOWN_MS) {
        state.lastShakeTs = now;
        addShakeEnergy(CONFIG.SHAKE_STEP);
    }
}

async function requestSensorPermission() {
    if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
        try {
            const response = await DeviceMotionEvent.requestPermission();
            els.sensorDebug.textContent = response === "granted" ? "Akcelerometr: aktywny" : "Akcelerometr: brak zgody";
        } catch (err) {
            els.sensorDebug.textContent = "Akcelerometr: błąd uprawnień";
        }
    } else if (!window.isSecureContext) {
        els.sensorDebug.textContent = "Akcelerometr wymaga HTTPS";
    } else {
        els.sensorDebug.textContent = "Akcelerometr: nie wymaga zgody";
    }
}

function setupStirPad() {
    let active = false;
    let lastAngle = 0;
    let accumulated = 0;
    const QUARTER = Math.PI / 2;

    const angleOf = (e) => {
        const r = els.stirPad.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        return { angle: Math.atan2(dy, dx), dist: Math.hypot(dx, dy) };
    };

    els.stirPad.addEventListener("pointerdown", e => {
        active = true;
        accumulated = 0;
        lastAngle = angleOf(e).angle;
        els.stirPad.setPointerCapture(e.pointerId);
    });
    els.stirPad.addEventListener("pointermove", e => {
        if (!active) return;
        const { angle, dist } = angleOf(e);
        if (dist < 12) return;
        let delta = angle - lastAngle;
        if (delta > Math.PI) delta -= 2 * Math.PI;
        if (delta < -Math.PI) delta += 2 * Math.PI;
        lastAngle = angle;
        accumulated += Math.abs(delta);
        while (accumulated >= QUARTER) {
            accumulated -= QUARTER;
            addShakeEnergy(CONFIG.STIR_STEP_PER_TURN / 4);
        }
    });
    const end = () => { active = false; };
    els.stirPad.addEventListener("pointerup", end);
    els.stirPad.addEventListener("pointercancel", end);
}

function setupDrawerGestures() {
    const EDGE_PX = 28;
    const MIN_SWIPE = 50;
    let edgeStartX = null;

    document.addEventListener("touchstart", e => {
        const x = e.changedTouches[0].clientX;
        edgeStartX = x > window.innerWidth - EDGE_PX ? x : null;
    }, { passive: true });
    document.addEventListener("touchend", e => {
        if (edgeStartX === null) return;
        if (edgeStartX - e.changedTouches[0].clientX > MIN_SWIPE) openRecipeDrawer();
        edgeStartX = null;
    }, { passive: true });

    let drawerStartX = 0;
    els.recipeDrawer.addEventListener("touchstart", e => {
        drawerStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    els.recipeDrawer.addEventListener("touchend", e => {
        if (e.changedTouches[0].clientX - drawerStartX > MIN_SWIPE) closeRecipeDrawer();
    }, { passive: true });
}

// --- Ranking ---
function renderLeaderboardTabs() {
    els.leaderboardTabs.innerHTML = LEVELS.map((lvl, i) =>
        `<button type="button" class="tab-btn ${i === state.leaderboardBar ? "active" : ""}" data-bar="${i}">${escapeHtml(lvl.name)}</button>`
    ).join("");
}

function renderSaveForm() {
    const p = state.pendingShift;
    const canSave = p && !p.saved && p.barIndex === state.leaderboardBar;
    els.saveForm.classList.toggle("hidden", !canSave);
    if (canSave) {
        $("form-score-val").textContent = p.score;
        els.saveFormNote.textContent = `Zapisz wynik ostatniej zmiany w barze ${LEVELS[p.barIndex].name}.`;
    } else if (p && !p.saved) {
        els.saveFormNote.textContent = `Niezapisany wynik dotyczy baru ${LEVELS[p.barIndex].name} – przełącz zakładkę.`;
    } else {
        els.saveFormNote.textContent = `Ukończ zmianę (${SHIFT_ORDERS} zamówień), żeby zapisać wynik.`;
    }
}

async function openLeaderboardModal(barIndex = state.levelIndex) {
    state.leaderboardBar = barIndex;
    els.leaderboardModal.classList.remove("hidden");
    renderLeaderboardTabs();
    renderSaveForm();
    await refreshLeaderboard();
}

async function refreshLeaderboard() {
    const barIndex = state.leaderboardBar;
    els.leaderboardTbody.innerHTML = `<tr><td colspan="4">Pobieranie danych…</td></tr>`;
    const { rows, where, error } = await fetchScores(LEVELS[barIndex].id);
    if (barIndex !== state.leaderboardBar) return;

    els.leaderboardStatus.textContent = where === "cloud"
        ? "Wyniki z chmury (Firebase)"
        : `Wyniki lokalne, tylko z tej przeglądarki${error ? ` (${error})` : ""}`;

    if (rows.length === 0) {
        els.leaderboardTbody.innerHTML = `<tr><td colspan="4">Brak wyników. Bądź pierwszy!</td></tr>`;
        return;
    }
    els.leaderboardTbody.innerHTML = rows.map((r, i) => `
        <tr>
            <td>${i + 1}</td>
            <td><strong>${escapeHtml(r.name)}</strong></td>
            <td>${escapeHtml(r.score)} pkt</td>
            <td>${r.date ? r.date.toLocaleDateString("pl-PL") : "-"}</td>
        </tr>`).join("");
}

async function saveHighScore(e) {
    e.preventDefault();
    const p = state.pendingShift;
    const playerName = els.playerNameInput.value.trim().slice(0, 18);
    if (!p || p.saved || !playerName) return;

    const submitBtn = els.saveForm.querySelector("button[type=submit]");
    submitBtn.disabled = true;
    const result = await saveScore(LEVELS[p.barIndex].id, playerName, p.score, p.orders);
    submitBtn.disabled = false;

    p.saved = true;
    try { localStorage.setItem("gbp_last_name", playerName); } catch (_) {}
    renderSaveForm();
    els.saveFormNote.textContent = result.where === "cloud"
        ? "Zapisano w chmurze."
        : `Zapisano lokalnie${result.error ? ` (chmura: ${result.error})` : ""}.`;
    await refreshLeaderboard();
}

// --- Zdarzenia ---
function setupEventListeners() {
    els.levelSelect.addEventListener("change", e => loadLevel(Number(e.target.value)));

    document.querySelectorAll(".dev-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".dev-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            document.body.className = `${currentLevel().themeClass} layout-${btn.dataset.mode}`;
        });
    });

    els.btnPour.addEventListener("pointerdown", startPouring);
    els.btnPour.addEventListener("pointerleave", stopPouring);
    window.addEventListener("pointerup", stopPouring);
    window.addEventListener("pointercancel", stopPouring);
    window.addEventListener("blur", stopPouring);
    els.btnPour.addEventListener("contextmenu", e => e.preventDefault());

    els.btnShake.addEventListener("click", () => addShakeEnergy(CONFIG.BUTTON_SHAKE_STEP));

    els.btnServe.addEventListener("click", evaluateDrink);
    els.btnDump.addEventListener("click", () => {
        if (!state.orderActive) return;
        resetGlass();
        setBartenderMood("neutral", "Wylane! Zaczynamy od nowa.");
    });

    els.btnNextOrder.addEventListener("click", () => {
        els.resultModal.classList.add("hidden");
        nextOrder();
    });

    $("btn-shift-save").addEventListener("click", () => {
        els.shiftModal.classList.add("hidden");
        openLeaderboardModal(state.pendingShift.barIndex);
    });
    $("btn-shift-again").addEventListener("click", () => {
        els.shiftModal.classList.add("hidden");
        loadLevel(state.levelIndex);
    });
    $("btn-shift-next-bar").addEventListener("click", () => {
        els.shiftModal.classList.add("hidden");
        loadLevel(state.levelIndex + 1);
    });

    $("carousel-prev").addEventListener("click", () => els.bottlesTrack.scrollBy({ left: -120, behavior: "smooth" }));
    $("carousel-next").addEventListener("click", () => els.bottlesTrack.scrollBy({ left: 120, behavior: "smooth" }));

    $("btn-recipes").addEventListener("click", openRecipeDrawer);
    els.drawerHandle.addEventListener("click", openRecipeDrawer);
    $("btn-close-drawer").addEventListener("click", closeRecipeDrawer);

    $("btn-sensor-perm").addEventListener("click", requestSensorPermission);

    $("btn-leaderboard").addEventListener("click", () => openLeaderboardModal());
    $("btn-close-leaderboard").addEventListener("click", () => {
        els.leaderboardModal.classList.add("hidden");
        if (!state.orderActive && state.orderNo >= SHIFT_ORDERS && els.resultModal.classList.contains("hidden")) {
            els.shiftModal.classList.remove("hidden");
        }
    });
    els.leaderboardTabs.addEventListener("click", e => {
        const btn = e.target.closest(".tab-btn");
        if (!btn) return;
        state.leaderboardBar = Number(btn.dataset.bar);
        renderLeaderboardTabs();
        renderSaveForm();
        refreshLeaderboard();
    });
    els.saveForm.addEventListener("submit", saveHighScore);
    try { els.playerNameInput.value = localStorage.getItem("gbp_last_name") || ""; } catch (_) {}

    document.addEventListener("visibilitychange", () => { if (document.hidden) stopPouring(); });
}

// --- PWA ---
function registerServiceWorker() {
    if ("serviceWorker" in navigator && window.isSecureContext) {
        navigator.serviceWorker.register("./sw.js").catch(err => console.warn("[PWA] SW:", err));
    }
}

window.__gbp = { state, progress, CONFIG, isCloudOnline };

initGame();
