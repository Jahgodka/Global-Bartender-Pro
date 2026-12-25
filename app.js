import { LEVELS, SHIFT_ORDERS } from "./levels.js";
import { connectCloud, saveScore, fetchScores, isCloudOnline } from "./cloud.js";
import { customerSVG, bartenderSVG, setMood } from "./characters.js";
import { orderLine, waitingLine, leavingLine, servedLine } from "./dialogs.js";
import { scoreDrink } from "./scoring.js";
import { bottleSVG, iceSVG, drinkSVG } from "./art.js";
import { sceneSVG } from "./scenes.js";
import { burst, popText, confetti, restartAnim, centerOf, mixColors, lerpColor } from "./fx.js";
import { unlockAudio, play, pourStart, pourStop, isMuted, setMuted } from "./audio.js";

// --- Ustawienia ---
const CONFIG = {
    MAX_GLASS_ML: 200,
    POUR_STEP_ML: 5,
    POUR_TICK_MS: 85,
    POUR_HOLD_MS: 260,
    SHAKE_THRESHOLD: 13,
    SHAKE_COOLDOWN_MS: 120,
    SHAKE_STEP: 5,
    BUTTON_SHAKE_STEP: 8,
    STIR_STEP_PER_TURN: 10,
    EXPLODE_AT: 100,
    FULL_MIX_AT: 55,
    MEMORY_BONUS: 0.25,
    SPEED_BONUS_MAX: 0.2,
    STREAK_BONUS: 50
};

// --- Postęp gracza ---
const PROGRESS_KEY = "gbp_progress_v1";

const demoMode = new URLSearchParams(location.search).get("unlock") === "all";

function loadProgress() {
    let p = { unlocked: 0, best: {} };
    try {
        p = { ...p, ...JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}") };
    } catch (_) {}
    LEVELS.forEach((lvl, i) => {
        if (lvl.unlockScore !== null && (p.best[lvl.id] || 0) >= lvl.unlockScore) p.unlocked = Math.max(p.unlocked, i + 1);
    });
    p.unlocked = Math.min(p.unlocked, LEVELS.length - 1);
    return p;
}

function saveProgress() {
    try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (_) {}
}

const progress = loadProgress();
const isUnlocked = (index) => demoMode || index <= progress.unlocked;

// --- Stan gry ---
const state = {
    levelIndex: 0,
    shiftScore: 0,
    shiftQueue: [],
    customerQueue: [],
    orderNo: 0,
    streak: 0,
    selectedBottleIndex: 0,
    currentOrder: null,
    orderActive: false,
    busy: false,
    orderToken: 0,
    memoryBonusActive: true,
    pouredLiquids: {},
    hasIce: false,
    shakeAmount: 0,
    exploded: false,
    idealNotified: false,
    overNotified: false,
    isPouring: false,
    pourDelay: null,
    pourInterval: null,
    lastShakeTs: 0,
    lastShakeSoundTs: 0,
    patienceTotalMs: 0,
    patienceLeftMs: 0,
    patienceMood: "",
    lastTickTs: 0,
    motionSeen: false,
    pendingShift: null,
    leaderboardBar: 0
};

// --- Elementy DOM ---
const $ = (id) => document.getElementById(id);
const els = {
    cloudStatus: $("cloud-status"),
    menu: $("menu"),
    barList: $("bar-list"),
    btnResume: $("btn-resume"),
    barName: $("bar-name"),
    pubName: $("pub-name"),
    btnRecipes: $("btn-recipes"),
    scoreDisplay: $("score-display"),
    orderDots: $("order-dots"),
    streakChip: $("streak-chip"),
    targetDrinkName: $("target-drink-name"),
    targetDrinkHint: $("target-drink-hint"),
    memoryBonusTag: $("memory-bonus-tag"),
    patienceFill: $("patience-fill"),
    patienceText: $("patience-text"),
    scene: $("scene"),
    fxLayer: $("fx-layer"),
    backWall: $("back-wall"),
    bartender: $("bartender"),
    bartenderBody: $("bartender-body"),
    bartenderSpeech: $("bartender-speech"),
    customer: $("customer"),
    customerBody: $("customer-body"),
    customerBubble: $("customer-bubble"),
    customerName: $("customer-name"),
    stirPad: $("stir-pad"),
    pourBottle: $("pour-bottle"),
    pourStream: $("pour-stream"),
    glassWrap: $("glass-wrap"),
    glassVessel: $("glass-vessel"),
    liquidLayers: $("liquid-layers"),
    bubbles: $("bubbles"),
    iceCubesLayer: $("ice-cubes-layer"),
    currentVolume: $("current-volume"),
    shakeIdealZone: $("shake-ideal-zone"),
    shakeProgress: $("shake-progress"),
    shakePercent: $("shake-percent"),
    sensorDebug: $("sensor-debug"),
    bottlesTrack: $("bottles-track"),
    selectedBottleLabel: $("selected-bottle-label"),
    mixTagsList: $("mix-tags-list"),
    btnPour: $("btn-pour"),
    btnShake: $("btn-shake"),
    btnServe: $("btn-serve"),
    btnDump: $("btn-dump"),
    btnSound: $("btn-sound"),
    btnSensor: $("btn-sensor-perm"),
    recipeDrawer: $("recipe-drawer"),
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

function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function flash(el, cls, ms) {
    restartAnim(el, cls);
    clearTimeout(el[`_t_${cls}`]);
    el[`_t_${cls}`] = setTimeout(() => el.classList.remove(cls), ms);
}

const currentLevel = () => LEVELS[state.levelIndex];
const bottleMap = () => Object.fromEntries(currentLevel().bottles.map(b => [b.id, b]));
const isModalOpen = () =>
    [els.menu, els.resultModal, els.shiftModal, els.leaderboardModal].some(m => !m.classList.contains("hidden"));
const themeColor = (name) => getComputedStyle(document.body).getPropertyValue(name).trim() || "#ffffff";
const swatch = (color) => `<i class="swatch" style="background:${color}"></i>`;

// --- Start i zmiany ---
function initGame() {
    els.bartenderBody.innerHTML = bartenderSVG();
    setMood(els.bartender, "neutral");
    setupEventListeners();
    setupAccelerometer();
    setupStirPad();
    setupDrawerGestures();
    updateSoundButton();
    applyBar(0);
    resetGlass();
    showMenu();
    setInterval(tickPatience, 100);
    connectCloud(setCloudBadge);
    registerServiceWorker();
}

function setCloudBadge(status, text, detail = "") {
    els.cloudStatus.className = `cloud-dot ${status}`;
    els.cloudStatus.title = `Chmura: ${text}${detail ? ` (${detail})` : ""}`;
}

// --- Menu ---
const ICON_LOCK = '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>';

function renderBarList() {
    els.barList.innerHTML = LEVELS.map((lvl, i) => {
        const open = isUnlocked(i);
        const best = progress.best[lvl.id] || 0;
        const prev = LEVELS[i - 1];
        const info = !open ? `Zdobądź ${prev.unlockScore} pkt w barze ${escapeHtml(prev.name)}` : best ? `Rekord: ${best} pkt` : escapeHtml(lvl.pub);
        return `
            <button type="button" class="bar-card ${lvl.themeClass} ${open ? "" : "locked"}" data-bar="${i}" ${open ? "" : "disabled"}>
                ${sceneSVG(lvl)}
                <span class="bar-card-text"><strong>${escapeHtml(lvl.name)}</strong><span>${info}</span></span>
                ${open ? "" : `<span class="bar-lock">${ICON_LOCK}</span>`}
            </button>`;
    }).join("");
}

function showMenu() {
    if (state.busy) return;
    stopPouring();
    closeRecipeDrawer();
    renderBarList();
    els.btnResume.classList.toggle("hidden", !state.orderActive);
    els.menu.classList.remove("hidden");
    els.menu.scrollTop = 0;
}

function hideMenu() {
    els.menu.classList.add("hidden");
    state.lastTickTs = performance.now();
}

function applyBar(index) {
    state.levelIndex = index;
    const lvl = currentLevel();
    const layout = Array.from(document.body.classList).find(c => c.startsWith("layout-")) || "layout-auto";
    document.body.className = `${lvl.themeClass} ${layout}`;
    document.querySelector('meta[name="theme-color"]').content = themeColor("--c-wood-dark");
    els.pubName.textContent = lvl.pub;
    els.barName.textContent = lvl.name;
    els.backWall.innerHTML = sceneSVG(lvl);
    renderBottlesCarousel(lvl.bottles);
    renderRecipesDrawer(lvl.recipes, lvl.bottles);
    selectBottle(0, true);
}

function startShift(index) {
    if (!isUnlocked(index)) return;
    applyBar(index);
    hideMenu();
    state.shiftScore = 0;
    state.orderNo = 0;
    state.streak = 0;
    state.shiftQueue = shuffle(currentLevel().recipes).slice(0, SHIFT_ORDERS);
    state.customerQueue = shuffle(currentLevel().customers);
    nextOrder();
}

// --- Zamówienia ---
function nextOrder() {
    if (state.orderNo >= SHIFT_ORDERS) {
        endShift();
        return;
    }
    const lvl = currentLevel();
    const recipe = state.shiftQueue[state.orderNo];
    const customer = state.customerQueue[state.orderNo % state.customerQueue.length];
    state.orderNo++;
    state.orderToken++;
    state.busy = false;
    closeRecipeDrawer();
    resetGlass();
    els.stirPad.classList.remove("serving");

    state.currentOrder = recipe;
    state.memoryBonusActive = true;
    state.patienceTotalMs = lvl.patienceSec * 1000;
    state.patienceLeftMs = state.patienceTotalMs;
    state.patienceMood = "";
    state.lastTickTs = performance.now();
    state.orderActive = true;

    els.customer.classList.remove("leave-happy", "leave-angry", "gone", "react-joy", "react-yuck");
    els.customerBody.innerHTML = customerSVG(customer.look);
    setMood(els.customer, "happy");
    restartAnim(els.customer, "enter");

    els.customerName.textContent = customer.name;
    els.targetDrinkHint.textContent = orderLine(customer, recipe);
    restartAnim(els.customerBubble, "pop");
    els.targetDrinkName.textContent = recipe.name;
    restartAnim(els.targetDrinkName, "pop");
    els.memoryBonusTag.textContent = "Premia +25%";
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

    state.pendingShift = {
        id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`,
        barIndex: state.levelIndex, score, orders: SHIFT_ORDERS, saved: false, savedLocally: false, timedOut: false
    };

    $("shift-title").textContent = `Koniec zmiany – ${lvl.name}`;
    $("shift-score").textContent = `${score} pkt`;
    let info = isRecord ? prevBest ? `Nowy rekord! Poprzedni: ${prevBest} pkt` : "Pierwszy wynik w tym barze!" : `Rekord baru: ${prevBest} pkt`;
    if (unlockedNow) {
        info += `<br>Odblokowano: <strong>${escapeHtml(LEVELS[nextIndex].name)}</strong>`;
    } else if (lvl.unlockScore !== null && progress.unlocked < nextIndex) {
        info += `<br>Do kolejnego baru brakuje ${lvl.unlockScore - score} pkt (próg: ${lvl.unlockScore}).`;
    }
    $("shift-info").innerHTML = info;
    $("btn-shift-next-bar").classList.toggle("hidden", !(nextIndex < LEVELS.length && isUnlocked(nextIndex)));
    els.shiftModal.classList.remove("hidden");

    if (isRecord || unlockedNow) {
        confetti();
        play("fanfare");
    } else {
        play("ding");
    }
    setBartenderMood(isRecord ? "delight" : "neutral", "Koniec zmiany!");
}

function updateHud() {
    if (els.scoreDisplay.textContent !== String(state.shiftScore)) {
        els.scoreDisplay.textContent = state.shiftScore;
        restartAnim(els.scoreDisplay, "bump");
    }
    els.orderDots.innerHTML = Array.from({ length: SHIFT_ORDERS }, (_, i) =>
        `<i class="${i < state.orderNo - 1 ? "done" : i === state.orderNo - 1 ? "current" : ""}"></i>`
    ).join("");
    els.streakChip.textContent = `Seria x${state.streak}`;
    els.streakChip.classList.toggle("hidden", state.streak < 2);
}

// --- Cierpliwość klienta ---
function tickPatience() {
    const now = performance.now();
    const dt = now - state.lastTickTs;
    state.lastTickTs = now;
    if (!state.orderActive || isModalOpen() || document.hidden) return;

    state.patienceLeftMs = Math.max(0, state.patienceLeftMs - dt);
    updatePatienceBar();
    updateCustomerPatienceMood();
    if (state.patienceLeftMs <= 0) customerLeft();
}

function updatePatienceBar() {
    const ratio = state.patienceTotalMs ? state.patienceLeftMs / state.patienceTotalMs : 1;
    els.patienceFill.style.width = `${ratio * 100}%`;
    els.patienceFill.classList.toggle("warn", ratio < 0.5 && ratio >= 0.2);
    els.patienceFill.classList.toggle("danger", ratio < 0.2);
    els.patienceText.textContent = `${Math.ceil(state.patienceLeftMs / 1000)} s`;
}

function updateCustomerPatienceMood() {
    const ratio = state.patienceLeftMs / state.patienceTotalMs;
    const mood = ratio > 0.85 ? "happy" : ratio > 0.5 ? "neutral" : ratio > 0.22 ? "annoyed" : "angry";
    if (mood === state.patienceMood) return;
    state.patienceMood = mood;
    setMood(els.customer, mood);
    if (mood === "angry") {
        els.targetDrinkHint.textContent = waitingLine();
        restartAnim(els.customerBubble, "pop");
        flash(els.customer, "react-yuck", 1000);
    }
}

function customerLeft() {
    state.orderActive = false;
    state.busy = true;
    stopPouring();
    state.streak = 0;
    updateHud();
    vibrateDevice([80, 50, 80]);
    play("leave");
    setMood(els.customer, "angry");
    els.customer.classList.add("leave-angry");
    els.targetDrinkHint.textContent = leavingLine();
    restartAnim(els.customerBubble, "pop");
    setBartenderMood("sad", "No i poszedł…");
    setTimeout(() => showResultModal({ stars: 0, title: "Klient wyszedł!", comment: "Za długo to trwało. Tym razem bez punktów." }), 900);
}

// --- Karuzela i księga ---
const LOOP_COPIES = 5;
const loop = { on: false, width: 0, touching: false, timer: null };

function bottleCard(bottle, idx, clone) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "bottle-card";
    card.dataset.index = idx;
    if (clone) {
        card.tabIndex = -1;
        card.setAttribute("aria-hidden", "true");
    }
    card.innerHTML = `${bottle.type === "extra" ? iceSVG() : bottleSVG(bottle)}<div class="bottle-name">${escapeHtml(bottle.name)}</div>`;
    card.addEventListener("click", () => selectBottle(idx));
    return card;
}

function renderBottlesCarousel(bottles) {
    const track = els.bottlesTrack;
    const addSet = (clone) => bottles.forEach((b, i) => track.appendChild(bottleCard(b, i, clone)));
    track.innerHTML = "";
    addSet(false);
    loop.on = getComputedStyle(track).flexWrap === "nowrap" && track.scrollWidth > track.clientWidth + 2;
    track.classList.toggle("looped", loop.on);
    if (!loop.on) return;
    for (let i = 1; i < LOOP_COPIES; i++) addSet(true);
    loop.width = track.children[bottles.length].offsetLeft - track.children[0].offsetLeft;
    track.scrollLeft = loop.width * 2;
}

function recenterLoop() {
    if (!loop.on || !loop.width) return;
    const shift = 2 - Math.floor(els.bottlesTrack.scrollLeft / loop.width + 0.01);
    if (shift) els.bottlesTrack.scrollLeft += shift * loop.width;
}

function setupCarousel() {
    const track = els.bottlesTrack;
    track.addEventListener("scroll", () => {
        const pos = track.scrollLeft / loop.width;
        if (pos < 0.4 || pos > 3.6) recenterLoop();
        clearTimeout(loop.timer);
        loop.timer = setTimeout(() => { if (!loop.touching) recenterLoop(); }, 160);
    }, { passive: true });
    track.addEventListener("touchstart", () => { loop.touching = true; }, { passive: true });
    ["touchend", "touchcancel"].forEach(ev => track.addEventListener(ev, () => { loop.touching = false; }, { passive: true }));
    const step = (dir) => track.scrollBy({ left: dir * track.children[0].offsetWidth * 2, behavior: "smooth" });
    $("carousel-prev").addEventListener("click", () => step(-1));
    $("carousel-next").addEventListener("click", () => step(1));

    let lastWidth = window.innerWidth;
    window.addEventListener("resize", () => {
        if (window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        refreshCarousel();
    });
}

function refreshCarousel() {
    renderBottlesCarousel(currentLevel().bottles);
    selectBottle(state.selectedBottleIndex, true);
}

function selectBottle(idx, silent = false) {
    const bottle = currentLevel().bottles[idx];
    const isIce = bottle.type === "extra";
    state.selectedBottleIndex = idx;
    els.selectedBottleLabel.textContent = bottle.name;
    els.bottlesTrack.querySelectorAll(".bottle-card").forEach(c => c.classList.toggle("selected", Number(c.dataset.index) === idx));
    els.btnPour.querySelector(".btn-title").textContent = isIce ? "DODAJ" : "NALEJ";
    els.btnPour.querySelector(".btn-sub").textContent = isIce ? "lód do szklanki" : "przytrzymaj";
    if (!isIce) els.pourBottle.innerHTML = bottleSVG(bottle);
    if (!silent) play("click");
}

function describeShake([lo, hi]) {
    if (lo === 0) return `Nie wstrząsać (max ${hi}%)`;
    return `${lo}% – ${hi}%`;
}

const liquidParts = (liquids, map) => Object.entries(liquids).map(([id, ml]) => ({
    color: map[id]?.color || "#ffffff",
    weight: ml * (map[id]?.tint ?? 1)
}));

function drinkPicture(recipe, liquids, map, { ice, mixed }) {
    const layers = mixed
        ? [{ color: mixColors(liquidParts(liquids, map)), weight: 1 }]
        : Object.entries(liquids).map(([id, ml]) => ({ color: map[id]?.color || "#ffffff", weight: ml }));
    return drinkSVG({ glass: recipe.glass, garnish: recipe.garnish, ice }, layers, !mixed);
}

const recipePicture = (r, map) => drinkPicture(r, r.liquids, map, { ice: r.needIce, mixed: !r.layered });

function renderRecipesDrawer(recipes, bottles) {
    const map = Object.fromEntries(bottles.map(b => [b.id, b]));
    els.recipesListContainer.innerHTML = recipes.map(r => {
        const ingRows = Object.entries(r.liquids)
            .map(([id, ml]) => `<div class="recipe-ing-row"><span>${swatch(map[id].color)}${escapeHtml(map[id].name)}</span><strong>${ml} ml</strong></div>`)
            .join("");
        return `
            <div class="recipe-card">
                <div class="recipe-head">${recipePicture(r, map)}<h3>${escapeHtml(r.name)}</h3></div>
                ${ingRows}
                <div class="recipe-ing-row"><span>Lód</span><strong>${r.needIce ? "Tak" : "Bez lodu"}</strong></div>
                <div class="recipe-ing-row"><span>Mieszanie</span><strong>${describeShake(r.idealShake)}</strong></div>
            </div>`;
    }).join("");
}

function openRecipeDrawer() {
    if (!state.orderActive || isModalOpen()) return;
    const buttonTop = els.btnRecipes.getBoundingClientRect().top;
    const fits = buttonTop > 320 && buttonTop < window.innerHeight - 20;
    els.recipeDrawer.style.height = fits ? `${buttonTop - 6}px` : "";
    els.recipeDrawer.classList.add("open");
    updateRecipeButton(true);
    play("click");
    if (state.memoryBonusActive) {
        state.memoryBonusActive = false;
        els.memoryBonusTag.classList.add("lost");
        updateIdealZone();
    }
}

function closeRecipeDrawer() {
    els.recipeDrawer.classList.remove("open");
    updateRecipeButton(false);
}

function toggleRecipeDrawer() {
    if (els.recipeDrawer.classList.contains("open")) closeRecipeDrawer();
    else openRecipeDrawer();
}

function updateRecipeButton(open) {
    els.btnRecipes.querySelector("span").textContent = open ? "Zamknij księgę" : "Księga przepisów";
    els.btnRecipes.setAttribute("aria-expanded", String(open));
}

function updateIdealZone() {
    const recipe = state.currentOrder;
    if (!recipe || state.memoryBonusActive) {
        els.shakeIdealZone.classList.add("hidden");
        return;
    }
    const [lo, hi] = recipe.idealShake;
    els.shakeIdealZone.style.bottom = `${lo}%`;
    els.shakeIdealZone.style.height = `${hi - lo}%`;
    els.shakeIdealZone.classList.remove("hidden");
}

// --- Nalewanie i mieszanie ---
function getTotalVolume() {
    return Object.values(state.pouredLiquids).reduce((acc, v) => acc + v, 0);
}

function startPouring(e) {
    if (e) e.preventDefault();
    unlockAudio();
    if (!state.orderActive) return;
    const bottle = currentLevel().bottles[state.selectedBottleIndex];
    els.btnPour.classList.add("held");

    if (bottle.type === "extra") {
        if (!state.hasIce) {
            state.hasIce = true;
            els.iceCubesLayer.innerHTML = '<span class="ice"></span><span class="ice"></span><span class="ice"></span>';
            vibrateDevice(30);
            play("ice");
            setBartenderMood("neutral", "Lód w szklance!");
            updateGlassVisuals();
            setTimeout(() => {
                const c = centerOf(els.glassVessel, els.scene);
                burst(els.fxLayer, c.x, c.y, "rgba(230,245,255,.9)", 8, 40);
            }, 350);
        }
        return;
    }

    if (state.isPouring || getTotalVolume() >= CONFIG.MAX_GLASS_ML) return;
    state.isPouring = true;
    els.pourBottle.classList.add("pouring");
    els.pourStream.style.backgroundColor = bottle.color;
    els.pourStream.classList.remove("hidden");
    pourStart();

    const tick = () => {
        if (!state.orderActive || getTotalVolume() >= CONFIG.MAX_GLASS_ML) {
            stopPouring();
            if (state.orderActive) {
                setBartenderMood("shock", "Pełna szklanka!");
                const c = centerOf(els.glassVessel, els.scene);
                burst(els.fxLayer, c.x, c.y - 50, bottle.color, 10, 50);
            }
            return;
        }
        state.pouredLiquids[bottle.id] = (state.pouredLiquids[bottle.id] || 0) + CONFIG.POUR_STEP_ML;
        updateGlassVisuals();
    };
    tick();
    if (!state.isPouring) return;
    state.pourDelay = setTimeout(() => { state.pourInterval = setInterval(tick, CONFIG.POUR_TICK_MS); }, CONFIG.POUR_HOLD_MS);
}

function stopPouring() {
    els.btnPour.classList.remove("held");
    if (!state.isPouring) return;
    state.isPouring = false;
    clearTimeout(state.pourDelay);
    clearInterval(state.pourInterval);
    state.pourInterval = null;
    els.pourStream.classList.add("hidden");
    els.pourBottle.classList.remove("pouring");
    pourStop();
}

function addShakeEnergy(amount) {
    if (!state.orderActive || isModalOpen()) return;
    if (getTotalVolume() === 0) {
        setBartenderMood("sad", "Najpierw coś nalej!");
        return;
    }
    if (state.exploded) return;

    state.shakeAmount = Math.min(CONFIG.EXPLODE_AT, state.shakeAmount + amount);
    els.shakeProgress.style.height = `${state.shakeAmount}%`;
    els.shakePercent.textContent = `${Math.round(state.shakeAmount)}%`;
    updateGlassVisuals();

    restartAnim(els.glassWrap, "wobble");
    flash(els.bartender, "wiggle", 260);
    els.bartender.classList.add("mixing");
    clearTimeout(els.bartender._mixing);
    els.bartender._mixing = setTimeout(() => els.bartender.classList.remove("mixing"), 900);
    const now = performance.now();
    if (now - state.lastShakeSoundTs > 90) {
        state.lastShakeSoundTs = now;
        play("shake");
    }

    const [lo, hi] = state.currentOrder.idealShake;
    const c = centerOf(els.glassVessel, els.scene);
    if (state.shakeAmount >= CONFIG.EXPLODE_AT) {
        explode(c);
    } else if (state.shakeAmount > hi && !state.overNotified) {
        state.overNotified = true;
        setBartenderMood("shock", lo === 0 ? "Tego się nie wstrząsa!" : "Za długo! Podawaj!");
        burst(els.fxLayer, c.x, c.y - 40, currentMixColor(), 6, 40);
    } else if (lo > 0 && state.shakeAmount >= lo && state.shakeAmount <= hi && !state.idealNotified) {
        state.idealNotified = true;
        vibrateDevice(40);
        play("pop");
        setBartenderMood("happy", "Idealnie! Podawaj!");
        burst(els.fxLayer, c.x, c.y - 30, themeColor("--c-accent"), 10, 50);
    }
}

function explode(c) {
    state.exploded = true;
    vibrateDevice([120, 60, 180]);
    play("explode");
    burst(els.fxLayer, c.x, c.y, currentMixColor(), 24, 130);
    burst(els.fxLayer, c.x, c.y, "#ffffff", 8, 70);
    popText(els.fxLayer, c.x, c.y - 20, "BUM!", "boom");
    restartAnim(els.scene, "quake");
    els.bartender.classList.add("sooty");
    setTimeout(() => els.bartender.classList.remove("sooty"), 3500);
    setBartenderMood("shock", "Ups…");
    setMood(els.customer, "shock");
    const token = state.orderToken;
    setTimeout(() => {
        if (state.orderActive && token === state.orderToken) setMood(els.customer, state.patienceMood || "neutral");
    }, 1500);
}

function currentMixColor() {
    return mixColors(liquidParts(state.pouredLiquids, bottleMap()));
}

function updateGlassVisuals() {
    const map = bottleMap();
    const total = getTotalVolume();
    els.currentVolume.textContent = total;

    const mix = Math.min(1, state.shakeAmount / CONFIG.FULL_MIX_AT);
    const blend = currentMixColor();
    const entries = Object.entries(state.pouredLiquids);
    const layers = els.liquidLayers.children;
    while (layers.length > entries.length) els.liquidLayers.lastChild.remove();
    entries.forEach(([id, ml], i) => {
        let layer = layers[i];
        if (!layer) {
            layer = document.createElement("div");
            layer.className = "liquid-layer";
            els.liquidLayers.appendChild(layer);
        }
        layer.style.height = `${(ml / CONFIG.MAX_GLASS_ML) * 100}%`;
        layer.style.backgroundColor = lerpColor(map[id]?.color || "#ffffff", blend, mix);
    });

    const fillPct = (total / CONFIG.MAX_GLASS_ML) * 100;
    const fizzy = entries.some(([id]) => map[id]?.fizzy);
    els.bubbles.classList.toggle("on", fizzy && total > 0);
    els.bubbles.style.height = `${fillPct}%`;
    els.iceCubesLayer.style.bottom = `max(6px, calc(${fillPct}% - var(--ice) * 0.8))`;

    const tags = entries.map(([id, ml]) => `<span class="mix-pill">${swatch(map[id]?.color)}${escapeHtml(map[id]?.name)}: ${ml} ml</span>`);
    if (state.hasIce) tags.push(`<span class="mix-pill">Lód</span>`);
    els.mixTagsList.innerHTML = tags.length ? tags.join("") : "Pusto";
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
    els.liquidLayers.innerHTML = "";
    els.shakeProgress.style.height = "0%";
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
    state.busy = true;
    stopPouring();
    closeRecipeDrawer();

    const result = scoreDrink(recipe, {
        liquids: state.pouredLiquids, ice: state.hasIce, shake: state.shakeAmount, exploded: state.exploded
    });
    const { points, stars } = result;
    const memoryBonus = state.memoryBonusActive ? Math.round(points * CONFIG.MEMORY_BONUS) : 0;
    const speedBonus = Math.round(points * CONFIG.SPEED_BONUS_MAX * state.patienceLeftMs / state.patienceTotalMs);

    state.streak = stars >= 2 ? state.streak + 1 : 0;
    const streakBonus = Math.max(0, state.streak - 1) * CONFIG.STREAK_BONUS;
    const total = points + memoryBonus + speedBonus + streakBonus;
    state.shiftScore += total;
    updateHud();

    serveAnimation(stars, total).then(() => {
        showResultModal({
            stars,
            score: total,
            comment: state.exploded ? "Shaker wybuchł, klient dostał resztki." : `${recipe.name}. ${VERDICTS[stars]}`,
            rows: resultRows(recipe, result),
            bonuses: [
                ["Za drinka", points],
                ["Z pamięci", memoryBonus],
                ["Za szybkość", speedBonus],
                [`Seria x${state.streak}`, streakBonus]
            ].filter(([, value], i) => i === 0 || value > 0),
            picture: drinkPicture(recipe, state.pouredLiquids, bottleMap(), { ice: state.hasIce, mixed: state.shakeAmount > 20 || !recipe.layered })
        });
        const leave = stars >= 1 ? "leave-happy" : "leave-angry";
        setTimeout(() => els.customer.classList.add(leave), 300);
    });
}

const VERDICTS = ["Klient odsunął szklankę.", "Da się wypić, ale bez szału.", "Dobra robota.", "Lepiej się nie da."];
const grade = (rate) => rate >= 0.9 ? "good" : rate >= 0.5 ? "mid" : "bad";

function resultRows(recipe, { rows, shakeRate, iceOk }) {
    const map = bottleMap();
    const [lo, hi] = recipe.idealShake;
    const shake = Math.round(state.shakeAmount);
    const shakeText = state.exploded ? "wybuch" : shakeRate === 1 ? `${shake}%, w sam raz` : lo === 0 ? `${shake}%, miało być do ${hi}%` : `${shake}%, miało być ${lo}–${hi}%`;
    const iceText = iceOk ? (recipe.needIce ? "jest" : "bez lodu, dobrze") : recipe.needIce ? "zabrakło" : "niepotrzebny";
    return [
        ...rows.map(r => ({
            label: map[r.id]?.name || r.id,
            color: map[r.id]?.color,
            text: r.target ? `${r.actual} z ${r.target} ml` : `${r.actual} ml, niepotrzebne`,
            grade: grade(r.accuracy)
        })),
        { label: "Mieszanie", text: shakeText, grade: grade(shakeRate) },
        { label: "Lód", text: iceText, grade: iceOk ? "good" : "bad" }
    ];
}

function serveAnimation(stars, total) {
    return new Promise(resolve => {
        const glass = centerOf(els.glassVessel, els.scene);
        const cust = centerOf(els.customerBody, els.scene);
        els.stirPad.style.setProperty("--serve-dx", `${cust.x - glass.x - 10}px`);
        els.stirPad.classList.add("serving");
        play("pop");

        setTimeout(() => {
            const mood = ["disgust", "neutral", "happy", "delight"][stars];
            setMood(els.customer, mood);
            els.targetDrinkHint.textContent = servedLine(stars);
            restartAnim(els.customerBubble, "pop");
            if (stars >= 2) flash(els.customer, "react-joy", 950);
            if (stars === 0) flash(els.customer, "react-yuck", 1000);
            popText(els.fxLayer, cust.x, cust.y - 50, `+${total}`, stars === 0 ? "bad" : "");
            if (state.streak >= 2) {
                setTimeout(() => popText(els.fxLayer, cust.x - 20, cust.y - 20, `Seria x${state.streak}!`, "combo"), 250);
            }
            if (stars === 3) burst(els.fxLayer, cust.x, cust.y - 40, themeColor("--c-accent"), 18, 90);
            play(stars >= 2 ? "good" : stars === 1 ? "ok" : "bad");
            setBartenderMood(stars >= 2 ? "happy" : stars === 1 ? "neutral" : "sad",
                ["Oj…", "Może być.", "No i git!", "Mam to we krwi!"][stars]);
            if (stars >= 2) flash(els.bartender, "cheer", 950);
        }, 480);

        setTimeout(resolve, 1350);
    });
}

function showResultModal({ stars, score = null, title = null, comment, rows = [], bonuses = [], picture = "" }) {
    state.busy = false;
    $("result-drink").innerHTML = picture;
    $("result-stars").querySelectorAll("span").forEach((s, i) => {
        s.classList.toggle("on", i < stars);
        s.style.animationDelay = `${0.15 + i * 0.18}s`;
    });

    const titleEl = $("result-title");
    if (title) {
        titleEl.textContent = title;
    } else {
        countUp(titleEl, score, (v) => `+${v} pkt`);
    }
    $("result-comment").textContent = comment;

    const breakdown = $("result-breakdown");
    breakdown.innerHTML =
        rows.map(r => `<div class="bd-row ${r.grade}"><span>${r.color ? swatch(r.color) : ""}${escapeHtml(r.label)}</span><strong>${r.text}</strong></div>`).join("") +
        (bonuses.length ? `<div class="bd-sum">${bonuses.map(([label, value]) => `<div><span>${label}</span><strong>+${value}</strong></div>`).join("")}</div>` : "");
    breakdown.classList.toggle("hidden", !rows.length);

    els.btnNextOrder.textContent = state.orderNo >= SHIFT_ORDERS ? "Zakończ zmianę" : "Następne zamówienie";
    els.resultModal.classList.remove("hidden");
}

function countUp(el, target, format) {
    const start = performance.now();
    const dur = 650;
    const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        el.textContent = format(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function setBartenderMood(mood, speechText) {
    setMood(els.bartender, mood);
    if (els.bartenderSpeech.textContent !== speechText) {
        els.bartenderSpeech.textContent = speechText;
        restartAnim(els.bartenderSpeech, "pop");
    }
}

// --- Sensory i gesty ---
function vibrateDevice(pattern) {
    if (typeof navigator.vibrate === "function") {
        try { navigator.vibrate(pattern); } catch (_) {}
    }
}

function setupAccelerometer() {
    window.addEventListener("devicemotion", handleMotionEvent);
    setTimeout(() => {
        const needsPermission = typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function";
        if (!state.motionSeen && needsPermission && matchMedia("(pointer: coarse)").matches) {
            els.btnSensor.classList.remove("hidden");
        }
    }, 1500);
    setTimeout(() => {
        if (!state.motionSeen && matchMedia("(pointer: coarse)").matches) {
            els.sensorDebug.textContent = window.isSecureContext ? "Brak danych z czujnika ruchu" : "Czujnik ruchu wymaga HTTPS";
        }
    }, 4000);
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
    state.motionSeen = true;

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
    unlockAudio();
    if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
        try {
            const response = await DeviceMotionEvent.requestPermission();
            els.sensorDebug.textContent = response === "granted" ? "Czujnik ruchu: aktywny" : "Czujnik ruchu: brak zgody";
            if (response === "granted") els.btnSensor.classList.add("hidden");
        } catch (err) {
            els.sensorDebug.textContent = "Czujnik ruchu: błąd uprawnień";
        }
    }
}

function setupStirPad() {
    let active = false;
    let lastAngle = 0;
    let accumulated = 0;
    const QUARTER = Math.PI / 2;

    const angleOf = (e) => {
        const r = els.glassVessel.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        return { angle: Math.atan2(dy, dx), dist: Math.hypot(dx, dy) };
    };

    els.stirPad.addEventListener("pointerdown", e => {
        unlockAudio();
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
    const onSwipe = (el, canStart, onEnd) => {
        let start = null;
        el.addEventListener("touchstart", e => {
            const t = e.changedTouches[0];
            start = canStart(t) ? { x: t.clientX, y: t.clientY } : null;
        }, { passive: true });
        el.addEventListener("touchend", e => {
            if (!start) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - start.x;
            const dy = t.clientY - start.y;
            start = null;
            if (Math.abs(dx) > MIN_SWIPE && Math.abs(dx) > Math.abs(dy) * 1.5) onEnd(dx);
        }, { passive: true });
    };
    onSwipe(document, t => t.clientX > window.innerWidth - EDGE_PX, dx => { if (dx < 0) openRecipeDrawer(); });
    onSwipe(els.recipeDrawer, () => true, dx => { if (dx > 0) closeRecipeDrawer(); });
}

// --- Dźwięk ---
const ICON_SOUND_ON = '<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
const ICON_SOUND_OFF = '<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';

function updateSoundButton() {
    els.btnSound.innerHTML = isMuted() ? ICON_SOUND_OFF : ICON_SOUND_ON;
    els.btnSound.title = isMuted() ? "Włącz dźwięk" : "Wycisz";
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
        els.saveFormNote.textContent = `Ukończ zmianę (${SHIFT_ORDERS} zamówienia), żeby zapisać wynik.`;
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
    const barId = LEVELS[barIndex].id;
    els.leaderboardTbody.innerHTML = `<tr><td colspan="4">Pobieranie danych…</td></tr>`;
    if (!isCloudOnline()) {
        renderScores(await fetchScores(barId));
        await connectCloud(setCloudBadge);
        if (!isCloudOnline() || barIndex !== state.leaderboardBar) return;
    }
    const result = await fetchScores(barId);
    if (barIndex === state.leaderboardBar) renderScores(result);
}

function renderScores({ rows, where, error }) {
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
    els.saveFormNote.textContent = "Zapisywanie…";
    if (!isCloudOnline()) await connectCloud(setCloudBadge);
    const error = await saveScore(LEVELS[p.barIndex].id, playerName, p);
    submitBtn.disabled = false;
    try { localStorage.setItem("gbp_last_name", playerName); } catch (_) {}

    p.saved = !error;
    renderSaveForm();
    els.saveFormNote.textContent = error
        ? `Nie udało się wysłać do chmury (${error}). Wynik jest zapisany lokalnie, możesz spróbować ponownie.`
        : "Zapisano w chmurze.";
    play(error ? "bad" : "ding");
    await refreshLeaderboard();
}

// --- Zdarzenia ---
function setupEventListeners() {
    document.addEventListener("pointerdown", unlockAudio, { passive: true });

    $("btn-menu").addEventListener("click", showMenu);
    els.btnResume.addEventListener("click", hideMenu);
    els.barList.addEventListener("click", e => {
        const card = e.target.closest(".bar-card");
        if (!card || card.disabled) return;
        play("pop");
        startShift(Number(card.dataset.bar));
    });

    document.querySelectorAll(".dev-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".dev-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            document.body.className = `${currentLevel().themeClass} layout-${btn.dataset.mode}`;
            refreshCarousel();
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
        if (!state.orderActive || getTotalVolume() === 0 && !state.hasIce) return;
        const c = centerOf(els.glassVessel, els.scene);
        burst(els.fxLayer, c.x, c.y + 20, currentMixColor(), 10, 50);
        resetGlass();
        setBartenderMood("neutral", "Wylane! Od nowa.");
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
        startShift(state.levelIndex);
    });
    $("btn-shift-next-bar").addEventListener("click", () => {
        els.shiftModal.classList.add("hidden");
        startShift(state.levelIndex + 1);
    });
    $("btn-shift-menu").addEventListener("click", () => {
        els.shiftModal.classList.add("hidden");
        showMenu();
    });

    setupCarousel();

    els.btnRecipes.addEventListener("click", toggleRecipeDrawer);
    $("btn-close-drawer").addEventListener("click", closeRecipeDrawer);

    els.btnSensor.addEventListener("click", requestSensorPermission);
    els.btnSound.addEventListener("click", () => {
        unlockAudio();
        setMuted(!isMuted());
        updateSoundButton();
        play("click");
    });

    $("btn-leaderboard").addEventListener("click", () => { if (!state.busy) openLeaderboardModal(); });
    $("btn-close-leaderboard").addEventListener("click", () => {
        els.leaderboardModal.classList.add("hidden");
        state.lastTickTs = performance.now();
        if (!state.orderActive && state.orderNo >= SHIFT_ORDERS && els.menu.classList.contains("hidden") && els.resultModal.classList.contains("hidden")) {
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

if (["localhost", "127.0.0.1"].includes(location.hostname)) window.__gbp = { state, progress, CONFIG };

initGame();
