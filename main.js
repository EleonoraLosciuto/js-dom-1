const button = document.querySelector('button');
const img = document.querySelector('img');

button.addEventListener('click',
    () => {
       if (button.textContent.includes("Accendi")) {
            button.innerHTML = "Spegni"
            img.src = "./assets/img/img/yellow_lamp.png"}
        else {
            button.innerHTML = "Accendi"
            img.src = "./assets/img/img/white_lamp.png"}
       });