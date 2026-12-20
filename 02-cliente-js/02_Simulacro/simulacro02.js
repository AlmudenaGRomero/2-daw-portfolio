let listaTareas=[];
let ul=document.getElementsByTagName("ul");
let botones=document.getElementsByTagName("button");

console.log (botones);
console.log(listaTareas);




// Añade una tarea nueva a la lista y al array
function addTask(){
let inputTarea=document.getElementsByTagName("input");
let textTarea=inputTarea[0].value;
listaTareas.push(textTarea);
let tarea=document.createElement("li");
tarea.setAttribute("onclick", "tareaCompletada(this)" );
tarea.textContent=textTarea;
ul[0].appendChild(tarea);
inputTarea[0].value = ""; // Limpia el input tras añadir

}

// Elimina la tarea cuyo texto coincida con el escrito en el input "eliminar"
//par ano ener q dar dos veces click dentro del input. onchange="deleteTask()"
function deleteTask(){
    let inputEliminar=document.getElementsByTagName("input");
    let textAEliminar=inputEliminar[1].value;
    let elemnetosLi = document.getElementsByTagName("li");

    for (let li of elemnetosLi) {
        if (li.textContent == textAEliminar) {
            let indice = listaTareas.indexOf(textAEliminar);
            listaTareas.splice(indice, 1);           
            li.remove();
            inputEliminar[1].value = ""; // Limpia el input tras borrar
            break;
        }
    }
    /*
     SI QUIERO AÑADIR UN CONFIRM ANTES DE ELIMINAR
        for (let li of itemsLi) {
        if (li.textContent === textAEliminar) {
            // Aquí salta la ventana de confirmación antes de borrar
            if (confirm("¿Seguro que quieres eliminar la tarea '" + textAEliminar + "'?")) {
                let indice = listaTareas.indexOf(textAEliminar);
                if (indice !== -1) {
                    listaTareas.splice(indice, 1);
                }
                li.remove();
                inputEliminar[1].value = ""; // Limpia el input solo si confirma
            }
            break; // Salimos del bucle tanto si acepta como si cancela
        }
    */ 
}


// Elimina todas las tareas que estén marcadas como completadas
function clearCompletedTasks() {
    let elementosLi = document.querySelectorAll("li.completed");

    for (let li of elementosLi) {
        let indice = listaTareas.indexOf(li.textContent);
        listaTareas.splice(indice, 1);
        li.remove();
    }
}


function tareaCompletada(elmLi){
    elmLi.setAttribute("class", "completed" );
    //TAMBIEN ASí
    //  elmLi.classList.toggle("completed"); Interruptor
    // segunda opción mejor pq marca y desmarca la tarea

}