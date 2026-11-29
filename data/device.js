// Pociatocny stav zariadenia
export function createState() {
    return calculateReadings({
        mainLight: false,
        extraLight: false,
        brightness: 50,
        ambient: 200,
        temperature: 23
    });
}

// Vypocet osvetlenosti a prikonu
export function calculateReadings(state) {
    const mainPower = state.mainLight
        ? 12 * state.brightness / 100
        : 0;

    const extraPower = state.extraLight ? 5 : 0;

    const mainLux = state.mainLight
        ? state.brightness * 3
        : 0;

    const extraLux = state.extraLight ? 120 : 0;

    return {
        ...state,
        lux: Math.round(state.ambient + mainLux + extraLux),
        power: Number((mainPower + extraPower).toFixed(1)),
        updatedAt: new Date().toISOString()
    };
}
// Zapnutie a vypnutie osvetlenia
export function setLight(state, light, value) {
    if (!["mainLight", "extraLight"].includes(light)) {
        throw new Error("Nezname osvetlenie");
    }

    if (typeof value !== "boolean") {
        throw new TypeError("Neplatny stav osvetlenia");
    }

    return calculateReadings({
        ...state,
        [light]: value
    });
}

// Nastavenie jasu a kontrola vstupnych hodnot
export function setBrightness(state, value) {
    if (!Number.isInteger(value)) {
        throw new TypeError("Jas musi byt cele cislo");
    }

    if (value < 0 || value > 100) {
        throw new RangeError("Jas musi byt v rozsahu 0-100");
    }

    return calculateReadings({
        ...state,
        brightness: value
    });
}
// Obmedzenie hodnoty na povoleny rozsah
function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

// Simulacia zmien hodnot senzorov
export function simulateSensors(state, random = Math.random) {
    const ambient = clamp(
        state.ambient + (random() - 0.5) * 30,
        0,
        800
    );

    const temperature = clamp(
        state.temperature + (random() - 0.5) * 0.4,
        15,
        35
    );

    return calculateReadings({
        ...state,
        ambient: Math.round(ambient),
        temperature: Number(temperature.toFixed(1))
    });
}

// Prevod stavu zariadenia do formatu JSON
export function getStateJSON(state) {
    return JSON.stringify(state);
}