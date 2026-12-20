/**
 * Dado un HTML sin contenido en el body, implementa la siguiente funcionalidad.
 1 - Crea una tabla en la que cada fila sea un coche del array.
 2 - Si el color del coche es verde, azul, rojo o amarillo.  poner el fondo de la celda de ese color
 3 - Crea un td para el id, pero no lo muestres al usuario.
 4 - Si el año de fabricación es mayor a 2000, crea un tooltip que diga "Siglo XXI"
 5 - Haz lo necesario para que los coches pares tengan un color de fondo a los coches impares (por orden de inserción, no por id) 
 */

function crearTabla(){

    let tabla=document.createElement("table");
    tabla.border ="1";

    //se crea la cabecera de la tabla
    crearCabecera(tabla);

    //se crean las filas
    for(let i=0; i<coches.length; i++){

        let tr=crearFila(tabla, coches[i]); 

        //apartado 5
        if(i%2==0){
            tr.style.backgroundColor="#96c1be";
        }
    }

    //se inserta en el html
    document.body.appendChild(tabla);
    
}


function crearCabecera(tabla){

    let thead=document.createElement("thead");
    let tr=document.createElement("tr");

    
    //se convierte el objeto en array y nos quedamos con atributos del objeto
    let arrayKey=Object.keys(coches[0]);

    for(let key of arrayKey){
        let th= document.createElement("th");

        if(key=="id"){
            th.style.display="none";
        }
        
        th.textContent=key;
        tr.appendChild(th);
    }

    //se inserta en el html
    tabla.appendChild(thead);
    thead.appendChild(tr);

}


function crearFila(tabla, coche){

    //creo el objeto en un array para rellenar la celda y tener la cantidad de celdas en la tabla
    let arrayCoche=Object.values(coche);
    let tr=document.createElement("tr");

    for(let i=0; i<arrayCoche.length; i++){
        let td= document.createElement("td");
        
        //apartado 2
        if(arrayCoche[i]=="Green" || arrayCoche[i]=="Blue" || 
           arrayCoche[i]=="Red"   || arrayCoche[i]=="Yellow"){
            td=cambiarColor(td,arrayCoche[i])
        }

        //apartado 3
        if(i==0){
            td=ocultarID(td);
        }

        //apartado 4
        if(arrayCoche[3]>2000){
            td=crearTooltip(td);
        }
        
        td.textContent=arrayCoche[i];
        tr.appendChild(td);
    }
    //se inserta en el html
    tabla.appendChild(tr);

    return tr
}


function cambiarColor(td, color){
    if(color=="Green"){
        td.style.backgroundColor = "#59dacf";
    }
    else if(color=="Blue"){
        td.style.backgroundColor = "#3d4cf3";
    }
     else if(color=="Red"){
        td.style.backgroundColor = "#e26464";
    }
    else{
        td.style.backgroundColor = "#dde78f";
    }
    return td;
}


function ocultarID(td){
    td.style.display="none";

    return td;
}



function crearTooltip(td){
    td.setAttribute("title", "Siglo XXI");
    return td;
}

//APARTADO 1

//crearTabla();


//APARTADO 2
//--- completado dentro de la función crearFila

//APARTADO 3
//--- completado dentro de la función crearFila


//APARTADO 4
//--- completado dentro de la función crearFila

//APARTADO 5
//--- completado dentro de la función crearTabla


