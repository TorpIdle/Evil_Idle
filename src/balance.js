// ======================
// EVIL IDLE v0.6.2
// BALANCE DATA
// ======================

export const BALANCE = {
    MINION_COST_SCALING: 1.45,
    SCHEME_COST_SCALING: 1.5,
    SOUL_COST_SCALING: 1.5,
    INFLUENCE_COST_SCALING: 1.5,

    BASE_ADVENTURERS_PER_SECOND: 0.2,
    SPAWN_SPEED_GAIN: 0.10,

    THREAT_BASE_COST: 10,
    THREAT_COST_SCALING: 2.2,

    SPAWN_SPEED_BASE_COST: 5,
    SPAWN_SPEED_COST_SCALING: 1.8,

    MAX_PARTY_SIZE: 4,

    // Party members have diminishing encounter scaling. This keeps the next
    // hero tier stronger than the previous tier's four-person party without
    // forcing every tier to grow by more than 4x.
    PARTY_HP_MULTIPLIERS: [1, 2, 3, 4],
    PARTY_REWARD_MULTIPLIERS: [1, 1.2, 2.6, 3.8],

    // Souls scale mainly with hero tier. Extra party members add only a small
    // flat percentage-point bonus, avoiding exponential soul probabilities.
    PARTY_SOUL_BONUS_PER_EXTRA_MEMBER: 0
};

export const HERO_TIERS = [
{
    category: "Common Adventurers",
    name: "Peasant",
    pluralName: "Peasants",
    description: "Armed mostly with optimism and agricultural equipment.",
    baseHp: 10,
    baseReward: 5,
    soulChance: 0.10
},
{
    category: "Common Adventurers",
    name: "Squire",
    pluralName: "Squires",
    description: "Still carrying someone else's sword, but increasingly convinced it belongs to them.",
    baseHp: 42,
    baseReward: 22,
    soulChance: 0.10
},
{
    category: "Common Adventurers",
    name: "Farmer with Pitchfork",
    pluralName: "Farmers with Pitchforks",
    description: "Years of fieldwork have prepared them surprisingly well for stabbing things.",
    baseHp: 181,
    baseReward: 97,
    soulChance: 0.10
},
{
    category: "Common Adventurers",
    name: "Adventurer",
    pluralName: "Adventurers",
    description: "Professionally underprepared, confidently overequipped, and always looking for loot.",
    baseHp: 768,
    baseReward: 424,
    soulChance: 0.10
},
{
    category: "Trained Fighters",
    name: "Soldier",
    pluralName: "Soldiers",
    description: "They have formation drills, matching armor, and very little patience.",
    baseHp: 3263,
    baseReward: 1853,
    soulChance: 0.10
},
{
    category: "Trained Fighters",
    name: "Veteran Soldier",
    pluralName: "Veteran Soldiers",
    description: "They have survived enough battles to recognize a bad idea. They came anyway.",
    baseHp: 13866,
    baseReward: 8098,
    soulChance: 0.10
},
{
    category: "Trained Fighters",
    name: "Gladiator",
    pluralName: "Gladiators",
    description: "The crowd may be gone, but the dramatic finishing moves remain.",
    baseHp: 58930,
    baseReward: 35389,
    soulChance: 0.10
},
{
    category: "Trained Fighters",
    name: "Mercenary",
    pluralName: "Mercenaries",
    description: "Loyal to the highest bidder, assuming the highest bidder survives.",
    baseHp: 250451,
    baseReward: 154650,
    soulChance: 0.10
},
{
    category: "Elite Warriors",
    name: "Knight",
    pluralName: "Knights",
    description: "Polished armor, noble purpose, and a horse waiting somewhere inconvenient.",
    baseHp: 1064416,
    baseReward: 675821,
    soulChance: 0.10
},
{
    category: "Elite Warriors",
    name: "Royal Knight",
    pluralName: "Royal Knights",
    description: "Officially endorsed violence with a very expensive cape.",
    baseHp: 4523768,
    baseReward: 2953338,
    soulChance: 0.10
},
{
    category: "Elite Warriors",
    name: "King's Guard",
    pluralName: "King's Guards",
    description: "The kingdom's finest, sent because the kingdom is running out of lesser options.",
    baseHp: 19226016,
    baseReward: 12906088,
    soulChance: 0.10
},
{
    category: "Elite Warriors",
    name: "Paladin",
    pluralName: "Paladins",
    description: "Radiant, righteous, and absolutely certain that glowing harder will solve this.",
    baseHp: 81710568,
    baseReward: 56399605,
    soulChance: 0.10
},
{
    category: "Magical Threats",
    name: "Court Wizard",
    pluralName: "Court Wizards",
    description: "Usually employed for advice, ceremonies, and increasingly desperate battlefield magic.",
    baseHp: 347269915,
    baseReward: 246466274,
    soulChance: 0.10
},
{
    category: "Magical Threats",
    name: "Battle Mage",
    pluralName: "Battle Mages",
    description: "A scholar who concluded that every academic dispute needs more explosions.",
    baseHp: 1475897138,
    baseReward: 1077057618,
    soulChance: 0.10
},
{
    category: "Magical Threats",
    name: "Archmage",
    pluralName: "Archmages",
    description: "They have forgotten more spells than most people will ever be vaporized by.",
    baseHp: 6272562838,
    baseReward: 4706741791,
    soulChance: 0.10
},
{
    category: "Legendary Heroes",
    name: "Champion",
    pluralName: "Champions",
    description: "Chosen by crowds, kings, and several aggressively optimistic prophecies.",
    baseHp: 26658392060,
    baseReward: 20568461627,
    soulChance: 0.10
},
{
    category: "Legendary Heroes",
    name: "Hero",
    pluralName: "Heroes",
    description: "The songs already know their name. The dungeon is about to learn it too.",
    baseHp: 113298166254,
    baseReward: 89884177310,
    soulChance: 0.10
},
{
    category: "Legendary Heroes",
    name: "Legendary Hero",
    pluralName: "Legendary Heroes",
    description: "Their deeds have become myth. Their confidence became a problem several towns ago.",
    baseHp: 481517206578,
    baseReward: 392793854845,
    soulChance: 0.10
},
{
    category: "Fate Itself",
    name: "The Chosen One",
    pluralName: "The Chosen Ones",
    description: "Destiny personally selected them. Destiny did not inspect the dungeon first.",
    baseHp: 2046448127959,
    baseReward: 1716509145673,
    soulChance: 0.10
}
];

export const MINIONS = [




{
name:"Kobold",

description:
"A small, sneaky creature with questionable hygiene. Cheap, disposable, and surprisingly good at stabbing ankles.",

tier:1,

baseCost:10,

damage:1,

amount:0,

unlocked:true,

unlockRequirement:null

},



{
name:"Rat Swarm",

description:
"One rat is a nuisance. A hundred rats are a disaster. Unfortunately for your enemies, you have learned this lesson.",

tier:1,

baseCost:100,

damage:5,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Kobold",
amount:5
}

},



{
name:"Goblin",

description:
"Greedy, chaotic, and armed with whatever they found on the ground. Goblins prove enthusiasm can sometimes replace skill.",

tier:1,

baseCost:1000,

damage:12,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Rat Swarm",
amount:1
}

},



{
name:"Hobgoblin",

description:
"A goblin that discovered discipline, organization, and slightly better armor. Still terrible manners.",

tier:1,

baseCost:10000,

damage:30,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Goblin",
amount:1
}

},



{
name:"Orc",

description:
"A walking wall of muscle with a very simple philosophy: if something breaks, hit it harder.",

tier:2,

baseCost:32000,

damage:70,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Hobgoblin",
amount:1
}

},



{
name:"Ogre",

description:
"Large, hungry, and not famous for complex thinking. Luckily, thinking is not required to smash things.",

tier:2,

baseCost:102400,

damage:160,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Orc",
amount:1
}

},



{
name:"Troll",

description:
"Regeneration, strength, and a terrible attitude. Trolls are difficult to kill and worse to reason with.",

tier:2,

baseCost:327680,

damage:350,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Ogre",
amount:1
}

},



{
name:"Minotaur",

description:
"Part beast, part warrior, part unstoppable hallway problem. Your dungeon needs wider corridors.",

tier:2,

baseCost:1048580,

damage:800,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Troll",
amount:1
}

},



{
name:"Skeleton",

description:
"The perfect soldier: no wages, no complaints, and no need for lunch breaks.",

tier:3,

baseCost:3355460,

damage:1800,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Minotaur",
amount:1
}

},



{
name:"Zombie",

description:
"Slow, relentless, and surprisingly committed to the cause. Mostly because they forgot how to quit.",

tier:3,

baseCost:10737470,

damage:4000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Skeleton",
amount:1
}

},



{
name:"Ghoul",

description:
"A creature with a taste for flesh and a disturbing amount of enthusiasm for dungeon work.",

tier:3,

baseCost:34359900,

damage:9000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Zombie",
amount:1
}

},



{
name:"Wraith",

description:
"A whisper in the darkness. A cold breeze. The last thing many adventurers will ever notice.",

tier:3,

baseCost:109951680,

damage:20000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Ghoul",
amount:1
}

},

{
name:"Acolyte",

description:
"A beginner in the dark arts. Everyone starts somewhere, even those trying to summon forbidden powers.",

tier:4,

baseCost:351845380,

damage:45000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Wraith",
amount:1
}

},



{
name:"Cultist",

description:
"They joined your cause willingly. Mostly. The robes definitely helped with recruitment.",

tier:4,

baseCost:1125905220,

damage:100000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Acolyte",
amount:1
}

},



{
name:"Necromancer",

description:
"Why fight the dead when you can simply convince them to work overtime?",

tier:4,

baseCost:3602896700,

damage:250000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Cultist",
amount:1
}

},



{
name:"Lich",

description:
"A master of immortality who has spent centuries perfecting the art of being unpleasant.",

tier:4,

baseCost:11529269440,

damage:700000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Necromancer",
amount:1
}

},



{
name:"Chimera",

description:
"Three creatures combined into one terrifying nightmare. The paperwork alone was horrifying.",

tier:5,

baseCost:36893662210,

damage:2000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Lich",
amount:1
}

},



{
name:"Basilisk",

description:
"A creature whose enemies usually freeze before the battle even begins.",

tier:5,

baseCost:118059719070,

damage:6000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Chimera",
amount:1
}

},



{
name:"Hydra",

description:
"Cut off one head, get more problems. A perfect employee for an evil overlord.",

tier:5,

baseCost:377791101020,

damage:15000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Basilisk",
amount:1
}

},



{
name:"Giant",

description:
"Subtlety has officially left the dungeon. Usually through a hole created by a giant.",

tier:5,

baseCost:1208931523260,

damage:50000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Hydra",
amount:1
}

},



{
name:"Imp",

description:
"Small, annoying, and surprisingly good at causing disasters far beyond their size.",

tier:6,

baseCost:3868580874430,

damage:150000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Giant",
amount:1
}

},



{
name:"Demon",

description:
"A creature from the depths of the underworld. Finally, someone takes your evil seriously.",

tier:6,

baseCost:12379458798180,

damage:500000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Imp",
amount:1
}

},



{
name:"Greater Demon",

description:
"When ordinary demons are no longer intimidating enough, you start hiring management.",

tier:6,

baseCost:39614268154180,

damage:1500000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Demon",
amount:1
}

},



{
name:"Demon Lord",

description:
"The kind of creature kingdoms write prophecies about. Usually bad ones.",

tier:6,

baseCost:126765658093380,

damage:5000000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Greater Demon",
amount:1
}

},



{
name:"Wyvern",

description:
"A flying terror that turns distant villages into very temporary settlements.",

tier:7,

baseCost:405650105898820,

damage:15000000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Demon Lord",
amount:1
}

},



{
name:"Ancient Dragon",

description:
"A living legend with enough power to make armies reconsider their career choices.",

tier:7,

baseCost:1298080338876220,

damage:50000000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Wyvern",
amount:1
}

},



{
name:"Elder Dragon",

description:
"An ancient force of destruction. At this point, your dungeon is more of a natural disaster.",

tier:7,

baseCost:4153857084403900,

damage:150000000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Ancient Dragon",
amount:1
}

},



{
name:"World Devourer",

description:
"Nobody calls it a dungeon anymore. They call it the end of civilization.",

tier:7,

baseCost:13292342670092480,

damage:500000000000,

amount:0,

unlocked:false,

unlockRequirement:{
type:"minion",
target:"Elder Dragon",
amount:1
}

}



];

export const SCHEMES = [
{
    category: "Local Reputation",
    name: "Bounty Poster",
    description: "Why wait for heroes to find you? Invite them personally, with a reward attached.",
    baseCost: 22,
    darkInfluencePerSecond: 1,
    amount: 0,
    unlocked: true,
    unlockRequirement: null
},
        {
            category: "Local Reputation",
            name: "Old Man Yelling in Square",
            description: "Every village has one. Nobody listens until he turns out to be right.",
            baseCost: 90,
            darkInfluencePerSecond: 3,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Bounty Poster",
    amount: 1
}
        },
        {
            category: "Local Reputation",
            name: "Tavern Rumors",
            description: "A few whispers and several dramatic embellishments spread fear faster than truth.",
            baseCost: 360,
            darkInfluencePerSecond: 8,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Old Man Yelling in Square",
    amount: 1
}
        },
        {
            category: "Local Reputation",
            name: "Town Crier",
            description: "Officially announcing your evil deeds to everyone who somehow missed them.",
            baseCost: 1350,
            darkInfluencePerSecond: 20,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Tavern Rumors",
    amount: 1
}
        },
        {
            category: "Regional Fame",
            name: "Traveling Bard",
            description: "A catchy song about your atrocities carries much farther than a sensible warning.",
            baseCost: 5400,
            darkInfluencePerSecond: 50,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Town Crier",
    amount: 1
}
        },
        {
            category: "Regional Fame",
            name: "Wanted Posters",
            description: "Your face is everywhere. Unfortunately, that is exactly the goal.",
            baseCost: 21600,
            darkInfluencePerSecond: 120,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Traveling Bard",
    amount: 1
}
        },
        {
            category: "Regional Fame",
            name: "Propaganda Scrolls",
            description: "Facts are optional. Dramatic illustrations are mandatory.",
            baseCost: 85500,
            darkInfluencePerSecond: 280,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Wanted Posters",
    amount: 1
}
        },
        {
            category: "Regional Fame",
            name: "Merchant Caravan Ads",
            description: "Your villainous brand now travels with spices, silk, and suspiciously enthusiastic salesmen.",
            baseCost: 342000,
            darkInfluencePerSecond: 650,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Propaganda Scrolls",
    amount: 1
}
        },
        {
            category: "Kingdom-Wide Fame",
            name: "Dragon Banners",
            description: "A subtle reminder that you have dragons. Extremely large, fireproof subtlety.",
            baseCost: 1350000,
            darkInfluencePerSecond: 1500,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Merchant Caravan Ads",
    amount: 1
}
        },
        {
            category: "Kingdom-Wide Fame",
            name: "Giant Statues",
            description: "Nothing says powerful overlord like an unnecessarily large statue of yourself.",
            baseCost: 5400000,
            darkInfluencePerSecond: 3500,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Dragon Banners",
    amount: 1
}
        },
        {
            category: "Kingdom-Wide Fame",
            name: "Royal Announcements",
            description: "Even the crown is now required to keep the kingdom informed about you.",
            baseCost: 21600000,
            darkInfluencePerSecond: 8000,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Giant Statues",
    amount: 1
}
        },
        {
            category: "Kingdom-Wide Fame",
            name: "Jester Comedy Tour",
            description: "Mockery, terror, and surprisingly strong ticket sales combine into cultural influence.",
            baseCost: 85500000,
            darkInfluencePerSecond: 18000,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Royal Announcements",
    amount: 1
}
        },
        {
            category: "Cultural Domination",
            name: "Commission Epic Poem",
            description: "Thousands of lines explaining why your rise was inevitable and everyone else's fault.",
            baseCost: 342000000,
            darkInfluencePerSecond: 40000,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Jester Comedy Tour",
    amount: 1
}
        },
        {
            category: "Cultural Domination",
            name: "Evil History Books",
            description: "Control the past, improve the footnotes, and quietly remove the embarrassing chapters.",
            baseCost: 1350000000,
            darkInfluencePerSecond: 90000,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Commission Epic Poem",
    amount: 1
}
        },
        {
            category: "Cultural Domination",
            name: "Villain-Themed Festivals",
            description: "Food, fireworks, merchandise, and mandatory celebration of your greatest crimes.",
            baseCost: 5400000000,
            darkInfluencePerSecond: 200000,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Evil History Books",
    amount: 1
}
        },
        {
            category: "Cultural Domination",
            name: "Build a World Wonder",
            description: "A monument so impressive that future generations will regret learning who built it.",
            baseCost: 21600000000,
            darkInfluencePerSecond: 450000,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Villain-Themed Festivals",
    amount: 1
}
        },
        {
            category: "Absurd Endgame",
            name: "Put Your Face On The Moon",
            description: "Every night becomes a reminder that subtlety was never part of the plan.",
            baseCost: 90000000000,
            darkInfluencePerSecond: 1000000,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Build a World Wonder",
    amount: 1
}
        },
        {
            category: "Absurd Endgame",
            name: "Rewrite History",
            description: "The official record now begins with you and becomes increasingly flattering from there.",
            baseCost: 360000000000,
            darkInfluencePerSecond: 2250000,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Put Your Face On The Moon",
    amount: 1
}
        },
        {
            category: "Absurd Endgame",
            name: "Create Your Own Religion",
            description: "Followers, rituals, suspicious hats, and an extremely convenient doctrine.",
            baseCost: 1440000000000,
            darkInfluencePerSecond: 5000000,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Rewrite History",
    amount: 1
}
        },
        {
            category: "Absurd Endgame",
            name: "Rename The Calendar After Yourself",
            description: "Every date now commemorates you. Scheduling meetings becomes unbearable.",
            baseCost: 5850000000000,
            darkInfluencePerSecond: 12000000,
            amount: 0,
            unlocked: false,
            unlockRequirement: {
    type: "scheme",
    target: "Create Your Own Religion",
    amount: 1
}
        }
];

export const SOUL_UPGRADES = [
    {
        id: "upgrade-weapons",
        name: "Upgrade Weapons",
        description: "The engineering department has confirmed that sharper objects hurt more",
        effectType: "minion-damage",
        effectPerLevel: 0.05,
        maxLevel: 40,
        baseCost: 3,
        costScaling: 1.22
    },
    {
        id: "minds-eye",
        name: "Train the Mind's Eye",
        description: "A bunch of mumbo jumbo, but it does seem to have some effect",
        effectType: "crit-chance",
        effectPerLevel: 0.03,
        maxLevel: 10,
        baseCost: 80,
        costScaling: 1.75
    },
    {
        id: "combat-training",
        name: "Combat Training",
        description: "Attendance is mandatory. Survival is optional",
        effectType: "crit-damage",
        effectPerLevel: 0.10,
        maxLevel: 10,
        baseCost: 100,
        costScaling: 1.7
    },
    {
        id: "quick-1k",
        name: "Run a Quick 1k",
        description: "No one likes cardio, but it does allow for more fighting with fewer breaks",
        effectType: "attack-speed",
        effectPerLevel: 0.10,
        maxLevel: 20,
        baseCost: 8,
        costScaling: 1.45,
        numberedName: true
    },
    {
        id: "marketing",
        name: "Multilevel Your Marketing",
        description: "Gatekeep, gaslight, girlboss",
        effectType: "scheme-generation",
        effectPerLevel: 0.15,
        maxLevel: 15,
        baseCost: 25,
        costScaling: 1.55
    },
    {
        id: "dual-wield",
        name: "Dual Wield",
        description: "A chance to attack twice. Coordination sold separately.",
        effectType: "double-attack-chance",
        effectPerLevel: 0.02,
        maxLevel: 10,
        baseCost: 70,
        costScaling: 1.8
    },
    {
        id: "pack-tactics",
        name: "Pack Tactics",
        description: "Every 25 owned of any minion species increases all minion damage by 5%.",
        effectType: "pack-tactics",
        effectPerLevel: 0.05,
        maxLevel: 1,
        baseCost: 10000,
        costScaling: 1.0
    }
];

export const INFLUENCE_UPGRADES = [
    {
        id: "threat",
        name: "Raise the Stakes",
        description: "Sure, they're stronger. But they also bring more stuff"
    },
    {
        id: "transportation",
        name: "Lobby for Transportation Infrastructure",
        description: "Convince the kingdom to invest in better transportation options, and not listen to some wealthy idiot that wants to build tunnels.",
        effectType: "arrival-speed",
        effectPerLevel: 0.05,
        maxLevel: 16,
        baseCost: 500,
        costScaling: 2.05
    },
    {
        id: "fake-merch-ads",
        name: "Fake Merch Ads",
        description: "Convince the heroes to bring more money by lying about a grand merch store",
        effectType: "hero-gold",
        effectPerLevel: 0.15,
        maxLevel: 20,
        baseCost: 1000,
        costScaling: 1.75
    },
    {
        id: "soul-forge",
        name: "Build Soul Forge",
        description: "Convince some local tradesmen to build a Soul Forge and pay them in exposure",
        effectType: "soul-chance-flat",
        effectPerLevel: 0.05,
        maxLevel: 8,
        baseCost: 15000,
        costScaling: 3.0
    },
    {
        id: "reaper-training",
        name: "Grim Reaper Training",
        description: "Convince the GOAT himself to educate you on the art of reaping souls",
        effectType: "double-soul-chance",
        effectPerLevel: 0.05,
        maxLevel: 5,
        baseCost: 30000,
        costScaling: 5.0
    }
];
