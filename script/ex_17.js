document.addEventListener("DOMContentLoaded", function () {
  const selecteur = document.querySelector("footer div");
  async function combineImages(array) {
    for (let i = 0; i < array.length; i++) {
      try {
        const img = await loadImage(array[i]);
        img.style.width = "100%";
        selecteur.appendChild(img);
      } catch (e) {
        console.error("Erreur lors du chargement de l'image :", array[i], e);
      }

    }
  }
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  //  combineImages([
  //   "images.jpeg",
  //   "empty.webp",
  // ]);
});