

/*
3. Cuando el usuario haga clic en cualquier botón dentro del div#contenedor-botones, 
cambiar el color de fondo de ese botón.
*/


let contenedor = document.getElementById("contenedor-botones");

contenedor.addEventListener("click", cambiarColor);


function cambiarColor(event) {

    if (event.target.tagName != "BUTTON") {
    }
    else{
        if (event.target.style.backgroundColor == "orange") {
            event.target.style.backgroundColor = "";
        }
        else {
            event.target.style.backgroundColor = "orange";
        }
    }
}