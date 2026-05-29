const button = document.querySelector('button');
const imgAccesa = document.querySelector('img.accesa');
const imgSpenta = document.querySelector('img.spenta');

/*
button.addEventListener('click',
    () => {
       if (button.textContent.includes("Accendi")) {
            button.innerHTML = "Spegni"
            img.src = "./assets/img/img/yellow_lamp.png"}
        else {
            button.innerHTML = "Accendi"
            img.src = "./assets/img/img/white_lamp.png"}
       });

       */

button.addEventListener('click',
    () => { 
            imgAccesa.classList.toggle("hidden");
            imgSpenta.classList.toggle("hidden");
            if(imgAccesa.classList.contains("hidden")) {
                button.innerHTML = "Accendi";
            } else {
                button.innerHTML = "Spegni";
            }
            });