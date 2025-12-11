document.addEventListener("DOMContentLoaded", function () {
  const selecteur = document.querySelector("footer div");
  let name
  selecteur.addEventListener("click", function () {
    do {
      name = prompt('What is your name ?');

    } while (name === null || name.trim() == "");
    if (confirm("Are you sure " + name + " is your name ?") == true) {
      let display = "Hello "+name+ " !";
      selecteur.textContent = display;
      alert(display)
    }
  });
})