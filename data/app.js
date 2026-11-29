import {
    createState,
    setLight,
    setBrightness,
    simulateSensors,
    getStateJSON
} from "./device.js";

// Aktualny stav zariadenia
let state = createState();

// Ziskanie ovladacich prvkov z HTML
const mainButton = document.getElementById("mainLight");
const extraButton = document.getElementById("extraLight");
const brightnessInput = document.getElementById("brightness");

// Aktualizacia stavu osvetlenia
function renderLight(button, statusId, enabled) {
    button.classList.toggle("active", enabled);

    button.textContent = enabled
        ? "Vypnúť"
        : "Zapnúť";

    button.setAttribute("aria-pressed", String(enabled));

    document.getElementById(statusId).textContent = enabled
        ? "Zapnuté"
        : "Vypnuté";
}

// Aktualizacia zobrazovanych udajov
function render() {
    const data = JSON.parse(getStateJSON(state));

    document.getElementById("lux").textContent = data.lux;

    document.getElementById("temperature").textContent =
        data.temperature.toFixed(1);

    document.getElementById("power").textContent =
        data.power.toFixed(1);

    document.getElementById("brightnessValue").textContent =
        data.brightness;

    brightnessInput.value = data.brightness;

    renderLight(mainButton, "mainStatus", data.mainLight);
    renderLight(extraButton, "extraStatus", data.extraLight);

    document.getElementById("lastUpdate").textContent =
        new Date(data.updatedAt).toLocaleTimeString("sk-SK");

    document.getElementById("jsonState").textContent =
        JSON.stringify(data, null, 2);
}

// Ovladanie hlavneho osvetlenia
mainButton.addEventListener("click", () => {
    state = setLight(state, "mainLight", !state.mainLight);
    render();
});

// Ovladanie doplnkoveho osvetlenia
extraButton.addEventListener("click", () => {
    state = setLight(state, "extraLight", !state.extraLight);
    render();
});

// Regulacia jasu a osetrenie chyb
brightnessInput.addEventListener("input", () => {
    try {
        state = setBrightness(
            state,
            brightnessInput.valueAsNumber
        );
    } catch (error) {
        console.error(error.message);
        alert("Neplatná hodnota jasu.");
    }

    render();
});

// Automaticka aktualizacia kazde 2 sekundy
setInterval(() => {
    state = simulateSensors(state);
    render();
}, 2000);

// Pociatocne zobrazenie udajov
render();