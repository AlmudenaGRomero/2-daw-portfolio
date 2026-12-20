/*
8.  Cada  vez  que  el  usuario  presione  Enter  en  input#campo-texto,  
agregar  el  texto  a  la ul#lista-dinamica. 
 
Usa keydown y appendChild().

*/

let input=document.getElementById("campo-texto");

input.addEventListener("keydown", lista);

let ul=document.getElementById("lista-dinamica");


function lista(event){
    let li=document.createElement("li");
    ul.appendChild(li);
    li.textContent=event.key;
}