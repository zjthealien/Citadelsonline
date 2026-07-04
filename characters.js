
const characterDeck = [
    {
        name: "Assassin",
        icon: "🗡",
        description: "Disable another character this round."
    },
    {
        name: "Thief",
        icon: "🦹",
        description: "Steal another player's gold."
    },
    {
        name: "Magician",
        icon: "🪄",
        description: "Swap hands with another player."
    },
    {
        name: "King",
        icon: "👑",
        description: "Gain the crown."
    },
    {
        name: "Bishop",
        icon: "⛪",
        description: "Your districts cannot be destroyed."
    },
    {
        name: "Merchant",
        icon: "💰",
        description: "Gain one extra gold."
    },
    {
        name: "Architect",
        icon: "🏗",
        description: "Draw 2 extra district cards."
    },
    {
        name: "Warlord",
        icon: "⚔",
        description: "Destroy an opponent's district."
    }
];

// Current draft shown to players
let currentDraft = [];


function generateDraft() {

    currentDraft = characterDeck.map(card => ({
        ...card,
        hidden: false
    }));

    // Randomly hide 2 cards
    let hiddenCount = 0;

    while (hiddenCount < 2) {

        const random = Math.floor(Math.random() * currentDraft.length);

        if (!currentDraft[random].hidden) {

            currentDraft[random].hidden = true;

            hiddenCount++;

        }

    }

}


function showDraft() {

    const area = document.getElementById("draftArea");

    area.innerHTML = "";

    // If this player already has a character,
    // don't show the draft anymore.
    if (getPlayer().character != null) {

        area.innerHTML = "<p>You have already selected a character this round.</p>";

        return;

    }

    currentDraft.forEach((card, index) => {

        const div = document.createElement("div");

        div.className = "card";

        if (card.hidden) {

            div.innerHTML = `
                <h2>❓</h2>
                <p>Unknown</p>
            `;

        } else {

            div.innerHTML = `
                <h2>${card.icon}</h2>
                <p>${card.name}</p>
            `;

        }

        div.onclick = function () {
            pickCharacter(index);
        };

        area.appendChild(div);

    });

}



function pickCharacter(index) {

    // Prevent picking more than one character
    if (getPlayer().character != null) {

        alert("You have already chosen a character this round!");

        return;

    }

    const chosen = currentDraft[index];

    getPlayer().character = chosen;

    draftedPlayers++;

    if (chosen.hidden) {

        alert(
            "Secret Character:\n\n" +
            chosen.icon + " " + chosen.name
        );

    }

    // Remove the chosen character from the draft
    currentDraft.splice(index, 1);

    // If everyone has drafted
    if (draftedPlayers === players.length) {

        alert("All players have chosen their characters!");

    }

    refreshUI();

}



function updateCharacter() {

    const div = document.getElementById("characterCard");

    if (!div) return;

    if (getPlayer().character == null) {

        div.innerHTML = `
            <div class="card">
                No Character Selected
            </div>
        `;

        return;

    }

    const character = getPlayer().character;

    div.innerHTML = `
        <div class="card">

            <h2>${character.icon}</h2>

            <h3>${character.name}</h3>

            <p>${character.description}</p>

        </div>
    `;

}



function useCharacterAbility() {

    if(gameOver){

    return;

}
    const character = getPlayer().character;

    if (getPlayer().abilityUsed) {

    alert("You have already used your character ability this round!");

    return;

}

    if (!character) {
        alert("Choose a character first!");
        return;
    }

    switch(character.name){

        case "Assassin":
            assassinAbility();
            break;

        case "Thief":
            thiefAbility();
            break;

        case "Magician":
            magicianAbility();
            break;

        case "King":
            kingAbility();
            break;

        case "Bishop":
            bishopAbility();
            break;

        case "Merchant":
            merchantAbility();
            break;

        case "Architect":
            architectAbility();
            break;

        case "Warlord":
            warlordAbility();
            break;

    }
    getPlayer().abilityUsed = true;

    refreshUI();

}

let assassinatedCharacter = null;

function assassinAbility(){

    const target = prompt(
`Choose a character to assassinate:

Assassin
Thief
Magician
King
Bishop
Merchant
Architect
Warlord`
    );

    assassinatedCharacter = target;

    alert(target + " has been assassinated!");

}
function thiefAbility(){

    const target = Number(prompt(
`Steal from player:

1 Player 1
2 Player 2
3 Player 3
4 Player 4`
    ));

    if(isNaN(target) || target < 1 || target > players.length){

        alert("Invalid player.");

        return;

    }

    const victim = players[target-1];

    if(victim === getPlayer()){

        alert("You cannot steal from yourself.");

        return;

    }

    getPlayer().gold += victim.gold;

    victim.gold = 0;

    alert("Gold stolen!");

}

function magicianAbility(){

    const target = Number(prompt(
`Swap hands with player:

1 Player 1
2 Player 2
3 Player 3
4 Player 4`
    ));

    if(isNaN(target) || target<1 || target>players.length){

        return;

    }

    const other = players[target-1];

    if(other===getPlayer()){

        return;

    }

    const temp = getPlayer().hand;

    getPlayer().hand = other.hand;

    other.hand = temp;

    alert("Hands swapped!");

}
let crownPlayer = 0;

function kingAbility(){

    crownPlayer = currentPlayer;

    getPlayer().gold++;

    alert("You are now the King!");

}
function bishopAbility(){

    getPlayer().protected = true;

    alert("Your districts are protected this round.");

}
function merchantAbility(){

    getPlayer().gold += 2;

    alert("Merchant earned 2 gold!");

}
function architectAbility(){

    for(let i=0;i<2;i++){

        if(districtDeck.length===0) break;

        const random=Math.floor(Math.random()*districtDeck.length);

        getPlayer().hand.push(
            districtDeck.splice(random,1)[0]
        );

    }

    alert("Architect drew 2 districts!");

}
function warlordAbility(){

    const target = Number(prompt(
`Destroy a district from player:

1 Player 1
2 Player 2
3 Player 3
4 Player 4`
    ));

    if(isNaN(target) || target<1 || target>players.length){

        return;

    }

    const victim = players[target-1];

    if(victim.kingdom.length===0){

        alert("That player has no districts.");

        return;

    }

    if(victim.protected){

        alert("That player's districts are protected!");

        return;

    }

    victim.kingdom.pop();

    alert("District destroyed!");

}