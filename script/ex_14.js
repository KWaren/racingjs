document.addEventListener("DOMContentLoaded", function () {
    const selecteur = document.querySelector("footer div");
    const btn = document.querySelector("footer div button");




    async function getData() {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data = await response.json();
            console.log(data);
            return data;
        } catch (error) {
            console.error("Erreur :", error);
        }
    }

    btn.addEventListener("click", async function () {
        const mydata = await getData();
        const textData = JSON.stringify(mydata, null, 2);
        const blob = new Blob([textData], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "fichier.txt";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
});