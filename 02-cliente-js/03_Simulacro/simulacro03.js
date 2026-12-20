
// devulelve un comentario generando con filter un array 
// con un solo objeto donde está el array de textos a seleccionar aleatoriamente
function getComentario(sector) {
    let com = comentarios.filter(comentario => comentario.sector == sector);
    let random = Math.floor(Math.random() * com[0].texto.length)
    return com[0].texto[random];
}


/*
función q es llamada con el disparador de eventos onclick.
extrae el valor del elemento input donde contiene el nomnbrre de la empresa y se valida
extre el texto de la opcion elegida por el usuario para guardar el sector
se crea un objeto de la clase Empresa para guardarlo en el array empresas
*/
function registrarEmpresa() {
    let nombre = document.getElementById("txtEmpresa");
    let selSector = document.getElementById("selSector");

    nombre = nombre.value.trim();
    let indiceSelect = selSector.selectedIndex; // índice seleccionado
    let sector = selSector.options[indiceSelect].text; // Texto de la opcion

    if (nombre != null && nombre != "") {
        let emp = new Empresa(nombre, sector);
        empresas.push(emp);
        //para mostrar el listado de empresas al terminar de registrarlo
        mostrarEmpresa(empresas);
    }
    else {
        alert("Nombre de la empresa no válido");
    }


}

/*
funcion q extrae el elemento padre q va a contener los divContenedores
se recorre el array empresas con las llamadas correspondientes
*/ 
function mostrarEmpresa(empresas) {

    let divLista = document.getElementById("lista-empresas");

    //OJO!!! borra los divContenedores anteriores q son hijos del divLista, 
    //para q no se repita todo de nuevo. usar hinner""??
       divLista.replaceChildren()

    for (let empresa of empresas) {
        let divContenedor = crearContenedor(divLista);
        crearFila(empresa, divContenedor);
        crearDivBotones(divContenedor);
    }
}


function crearContenedor(divLista) {
    let divContenedor = document.createElement("div");
    divContenedor.setAttribute("class", "fila-empresa");
    divLista.appendChild(divContenedor);
    return divContenedor;
}


function crearFila(empresa, divContenedor) {
    let div = "";

    for (let clave in empresa) {
        div = crearDiv(empresa[clave], div);
        div = insertarDiv(divContenedor, div); //creo q no es neceario pasar por parametro el div ni return en esta función, ya q no hace ningun cambio al div como tal
        div = setClase(clave, div)
    }

    return div;
}


function crearDiv(propiedadEmpresa, div) {
    div = document.createElement("div");
    div.textContent = propiedadEmpresa;
    return div;
}


function insertarDiv(divContenedor, div) {
    divContenedor.appendChild(div);
    return div;
}


function setClase(clave, div) {
    if (clave == "observacion") {
        div.setAttribute("class", "col-ancha");
    }
    else {
        div.setAttribute("class", "col-base");
    }

    return div;
}


function crearDivBotones(divContenedor) {
    let divBotones = document.createElement("div");
    divBotones = setClase("", divBotones);
    divContenedor.appendChild(divBotones);
    crearBtnModificar(divBotones);
    //divBotones.onclick=modificarNombre;
    crearBtnBorrar(divBotones);
}


function crearBtnModificar(divBotones) {
    let btn = document.createElement("button");
    btn.setAttribute("type", "button");
    btn.setAttribute("name", "btn_modificar");
    btn.setAttribute("class", "btn-edit");
    btn.textContent = "Modificar";
    btn.setAttribute("onclick", "modificarNombre(this)");
    divBotones.appendChild(btn);

}


function crearInput(div, nombreAModificar) {

    let inputNombre = document.createElement("input");
    inputNombre.setAttribute("placeholder", nombreAModificar);
    inputNombre.setAttribute("type", "text");
    inputNombre.setAttribute("name", "inputNombre");
    div.insertAdjacentElement("afterend", inputNombre);

    return inputNombre;
}


function crearBtnBorrar(divBotones) {
    let btn = document.createElement("button");
    btn.setAttribute("type", "button");
    btn.setAttribute("name", "btn_borrar");
    btn.setAttribute("class", "btn-del");
    btn.setAttribute("onclick", "borrarEmpresa(this)");
    btn.textContent = "Borrar";
    divBotones.appendChild(btn);
}


function crearBtnGuardar(elemButton) {
    let btnGuardar = document.createElement("button");
    btnGuardar.textContent = "Guardar";
    btnGuardar.setAttribute("type", "button");
    btnGuardar.setAttribute("onclick", "guardarNombre(this)");
    btnGuardar.setAttribute("class", "btn-add");
    elemButton.insertAdjacentElement("afterend", btnGuardar);
}


function borrarPorIndice() {

    let indice = parseInt(prompt("Introduce el número de la fila a borrar"));

    if (isNaN(indice) || indice <= 0 || indice > empresas.length) {
        alert("El valor no es válido, Vuelva a cargar la página");
        throw new Error("Vuelva a cargar la página");
    }
    let flag = confirm("¿Está seguro que quieres eliminar esta empresa?");

    if (flag) {

        let divEmpresas = document.getElementsByClassName("fila-empresa");

        let divEliminar = divEmpresas[indice - 1];

        divEliminar.remove()

        empresas.splice(indice - 1, 1);
    }
}


function borrarEmpresa(btn) {
    let flag = confirm("¿Está seguro que quieres eliminar esta empresa?");

    if (flag) {
        let divPadre = btn.parentElement;
        let divAbuelo = divPadre.parentElement;
        let divNombreEmpresa = divAbuelo.firstChild;


        for (let empresa of empresas) {
            if (empresa.nombre == divNombreEmpresa.textContent) {
                empresas.splice(empresas.indexOf(empresa), 1);
                break;
            }
        }
        divAbuelo.remove();

    }


}



function modificarNombre(elemButton) {
    elemButton.style.display = "none";//se oculta el modificar

    let divPadre = elemButton.parentElement;
    let divAbuelo = divPadre.parentElement;
    let divEmpresa = divAbuelo.firstChild;
    nombreAModificar = divEmpresa.textContent; //los div se consultan los .value con textContent

    crearInput(elemButton, nombreAModificar);
    crearBtnGuardar(elemButton);

}




function guardarNombre(btn) {

    btn.previousElementSibling.style.display = "";//se vuelve a mostrar el modificar

    let divPadre = btn.parentElement;
    let divAbuelo = divPadre.parentElement;
    let divEmpresa = divAbuelo.firstChild;

    let inputNom = btn.nextElementSibling;

    let nuevoNombre = inputNom.value.trim();

    if (nuevoNombre != null && nuevoNombre != "") {
    
        for (let empresa of empresas) {
            if (empresa.nombre == divEmpresa.textContent) {
                empresa.nombre = nuevoNombre;
                divEmpresa.textContent = nuevoNombre;
            }
        }
        btn.remove();//se elimina el guardar
        inputNom.remove();
    }
    else {
         alert("Nombre no válido, vuelva a intentarlo");

    }

}


// ----------------- EMPIEZA EL FLUJO DEL EXAMEN  ------------------


/*  --  SE CREAN LA CLASE Y ARRAYS NECESARIOS  --   */

//se crea el array de comentarios y de empresas
const comentarios = [];
let empresas = [];

//se crea la clase empresa
class Empresa {

    //Constructor
    constructor(nombre, sector) {
        this.nombre = nombre;
        this.sector = sector;
        this.observacion = getComentario(sector);
    }

}

//se rellena el array de comentarios
comentarios.push({ sector: "Desarrollo Web", texto: ["Usan React", "Trabajo 100% remoto", "Pica código"] });
comentarios.push({ sector: "Ciberseguridad", texto: ["Hacking Ético", "los vengadores", "Paranoicos del Wi-Fi"] });
comentarios.push({ sector: "Sistemas / Redes", texto: ["Pela cables", "Desenchufa y Enchufa", "Has probado a reiniciar?"] });




//APARTADO 1




//APARTADO 2 y 3



//APARTADO 4



console.log(comentarios);
console.log(empresas);