/*

7. Cuando el usuario mueva el mouse dentro del div#area-mouse, 
actualizar en p#posicion-mouse las coordenadas del cursor (clientX, clientY). 
 
Usa mousemove y event.clientX, event.clientY.
*/


let div=document.getElementById("area-mouse");
let p=document.getElementById("posicion-mouse");

div.addEventListener("mousemove", coordenada);


function coordenada(event){
    p.textContent="X: "+event.clientX + ", Y: "+ event.clientY;

}