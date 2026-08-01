// ======================
// EVIL IDLE v0.7.0
// MAIN
// ======================

import { startGame } from "./gameLoop.js";
import {
    renderAll, renderMinions, renderSchemes,
    renderSoulUpgrades, renderInfluenceUpgrades,
    openTab, toggleShopGroup
} from "./render.js";
import { buyMinion, buyScheme, buyThreatUpgrade, buyUpgrade } from "./systems.js";
import {
    loadGame, saveGame, exportSave, importSave,
    deleteSaveAndReset, startAutosave
} from "./save.js";

function refreshAll(){
    renderAll();
}

function setSaveStatus(message, isError = false){
    const status = document.getElementById("save-status");
    status.textContent = message;
    status.classList.toggle("save-error", isError);
}

function syncTooltipExactValues(){
    document.querySelectorAll("[data-exact-for]").forEach(target=>{
        const source = document.getElementById(target.dataset.exactFor);
        if(source){ target.textContent = source.dataset.exact || source.textContent; }
    });
}

window.buyMinion = index=>{
    if(buyMinion(index)){
        renderMinions();
        renderSchemes();
        renderSoulUpgrades();
    }
};
window.buyScheme = index=>{
    if(buyScheme(index)){ renderSchemes(); }
};
window.buyThreatUpgrade = ()=>{
    if(buyThreatUpgrade()){ renderInfluenceUpgrades(); }
};
window.buyUpgrade = (currency, id)=>{
    if(buyUpgrade(currency, id)){
        renderSoulUpgrades();
        renderInfluenceUpgrades();
        renderMinions();
        renderSchemes();
    }
};
window.openTab = openTab;
window.toggleShopGroup = toggleShopGroup;
window.toggleSavePanel = ()=>{
    document.getElementById("save-panel").classList.toggle("hidden");
};
window.manualSave = ()=>{
    const success = saveGame();
    setSaveStatus(success ? "Game saved" : "Save failed", !success);
};
window.showExportSave = ()=>{
    const area = document.getElementById("save-text");
    area.value = exportSave();
    area.classList.remove("hidden");
    document.getElementById("save-text-actions").classList.remove("hidden");
    document.getElementById("copy-save-button").classList.remove("hidden");
    document.getElementById("import-save-button").classList.add("hidden");
    area.select();
    setSaveStatus("Export ready");
};
window.showImportSave = ()=>{
    const area = document.getElementById("save-text");
    area.value = "";
    area.placeholder = "Paste your Evil Idle save here";
    area.classList.remove("hidden");
    document.getElementById("save-text-actions").classList.remove("hidden");
    document.getElementById("copy-save-button").classList.add("hidden");
    document.getElementById("import-save-button").classList.remove("hidden");
    area.focus();
    setSaveStatus("Paste a save, then load it");
};
window.copyExportSave = async()=>{
    const area = document.getElementById("save-text");
    try {
        await navigator.clipboard.writeText(area.value);
        setSaveStatus("Save copied");
    } catch {
        area.select();
        document.execCommand("copy");
        setSaveStatus("Save copied");
    }
};
window.confirmImportSave = ()=>{
    try {
        importSave(document.getElementById("save-text").value);
        refreshAll();
        syncTooltipExactValues();
        setSaveStatus("Save imported");
    } catch(error){
        setSaveStatus(error.message, true);
    }
};
window.resetGame = ()=>{
    if(!confirm("Reset Evil Idle? This permanently deletes the current save.")){ return; }
    if(!confirm("Really reset everything? Export your save first if you may want it back.")){ return; }
    deleteSaveAndReset();
    refreshAll();
    syncTooltipExactValues();
    setSaveStatus("Game reset");
};

const loaded = loadGame();
renderAll();
syncTooltipExactValues();
openTab("gold-tab");
setSaveStatus(loaded ? "Save loaded · autosaves every 10 seconds" : "Autosaves every 10 seconds");
startAutosave(success=>setSaveStatus(success ? "Autosaved" : "Autosave failed", !success));
setInterval(syncTooltipExactValues, 250);
startGame();
