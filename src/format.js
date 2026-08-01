// ======================
// EVIL IDLE v0.7.0
// NUMBER FORMATTING
// ======================

const SUFFIXES = [
    "", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc",
    "Ud", "Dd", "Td", "Qad", "Qid", "Sxd", "Spd", "Ocd", "Nod", "Vg",
    "Uvg", "Dvg", "Tvg", "Qavg", "Qivg", "Sxvg", "Spvg", "Ocvg", "Novg", "Tg"
];

function trimZeros(value){
    return value.replace(/\.0+$|(?<=\.[0-9])0+$/, "");
}

export function formatNumber(value){
    const number = Number(value);
    if(!Number.isFinite(number)){ return "0"; }

    const sign = number < 0 ? "-" : "";
    const absolute = Math.abs(number);

    if(absolute < 1000){
        return sign + Math.floor(absolute).toLocaleString("nl-NL");
    }

    const tier = Math.floor(Math.log10(absolute) / 3);
    if(tier >= SUFFIXES.length){
        return `${sign}${absolute.toExponential(2).replace("+", "")}`;
    }

    const scaled = absolute / Math.pow(1000, tier);
    const decimals = scaled < 10 ? 2 : scaled < 100 ? 1 : 0;
    const factor = Math.pow(10, decimals);
    const floored = Math.floor(scaled * factor) / factor;
    return `${sign}${trimZeros(floored.toFixed(decimals))}${SUFFIXES[tier]}`;
}

export function formatExact(value){
    const number = Number(value);
    if(!Number.isFinite(number)){ return "0"; }
    return Math.floor(number).toLocaleString("nl-NL");
}
