// ======================
// EVIL IDLE v0.7.0
// SAVE SYSTEM
// ======================

import { MINIONS, SCHEMES } from "./balance.js";
import { createSaveSnapshot, loadSaveSnapshot, resetState } from "./state.js";
import { checkUnlocks, refreshCurrentEncounterStats } from "./systems.js";

const SAVE_KEY = "evil-idle-save";
const SAVE_VERSION = 1;
const AUTOSAVE_INTERVAL_MS = 10000;

function itemSnapshot(items){
    return items.map(item=>({
        name: item.name,
        amount: item.amount,
        unlocked: item.unlocked
    }));
}

function restoreItems(items, savedItems = []){
    const savedByName = new Map(savedItems.map(item=>[item.name, item]));
    items.forEach(item=>{
        const saved = savedByName.get(item.name);
        item.amount = Math.max(0, Math.floor(Number(saved?.amount) || 0));
        if(saved && typeof saved.unlocked === "boolean"){
            item.unlocked = saved.unlocked;
        }
    });
}

export function buildSaveData(){
    return {
        game: "Evil Idle",
        version: SAVE_VERSION,
        savedAt: Date.now(),
        state: createSaveSnapshot(),
        minions: itemSnapshot(MINIONS),
        schemes: itemSnapshot(SCHEMES)
    };
}

export function saveGame(){
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(buildSaveData()));
        return true;
    } catch(error){
        console.error("Unable to save Evil Idle:", error);
        return false;
    }
}

export function applySaveData(data){
    if(!data || data.game !== "Evil Idle" || !data.state){
        throw new Error("That does not look like an Evil Idle save.");
    }
    if(Number(data.version) > SAVE_VERSION){
        throw new Error("This save comes from a newer version of Evil Idle.");
    }

    restoreItems(MINIONS, data.minions);
    restoreItems(SCHEMES, data.schemes);
    loadSaveSnapshot(data.state);
    checkUnlocks();
    refreshCurrentEncounterStats();
}

export function loadGame(){
    const raw = localStorage.getItem(SAVE_KEY);
    if(!raw){ return false; }
    try {
        applySaveData(JSON.parse(raw));
        return true;
    } catch(error){
        console.error("Unable to load Evil Idle save:", error);
        return false;
    }
}

export function exportSave(){
    return btoa(unescape(encodeURIComponent(JSON.stringify(buildSaveData()))));
}

export function importSave(encoded){
    try {
        const json = decodeURIComponent(escape(atob(encoded.trim())));
        const data = JSON.parse(json);
        applySaveData(data);
        saveGame();
        return true;
    } catch(error){
        console.error("Unable to import Evil Idle save:", error);
        throw new Error(error.message || "The imported save is invalid.");
    }
}

export function deleteSaveAndReset(){
    localStorage.removeItem(SAVE_KEY);
    MINIONS.forEach((item, index)=>{
        item.amount = 0;
        item.unlocked = index === 0;
    });
    SCHEMES.forEach((item, index)=>{
        item.amount = 0;
        item.unlocked = index === 0;
    });
    resetState();
    saveGame();
}

export function startAutosave(onSaved){
    setInterval(()=>{
        const success = saveGame();
        if(onSaved){ onSaved(success); }
    }, AUTOSAVE_INTERVAL_MS);
    window.addEventListener("beforeunload", saveGame);
    document.addEventListener("visibilitychange", ()=>{
        if(document.visibilityState === "hidden"){
            saveGame();
        }
    });
}
