// ======================
// EVIL IDLE v0.6.2
// RENDER SYSTEM
// ======================

import {
    HERO_TIERS,
    MINIONS,
    SCHEMES,
    SOUL_UPGRADES,
    INFLUENCE_UPGRADES,
    BALANCE
} from "./balance.js";

import {
    getGold,
    getSouls,
    getDarkInfluence,
    getQueue,
    getCurrentEncounter,
    getHeroTierIndex,
    getPartySize,
    getUpgradeLevel
} from "./state.js";

import { formatNumber, formatExact } from "./format.js";

import {
    getMinionCost,
    getSchemeCost,
    getAdventurersPerSecond,
    getThreatUpgradeCost,
    getCurrentMaxPartySize,
    getUpgradeCost,
    getUpgradeEffectTotal,
    getPackTacticsBonus,
    getDarkInfluencePerSecond,
    getHeroGoldMultiplier,
    getDPS
} from "./systems.js";

const collapsedShopGroups = new Set();

const MINION_TIER_LABELS = {
    1: "Weak Dungeon Dwellers",
    2: "Brutish Fighters",
    3: "Undead Army",
    4: "Dark Magic",
    5: "Monsters",
    6: "Infernal Forces",
    7: "Mythical Beings"
};

function isAffordable(currency, cost){
    return currency >= cost;
}

function createGroupHeader(key, label){
    const collapsed = collapsedShopGroups.has(key);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "shop-group-header";
    button.setAttribute("aria-expanded", String(!collapsed));
    button.onclick = ()=>toggleShopGroup(key);
    button.innerHTML = `
        <span class="shop-group-chevron">${collapsed ? "▶" : "▼"}</span>
        <span>${label}</span>
    `;
    return button;
}

export function toggleShopGroup(key){
    if(collapsedShopGroups.has(key)){
        collapsedShopGroups.delete(key);
    } else {
        collapsedShopGroups.add(key);
    }
    renderMinions();
    renderSchemes();
}

export function renderMinions(){
    const container = document.getElementById("minion-container");
    container.innerHTML = "";

    const visibleTiers = [...new Set(
        MINIONS.filter(minion=>minion.unlocked).map(minion=>minion.tier)
    )];

    visibleTiers.forEach(tier=>{
        const key = `minion-${tier}`;
        container.appendChild(
            createGroupHeader(key, MINION_TIER_LABELS[tier] || `Tier ${tier}`)
        );

        if(collapsedShopGroups.has(key)){ return; }

        MINIONS.forEach((minion,index)=>{
            if(!minion.unlocked || minion.tier !== tier){ return; }

            const cost = getMinionCost(minion);
            const affordable = isAffordable(getGold(), cost);
            const div = document.createElement("div");
            div.className = "shop-item compact-shop-item";
            div.innerHTML = `
                <div class="shop-item-header">
                    <h3>${minion.name}</h3>
                    <span class="owned-count">Owned: ${minion.amount}</span>
                </div>
                <div class="shop-description">${minion.description}</div>
                <div class="shop-action-row">
                    <span class="shop-primary-stat">⚔ ${formatNumber(minion.damage)} damage</span>
                    <button class="buy-button ${affordable ? "affordable" : "unaffordable"}"
                        data-buy-type="minion" data-buy-index="${index}"
                        onclick="buyMinion(${index})" ${affordable ? "" : "disabled"}>
                        💰 ${formatNumber(cost)}
                    </button>
                </div>
            `;
            container.appendChild(div);
        });
    });
}

export function renderSchemes(){
    const container = document.getElementById("scheme-container");
    container.innerHTML = "";

    const visibleCategories = [...new Set(
        SCHEMES.filter(scheme=>scheme.unlocked).map(scheme=>scheme.category)
    )];

    visibleCategories.forEach(category=>{
        const key = `scheme-${category}`;
        container.appendChild(createGroupHeader(key, category));

        if(collapsedShopGroups.has(key)){ return; }

        SCHEMES.forEach((scheme,index)=>{
            if(!scheme.unlocked || scheme.category !== category){ return; }

            const cost = getSchemeCost(scheme);
            const affordable = isAffordable(getGold(), cost);
            const div = document.createElement("div");
            div.className = "shop-item compact-shop-item";
            div.innerHTML = `
                <div class="shop-item-header">
                    <h3>${scheme.name}</h3>
                    <span class="owned-count">Owned: ${scheme.amount}</span>
                </div>
                <div class="shop-description">${scheme.description}</div>
                <div class="shop-action-row">
                    <span class="shop-primary-stat">🌑 +${formatNumber(scheme.darkInfluencePerSecond)}/sec</span>
                    <button class="buy-button ${affordable ? "affordable" : "unaffordable"}"
                        data-buy-type="scheme" data-buy-index="${index}"
                        onclick="buyScheme(${index})" ${affordable ? "" : "disabled"}>
                        💰 ${formatNumber(cost)}
                    </button>
                </div>
            `;
            container.appendChild(div);
        });
    });
}

export function renderEncounter(){
    const encounter = getCurrentEncounter();
    const currentHero = HERO_TIERS[getHeroTierIndex()];

    const target = document.getElementById("encounter-target");
    const hp = document.getElementById("encounter-hp");
    const reward = document.getElementById("encounter-reward");
    const soulChance = document.getElementById("encounter-soul-chance");
    const hpText = document.getElementById("encounter-hp-text");
    const hpFill = document.getElementById("encounter-hp-fill");

    if(!encounter){
        const partySize = getPartySize();
        const previewName = partySize === 1
            ? currentHero.name
            : `${partySize} ${currentHero.pluralName}`;
        const previewHp = Math.max(1, Math.floor(
            currentHero.baseHp * BALANCE.PARTY_HP_MULTIPLIERS[partySize - 1]
        ));
        const previewReward = Math.ceil(
            currentHero.baseReward * BALANCE.PARTY_REWARD_MULTIPLIERS[partySize - 1] * getHeroGoldMultiplier()
        );
        const previewSoulChance = Math.min(
            1,
            currentHero.soulChance +
            getUpgradeEffectTotal("influence", "soul-chance-flat")
        );

        target.innerText = previewName;
        hp.innerText =
            `❤️ ${formatNumber(previewHp)} HP`;
        reward.innerText =
            `💰 ${formatNumber(previewReward)}`;
        soulChance.innerText =
            `👻 ${Math.floor(previewSoulChance * 100)}%`;
        hpText.innerText = "Waiting for the next arrival";
        hpFill.style.width = "0%";
        return;
    }

    target.innerText = encounter.name;

    const hpPercent = encounter.maxHp > 0
        ? (encounter.currentHp / encounter.maxHp) * 100
        : 0;

    hp.innerText =
        `❤️ ${formatNumber(encounter.maxHp)} HP`;
    reward.innerText =
        `💰 ${formatNumber(encounter.reward)}`;
    soulChance.innerText =
        `👻 ${Math.floor(encounter.soulChance * 100)}%`;
    hpText.innerText =
        `${formatNumber(Math.ceil(encounter.currentHp))} / ${formatNumber(Math.round(encounter.maxHp))} HP`;
    hpFill.style.width =
        `${Math.max(0, Math.min(100, hpPercent))}%`;
}

function updateResourceValue(id, value){
    const element = document.getElementById(id);
    element.innerText = formatNumber(value);
    element.dataset.exact = formatExact(value);
}

export function updateDisplay(){
    updateResourceValue("gold", getGold());
    updateResourceValue("souls", getSouls());
    updateResourceValue("dark-influence", getDarkInfluence());
    updateResourceValue("dark-influence-rate", getDarkInfluencePerSecond());
    document.getElementById("queue").innerText = formatNumber(getQueue());
    document.getElementById("arrival-rate").innerText = getAdventurersPerSecond().toFixed(2);
    document.getElementById("dps").innerText = formatNumber(getDPS());
    renderEncounter();
}

export function openTab(tabId){
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const target = document.getElementById(tabId);

    target.classList.remove("hidden");

    document.querySelectorAll(".tab-content").forEach(tab=>{
        if(tab !== target){
            tab.classList.add("hidden");
        }
    });

    document.querySelectorAll(".tabs button").forEach(button=>{
        button.classList.toggle("active", button.dataset.tab === tabId);
    });

    requestAnimationFrame(()=>{
        window.scrollTo(scrollX, scrollY);
    });
}

function formatPercent(value){
    return `${Math.round(value * 100)}%`;
}

function getUpgradeDisplayName(upgrade, level){
    if(upgrade.numberedName){
        return `Run a Quick ${level + 1}k`;
    }
    return upgrade.name;
}

function describeUpgradeEffect(upgrade, level){
    if(upgrade.effectType === "pack-tactics"){
        const activeBonus = getPackTacticsBonus();
        return level >= upgrade.maxLevel
            ? `Active bonus: +${formatPercent(activeBonus)} all minion damage`
            : "+5% all minion damage per 25 owned of each minion species";
    }


    const current = level * upgrade.effectPerLevel;
    const next = Math.min(upgrade.maxLevel, level + 1) * upgrade.effectPerLevel;

    if(upgrade.effectType === "crit-damage"){
        const currentTotal = 1.5 + current;
        const nextTotal = 1.5 + next;
        return level >= upgrade.maxLevel
            ? `Maximum critical damage: ${formatPercent(currentTotal)}`
            : `Current: ${formatPercent(currentTotal)} · Next: ${formatPercent(nextTotal)} critical damage`;
    }
    if(upgrade.effectType === "soul-chance-flat"){
        const currentTotal = 0.10 + current;
        const nextTotal = 0.10 + next;
        return level >= upgrade.maxLevel
            ? `Maximum soul chance: ${formatPercent(currentTotal)}`
            : `Current: ${formatPercent(currentTotal)} · Next: ${formatPercent(nextTotal)} soul chance`;
    }
    const labels = {
        "minion-damage": "minion damage",
        "crit-chance": "critical hit chance",
        "crit-damage": "critical hit damage",
        "attack-speed": "attack speed",
        "scheme-generation": "scheme generation",
        "double-attack-chance": "chance to attack twice",
        "arrival-speed": "heroes per second",
        "soul-chance-flat": "soul drop chance",
        "double-soul-chance": "chance to reap two Souls",
        "hero-gold": "gold carried by heroes"
    };
    const label = labels[upgrade.effectType] || "effect";
    if(upgrade.effectType === "arrival-speed"){
        const currentRate = Math.min(1, BALANCE.BASE_ADVENTURERS_PER_SECOND + current);
        const nextRate = Math.min(1, BALANCE.BASE_ADVENTURERS_PER_SECOND + next);
        return level >= upgrade.maxLevel
            ? `Maximum: ${currentRate.toFixed(2)} ${label}`
            : `Current: ${currentRate.toFixed(2)} · Next: ${nextRate.toFixed(2)} ${label}`;
    }
    return level >= upgrade.maxLevel
        ? `Maximum: +${formatPercent(current)} ${label}`
        : `Current: +${formatPercent(current)} · Next: +${formatPercent(next)} ${label}`;
}

function createUpgradeCard(upgrade, currency, featured = false){
    const level = getUpgradeLevel(currency, upgrade.id);
    const maxed = level >= upgrade.maxLevel;
    const cost = getUpgradeCost(currency, upgrade.id);
    const resource = currency === "souls" ? getSouls() : getDarkInfluence();
    const affordable = !maxed && isAffordable(resource, cost);
    const icon = currency === "souls" ? "👻" : "🌑";
    const displayName = getUpgradeDisplayName(upgrade, level);

    return `
        <div class="shop-item compact-shop-item upgrade-card ${featured ? "featured-upgrade-card" : ""}">
            <div class="shop-item-header">
                <h3>${displayName}</h3>
                <span class="owned-count">${maxed ? "MAX" : `${level}/${upgrade.maxLevel}`}</span>
            </div>
            <div class="shop-description hero-flavor">${upgrade.description}</div>
            <div class="shop-action-row">
                <span class="shop-primary-stat">${describeUpgradeEffect(upgrade, level)}</span>
                <button class="buy-button ${affordable ? "affordable" : "unaffordable"}"
                    data-buy-type="upgrade" data-currency="${currency}" data-upgrade-id="${upgrade.id}"
                    onclick="buyUpgrade('${currency}', '${upgrade.id}')" ${affordable ? "" : "disabled"}>
                    ${maxed ? "Maxed" : `${icon} ${formatNumber(cost)}`}
                </button>
            </div>
        </div>
    `;
}

export function renderSoulUpgrades(){
    const container = document.getElementById("soul-upgrade-container");
    container.innerHTML = SOUL_UPGRADES
        .map(upgrade=>createUpgradeCard(upgrade, "souls", upgrade.id === "upgrade-weapons"))
        .join("");
}

export function renderInfluenceUpgrades(){
    const container = document.getElementById("influence-upgrade-container");
    const hero = HERO_TIERS[getHeroTierIndex()];
    const atMaximum = getHeroTierIndex() >= HERO_TIERS.length - 1;
    const threat = INFLUENCE_UPGRADES.find(upgrade=>upgrade.id === "threat");

    const currentEncounterName = getPartySize() === 1
        ? hero.name
        : `${getPartySize()} ${hero.pluralName}`;
    const nextThreat = getPartySize() < getCurrentMaxPartySize()
        ? `${getPartySize() + 1} ${hero.pluralName}`
        : (getHeroTierIndex() < HERO_TIERS.length - 1
            ? HERO_TIERS[getHeroTierIndex() + 1].name
            : "Maximum threat reached");
    const threatCost = getThreatUpgradeCost();
    const canBuyThreat = !atMaximum && isAffordable(getDarkInfluence(), threatCost);

    const threatCard = `
        <div class="shop-item compact-shop-item upgrade-card featured-upgrade-card">
            <div class="shop-item-header"><h3>${threat.name}</h3></div>
            <div class="shop-description hero-flavor">${threat.description}</div>
            <div class="upgrade-current-block">
                <span>Current: ${currentEncounterName}</span>
                <span class="hero-flavor">${hero.description}</span>
            </div>
            <div class="shop-action-row">
                <span class="shop-primary-stat">Next: ${nextThreat}</span>
                <button class="buy-button ${canBuyThreat ? "affordable" : "unaffordable"}"
                    data-buy-type="threat"
                    onclick="buyThreatUpgrade()" ${canBuyThreat ? "" : "disabled"}>
                    ${atMaximum ? "Maxed" : `🌑 ${formatNumber(threatCost)}`}
                </button>
            </div>
        </div>
    `;

    const standardCards = INFLUENCE_UPGRADES
        .filter(upgrade=>upgrade.effectType)
        .map(upgrade=>createUpgradeCard(upgrade, "influence"))
        .join("");

    container.innerHTML = threatCard + standardCards;
}

export function updateShopAffordability(){
    document.querySelectorAll("[data-buy-type]").forEach(button=>{
        const type = button.dataset.buyType;
        let affordable = false;

        if(type === "minion"){
            affordable = isAffordable(getGold(), getMinionCost(MINIONS[Number(button.dataset.buyIndex)]));
        } else if(type === "scheme"){
            affordable = isAffordable(getGold(), getSchemeCost(SCHEMES[Number(button.dataset.buyIndex)]));
        } else if(type === "threat"){
            const atMaximum = getHeroTierIndex() >= HERO_TIERS.length - 1;
            affordable = !atMaximum && isAffordable(getDarkInfluence(), getThreatUpgradeCost());
        } else if(type === "upgrade"){
            const currency = button.dataset.currency;
            const id = button.dataset.upgradeId;
            const list = currency === "souls" ? SOUL_UPGRADES : INFLUENCE_UPGRADES;
            const upgrade = list.find(entry=>entry.id === id);
            const level = getUpgradeLevel(currency, id);
            const resource = currency === "souls" ? getSouls() : getDarkInfluence();
            affordable = level < upgrade.maxLevel && isAffordable(resource, getUpgradeCost(currency, id));
        }

        button.disabled = !affordable;
        button.classList.toggle("affordable", affordable);
        button.classList.toggle("unaffordable", !affordable);
    });
}

export function renderAll(){
    renderMinions();
    renderSchemes();
    renderSoulUpgrades();
    renderInfluenceUpgrades();
    updateDisplay();
}
