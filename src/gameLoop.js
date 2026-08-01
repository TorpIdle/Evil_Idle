// ======================
// EVIL IDLE v0.5.6
// GAME LOOP
// ======================

import {
    spawnAdventurers,
    createCurrentEncounter,
    fight,
    generateDarkInfluence
} from "./systems.js";

import { updateDisplay, updateShopAffordability } from "./render.js";

import {
    getLastUpdate,
    setLastUpdate
} from "./state.js";

const SIMULATION_STEP = 0.05;
const MAX_CATCH_UP_SECONDS = 10;

function simulateStep(delta){
    spawnAdventurers(delta);
    createCurrentEncounter();
    fight(delta);
    generateDarkInfluence(delta);
}

function gameTick(){
    const now = performance.now();
    let elapsed = Math.min(
        Math.max(0, (now - getLastUpdate()) / 1000),
        MAX_CATCH_UP_SECONDS
    );

    setLastUpdate(now);

    // Background tabs throttle setInterval. Processing the elapsed time in
    // small chunks keeps combat and arrivals behaving exactly like an active tab.
    while(elapsed > 0){
        const delta = Math.min(SIMULATION_STEP, elapsed);
        simulateStep(delta);
        elapsed -= delta;
    }
}

function displayTick(){
    // Update changing values without rebuilding the shop DOM.
    // Replacing buttons while they are being clicked can swallow the click.
    updateDisplay();
    updateShopAffordability();
}

export function startGame(){
    setInterval(gameTick, 50);
    setInterval(displayTick, 250);
}
