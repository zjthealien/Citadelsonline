function updatePlayerList(){

    const list = document.getElementById("playerList");

    list.innerHTML = "";

    players.forEach(player=>{

        const box = document.createElement("div");

        box.className = "playerBox";

        box.innerHTML = `
            <strong>${player.name}</strong><br>
            Gold: ${player.gold}<br>
            Districts: ${player.kingdom.length}
        `;

        list.appendChild(box);

    });

}