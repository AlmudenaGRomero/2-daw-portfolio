let listaTareas = [{ txt: "Tarea Prueba", completa: false }];

// se toma el contenedor donde van a ir la lista de tareas.
let divLista = document.getElementById("task-list-container");

iniciar();

function iniciar(){
    divLista.addEventListener("click", gestionarTarea);
   
     // se toma el btn para ageregar el addevent y llamar a la función q corresponde
    let btnAgregar = document.getElementById("add-task-btn");
    btnAgregar.addEventListener("click", agregarTarea);

    cargarTareas();
}

//función q carla la listas de tareas automaticamente, 
// - tb se añade al btn agergartarea el addevent
function cargarTareas() {

    divLista.replaceChildren();

    for (let tarea of listaTareas) {
        // se crea el div con las clases: d-flex justify-content-between align-items-center p-2 mb-2 border border-secondary rounded
        let divContenedor = document.createElement("div");
        divLista.appendChild(divContenedor);
        divContenedor.setAttribute("class", "d-flex justify-content-between align-items-center p-2 mb-2 border border-secondary rounded");


        // se crea el span y el div q contiene los btn
        let span = document.createElement("span");
        divContenedor.appendChild(span);
        span.setAttribute("class", "flex-grow-1");
        if (tarea.completa) {
            span.classList.add("completed");
        }
        span.textContent = tarea.txt;

        let divBtns = document.createElement("div");
        divContenedor.appendChild(divBtns);
        crearBtns(tarea, divBtns);
    }

}



// función q crea los btns de la tarea
// - si tarea.completada crea un btn u otro
function crearBtns(tarea, divBtns) {

    //btn marcar 
    let btnMarcar = document.createElement("button");
    divBtns.appendChild(btnMarcar);
    btnMarcar.setAttribute("class", "btn btn-info btn-sm complete-btn mx-1");

    if (tarea.completa) {
        btnMarcar.textContent = "Marcar Pendiente";
    }
    else {
        btnMarcar.textContent = "Marcar Completada";
    }

    //btn Eliminar
    let btnEliminar = document.createElement("button");
    divBtns.appendChild(btnEliminar);
    btnEliminar.setAttribute("class", "btn btn-danger btn-sm remove-btn mx-1");
    btnEliminar.textContent = "Eliminar Tarea";
}


// función a la q se llama desde el btn para guardar la tarea en el array
function agregarTarea(e) {

    let input = e.target.previousElementSibling;
    let tarea = { txt: input.value, completa: false };
    listaTareas.push(tarea);
    input.value = "";
    cargarTareas();
}


// función q gestiona q btn se a pulsado y q hacer en cada caso
function gestionarTarea(e) {
    
    //comprueba si se ha pulsado fuera del button 
    if (e.target.tagName != "BUTTON") {
        return;
    }

    //if (e.target === e.currentTarget) return;

    let spanTarea = e.target.parentElement.previousElementSibling;
    let txtTarea = spanTarea.textContent;

    if (e.target.classList.contains("complete-btn")) {
        for (let tarea of listaTareas) {
            if (tarea.txt == txtTarea) {
                tarea.completa = !tarea.completa; // Cambia a true <-> false
                cargarTareas();
                break;
            }

        }
    }
    else {
        for (let tarea of listaTareas) {
            if (tarea.txt == txtTarea) {
                listaTareas.splice(listaTareas.indexOf(tarea), 1);
                cargarTareas();
                break;
            }
        }
    }
}