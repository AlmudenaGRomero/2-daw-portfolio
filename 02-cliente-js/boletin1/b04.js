/*
4. Cuando el usuario presione una tecla dentro del input#campo-texto, 
mostrar en el p#info-tecla el código de la tecla (event.key).
*/

let input=document.getElementById("campo-texto")
let parrafo=document.getElementById("info-tecla");

input.addEventListener("keydown", mostrarTecla);

function mostrarTecla(event){
    
    let tecla=event.key
    parrafo.textContent= tecla;

}

