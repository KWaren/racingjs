document.addEventListener("DOMContentLoaded", function () {
    input = document.querySelector("input")
    btn = document.querySelector("button")
    selecteur = document.querySelector("footer div")
    async function afficher() {
        const reponse = await fetch("https://apicarto.ign.fr/api/codes-postaux/communes/" + input.value);
        const data = await reponse.json();
        // console.log(data.length);

        if (data.length == undefined) {
            selecteur.innerHTML = "No data find";

        } else {
            selecteur.innerHTML = "";

            let tableHTML = "<table><tr><th>nomCommune</th><th>libelleAcheminement</th></tr>";
            for (let i = 0; i < data.length; i++) {
                const champs = data[i];
                console.log(data[i]);
                tableHTML += `<tr>
                <td>${champs.nomCommune || ""}</td>
                <td>${champs.libelleAcheminement || ""}</td>
            </tr>`;
            }

            tableHTML += "</table>";

            selecteur.innerHTML = tableHTML;
        }

        // selecteur.innerHTML= "dfjkjfd"
    }
    // input.addEventListener('change', function () {

    // })
    btn.addEventListener('click', afficher)
    // afficher();

})