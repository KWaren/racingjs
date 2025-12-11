document.addEventListener("DOMContentLoaded", function () {
  const canvas = document.querySelector("canvas");
  const selecteur = document.querySelectorAll("footer div");
  const button = document.querySelectorAll("footer div button")
  const pause = button[0]
  const racine = document.querySelector("body");
  const audio = new Audio("./triangle.ogg")

  canvas.addEventListener("click", function () {
    audio.play();
  });

  button[0].addEventListener("click", function () {
    audio.pause();
  });
  button[1].addEventListener("click", function () {
    audio.pause();
    audio.currentTime = 0;
  });
  button[2].addEventListener("click", function () {
    if (audio.muted == true) {
      audio.muted = false
    } else {
      audio.muted = true;
    }
  });
  
  function draw() {

    const canvas = document.querySelector("canvas");

    if (canvas.getContext) {
      const ctx = canvas.getContext("2d");

      ctx.beginPath();
      ctx.fillStyle = 'yellow';
      ctx.moveTo(6, 6);
      ctx.lineTo(14, 10);
      ctx.lineTo(6, 14);
      ctx.fill();
    }
  }
  draw();
});

