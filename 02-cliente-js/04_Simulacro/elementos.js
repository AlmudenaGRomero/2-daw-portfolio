//se crea variable con ambito global para control de id
let countId = 1;

//elemento tbody como referencia para insertar y movernos por el html
let elemTbody = document.getElementsByTagName("tbody");

//elementos th para saber cuantas celdas crear en el tabla
let cabeceraTabla = document.getElementsByTagName("th");
console.log(cabeceraTabla);

//se añade los eventos necesarios en cada boton para llamar a las función q toque
let botones = document.getElementsByTagName("button");

botones[0].setAttribute("onclick", "addFila()");
botones[1].setAttribute("onclick", "modificarFila()");
botones[2].setAttribute("onclick", "eliminarFila()");

//sacamos las filas q se han creado
let listaFilas = document.getElementsByTagName("tr");


function addFila() {
    let elemTr = document.createElement("tr");
    elemTbody[0].appendChild(elemTr);
    elemTr.setAttribute("id", countId);

    for (let th of cabeceraTabla) {
        let elemTd = crearCelda(th);
        elemTr.appendChild(elemTd);
    }

    countId++;
}


function crearCelda(elemTh) {
    let td = document.createElement("td");

    if (elemTh.textContent == "ID") {
        td.textContent = countId;
    }
    else if (elemTh.textContent == "Nombre") {
        td.textContent = "Elemento " + countId;
        td.setAttribute("name", "nom_" + countId);
    }
    else {
        crearBotonesAccion(td);
    }

    return td;
}


//se crea y se inserta los dos botones q van en esa celda
function crearBotonesAccion(elemTd) {

    let btn_Editar = document.createElement("button");
    btn_Editar.setAttribute("type", "button");
    btn_Editar.setAttribute("name", "editar");
    btn_Editar.setAttribute("onclick", "editarAccion(this)");
    btn_Editar.textContent = "Editar";
    elemTd.appendChild(btn_Editar);

    let btn_Eliminar = document.createElement("button");
    btn_Eliminar.setAttribute("type", "button");
    btn_Eliminar.setAttribute("name", "eliminar");
    btn_Eliminar.setAttribute("onclick", "eliminarAccion(this)");
    btn_Eliminar.textContent = "Eliminar";
    elemTd.appendChild(btn_Eliminar);
}


function editarAccion(btn) {
    let tdPadre = btn.parentElement;
    let tdTio = tdPadre.previousElementSibling;

    let inputEditar = document.createElement("input");
    inputEditar.setAttribute("type", "text");
    inputEditar.setAttribute("placeholder", tdTio.textContent);
    inputEditar.setAttribute("onchange", "guardarNombre(this)");
    btn.insertAdjacentElement("afterend", inputEditar);
}

function guardarNombre(input) {
    let tdPadre = input.parentElement;
    let tdTio = tdPadre.previousElementSibling;
    tdTio.textContent = input.value;
    //elimina el input
    input.remove();
}


function eliminarAccion(btn) {
    let flag = confirm("Seguro que quiere eliminar esta flia??");

    if (flag) {
        let tdPadre = btn.parentElement;
        let trAbuelo = tdPadre.parentElement;
        trAbuelo.remove();
    }
    else{
        return;
    }
}


function modificarFila() {
    let numFila = parseInt(prompt("Que número de fila quiere modificar??"));

    if (!isNaN(numFila) && numFila > 0 && numFila < countId) {
        //se busca la fila por el id del tr mejor, 
        // ya q si se elimna una fila anes del modificar ya no coinciden con 
        // los índices de la lista de tr
        let trPadre = document.getElementById(numFila);

        if (trPadre == null) {
            alert("Esa fila ya ha sido eliminada");
            return;
        }
        else {
            crearCeldaModificar(trPadre);
        }
    }
    else{
        alert("Número de fila no válido");
    }
}


function crearCeldaModificar(trPadre) {
    let celda = document.createElement("td");
    trPadre.appendChild(celda);

    //para scar el contenido del nombre de esa fila
    //primer hijo, despues segundo hijo.textContent
    let primerHijoTd = trPadre.firstElementChild;
    let tdNombre = primerHijoTd.nextElementSibling.textContent;

    let inputMod = document.createElement("input");
    inputMod.setAttribute("type", "text");
    inputMod.setAttribute("id", "input_mod")
    inputMod.setAttribute("placeholder", tdNombre);
    let labelMod = document.createElement("label");
    labelMod.textContent = "introduce el nuevo Nombre de la fila";

    celda.appendChild(labelMod);
    celda.appendChild(inputMod);

    let btn_Enviar = document.createElement("button");
    btn_Enviar.setAttribute("type", "button");
    btn_Enviar.setAttribute("onclick", "guardarModificar(this)");
    btn_Enviar.textContent = "Enviar";
    celda.appendChild(btn_Enviar);

    let btn_Cancelar = document.createElement("button");
    btn_Cancelar.setAttribute("type", "button");
    btn_Cancelar.setAttribute("onclick", "cancelar(this)");
    btn_Cancelar.textContent = "Cancelar";
    celda.appendChild(btn_Cancelar);

}

function guardarModificar(btn) {
    let celda = btn.parentElement;
    let trAbuelo = celda.parentElement;

    //para scar el contenido del nombre de esa fila
    //primer hijo, despues segundo hijo.textContent
    let primerHijoTd = trAbuelo.firstElementChild;
    let tdNombre = primerHijoTd.nextElementSibling
    let nombre = tdNombre.textContent;
    console.log(nombre);

    //cogemos el valor del input hermnano del boton
    let inputMod = document.getElementById("input_mod");
    console.log(inputMod.value);
    tdNombre.textContent = inputMod.value;

    celda.remove();
}


function cancelar(btn) {
    let celda = btn.parentElement;
    celda.remove();

}

function eliminarFila() {
    let numFila = parseInt(prompt("Que número de fila quiere eliminar??"));

    if (!isNaN(numFila) && numFila > 0 && numFila < countId) {
        //se busca la fila por el id del tr mejor, 
        // ya q si se elimna una fila anes de pedir eliminarFila ya no coinciden con 
        // los índices de la lista de tr
        let trPadre = document.getElementById(numFila);

        if (trPadre == null) {
            alert("Esa fila ya ha sido eliminada");
            return;
        }
        else {
            let flag = confirm("Seguro que quiere eliminar esta flia??");
            if (flag) {
                trPadre.remove();
            }
            else{
                return;
            }
        }
    }
    else {
        alert("Número de fila no válido");
    }

}