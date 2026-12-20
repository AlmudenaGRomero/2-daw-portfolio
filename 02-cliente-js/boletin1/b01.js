/*
1. Crea una página web con un botón que capture los eventos click, mouseover y mouseout 
de un párrafo. Añade otro botón en el que al hacer clic se vayan eliminando los eventos 
capturados desde el primer botón. Puedes optar por crear los elementos HTML desde cero 
o por recuperarlos desde JS.
*/ 


//crear e inserta el párrafo
let parrafo=document.createElement("p");
let body=document.getElementsByTagName("body");
body[0].appendChild(parrafo);
parrafo.setAttribute("id", "parrafo1");
parrafo.textContent="Pasa el ratón por el parrafo y mira lo que ocurre, de verdad te has puesto a leer esto en vez de echarle cuenta a Iván?";


//se crea e inserta el botón 
let btn1=document.createElement("button");
btn1.setAttribute("type", "button");
btn1.addEventListener("click", eventos);
btn1.textContent="Eventos";
parrafo.insertAdjacentElement("afterend", btn1);


//se crea e inserta el botón 
let btn2=document.createElement("button");
btn2.setAttribute("type", "button");
btn2.addEventListener("click", borrarEventos);
btn2.textContent="Borrar Eventos";
parrafo.insertAdjacentElement("afterend", btn2);





function eventos(){

    parrafo.addEventListener("mouseover", pasarRaton);
    parrafo.addEventListener("mouseout", salirRaton);
    parrafo.addEventListener("click", cambiarColor);
}


function borrarEventos(){

    parrafo.removeEventListener("mouseover", pasarRaton);
    parrafo.removeEventListener("mouseout", salirRaton);
    parrafo.removeEventListener("click", cambiarColor);
}



function pasarRaton(){
    
    parrafo.style.border = "2px solid red";
}

function salirRaton(){
    
    parrafo.style.border = "";
}

function cambiarColor(){
    
    if(parrafo.style.color == "blue"){
        parrafo.style.color = "black";
    }
    else{
        parrafo.style.color = "blue";
    }
    
}
