/*
6. Dentro del div#textos, hay varios párrafos <p>. Cada vez que se haga clic en un párrafo, 
debe aumentar un contador de clics asociado a ese párrafo y mostrarse al lado del texto. 
 
Usa dataset para almacenar el conteo dentro de los párrafos.
*/


let div=document.getElementById("textos");
div.addEventListener("click", contar);


function contar(event){
    if(event.target.tagName != "P"){return;}
    else{
        let count=parseInt(event.target.dataset.contador);
        count ++;
        let p=event.target;
        p.dataset.contador=count;
        p.textContent=p.textContent += ": "+ count;
    }
}