document.addEventListener("DOMContentLoaded", function () {
    const selecteur = document.querySelector("footer div");

    async function afficherEcole() {
        const reponse = await fetch("https://data.education.gouv.fr/api/v2/catalog/datasets/fr-en-annuaire-education/records?limit=25&offset=0");
        const ecole = await reponse.json();
        // console.log(ecole.records[22].record.nom_commune);
        
        selecteur.innerHTML = "";

        let tableHTML = "<table><tr><th>nom_commune</th><th>nom_etablissement</th><th>mail</th></tr>";

        for (let i = 0; i < ecole.records.length; i++) {
            const champs = ecole.records[i].record.fields;
            tableHTML += `<tr>
                <td>${champs.nom_commune || ""}</td>
                <td>${champs.nom_etablissement || ""}</td>
                <td>${champs.mail || ""}</td>
            </tr>`;
        }

        tableHTML += "</table>";
        selecteur.innerHTML = tableHTML;
    }
    afficherEcole();

    // selecteur.addEventListener("click", afficherEcole);
});
