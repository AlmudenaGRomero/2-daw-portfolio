const ciudades = [
    {
        id: 1,
        nombre: 'Almería',
        coste_alojamiento: 65,
        coste_alimentacion: 25,
        imagen: 'imagenes/almeria.jpeg'
    },
    {
        id: 2,
        nombre: 'Granada',
        coste_alojamiento: 143.2,
        coste_alimentacion: 22,
        imagen: 'imagenes/granada.jpeg'
    },
    {
        id: 3,
        nombre: 'Cádiz',
        coste_alojamiento: 85,
        coste_alimentacion: 28,
        imagen: 'imagenes/cadiz.jpeg'
    },
    {
        id: 4,
        nombre: 'Córdoba',
        coste_alojamiento: 75,
        coste_alimentacion: 24,
        imagen: 'imagenes/cordoba.jpeg'
    },
    {
        id: 5,
        nombre: 'Huelva',
        coste_alojamiento: 60,
        coste_alimentacion: 22,
        imagen: 'imagenes/huelva.jpeg'
    },
    {
        id: 6,
        nombre: 'Jaén',
        coste_alojamiento: 55,
        coste_alimentacion: 20,
        imagen: 'imagenes/jaen.jpeg'
    },
    {
        id: 7,
        nombre: 'Málaga',
        coste_alojamiento: 110,
        coste_alimentacion: 30,
        imagen: 'imagenes/malaga.jpeg'
    },
    {
        id: 8,
        nombre: 'Sevilla',
        coste_alojamiento: 95,
        coste_alimentacion: 27,
        imagen: 'imagenes/sevilla.jpg'
    }
];

let ruta = [];


function cargarCiudades() {

    let divContenedor = document.getElementById("lista-destinos");

    //estructura de la tarjetas de las ciudades

    for (let ciudad of ciudades) {

        let divCiudad = document.createElement("div");
        divContenedor.appendChild(divCiudad);
        divCiudad.setAttribute("class", "tarjeta-destino")

        let divImagen = document.createElement("img");
        divCiudad.appendChild(divImagen);
        divImagen.setAttribute("src", ciudad.imagen);
        divImagen.textContent = ciudad.imagen;

        let divNombre = document.createElement("div");
        divCiudad.appendChild(divNombre);
        divNombre.textContent = ciudad.nombre;

        let divAlojamiento = document.createElement("div");
        divCiudad.appendChild(divAlojamiento);
        divAlojamiento.textContent = "Alojamiento: " + ciudad.coste_alojamiento + " Euros";

        let divComida = document.createElement("div");
        divCiudad.appendChild(divComida);
        divComida.textContent = "Comida: " + ciudad.coste_alimentacion + " Euros";

        let divButton = document.createElement("button");
        divCiudad.appendChild(divButton);
        divButton.textContent = "Añadir";
        divButton.setAttribute("type", "button");
        divButton.classList.add("btn-anadir");

        // MAL: Ejecuta la función al instante mientras pinta la página, (estoy haciendo una llamada a la función) y no al hacer clic
        // divButton.addEventListener("click", anadirDestino(ciudad));
        //tegno q meter la funcion dentro de una función anónima: 
        //CAMBIO la función por ser muy corta, meto solo las dos líneas de código necesarias

        divButton.addEventListener("click", function () {
            ruta.push(ciudad);
            mostrarRuta();

        });


        /*  
        "closure": como 'ciudad' está declarada con 'let' en el bucle, cada botón guarda en memoria
        su propio objeto ciudad y lo recuerda cuando se hace clic más adelante.
        (Nota: la otra alternativa sería pasar la función directamente sin envolver y usar
        event.target para subir por el DOM hasta el contenedor padre, leer el nombre
        de la ciudad en el HTML y buscarla en el array).
        */

    }

}


function mostrarRuta() {

    let ulItinerario = document.getElementById("lista-ruta");

    ulItinerario.replaceChildren()

    for (let ciudad of ciudades) {

        let liCiudad = document.createElement("li");
        ulItinerario.appendChild(liCiudad);
        //liCiudad.classList.add("item-ruta");

        let noches = ruta.filter(destino => destino.nombre == ciudad.nombre).length;

        if (noches > 0) {
            liCiudad.textContent = noches + " noche en " + ciudad.nombre;
            btnEliminar(liCiudad,ciudad);
        }
    }



    calcularTotal(ruta.length);

}


function btnEliminar(liCiudad,ciudad) {
    let btnEliminar = document.createElement("button");
    btnEliminar.classList.add("btn-eliminar");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.setAttribute("type", "button");

    btnEliminar.addEventListener("click", function () {
        eliminarNoche(ciudad.nombre);
    });

    liCiudad.appendChild(btnEliminar);
}

function eliminarNoche(nombre){

    for (let ciudad of ruta){

        if(ciudad.nombre==nombre){
            let indice=ruta.indexOf(ciudad);
            ruta.splice(indice,1);
            break; //Obliga a eliminar de 1 en 1. para conrtar el bucle sino hay comportamientos al eliminar raros
        }
    }
    mostrarRuta();
}

function calcularTotal(nochesTotal) {

    let costeAlojamiento = ruta.reduce((suma, actual) => actual.coste_alojamiento + suma, 0);
    let costeAlimentacion = ruta.reduce((suma, actual) => actual.coste_alimentacion + suma, 0);
    let costeTotal = costeAlimentacion + costeAlojamiento;

    let spanDias = document.getElementById("total-dias");
    spanDias.textContent = nochesTotal;

    let spanAlojamiento = document.getElementById("total-alojamiento");
    spanAlojamiento.textContent = costeAlojamiento;

    let spanAlimentacion = document.getElementById("total-alimentacion");
    spanAlimentacion.textContent = costeAlimentacion;

    let spanGeneral = document.getElementById("total-general");
    spanGeneral.textContent = costeTotal;

}