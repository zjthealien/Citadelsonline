

// ---------- Players ----------
let round = 1;
let draftedPlayers = 0;
let resourceChosen = false;
let gameOver = false;
let firstToEight = null;
let libraryBonus = false;

const players = [
    {
        name: "Player 1",
        gold: 2,
        hand: [],
        kingdom: [],
        character: null,
        abilityUsed: false,
        isBot: false

    },
    {
        name: "Player 2",
        gold: 2,
        hand: [],
        kingdom: [],
        character: null,
        abilityUsed: false,
        isBot: false
    
    },
    {
        name: "Player 3 (Bot)",
        gold: 2,
        hand: [],
        kingdom: [],
        character: null,
        abilityUsed: false,
        isBot: true
    },
    {
        name: "Player 4 (Bot)",
        gold: 2,
        hand: [],
        kingdom: [],
        character: null,
        abilityUsed: false,
        isBot: true
    },

];

let currentPlayer = 0;

// ---------- District Deck ----------

const districtDeck = [

    // Blue (Religious)
    {name:"Temple", cost:1, color:"blue"},
    {name:"Church", cost:2, color:"blue"},
    {name:"Monastery", cost:3, color:"blue"},
    {name:"Cathedral", cost:5, color:"blue"},

    // Green (Trade)
    {name:"Market", cost:2, color:"green"},
    {name:"Harbour", cost:4, color:"green"},
    {name:"Trading Post", cost:2, color:"green"},
    {name:"Docks", cost:3, color:"green"},

    // Yellow (Noble)
    {name:"Manor", cost:3, color:"gold"},
    {name:"Castle", cost:5, color:"gold"},
    {name:"Palace", cost:6, color:"gold"},
    {name:"Keep", cost:3, color:"gold"},

    // Red (Military)
    {name:"Watchtower", cost:3, color:"red"},
    {name:"Barracks", cost:3, color:"red"},
    {name:"Fortress", cost:5, color:"red"},
    {name:"Prison", cost:2, color:"red"},

    // Purple (Unique)
{ name:"Library", cost:6, color:"purple", ability:"library" },
{ name:"Laboratory", cost:5, color:"purple", ability:"laboratory" },
{ name:"School of Magic", cost:6, color:"purple", ability:"magic" },
{ name:"Dragon Gate", cost:8, color:"purple", ability:"dragon" }

];



function getPlayer() {
    return players[currentPlayer];
}



document.getElementById("gainGold").onclick = gainGold;
document.getElementById("drawCard").onclick = drawDistrict;
document.getElementById("nextTurn").onclick = nextTurn;
document.getElementById("useAbility").onclick = useCharacterAbility;



function gainGold() {

    if(gameOver){

    return;

}
    if (resourceChosen) {

        alert("You have already chosen your resource this turn!");

        return;

    }

    getPlayer().gold += 2;

    resourceChosen = true;

    refreshUI();

}

function drawDistrict() {

    let cardsToDraw = 3;
    if(gameOver){

    return;

}
    if (resourceChosen) {

        alert("You have already chosen your resource this turn!");

        return;

    }
    if(libraryBonus){

    cardsToDraw++;

}

    for(let i = 0; i < cardsToDraw; i++){

        if(districtDeck.length === 0) break;

        const random = Math.floor(Math.random()*districtDeck.length);

        const card = districtDeck.splice(random,1)[0];

        getPlayer().hand.push(card);

    }

    resourceChosen = true;

    refreshUI();

}

function buildDistrict(index) {

    if(gameOver){

    return;

}
    const player = getPlayer();

    const card = player.hand[index];

    if (player.gold < card.cost) {

        alert("Not enough gold!");

        return;

    }

    player.gold -= card.cost;

    player.kingdom.push(card);

    player.hand.splice(index, 1);

    checkWinCondition();

    refreshUI();

}

function nextTurn() {

    if(gameOver){

    return;

}
    currentPlayer++;
    activatePurpleDistricts();
    resourceChosen = false;

    // End of the round
    if (currentPlayer >= players.length) {

        currentPlayer = 0;

        round++;

        draftedPlayers = 0;

        // Remove everyone's character
        players.forEach(player => {

            player.character = null;
            player.protected = false;
            player.abilityUsed = false;

        });

        // Generate a fresh character draft
        generateDraft();
        drawEvent();

        alert("Round " + round + " begins!");

    }

    if(getPlayer().isBot){

    setTimeout(botTurn,1000);

}
    refreshUI();

}


function refreshUI() {

    document.getElementById("playerName").textContent = getPlayer().name;
    document.getElementById("roundNumber").textContent = round;
    document.getElementById("gold").textContent = getPlayer().gold;

    updateHand();
    updateKingdom();
    updatePlayerList();
    updateCharacter();
    showDraft();

    const abilityButton = document.getElementById("useAbility");
    
    if (abilityButton) {

    abilityButton.disabled =
        getPlayer().character == null ||
        getPlayer().abilityUsed;

    updateEvent();

}

}

function updateHand() {

    const handDiv = document.getElementById("hand");

    handDiv.innerHTML = "";

    getPlayer().hand.forEach((card, index) => {

        handDiv.innerHTML += `
            <div class="card${card.color}">

                <strong>${card.name}</strong><br>

               Cost: ${card.cost}<br>
               Type: ${card.color}

                <button onclick="buildDistrict(${index})">
                    Build
                </button>

            </div>
        `;

    });

}

function updateKingdom() {

    const kingdomDiv = document.getElementById("kingdom");

    kingdomDiv.innerHTML = "";

    getPlayer().kingdom.forEach(card => {

        kingdomDiv.innerHTML += `
            <div class="card${card.color}">

                ${card.name}

            </div>
        `;

    });

}

function updatePlayerList() {

    const list = document.getElementById("playerList");

    list.innerHTML = "";

    players.forEach((player, index) => {

        list.innerHTML += `
            <div class="playerBox">

                <strong>${player.name}</strong>

                ${index === currentPlayer ? " ⭐" : ""}

                <br><br>

                Gold: ${player.gold}

                <br>

                Districts: ${player.kingdom.length}

            </div>
        `;

    });

}


generateDraft();
refreshUI();
if(getPlayer().isBot){

    botTurn();

}
function checkWinCondition(){

    const player = getPlayer();

    if(player.kingdom.length >= 8){

        if(firstToEight == null){

            firstToEight = currentPlayer;

        }

        gameOver = true;

        calculateWinner();

    }

}

function calculateWinner(){

    let winner = null;

    let highestScore = -1;

    players.forEach((player,index)=>{

        let score = 0;

        player.kingdom.forEach(card=>{

            score += card.cost;

        });

        if(index === firstToEight){

            score += 3;

        }
        if(player.dragonBonus){

    score += 2;

}

        player.score = score;

        if(score > highestScore){

            highestScore = score;

            winner = player;

        }

    });

    let results = "🏆 GAME OVER\n\n";

    players.forEach(player=>{

        results +=
        player.name +
        " : " +
        player.score +
        " points\n";

    });

    results +=
    "\nWinner: " +
    winner.name;

    alert(results);

}

function botTurn(){

    const bot = getPlayer();

    // Pick a character if needed
    if(bot.character == null && currentDraft.length > 0){

        const random = Math.floor(Math.random()*currentDraft.length);

        pickCharacter(random);

    }

    // Choose resources
    if(Math.random() < 0.5){

        gainGold();

    }else{

        drawDistrict();

    }

    // Build every affordable district
    let built = true;

    while(built){

        built = false;

        for(let i=0;i<bot.hand.length;i++){

            if(bot.hand[i].cost <= bot.gold){

                buildDistrict(i);

                built = true;

                break;

            }

        }

    }

    // Use ability
    if(bot.character && !bot.abilityUsed){

        useCharacterAbility();

    }

    // End turn
    nextTurn();

}

function updateEvent(){

    const div = document.getElementById("eventCard");

    if(!div) return;

    if(currentEvent == null){

        div.innerHTML = "No Event";

        return;

    }

    div.innerHTML = `
        <div class="card">

            <h3>${currentEvent.name}</h3>

            <p>${currentEvent.description}</p>

        </div>
    `;

}

function activatePurpleDistricts(){

    const player = getPlayer();

    player.kingdom.forEach(card=>{

        if(card.color !== "purple") return;

        switch(card.ability){

            case "library":
                libraryEffect();
                break;

            case "laboratory":
                laboratoryEffect();
                break;

            case "magic":
                schoolOfMagicEffect();
                break;

            case "dragon":
                dragonGateEffect();
                break;

        }

    });

}

function libraryEffect(){

    libraryBonus = true;

}

function laboratoryEffect(){

    const player = getPlayer();

    if(player.hand.length===0) return;

    player.hand.pop();

    player.gold += 2;

}

function schoolOfMagicEffect(){

    getPlayer().magicDistrict = true;

}

function dragonGateEffect(){

    getPlayer().dragonBonus = true;

}