document.addEventListener("DOMContentLoaded", function () {
  const selecteur = document.querySelectorAll("footer div button");
  const selecteurColor = document.querySelector("footer div select");
  let size = 16;
  selecteur[0].addEventListener("click", function () {
    size += 2;
    document.body.style.fontSize = size + "px";
    //  selecteurAdd.innerHTML= document.querySelector("section p").style.fontSize
  });
  selecteur[1].addEventListener("click", function () {
    size -= 2;
    document.body.style.fontSize = size + "px";
  });
  selecteurColor.addEventListener("change", function (value) {
    document.body.style.backgroundColor = selecteurColor.value;
  })
})
