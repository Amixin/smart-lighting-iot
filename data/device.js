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