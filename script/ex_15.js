document.addEventListener("DOMContentLoaded", async function () {
    const selecteur = document.querySelector("footer div");
    const span = document.querySelector("footer div span");


    async function getData() {
        try {
            const response = await fetch("https://data-api.coindesk.com/index/cc/v1/latest/tick?market=sda&instruments=XBX-USD");
            const data = await response.json();
            // console.log(data);
            return data.Data["XBX-USD"].VALUE;
        } catch (error) {
            console.error("Erreur :", error);
        }
    }
    async function getEuro() {
        try {
            const response = await fetch("https://v6.exchangerate-api.com/v6/fb3b3269f4938fe6928daeac/latest/USD");
            const data = await response.json();

            return data.conversion_rates.EUR
            // return data;
        } catch (error) {
            console.error("Erreur :", error);
        }
    }
   
    let euroVal = await getEuro();
    let bitcoinDollar = await getData();
    let bitcoinEuro = bitcoinDollar * euroVal;
    let oldValue= localStorage.getItem("price");
    if (oldValue) {
        if (oldValue == bitcoinEuro) {
            span.style.backgroundColor= "orange";
        }
        if (oldValue < bitcoinEuro) {
            span.style.backgroundColor= "green";
            
        }
         if (oldValue > bitcoinEuro) {
            span.style.backgroundColor= "red";
            
        }
         localStorage.setItem("price", bitcoinEuro);
        
    }else{
         localStorage.setItem("price", bitcoinEuro);
         location.reload();
    }
    console.log("Old : "+oldValue );
    console.log("New : "+bitcoinEuro );
    
     

});