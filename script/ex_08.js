document.addEventListener("DOMContentLoaded", function () {
    let orange = 0;
    let purple = 0;
    let black = 0;
    let green = 0;
    let j = 0;
    const canvas = document.querySelectorAll("canvas");



    for (let i = 0; i < canvas.length; i++) {
        canvaStyle = window.getComputedStyle(canvas[i])
        const backgroundColor = canvaStyle.backgroundColor;
        if (backgroundColor == "rgb(255, 165, 0)") {
            // canvas[i].style.backgroundColor="red"
            orange += 1;

        }
        if (backgroundColor == "rgb(0, 0, 0)") {
            // canvas[i].style.backgroundColor="red"
            black += 1;
        }
        if (backgroundColor == "rgb(128, 128, 0)") {
            green += 1;
        }
        if (backgroundColor == "rgb(128, 0, 128)") {
            purple += 1;
        }

    }
    for (let i = 0; i < orange; i++) {
        canvas[i].style.backgroundColor = "rgb(255, 165, 0)";

    }
    j += orange
    for (let i = j; i < (j + purple); i++) {

        canvas[i].style.backgroundColor = "rgb(128, 0, 128)";

    }
    j += purple;
    for (let i = j; i < (j + black); i++) {

        canvas[i].style.backgroundColor = "rgb(0, 0, 0)";

    }
    j += black;
    for (let i = j; i < (j + green); i++) {

        canvas[i].style.backgroundColor = "rgb(128, 128, 0)";

    }

})
