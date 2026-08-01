// ======================
// EVIL IDLE v0.6.0
// GAME STATE
// ======================

import { SOUL_UPGRADES, INFLUENCE_UPGRADES } from "./balance.js";

let gold = 10;
let souls = 0;
let darkInfluence = 0;

let queue = 0;
let spawnProgress = 0;

let heroTierIndex = 0;
let partySize = 1;

let currentEncounter = null;
let lastUpdate = performance.now();

const soulUpgradeLevels = Object.fromEntries(
    SOUL_UPGRADES.map(upgrade=>[upgrade.id, 0])
);
const influenceUpgradeLevels = Object.fromEntries(
    INFLUENCE_UPGRADES
        .filter(upgrade=>upgrade.effectType)
        .map(upgrade=>[upgrade.id, 0])
);

export function getGold(){ return gold; }
export function addGold(amount){ gold += amount; }
export function spendGold(amount){ gold -= amount; }
export function canAffordGold(amount){ return gold >= amount; }

export function getSouls(){ return souls; }
export function addSouls(amount){ souls += Math.max(0, Math.floor(Number(amount) || 0)); }
export function spendSouls(amount){ souls = Math.max(0, souls - Math.floor(Number(amount) || 0)); }
export function canAffordSouls(amount){ return souls >= amount; }

export function getDarkInfluence(){ return darkInfluence; }
export function addDarkInfluence(amount){ darkInfluence += amount; }
export function spendDarkInfluence(amount){ darkInfluence -= amount; }
export function canAffordDarkInfluence(amount){ return darkInfluence >= amount; }

export function getQueue(){ return queue; }
export function addQueue(amount){ queue += amount; }
export function removeQueue(amount){ queue = Math.max(0, queue - amount); }

export function getSpawnProgress(){ return spawnProgress; }
export function addSpawnProgress(amount){ spawnProgress += amount; }
export function removeSpawnProgress(amount){ spawnProgress = Math.max(0, spawnProgress - amount); }

export function getHeroTierIndex(){ return heroTierIndex; }
export function setHeroTierIndex(index){ heroTierIndex = index; }

export function getPartySize(){ return partySize; }
export function setPartySize(size){ partySize = size; }

export function getUpgradeLevel(currency, id){
    const levels = currency === "souls"
        ? soulUpgradeLevels
        : influenceUpgradeLevels;
    return levels[id] || 0;
}
export function increaseUpgradeLevel(currency, id){
    const levels = currency === "souls"
        ? soulUpgradeLevels
        : influenceUpgradeLevels;
    levels[id] = (levels[id] || 0) + 1;
}

export function getCurrentEncounter(){ return currentEncounter; }
export function setCurrentEncounter(encounter){ currentEncounter = encounter; }
export function damageCurrentEncounter(amount){
    if(!currentEncounter){ return; }
    currentEncounter.currentHp = Math.max(0, currentEncounter.currentHp - amount);
}
export function clearCurrentEncounter(){ currentEncounter = null; }

export function getLastUpdate(){ return lastUpdate; }
export function setLastUpdate(time){ lastUpdate = time; }

export function createSaveSnapshot(){
    return {
        gold,
        souls,
        darkInfluence,
        queue,
        spawnProgress,
        heroTierIndex,
        partySize,
        currentEncounter: currentEncounter ? { ...currentEncounter } : null,
        soulUpgradeLevels: { ...soulUpgradeLevels },
        influenceUpgradeLevels: { ...influenceUpgradeLevels }
    };
}

export function loadSaveSnapshot(snapshot){
    gold = Math.max(0, Number(snapshot.gold) || 0);
    souls = Math.max(0, Math.floor(Number(snapshot.souls) || 0));
    darkInfluence = Math.max(0, Number(snapshot.darkInfluence) || 0);
    queue = Math.max(0, Number(snapshot.queue) || 0);
    spawnProgress = Math.max(0, Number(snapshot.spawnProgress) || 0);
    heroTierIndex = Math.max(0, Math.floor(Number(snapshot.heroTierIndex) || 0));
    partySize = Math.max(1, Math.floor(Number(snapshot.partySize) || 1));
    currentEncounter = snapshot.currentEncounter ? { ...snapshot.currentEncounter } : null;

    Object.keys(soulUpgradeLevels).forEach(id=>{
        const maxLevel = SOUL_UPGRADES.find(upgrade=>upgrade.id === id)?.maxLevel ?? Infinity;
        soulUpgradeLevels[id] = Math.min(maxLevel, Math.max(0, Math.floor(Number(snapshot.soulUpgradeLevels?.[id]) || 0)));
    });
    Object.keys(influenceUpgradeLevels).forEach(id=>{
        const maxLevel = INFLUENCE_UPGRADES.find(upgrade=>upgrade.id === id)?.maxLevel ?? Infinity;
        influenceUpgradeLevels[id] = Math.min(maxLevel, Math.max(0, Math.floor(Number(snapshot.influenceUpgradeLevels?.[id]) || 0)));
    });

    lastUpdate = performance.now();
}

export function resetState(){
    loadSaveSnapshot({
        gold: 10,
        souls: 0,
        darkInfluence: 0,
        queue: 0,
        spawnProgress: 0,
        heroTierIndex: 0,
        partySize: 1,
        currentEncounter: null,
        soulUpgradeLevels: {},
        influenceUpgradeLevels: {}
    });
}
