import test from "node:test";
import assert from "node:assert/strict";

import {
    createState,
    setLight,
    setBrightness,
    simulateSensors,
    getStateJSON
} from "../data/device.js";

// Test 1: Pociatocny stav zariadenia
test("Pociatocny stav zariadenia", () => {
    const state = createState();

    assert.equal(state.mainLight, false);
    assert.equal(state.extraLight, false);
    assert.equal(state.brightness, 50);
    assert.equal(state.power, 0);
});

// Test 2: Zapnutie hlavneho osvetlenia
test("Zapnutie hlavneho osvetlenia", () => {
    const state = setLight(
        createState(), "mainLight", true
    );

    assert.equal(state.mainLight, true);
    assert.equal(state.extraLight, false);
    assert.equal(state.power, 6);
});

// Test 3: Vypnutie hlavneho osvetlenia
test("Vypnutie hlavneho osvetlenia", () => {
    let state = createState();

    state = setLight(state, "mainLight", true);
    state = setLight(state, "mainLight", false);

    assert.equal(state.mainLight, false);
    assert.equal(state.power, 0);
});

// Test 4: Zapnutie doplnkoveho osvetlenia
test("Zapnutie doplnkoveho osvetlenia", () => {
    const state = setLight(
        createState(), "extraLight", true
    );

    assert.equal(state.extraLight, true);
    assert.equal(state.mainLight, false);
    assert.equal(state.power, 5);
});

// Test 5: Nastavenie jasu
test("Nastavenie jasu na 100 percent", () => {
    let state = createState();

    state = setLight(state, "mainLight", true);
    state = setBrightness(state, 100);

    assert.equal(state.brightness, 100);
    assert.equal(state.power, 12);
});

// Test 6: Neplatny rozsah jasu
test("Odmietnutie neplatneho rozsahu jasu", () => {
    assert.throws(
        () => setBrightness(createState(), 150),
        RangeError
    );

    assert.throws(
        () => setBrightness(createState(), -10),
        RangeError
    );
});

// Test 7: Neplatny datovy typ
test("Odmietnutie neplatneho datoveho typu", () => {
    assert.throws(
        () => setBrightness(createState(), "abc"),
        TypeError
    );
});

// Test 8: Maximalny prikon
test("Maximalny prikon oboch svetiel", () => {
    let state = createState();

    state = setLight(state, "mainLight", true);
    state = setLight(state, "extraLight", true);
    state = setBrightness(state, 100);

    assert.equal(state.power, 17);
});

// Test 9: Simulacia senzorov
test("Simulacia a rozsah hodnot senzorov", () => {
    let state = createState();

    const updated = simulateSensors(state, () => 1);

    assert.notEqual(updated.ambient, state.ambient);
    assert.notEqual(updated.temperature, state.temperature);

    for (let i = 0; i < 100; i++) {
        state = simulateSensors(state);

        assert.ok(state.ambient >= 0);
        assert.ok(state.ambient <= 800);
        assert.ok(state.temperature >= 15);
        assert.ok(state.temperature <= 35);
    }
});

// Test 10: Spracovanie JSON
test("Spracovanie stavu vo formate JSON", () => {
    const state = createState();
    const json = getStateJSON(state);
    const parsed = JSON.parse(json);

    assert.equal(typeof json, "string");
    assert.deepEqual(parsed, state);
});