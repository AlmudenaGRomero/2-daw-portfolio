/*
(Nota: si en el examen real el profesor no pusiera onload en el <body> 
y usara <script src="..." defer></script>, 
bastaría con llamar tú misma a iniciarInventario(); al final de tu archivo .js).
*/


function iniciarCarrito() {

    let divLista = document.getElementById("lista-carrito");

    //OJO!!! borra los divContenedores anteriores q son hijos del divLista, 
    //para q no se repita todo de nuevo. usar hinner""??
    divLista.replaceChildren()

    for (let producto of carrito) {

        let divFila = document.createElement("div");
        divFila.setAttribute("class", "fila-item d-flex justifycontent-between align-itemscenterp-3 border-bottom bgwhitetext-center");
        divLista.appendChild(divFila);
        crearFila(divFila, producto);
    }


}

//se crea la celda y se inserta

function crearFila(divFila, producto) {
    let subtotal = producto.cantidad * producto.precio;

    crearCelda(producto.nombre, divFila);
    crearCelda(producto.categoria, divFila);
    let celdaCantidad = crearCelda(producto.cantidad, divFila);
    if (producto.cantidad >= 3) {
        celdaCantidad.classList.add("badge", "bg-success", "fs-6") ;
    }
    crearCelda(subtotal+" €", divFila);
    if(subtotal>100){
        divFila.classList.add("bg-warning-subtle", "border-start", "border-4", "border-warning", "fw-bold");
    }

    crearBotones(divFila);


}


function crearCelda(propiedadProducto, div) {
    let celda = document.createElement("div");
    celda.setAttribute("class", "w-100");
    celda.textContent = propiedadProducto;
    div.appendChild(celda);
    return celda;
}


function crearBotones(divFila){

    let divContBotones=document.createElement("div");
    let btnModificar=document.createElement("button");
    btnModificar.setAttribute("type", "button");
    btnModificar.setAttribute("class", "btn btn-warning btn-sm me-1");
    btnModificar.setAttribute("onclick", "modificarCantidad(this)");
    btnModificar.textContent="Modificar Cantidad";
    divContBotones.appendChild(btnModificar);

    let btnEliminar=document.createElement("button");
    btnEliminar.setAttribute("type", "button");
    btnEliminar.setAttribute("class", "btn btn-danger btn-sm");
    btnEliminar.setAttribute("onclick", "eliminarCantidad(this)");
    btnEliminar.textContent="Eliminar";
    divContBotones.appendChild(btnEliminar);

    divFila.appendChild(divContBotones);
}


function agregarAlCarrito(){

    let inputP=document.getElementById("txtProducto");
    let producto=inputP.value;

    let select=document.getElementById("selCategoria");
    let categoria=select.value;
    
    let inputPrecio=document.getElementById("txtProducto");
    let precio=inputPrecio.value;

    let inputC=document.getElementById("txtProducto");
    let cantidad=inputC.value;

    //validación, crear una validación estandar para string y para numeros

    let nuevoProducto = {
    nombre: producto,
    categoria: categoria,
    precio: precio,
    cantidad: cantidad
    };

    carrito.push(nuevoProducto);
    iniciarCarrito();
    
}


function filtrarCarrito(){
    let select=document.getElementById("filtroCategoria");
    let categoria=select.value;

    let listaFiltrada=carrito.filter(producto=>producto.categoria==categoria);

    console.log(listaFiltrada);
    
    mostrarLista(listaFiltrada);

}

function mostrarLista(lista){
    let cont=document.querySelectorAll(".card.p-3.mb-3.shadow-sm");

    console.log(cont);

    //cont.replaceChildren()

    for (let producto of lista) {

        let divFila = document.createElement("div");
        divFila.setAttribute("class", "fila-item d-flex justifycontent-between align-itemscenterp-3 border-bottom bgwhitetext-center");
        cont[1].appendChild(divFila);
        crearFila(divFila, producto);
    }

}


function calcularTotales(){
    
    let media=carrito.reduce((suma, producto)=>suma + producto.cantidad*producto.precio, 0)/carrito.length;
    console.log(media);

    let total=carrito.reduce((suma, producto)=>suma + producto.cantidad*producto.precio, 0);
    let divFila = document.createElement("div");
    divFila.setAttribute("class", "alert alertprimarymt-3 fw-bold text-center ");
    divFila.textContent=total+ " Euros";
    document.querySelector("#resultado-totales").appendChild(divFila);

    console.log(total); 

}


function modificarCantidad(btn){

    let divCantidad=btn.parentElement.previousElementSibling.previousElementSibling;

    // Evitamos duplicar cajas de edición en la misma fila
    if (btn.parentElement.getElementsByTagName("input").length > 0) {
        return;
    }

    // Creamos un contenedor (<td> si es tabla, <div> si es lista/párrafo)
    let cajaEdicion = document.createElement("div");

    let input = document.createElement("input");
    input.setAttribute("type", "number");
    // Cogemos el texto actual de la segunda celda (children[1])
    input.setAttribute("value", divCantidad.textContent);

    let btnGuardar = document.createElement("button");
    btnGuardar.setAttribute("type", "button"); // ¡Siempre type="button"!
    btnGuardar.textContent = "Guardar";
    btnGuardar.setAttribute("onclick", "confirmarConBoton(this)"); // 'this' es btnEnviar


    cajaEdicion.appendChild(input);
    cajaEdicion.appendChild(btnGuardar);
    

    btn.parentElement.appendChild(cajaEdicion);

}

function confirmarConBoton(btnGuardar) {
    let cajaEdicion = btnGuardar.parentElement; // La caja que envuelve input + botones
    // Buscamos el <input> dentro de esa misma caja (sin usar getElementById)
    let input = cajaEdicion.getElementsByTagName("input")[0];
    let nuevoTexto = input.value.trim();

    if (nuevoTexto === "") {
        alert("Debes escribir un texto válido");
        return;
    }

    // Subimos al <tr> y actualizamos la celda del nombre (children[1])
    let divCantidad=btnGuardar.parentElement.parentElement.previousElementSibling.previousElementSibling;
    divCantidad.textContent = nuevoTexto;

    // Borramos la caja entera (desaparecen input, Enviar y Cancelar a la vez)
    cajaEdicion.remove();
}

function eliminarCantidad(btn){ 
    let fila = btn.parentElement.parentElement;
    let nombre = fila.children[1].textContent;

    // confirm() devuelve true si pulsa Aceptar, y false si pulsa Cancelar
    if (confirm("¿Seguro que quieres eliminar '" + nombre + "'?")) {
        fila.remove();
    }
}


function vaciarCarrito(){
    let contenedor = document.getElementById("lista-carrito");
    //let nombre = trFila.children[1].textContent;

    // confirm() devuelve true si pulsa Aceptar, y false si pulsa Cancelar
    if (confirm("¿Seguro que quieres vaciar el carrito?")) {
        if(contenedor.children[0]!=null){
                 contenedor.remove();
        }
       
    }
}