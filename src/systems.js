// ======================
// EVIL IDLE v0.6.2
// GAME SYSTEMS
// ======================

import { BALANCE, HERO_TIERS, MINIONS, SCHEMES, SOUL_UPGRADES, INFLUENCE_UPGRADES } from "./balance.js";
import {
    addGold, spendGold, canAffordGold,
    addSouls, spendSouls, canAffordSouls,
    addDarkInfluence, spendDarkInfluence, canAffordDarkInfluence,
    addQueue, removeQueue, getQueue,
    getSpawnProgress, addSpawnProgress, removeSpawnProgress,
    getHeroTierIndex, setHeroTierIndex, getPartySize, setPartySize,
    getUpgradeLevel, increaseUpgradeLevel,
    getCurrentEncounter, setCurrentEncounter, damageCurrentEncounter, clearCurrentEncounter
} from "./state.js";

function getUpgradeDefinition(currency, id){
    const list = currency === "souls" ? SOUL_UPGRADES : INFLUENCE_UPGRADES;
    return list.find(upgrade=>upgrade.id === id);
}

export function getUpgradeEffectTotal(currency, effectType){
    const list = currency === "souls" ? SOUL_UPGRADES : INFLUENCE_UPGRADES;
    return list
        .filter(upgrade=>upgrade.effectType === effectType)
        .reduce((total, upgrade)=>total + getUpgradeLevel(currency, upgrade.id) * upgrade.effectPerLevel, 0);
}

export function getPackTacticsBonus(){
    if(getUpgradeLevel("souls", "pack-tactics") <= 0){ return 0; }
    const milestones = MINIONS.reduce((total, minion)=>total + Math.floor(minion.amount / 25), 0);
    return milestones * 0.05;
}

export function getAdventurersPerSecond(){
    const transportationBonus = getUpgradeEffectTotal("influence", "arrival-speed");
    return Math.min(1, BALANCE.BASE_ADVENTURERS_PER_SECOND + transportationBonus);
}


export function getHeroGoldMultiplier(){
    return 1 + getUpgradeEffectTotal("influence", "hero-gold");
}

export function getDarkInfluencePerSecond(){
    const soulSchemeBonus = getUpgradeEffectTotal("souls", "scheme-generation");
    const baseIncome = SCHEMES.reduce(
        (total, scheme)=>total + scheme.darkInfluencePerSecond * scheme.amount,
        0
    );
    return baseIncome * (1 + soulSchemeBonus);
}

export function spawnAdventurers(delta){
    addSpawnProgress(getAdventurersPerSecond() * delta);
    const spawned = Math.floor(getSpawnProgress());
    if(spawned <= 0){ return; }
    addQueue(spawned);
    removeSpawnProgress(spawned);
}

export function createCurrentEncounter(){
    if(getCurrentEncounter() || getQueue() <= 0){ return; }

    const hero = HERO_TIERS[getHeroTierIndex()];
    const partySize = getPartySize();
    const baseSoulChance = hero.soulChance;
    const soulChanceBonus = getUpgradeEffectTotal("influence", "soul-chance-flat");

    const encounter = {
        heroTierIndex: getHeroTierIndex(),
        partySize,
        name: partySize === 1 ? hero.name : `${partySize} ${hero.pluralName}`,
        description: hero.description,
        maxHp: Math.max(1, Math.floor(
            hero.baseHp * BALANCE.PARTY_HP_MULTIPLIERS[partySize - 1]
        )),
        currentHp: Math.max(1, Math.floor(
            hero.baseHp * BALANCE.PARTY_HP_MULTIPLIERS[partySize - 1]
        )),
        reward: Math.ceil(
            hero.baseReward * BALANCE.PARTY_REWARD_MULTIPLIERS[partySize - 1] * getHeroGoldMultiplier()
        ),
        soulChance: Math.min(1, baseSoulChance + soulChanceBonus)
    };
    setCurrentEncounter(encounter);
    removeQueue(1);
}

export function getDPS(){
    const baseDamage = MINIONS.reduce((total, minion)=>total + minion.damage * minion.amount, 0);

    // Attack Speed is represented as equivalent sustained damage. Keeping it
    // additive with Upgrade Weapons preserves the intended visible progression.
    const weaponDamage = getUpgradeEffectTotal("souls", "minion-damage");
    const attackSpeed = getUpgradeEffectTotal("souls", "attack-speed");
    const influenceDamage = getUpgradeEffectTotal("influence", "minion-damage");
    const directDamageMultiplier = 1 + weaponDamage + attackSpeed + influenceDamage + getPackTacticsBonus();

    const critChance = Math.min(1, getUpgradeEffectTotal("souls", "crit-chance"));
    const critDamage = 1.5 + getUpgradeEffectTotal("souls", "crit-damage");
    const expectedCritMultiplier = 1 + critChance * (critDamage - 1);

    const doubleAttackChance = Math.min(1, getUpgradeEffectTotal("souls", "double-attack-chance"));
    const expectedDoubleAttackMultiplier = 1 + doubleAttackChance;

    return baseDamage * directDamageMultiplier * expectedCritMultiplier * expectedDoubleAttackMultiplier;
}

export function fight(delta){
    const encounter = getCurrentEncounter();
    const dps = getDPS();
    if(!encounter || dps <= 0){ return; }

    damageCurrentEncounter(dps * delta);
    if(encounter.currentHp > 0){ return; }

    addGold(encounter.reward);

    if(Math.random() < encounter.soulChance){
        const doubleSoulChance = Math.min(1, getUpgradeEffectTotal("influence", "double-soul-chance"));
        addSouls(Math.random() < doubleSoulChance ? 2 : 1);
    }

    clearCurrentEncounter();
    createCurrentEncounter();
}

export function generateDarkInfluence(delta){
    addDarkInfluence(getDarkInfluencePerSecond() * delta);
}

export function refreshCurrentEncounterStats(){
    const encounter = getCurrentEncounter();
    if(!encounter){ return; }

    const hero = HERO_TIERS[encounter.heroTierIndex];
    const damageTaken = Math.max(0, encounter.maxHp - encounter.currentHp);
    const baseSoulChance = hero.soulChance;

    encounter.maxHp = Math.max(1, Math.floor(
        hero.baseHp * BALANCE.PARTY_HP_MULTIPLIERS[encounter.partySize - 1]
    ));
    encounter.currentHp = Math.max(0, encounter.maxHp - damageTaken);
    encounter.reward = Math.ceil(
        hero.baseReward * BALANCE.PARTY_REWARD_MULTIPLIERS[encounter.partySize - 1] * getHeroGoldMultiplier()
    );
    encounter.soulChance = Math.min(
        1,
        baseSoulChance + getUpgradeEffectTotal("influence", "soul-chance-flat")
    );
}

export function getCurrentMaxPartySize(){
    return getHeroTierIndex() === HERO_TIERS.length - 1 ? 1 : BALANCE.MAX_PARTY_SIZE;
}

export function getThreatUpgradeCost(){
    const purchases = getHeroTierIndex() * BALANCE.MAX_PARTY_SIZE + (getPartySize() - 1);
    return Math.floor(BALANCE.THREAT_BASE_COST * Math.pow(BALANCE.THREAT_COST_SCALING, purchases));
}

export function buyThreatUpgrade(){
    const cost = getThreatUpgradeCost();
    if(!canAffordDarkInfluence(cost)){ return false; }

    const tier = getHeroTierIndex();
    const size = getPartySize();
    const maxPartySize = getCurrentMaxPartySize();
    if(tier >= HERO_TIERS.length - 1){ return false; }

    spendDarkInfluence(cost);
    if(size >= maxPartySize){
        setHeroTierIndex(tier + 1);
        setPartySize(1);
    } else {
        setPartySize(size + 1);
    }
    return true;
}

export function getUpgradeCost(currency, id){
    const upgrade = getUpgradeDefinition(currency, id);
    if(!upgrade || !upgrade.effectType){ return Infinity; }
    const level = getUpgradeLevel(currency, id);
    return Math.floor(upgrade.baseCost * Math.pow(upgrade.costScaling, level));
}

export function buyUpgrade(currency, id){
    const upgrade = getUpgradeDefinition(currency, id);
    if(!upgrade || !upgrade.effectType){ return false; }

    const level = getUpgradeLevel(currency, id);
    if(level >= upgrade.maxLevel){ return false; }

    const cost = getUpgradeCost(currency, id);
    if(currency === "souls"){
        if(!canAffordSouls(cost)){ return false; }
        spendSouls(cost);
    } else {
        if(!canAffordDarkInfluence(cost)){ return false; }
        spendDarkInfluence(cost);
    }

    increaseUpgradeLevel(currency, id);
    refreshCurrentEncounterStats();
    return true;
}

export function getMinionCost(minion){
    return Math.floor(minion.baseCost * Math.pow(BALANCE.MINION_COST_SCALING, minion.amount));
}
export function getSchemeCost(scheme){
    return Math.floor(scheme.baseCost * Math.pow(BALANCE.SCHEME_COST_SCALING, scheme.amount));
}

export function buyMinion(index){
    const minion = MINIONS[index];
    const cost = getMinionCost(minion);
    if(!canAffordGold(cost)){ return false; }
    spendGold(cost);
    minion.amount++;
    checkUnlocks();
    return true;
}

export function buyScheme(index){
    const scheme = SCHEMES[index];
    const cost = getSchemeCost(scheme);
    if(!canAffordGold(cost)){ return false; }
    spendGold(cost);
    scheme.amount++;
    checkUnlocks();
    return true;
}

export function getOwnedAmount(type, name){
    const list = type === "minion" ? MINIONS : SCHEMES;
    const item = list.find(entry=>entry.name === name);
    return item ? item.amount : 0;
}

export function checkUnlocks(){
    MINIONS.forEach(minion=>{
        if(minion.unlocked || !minion.unlockRequirement){ return; }
        const requirement = minion.unlockRequirement;
        if(getOwnedAmount(requirement.type, requirement.target) >= requirement.amount){
            minion.unlocked = true;
        }
    });
    SCHEMES.forEach(scheme=>{
        if(scheme.unlocked || !scheme.unlockRequirement){ return; }
        const requirement = scheme.unlockRequirement;
        if(getOwnedAmount(requirement.type, requirement.target) >= requirement.amount){
            scheme.unlocked = true;
        }
    });
}
