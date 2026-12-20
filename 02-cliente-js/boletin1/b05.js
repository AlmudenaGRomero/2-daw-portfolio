/*

5. En el div#listas, hay varias listas <ul>. 
Cuando el usuario haga clic en cualquier elemento <li>,
mostrar en p#resultado-lista a qué <ul> pertenece ese <li>.

*/ 

let ul=document.getElementsByTagName("ul");
let parrafo=document.getElementById("resultado-lista");

ul[0].addEventListener("click", mostrarPadre );
ul[1].addEventListener("click", mostrarPadre );


function mostrarPadre(event){

    if(event.target.tagName !="LI"){return;}
    else{
        let padre=event.currentTarget;
        parrafo.textContent=padre.id;
    }
    

}