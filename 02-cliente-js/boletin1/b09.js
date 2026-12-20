/*
9. Cuando el usuario pase el mouse sobre cualquier li dentro de ul#lista-resaltable, cambiar 
su color de fondo. Al salir del elemento, volver al color original. 
Usa mouseover y mouseout en la lista padre con event.target. 
*/

let ul=document.getElementById("lista-resaltable");

ul.addEventListener("mouseover", fondo);
ul.addEventListener("mouseout", fondo);

function fondo(event){

    if(event.target.tagName!= "LI"){return;}
    else{
        if (event.target.style.backgroundColor == "red") {
            event.target.style.backgroundColor = "";
        }
        else {
            event.target.style.backgroundColor = "red";
        }
    }
}