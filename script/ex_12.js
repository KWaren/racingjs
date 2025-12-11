document.addEventListener("DOMContentLoaded", function () {
    const selecteur = document.querySelector("footer div");
    const myLInk = document.querySelector("section a");
    const myLInkHref = myLInk.href;
    // console.log(myLInkHref);
     localStorage.setItem("ex12_img", myLInkHref);
     let path =localStorage.getItem("ex12_img");
    const image = new Image();
    image.src = path;
    image.style.width= "100%";
    selecteur.appendChild(image);
    // console.log(localStorage.getItem("ex12_img"));
})