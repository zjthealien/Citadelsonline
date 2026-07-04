

const eventDeck = [

    {
        name: "💰 Gold Rush",
        description: "Every player gains 2 gold.",

        effect: function(){

            players.forEach(player => {

                player.gold += 2;

            });

        }

    },

    {
        name: "🏗 Construction Boom",
        description: "Every player draws 1 district.",

        effect: function(){

            players.forEach(player => {

                if(districtDeck.length === 0) return;

                const random = Math.floor(Math.random()*districtDeck.length);

                player.hand.push(
                    districtDeck.splice(random,1)[0]
                );

            });

        }

    },

    {
        name: "🔥 Fire",
        description: "Everyone loses their newest district.",

        effect: function(){

            players.forEach(player => {

                if(player.kingdom.length > 0){

                    player.kingdom.pop();

                }

            });

        }

    },

    {
        name: "🪙 King's Tax",
        description: "Everyone loses 1 gold.",

        effect: function(){

            players.forEach(player => {

                if(player.gold > 0){

                    player.gold--;

                }

            });

        }

    },

    {
        name: "🛡 Peace Treaty",
        description: "No districts may be destroyed this round.",

        effect: function(){

            players.forEach(player=>{

                player.protected = true;

            });

        }

    }

];

let currentEvent = null;

// =====================================
// RANDOM EVENT
// =====================================

function drawEvent(){

    const random = Math.floor(Math.random()*eventDeck.length);

    currentEvent = eventDeck[random];

    alert(
        currentEvent.name +
        "\n\n" +
        currentEvent.description
    );

    currentEvent.effect();

}