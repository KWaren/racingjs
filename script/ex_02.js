document.addEventListener("DOMContentLoaded",function   () {
    const selecteur= document.querySelector("footer div");
    let count= 0;
    selecteur.innerHTML= count;
     selecteur.addEventListener("click",function () {
        count= count+1
        selecteur.innerHTML= count;
    });
})