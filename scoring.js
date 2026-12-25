// --- Wagi ---
const POINTS = { liquids: 600, shake: 250, ice: 150 };
const STARS = [400, 750, 900];
const SHAKE_LOSS = 1.5;

const sum = (obj) => Object.values(obj).reduce((a, v) => a + v, 0);

// --- Składniki ---
function rateLiquids(recipe, poured) {
    const total = sum(recipe.liquids);
    const ids = Object.keys(recipe.liquids);
    let share = 0;

    const rows = ids.map(id => {
        const target = recipe.liquids[id];
        const actual = poured[id] || 0;
        const miss = actual < target ? (target - actual) / target : (actual - target) / Math.max(target, 20);
        const accuracy = Math.max(0, 1 - miss);
        share += accuracy * (0.35 / ids.length + 0.65 * target / total);
        return { id, target, actual, accuracy };
    });

    Object.entries(poured).forEach(([id, actual]) => {
        if (recipe.liquids[id] || !actual) return;
        share -= actual / total;
        rows.push({ id, target: 0, actual, accuracy: 0 });
    });
    return { rows, share: Math.max(0, share) };
}

function rateShake([lo, hi], amount, exploded) {
    if (exploded) return 0;
    const dist = Math.max(lo - amount, amount - hi, 0);
    return Math.max(0, 1 - dist * SHAKE_LOSS / 100);
}

// --- Wynik ---
export function scoreDrink(recipe, { liquids, ice, shake, exploded }) {
    const { rows, share } = rateLiquids(recipe, liquids);
    const shakeRate = rateShake(recipe.idealShake, shake, exploded);
    const iceOk = recipe.needIce === ice;
    const extras = shakeRate * POINTS.shake + (iceOk ? POINTS.ice : 0);
    const raw = share * POINTS.liquids + extras * Math.sqrt(share);
    const points = Math.round(exploded ? raw * 0.5 : raw);
    return { points, stars: STARS.filter(t => points >= t).length, rows, shakeRate, iceOk };
}
