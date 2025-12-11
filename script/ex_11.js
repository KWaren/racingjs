
document.addEventListener("DOMContentLoaded", function () {
    let validator = document.querySelector("footer div a");
    let div1 = document.querySelector("footer div");
    let footer = document.querySelector("footer");

    function setCookie(cname, cvalue, exdays) {
        const d = new Date();
        d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
        let expires = "expires=" + d.toUTCString();
        document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
    }

    function getCookie(cname) {
        let name = cname + "=";
        let decodedCookie = decodeURIComponent(document.cookie);
        let ca = decodedCookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i].trim();
            if (c.indexOf(name) === 0) {
                return c.substring(name.length, c.length);
            }
        }
        return "";
    }

    function deleteCookie(cname) {
        document.cookie = cname + "=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
        location.reload();
    }

    function checkCookie() {
        let check = getCookie("acceptsCookies");
        console.log("Cookie actuel:", check);
        if (check === "true") {
            div1.innerHTML = "";
            footer.innerHTML += '<div><button class="theBtn">Delete cookie</button></div>';

            let btn = document.querySelector(".theBtn");
            btn.addEventListener("click", function () {
                deleteCookie("acceptsCookies");
            });
        }
    }

    validator.addEventListener("click", function () {
        setCookie("acceptsCookies", "true", 1);
        checkCookie();
    });

    checkCookie();
});
