document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form")
  const input = document.querySelector("footer div input[type=file]")
  const insertPart = document.querySelectorAll("footer div")
  form.addEventListener('submit',function (event) {
    event.preventDefault()
    const files= input.files
    // console.log(input.files);

    if (files.length != 0 ) {
        console.log(files[0].type);
        if (files[0].type == 'text/plain') {
              loadFileAndPrintToConsole(files[0])
        }
    }else{
        console.log("veg");
    }
    
  })
  async function loadFileAndPrintToConsole(file) {
  try {
     const text = await file.text();
    //   console.log("Contenu du fichier :\n", text);
    insertPart[1].innerHTML=  text;
  } catch (err) {
    console.error(err);
  }
}
});