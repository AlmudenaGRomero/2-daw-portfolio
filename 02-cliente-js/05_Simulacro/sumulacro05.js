//arrays de mensajes
let frasesAlta=["Alta 1", "Alta 2", "Alta 3"];
let frasesMedia=["Media 1", "Media 2", "Media 3"];
let frasesBaja=["Baja 1", "Baja 2", "Baja 3"];

let listaTareas=document.getElementsByTagName("tr");

 //se crea el botod de eliminar TODO
crearBtnEliminar();


//elementos tbody como referencia para insertar y movernos por el html
let elemTbody = document.getElementsByTagName("tbody");

//elementos th para saber cuantas celdas crear en el tabla
let cabeceraTabla = document.getElementsByTagName("th");

function agregarTarea(){
    let elemTr=document.createElement("tr");
    elemTbody[0].appendChild(elemTr);

    for(let th of cabeceraTabla){
        let elemTd=crearCelda(th);
        elemTr.appendChild(elemTd);
    }
   
}


function crearCelda(elemTh){
    let td=document.createElement("td");
    let inputTarea=document.getElementById("txtTarea");
    let selectPrio=document.getElementById("selPrioridad");
    let mensaje=asignarMensaje(selectPrio.value);

    if(elemTh.textContent=="Tarea"){
        if(inputTarea.value !=""){
            td.textContent=inputTarea.value;
            inputTarea.value = ""; // Limpia el input tras añadir
        }
        else{alert("Texto de la tarea no válido"); return;}    
    }
    else if(elemTh.textContent=="Prioridad"){
        td.textContent=selectPrio.value;
    }
    else if(elemTh.textContent=="Mensaje del Sistema"){
        td.textContent=mensaje;
    }
    else{
        td= crearBotonesAccion(td);
    }

   
    return td;
}


function editarNombre(btn){
    //para evitar q se creen mas de un input a la vez
    if (btn.parentElement.querySelector("input") !== null) { return; }
   
    let trAbuelo=btn.parentElement.parentElement;
    let tdNombre=trAbuelo.firstElementChild;

    let inputNombre=document.createElement("input");
    inputNombre.setAttribute("type", "text");
    inputNombre.setAttribute("placeholder", tdNombre.textContent);
    inputNombre.setAttribute("onchange", "guardarNombre(this)");
    btn.insertAdjacentElement("afterend", inputNombre);
}

function guardarNombre(input){
    let trAbuelo=input.parentElement.parentElement;
    let tdNombre=trAbuelo.firstElementChild;
    
    let textoLimpio = input.value.trim();

    if (textoLimpio == "") {
        alert("El campo no puede quedar vacío");
        return;
    }

    tdNombre.textContent=textoLimpio;
    input.remove();
}


function completar(btn){
    let trAbuelo = btn.parentElement.parentElement;

    if(confirm("Seguro que quiere completar la tarea de esta fila??")){
        trAbuelo.remove();
    }
}

function crearBotonesAccion(td){
    //btn editar
    let btn_Editar=document.createElement("button");
    btn_Editar.setAttribute("type", "button");
    btn_Editar.setAttribute("name", "editar");
    btn_Editar.setAttribute("onclick", "editarNombre(this)");
    btn_Editar.textContent="Editar";
    td.appendChild(btn_Editar);

    //btn Completar
    let btn_Completar=document.createElement("button");
    btn_Completar.setAttribute("type", "button");
    btn_Completar.setAttribute("name", "completar");
    btn_Completar.setAttribute("onclick", "completar(this)");
    btn_Completar.textContent="Completar";
    td.appendChild(btn_Completar);

    return td;
}

function asignarMensaje(prioridad){
    let numAleatorio=Math.floor(Math.random()*3);
    console.log(numAleatorio);
    if(prioridad=="alta"){return frasesAlta[numAleatorio];}
    else if(prioridad=="media"){return frasesMedia[numAleatorio];}
    else{return frasesBaja[numAleatorio];}
}


function eliminarPorNumero(){
    let numFila= parseInt(prompt("Que Fila quiere eliminar??"));

    if(!isNaN(numFila) && numFila>0 && numFila<=listaTareas.length){
        listaTareas[numFila-1].remove();
    }
    else{
        alert("Número de fila no válido");
        return;
    }
}


function crearBtnEliminar(){
    let h3=document.getElementsByTagName("h3");
    let btn_Eliminar=document.createElement("button");
    btn_Eliminar.setAttribute("type", "button");
    btn_Eliminar.setAttribute("name", "Eliminar");
    btn_Eliminar.setAttribute("onclick", "eliminarTodo()");
    btn_Eliminar.textContent="Eliminar TODAS LAS TAREAS";
    h3[0].appendChild(btn_Eliminar);
}

function eliminarTodo(){
    if (listaTareas.length == 0) {
        alert("No hay tareas para eliminar.");
        return;
    }

    if(confirm("Seguro que quiere eliminar todas las filar??")){
       
        for (let i=listaTareas.length-1 ; i>=1; i--){
            listaTareas[i].remove();
        }
    }
}


















/*
function validarTxtTarea(txt){

    if(txt.trim()!=""){
        return true;
    }
    else{
        alert ("Texto de la tarea no es válido");
        return false;
    }
   
}
*/