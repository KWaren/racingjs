document.addEventListener("DOMContentLoaded",function   () {
    const selecteur= document.querySelector("footer div");
    let last42Chars= "";
    document.addEventListener("keydown",function (event) {
        if (event.key.length===1) {
            last42Chars += event.key;
        }
        if (last42Chars.length > 41) {
            // console.log(last42Chars.length);
            
            selecteur.innerHTML = last42Chars.slice(-42);
            
        }
    })
})