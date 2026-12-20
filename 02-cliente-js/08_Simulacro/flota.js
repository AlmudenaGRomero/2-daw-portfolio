


function cargarFlota(flota){
    const divContenedor=document.getElementById("lista-flota");
    divContenedor.replaceChildren();

    for (let coche of flota){

        let divFila=document.createElement("div");
        divFila.setAttribute("class", "fila-vehiculo");
        divContenedor.appendChild(divFila);

        if(coche.estado=="Alquilado"){
            divFila.setAttribute("class", CLASE_FILA_ALQUILADO);
        }

        crearCelda(coche, divFila);
    }

}


function crearCelda(coche, divFila){

    //celda Vehíhiculo
    let celdaV=document.createElement("div");
    celdaV.textContent=coche.vehiculo;
    celdaV.setAttribute("class", "col-ancha");
    divFila.appendChild(celdaV);


    //celda Gama
    let celdaGama=document.createElement("div");
    celdaGama.textContent=coche.gama;
    celdaGama.setAttribute("class", "col-base");
    divFila.appendChild(celdaGama);


    //celda Tarifa/Día
    let celdaTar=document.createElement("div");
    celdaTar.textContent=coche.tarifa+ " €";
    celdaTar.setAttribute("class", "col-base");
    divFila.appendChild(celdaTar);


    //Celda Estado
    let celdaEstado=document.createElement("div");
    celdaEstado.textContent=coche.estado;
    celdaEstado.setAttribute("class", "col-base");
    divFila.appendChild(celdaEstado);


    //celda Botones
    let celdaBotones=document.createElement("div");
    celdaBotones.setAttribute("class", "col-base");
    crearBotones(celdaBotones);
    divFila.appendChild(celdaBotones);

}


function crearBotones(celda){

    //boton Modificar
    let btnModificar=document.createElement("button");
    celda.appendChild(btnModificar);
    btnModificar.setAttribute("class", "btn-edit");
    btnModificar.setAttribute("onclick", "modificarTarifa(this)");
    btnModificar.setAttribute("type", "button");
    btnModificar.textContent="Modificar";

    //botón Baja
    let btnBaja=document.createElement("button");
    celda.appendChild(btnBaja);
    btnBaja.setAttribute("class", "btn-del");
    btnBaja.setAttribute("onclick", "borrarVehiculo(this)");
    btnBaja.setAttribute("type", "button");
    btnBaja.textContent="Baja";

}


function modificarTarifa(btn){
    let divAbuelo = btn.parentElement.parentElement; // Subimos hasta el abuelo

    // Evitamos duplicar cajas de edición en la misma fila
    if (divAbuelo.getElementsByTagName("input").length > 0) {
        return;
    }

    // Creamos un contenedor (<td> si es tabla, <div> si es lista/párrafo)
    let divMod = document.createElement("div");

    let input = document.createElement("input");
    input.setAttribute("type", "number");
    // Cogemos el texto actual del hermano anterior del hermano anterior del padre
    input.setAttribute("placeholder", btn.parentElement.previousElementSibling.previousElementSibling.textContent);

    let btnEnviar = document.createElement("button");
    btnEnviar.setAttribute("type", "button"); // ¡Siempre type="button"!
    btnEnviar.textContent = "Enviar";
    btnEnviar.setAttribute("onclick", "confirmar(this)"); // 'this' es btnEnviar

    let btnCancelar = document.createElement("button");
    btnCancelar.setAttribute("type", "button");
    btnCancelar.textContent = "Cancelar";
    btnCancelar.setAttribute("onclick", "cancelarEdicion(this)"); // 'this' es btnCancelar

    divMod.appendChild(input);
    divMod.appendChild(btnEnviar);
    divMod.appendChild(btnCancelar);

    divAbuelo.appendChild(divMod);
}


function confirmar(btnEnviar) {
    let divModificar = btnEnviar.parentElement; // La caja que envuelve input + botones
    // Buscamos el <input> dentro de esa misma caja (sin usar getElementById)
    let input = divModificar.getElementsByTagName("input")[0];

    if(validarTarifa(input.value.trim())){
        divModificar.parentElement.children[2].textContent=input.value.trim() + " €";
    }
    
    for (let coche of flota){
        if(coche.vehiculo==divModificar.parentElement.children[0].textContent){
            coche.tarifa=input.value.trim();
            break;
        }
    }
    // Borramos la caja entera (desaparecen input, Enviar y Cancelar a la vez)
    divModificar.remove();

    console.log(flota)
}


function cancelarEdicion(btnCancelar) {
    // No tocamos el texto original; simplemente borramos el contenedor entero
    btnCancelar.parentElement.remove();
}


function borrarVehiculo(btn){
    let divFila = btn.parentElement.parentElement;
    let nombre = divFila.children[0].textContent;

    // confirm() devuelve true si pulsa Aceptar, y false si pulsa Cancelar
    if (confirm("¿Seguro que quieres eliminar '" + nombre + "'?")) {
        divFila.remove();
    }

     for (let coche of flota){
        if(coche.vehiculo==btn.parentElement.parentElement.children[0].textContent){
            flota.splice(flota.indexOf(coche), 1);
            break;
        }
    }

}


function filtrarDisponibles(){
    let listaDisponible=flota.filter(coche=>coche.estado=="Disponible");

    cargarFlota(listaDisponible);
}

function mostrarTodos(){
    cargarFlota(flota);
    
}


function calcularIngresos(){
    let listaAlquilado=flota.filter(coche=>coche.estado=="Alquilado");
    cargarFlota(listaAlquilado);

    let ingreso=listaAlquilado.reduce((suma, actual)=>actual.tarifa+suma,0);

    //si hubiera columna de dias por ejmeplo. 
    //let ingreso = listaAlquilado.reduce((suma, actual) => suma + (actual.tarifa * actual.dias), 0);

    let divResumen=document.getElementById("panel-resumen");
    divResumen.textContent=ingreso.toFixed(2) + " Euros";
    divResumen.setAttribute("class", CLASE_ALERTA_RESUMEN);

}


function borrarPorIndice(){
    let indice = parseInt(prompt("Introduce el número de la fila a borrar"));

    if (isNaN(indice) || indice <= 0 || indice > flota.length) {
        alert("El valor no es válido, Vuelva a cargar la página");
        return ("Vuelva a cargar la página");
    }
    

    if (confirm("¿Está seguro que quieres eliminar esta empresa?")) {

        let divContenedor = document.getElementById("lista-flota");

        let divEliminar = divContenedor.children[indice - 1];

        divEliminar.remove()

        flota.splice(indice - 1, 1);
    }

}

function registrarVehiculo(){
    let modelo="";
    let inputTarifa=0;

    if (!validarString(document.getElementById("txtVehiculo").value) || 
        !validarTarifa(document.getElementById("txtTarifa").value)){
            return;
    }

    modelo=document.getElementById("txtVehiculo").value.trim();
    inputTarifa= document.getElementById("txtTarifa").value;

    
    let nuevoCoche = {
    vehiculo: modelo,
    gama: document.getElementById("selGama").value,
    tarifa: Number(inputTarifa.trim()),
    estado: document.getElementById("selEstado").value
    };

    flota.push( nuevoCoche);
    cargarFlota(flota);
}


function validarString(texto){

    if (texto == null || texto.trim() == "") {
        alert("Debes introducir Modelo y Matrícula válido.");
        return false;
    }
    else{return true;}

}


function validarTarifa(num){
    let min =15;
    let max=300;

    if (num === "" || isNaN(num) || num < min || num > max) {
        alert("Introduce un número válido entre " + min + " y " + max + ".");
        return false;
    }
    else{return true;}
}


function buscarVehiculo() {
    let texto = document.getElementById("txtBuscar").value.trim().toLowerCase();
    let encontrados = flota.filter(coche => coche.vehiculo.toLowerCase().includes(texto));
    cargarFlota(encontrados);
}


function ordenarPorTarifa() {
    let copiaOrdenada = [...flota].sort((a, b) => a.tarifa - b.tarifa); // De menor a mayor (b.tarifa - a.tarifa para mayor a menor)
    cargarFlota(copiaOrdenada);
}




/* ----------------------------------------------------------------------------
 * 1. ALTERNAR ESTADO EN UNA FILA (Disponible <-> Alquilado) + CAMBIAR CLASE
 *    - En el botón de cada fila: btnEstado.setAttribute("onclick", "cambiarEstado(this)");
 * ---------------------------------------------------------------------------- */
function cambiarEstado(btn) {
    let divFila = btn.parentElement.parentElement;
    let nombreVehiculo = divFila.children[0].textContent;

    // 1. Cambiamos el dato en el array global
    for (let coche of flota) {
        if (coche.vehiculo === nombreVehiculo) {
            if (coche.estado === "Disponible") {
                coche.estado = "Alquilado";
            } else {
                coche.estado = "Disponible";
            }
            break;
        }
    }

    // 2. Repintamos todo para que ponga o quite solo las clases visuales y colores
    cargarFlota(flota);
}


/* ----------------------------------------------------------------------------
 * 2. COLUMNA CALCULADA (tarifa * dias) + DOBLE CONDICIÓN DE CLASES
 *    - Fila entera resaltada si está Alquilado + Celda Total resaltada si > 300
 * ---------------------------------------------------------------------------- */
function crearFilaConCalculo(coche, divContenedor) {
    let divFila = document.createElement("div");
    divFila.setAttribute("class", "fila-vehiculo");

    // Condición 1: Clase sobre la FILA completa
    if (coche.estado === "Alquilado") {
        divFila.classList.add(...CLASE_FILA_ALQUILADO.split(" "));
    }

    let dias = coche.dias || 1;
    let total = coche.tarifa * dias;

    // Celdas normales
    crearCeldaTexto(coche.vehiculo, "col-ancha", divFila);
    crearCeldaTexto(coche.tarifa + " €", "col-base", divFila);
    crearCeldaTexto(dias + " días", "col-base", divFila);

    // Celda calculada con Condición 2: Clase sobre la CELDA del total
    let celdaTotal = crearCeldaTexto(total.toFixed(2) + " €", "col-base", divFila);
    if (total > 300) {
        celdaTotal.classList.add("text-success", "fw-bold");
    }

    divContenedor.appendChild(divFila);
}


/* ----------------------------------------------------------------------------
 * 3. FILTRADO DINÁMICO CON UN <select> (Incluyendo la opción "Todas")
 * ---------------------------------------------------------------------------- */
function filtrarPorSelect() {
    let gamaElegida = document.getElementById("filtroGama").value;

    // Si elige "Todas", pintamos el array original entero sin filtrar
    if (gamaElegida === "Todas") {
        cargarFlota(flota);
        return;
    }

    // Si elige una concreta, filtramos en un array auxiliar sin pisar 'flota'
    let filtrados = flota.filter(coche => coche.gama === gamaElegida);
    cargarFlota(filtrados);
}


/* ----------------------------------------------------------------------------
 * 4. ELIMINAR VARIOS ELEMENTOS DE GOLPE CON .filter() (Ej. Dar de baja Alquilados)
 *    - Aquí SÍ se sobrescribe el array global 'flota' quedándonos con los que NO se borran
 * ---------------------------------------------------------------------------- */
function eliminarTodosAlquilados() {
    if (!confirm("¿Seguro que quieres dar de baja TODOS los vehículos alquilados?")) {
        return;
    }

    // Nos quedamos solo con los Disponibles (elimina todos los Alquilados del array)
    flota = flota.filter(coche => coche.estado !== "Alquilado");

    // Repintamos la vista actualizada
    cargarFlota(flota);
}


/* ----------------------------------------------------------------------------
 * 5. EVITAR DUPLICADOS AL DAR DE ALTA (Validar si ya existe en el array)
 * ---------------------------------------------------------------------------- */
function existeVehiculo(nombreNuevo) {
    let buscado = nombreNuevo.trim().toLowerCase();

    for (let coche of flota) {
        if (coche.vehiculo.trim().toLowerCase() === buscado) {
            return true; // Ya existe
        }
    }
    return false; // No está repetido
}

// Uso dentro de registrarVehiculo():
// if (existeVehiculo(modelo)) {
//     alert("Ese vehículo ya está registrado en la flota.");
//     return;
// }


/* ----------------------------------------------------------------------------
 * 6. BLINDAJE CONTRA OBJETOS DESIGUALES EN EL ARRAY INICIAL (Operador ||)
 *    - Evita que salga "undefined" o "NaN" si a un objeto le falta una propiedad
 * ---------------------------------------------------------------------------- */
function leerObjetoSeguro(coche) {
    let vehiculo = coche.vehiculo || "Modelo sin especificar";
    let gama = coche.gama || "turismo";
    let tarifa = Number(coche.tarifa) || 0;
    let estado = coche.estado || "Disponible";

    // Si además hubiera propiedades extra en el objeto (ej. km: 50000),
    // al leer propiedad a propiedad se ignoran solas y no descuadran la tabla.
}