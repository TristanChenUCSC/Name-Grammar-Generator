const evil_original_owner = ["Hades'", "Lucifer's", "Beelzebub's", "Klaxxon's", "Sukuna's",
    "Doombringer's", "Asmodeus'", "Rhaast's", "Aatrox's", "Diablo's", "Hellfire's", "Zagreus'"]

const evil_descriptor = ["Cursed", "Demonic", "Infernal", "Malevolent", "Sinister", "Abyssal",
    "Hellish", "Fiendish", "Baleful", "Nefarious", "Wicked", "Vile", "Dark", "Shadowy"]

const weapon = ["Blade", "Sword", "Axe", "Spear", "Daggers", "Mace", "Hammer", "Scythe", "Scepter"]

const evil_suffix = ["of Doom", "of Hell", "of the Abyss", "of Shadows", "of the Banished Souls",
    "of Eternal Torment", "of Death", "of the Underworld"]

const silly_name_syllable = ["Fluff", "Bop", "Wobble", "Wub", "Boo", "Doodle", "Noodle", "Ger", "Moo", "Bee", "Zig", "Zag",
    "Wiggle", "Jiggle", "Puff", "Snick", "Snack", "Fizzle", "Dazzle", "Bizzle", "Bip", "Bop", "Zap", "Zop"]
    
const silly_weapon = ["Wand", "Stick", "Spoon", "Fork", "Peashooter", "Slingshot", "Broom", "Zapper", "Blaster"]

function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function handleGenerateName(){
    const tone = document.getElementById("toneSelect").value;
    generateName(tone);
}

function generateName(tone) {
    let name = "";
    if (tone === "evil") {
        // weapon is required, other components are optional but atleast 1 of them is needed
        let selected_weapon = getRandomElement(weapon);
        let include_original_owner = Math.random() < 0.5;
        let include_descriptor = Math.random() < 0.5;
        let include_suffix = Math.random() < 0.5;
        if (!include_original_owner && !include_descriptor && !include_suffix) {
            let rand_index = Math.floor(Math.random() * 3);
            if (rand_index === 0) include_original_owner = true;
            else if (rand_index === 1) include_descriptor = true;
            else include_suffix = true;
        }
        if (include_original_owner) {
            name += getRandomElement(evil_original_owner) + " ";
        }
        if (include_descriptor) {
            name += getRandomElement(evil_descriptor) + " ";
        }
        name += selected_weapon + " ";
        if (include_suffix) {
            name += getRandomElement(evil_suffix);
        }
    } else if (tone === "silly") {
        name += getRandomElement(silly_name_syllable);
        if (Math.random() < 0.5) { // 50% chance to add another syllable
            name += getRandomElement(silly_name_syllable).toLowerCase();
            if (Math.random() < 0.5) { // if there's a second syllable, 50% chance to add a third
                name += getRandomElement(silly_name_syllable).toLowerCase();
            }
        }
        name += " ";
        name += getRandomElement(silly_weapon);
    }
    const output = document.getElementById("output");
    const listItem = document.createElement("li");
    listItem.textContent = name;
    output.appendChild(listItem);
}
