document.addEventListener("DOMContentLoaded", function () {
    const selecteur = document.querySelector("footer div");
    let interval = null
    let interval1 = null
    let path = localStorage.getItem("ex12_img");
    let widthValue = 100;

    const image = new Image();
    image.src = path;
    if (path) {
         image.style.width = "100%";
    selecteur.appendChild(image);
    }
   

    function decrease() {
        if (widthValue > 0) {
            // widthValue -= (widthValue-5)/100;
            widthValue -= 5;
            image.style.width = widthValue + "%";
        }
    }
    function increase() {
        if (widthValue < 100) {
            widthValue += 1;
            image.style.width = widthValue + "%";
        } else {
            clearInterval(interval1);
            interval1 = null;
        }
    }


    selecteur.addEventListener("mouseenter", () => {
        if (interval == null) {
            interval = setInterval(decrease, 1000);
        }
    });
    selecteur.addEventListener("mouseleave", function () {
        clearInterval(interval);
        interval = null;
        if (interval1 === null) {
            interval1 = setInterval(increase, 10);
        }
    })
    selecteur.addEventListener("click",function () {
        localStorage.removeItem("ex12_img");
        if (path) {
            location.reload();
        }
    })
})