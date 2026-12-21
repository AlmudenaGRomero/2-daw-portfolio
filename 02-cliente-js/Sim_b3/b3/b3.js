const productos = [
    { id: 1, nombre: "Camiseta", precio: 12.99 },
    { id: 2, nombre: "Vaqueros", precio: 34.95 },
    { id: 3, nombre: "Sudadera", precio: 29.50 },
    { id: 4, nombre: "Zapatillas", precio: 59.99 },
    { id: 5, nombre: "Chaqueta", precio: 49.00 },
    { id: 6, nombre: "Gorra", precio: 14.50 },
    { id: 7, nombre: "Mochila", precio: 32.00 },
    { id: 8, nombre: "Cinturón", precio: 19.99 },
    { id: 9, nombre: "Gafas", precio: 24.90 },
    { id: 10, nombre: "Reloj", precio: 39.95 },
    { id: 11, nombre: "Auriculares", precio: 45.00 },
    { id: 12, nombre: "Ratón", precio: 18.75 }
];

let carrito = [];

let divGranContenedor = document.getElementById("productos");
divGranContenedor.addEventListener("click", agregarProducto);

let btnVaciar = document.getElementById("vaciar-carrito");
btnVaciar.addEventListener("click", vaciarCarrito);

let tbodyCarrito = document.getElementById("carrito-body");
tbodyCarrito.addEventListener("click", eliminarProducto);

mostrarProductos();


function mostrarProductos() {

    for (let producto of productos) {
        let div1 = document.createElement("div");
        div1.setAttribute("class", "col-md-3 mb-3");
        divGranContenedor.appendChild(div1);

        let div2 = document.createElement("div");
        div2.setAttribute("class", "card");
        div1.appendChild(div2);

        let div3 = document.createElement("div");
        div3.setAttribute("class", "card-body");
        div2.appendChild(div3);

        let h5 = document.createElement("h5");
        h5.setAttribute("class", "card-title");
        h5.textContent = producto.nombre;
        div3.appendChild(h5);

        let p = document.createElement("p");
        p.setAttribute("class", "card-text");
        p.textContent = "Precio: " + producto.precio + " Euros";
        div3.appendChild(p);

        let btnAgregar = document.createElement("button");
        btnAgregar.setAttribute("class", "btn btn-primary");
        btnAgregar.setAttribute("data-id", producto.id);
        btnAgregar.setAttribute("type", "button");
        div3.appendChild(btnAgregar);
        btnAgregar.textContent = "Agregar";
    }

    mostrarCarrito();
}


function agregarProducto(e) {
    if (e.target.tagName != "BUTTON") { return; }

    let productoCarro = productos.find(p => p.id == parseInt(e.target.dataset.id));


    if (carrito.filter(p => p.id == parseInt(e.target.dataset.id)).length > 0) {
        productoCarro.cantidad++;
    }
    else {
        carrito.push(productoCarro);
        productoCarro.cantidad = 1;
    }

    mostrarCarrito();
}


function vaciarCarrito() {
   carrito=[];

   mostrarCarrito();
}


function mostrarCarrito() {

    tbodyCarrito.replaceChildren();

    for (let producto of carrito) {
        let tr = document.createElement("tr");
        tbodyCarrito.appendChild(tr);

        let td = document.createElement("td");
        tr.appendChild(td);
        td.textContent = producto.nombre;

        let td2 = document.createElement("td");
        tr.appendChild(td2);
        td2.textContent = producto.precio + " Euros";

        let td3 = document.createElement("td");
        tr.appendChild(td3);
        td3.textContent = producto.cantidad;

        let td4 = document.createElement("td");
        tr.appendChild(td4);

        let btnX = document.createElement("button");
        btnX.setAttribute("class", "btn btn-danger btn-sm eliminar");
        btnX.setAttribute("data-id", producto.id);
        btnX.setAttribute("type", "button");
        td4.appendChild(btnX);
        btnX.textContent = "X";
    }

    let total=document.getElementById("total");
    total.textContent=carrito.reduce((suma, actual)=> (actual.precio*actual.cantidad) + suma,0).toFixed(2);

}


function eliminarProducto(e) {
    if(e.target.tagName !="BUTTON"){return;}

    let prodEliminar=carrito.find(p=>p.id== parseInt(e.target.dataset.id));

    if(prodEliminar && prodEliminar.cantidad==1){
        carrito.splice(carrito.indexOf(prodEliminar), 1);
    }
    else{
        prodEliminar.cantidad --;
    }

    mostrarCarrito();
}