/* ==========================================================================
   APUNTES TEMA 3 (DWEC): EVENTOS CON addEventListener() Y OBJETO EVENT
   Referencia oficial: MDN - Introducción a los eventos
   Archivo sugerido: eventos_00.js (independiente de dom_00.js)
   ========================================================================== */


/* ==========================================================================
   BLOQUE 1: CONCEPTOS BASE — ¿QUÉ ES UN EVENTO Y CÓMO SE ESCUCHA?
   ========================================================================== */

// - EVENTO: Es una señal o aviso que lanza el navegador cuando ocurre algo
//   (el usuario hace clic, pulsa una tecla, mueve el ratón, escribe en un input...).
//
// - LISTENER (Detector): Es la "oreja" que le ponemos a un elemento HTML con
//   addEventListener() para que esté atento a un evento concreto.
//
// - HANDLER (Manejador): Es la función que se ejecuta automáticamente cuando
//   salta ese evento.

// ------------------ 1. REGISTRAR UN EVENTO (addEventListener) -------------
// Sintaxis: elemento.addEventListener("nombreEvento", funcionAEjecutar);
// dev: undefined
// * OJO: El nombre del evento va en minúsculas y SIN "on" ("click", no "onclick").

const btn = document.getElementById("miBoton");

function cambiarFondo() {
    document.body.style.backgroundColor = "lightblue";
}

// CORRECTO: Pasamos el NOMBRE de la función SIN paréntesis.
// Así JS la guarda y solo la ejecuta cuando ocurra el clic.
btn.addEventListener("click", cambiarFondo);

// MAL (TRAMPA DE EXAMEN): Si pones paréntesis cambiarFondo(), la función se
// ejecuta AL INSTANTE mientras se carga la página y NO cuando pulses el botón.
// btn.addEventListener("click", cambiarFondo());

// SOLUCIÓN SI NECESITAS PASAR PARÁMETROS:
// Envuelve la llamada dentro de una función anónima (o flecha () => { ... }).
btn.addEventListener("click", function () {
    saludar("Almudena");
});

// VENTAJA FRENTE A onclick (Tema 2):
// Puedes poner VARIOS addEventListener("click", ...) al mismo botón y se
// ejecutarán TODOS en orden. Con onclick, el segundo machaca al primero.


// ------------------ 2. QUITAR UN EVENTO (removeEventListener) -------------
// Sintaxis: elemento.removeEventListener("nombreEvento", funcionConNombre);
// * REGLA DE ORO: Solo puedes eliminar un evento si lo creaste usando una
//   FUNCIÓN CON NOMBRE. Si usaste una función anónima () => {}, NO podrás quitarlo.
btn.removeEventListener("click", cambiarFondo);


/* ==========================================================================
   BLOQUE 2: DICCIONARIO DE TIPOS DE EVENTOS (QUÉ HACE CADA UNO)
   ========================================================================== */

// --- A) EVENTOS DE RATÓN ---
// "click"      -> Salta al pulsar y soltar el botón izquierdo del ratón.
// "dblclick"   -> Salta al hacer doble clic rápido sobre el elemento.
// "mouseover"  -> Salta cuando el puntero ENTRA en un elemento (o en sus hijos).
//                 Se propaga hacia arriba (sirve para delegación en padres).
// "mouseout"   -> Salta cuando el puntero SALE de un elemento (o pasa a un hijo).
//                 Se propaga hacia arriba (sirve para delegación en padres).
// "mousemove"  -> Salta continuamente cada vez que mueves el ratón un píxel
//                 dentro del elemento. Útil para leer coordenadas (clientX/clientY).

// --- B) EVENTOS DE TECLADO ---
// "keydown"    -> Salta en el momento en que BAJAS/PRESIONAS una tecla.
//                 Si la dejas pulsada, se dispara repetidamente.
//                 (Es el que recomienda usar el boletín para detectar Enter o atajos).
// "keyup"      -> Salta cuando SUELTAS la tecla (la tecla ya se ha escrito en el input).

// --- C) EVENTOS DE FOCO Y FORMULARIOS (Muy usados con inputs) ---
// "focus"      -> Salta cuando el usuario ENTRA en un campo (hace clic o llega con Tab).
// "blur"       -> Salta cuando el usuario SALE de un campo (pierde el foco).
//                 Ideal para validar si el campo quedó vacío al salir.
// "input"      -> Salta CADA VEZ que cambia el texto mientras escribes (tecla a tecla).
// "change"     -> En <input type="text"> salta al salir si el valor cambió.
//                 En <select>, <input type="checkbox"> o <radio> salta al instante
//                 al elegir una opción.
// "submit"     -> Salta en la etiqueta <form> (NO en el botón) cuando se envía.


/* ==========================================================================
   BLOQUE 3: EL OBJETO EVENT (event / e)
   ========================================================================== */
// Cuando salta un evento, el navegador crea automáticamente un objeto lleno de
// datos sobre lo que acaba de pasar y lo pasa como 1er parámetro a tu función.
// (Se suele llamar 'event' o 'e').

const caja = document.getElementById("miCaja");

caja.addEventListener("click", function (event) {

    // event.target:
    // dev: El Elemento HTML EXACTO donde el usuario hizo clic / actuó.
    // Ejemplo: Si el listener está en un <ul> pero pulsas un <li>,
    // event.target es ese <li> concreto.
    console.log("Elemento exacto tocado:", event.target);

    // event.currentTarget:
    // dev: El Elemento HTML al que está pegado el addEventListener().
    // Ejemplo: Siguiendo el caso anterior, event.currentTarget es el <ul> padre.
    console.log("Elemento que tiene el listener:", event.currentTarget);

    // event.preventDefault():
    // dev: undefined
    // Frena la acción automática que hace el navegador por defecto.
    // Ejemplos típicos:
    //  - En un <a href="..."> evita que te saque de la página.
    //  - En un <form> (evento "submit") evita que recargue la página y borre el DOM.
    event.preventDefault();
});


/* ==========================================================================
   BLOQUE 4: DELEGACIÓN DE EVENTOS (CLAVE EN EL BOLETÍN 3.1)
   ========================================================================== */
// PROBLEMA: Si tienes 10 botones o creas <li> dinámicamente después de cargar la
// página, poner un addEventListener a cada uno es lento o no pilla los nuevos.
//
// SOLUCIÓN: Poner UN SOLO addEventListener en el contenedor padre (<div> o <ul>).
// Cuando haces clic en un hijo, el evento "burbujea" (sube) hasta el padre y
// ahí miramos event.target para saber qué hijo fue pulsado.

const contenedorBotones = document.getElementById("contenedor-botones");

contenedorBotones.addEventListener("click", function (event) {
    // OJO: Siempre comprueba tagName (SIEMPRE en MAYÚSCULAS) para asegurarte
    // de que han pulsado en el hijo y no en el hueco vacío del div padre.
    if (event.target.tagName === "BUTTON") {
        event.target.style.backgroundColor = "yellow";
    }
});

// Ejemplo práctico de ratón con delegación: resaltar <li> al pasar por encima
const listaResaltable = document.getElementById("lista-resaltable");

listaResaltable.addEventListener("mouseover", function (event) {
    // Solo pintamos si el puntero está encima de un <li>
    if (event.target.tagName === "LI") {
        event.target.style.backgroundColor = "lightgreen";
    }
});

listaResaltable.addEventListener("mouseout", function (event) {
    // Al salir, quitamos el color en línea (vuelve al del CSS)
    if (event.target.tagName === "LI") {
        event.target.style.backgroundColor = "";
    }
});

// Ejemplo práctico de doble clic: eliminar un <li>
const listaEliminable = document.getElementById("lista-eliminable");

listaEliminable.addEventListener("dblclick", function (event) {
    if (event.target.tagName === "LI") {
        // event.target.remove() lo borra directamente.
        // Alternativa clásica: listaEliminable.removeChild(event.target);
        event.target.remove();
    }
});


/* ==========================================================================
   BLOQUE 5: PLANTILLAS RÁPIDAS (TECLADO, COORDENADAS Y DATASET)
   ========================================================================== */

// ------------------ 1. COORDENADAS DEL RATÓN ------------------------------
const areaMouse = document.getElementById("area-mouse");
const textoPosicion = document.getElementById("posicion-mouse");

areaMouse.addEventListener("mousemove", function (event) {
    // event.clientX -> Distancia en píxeles desde el borde izquierdo de la ventana.
    // event.clientY -> Distancia en píxeles desde el borde superior de la ventana.
    textoPosicion.textContent = "X: " + event.clientX + ", Y: " + event.clientY;
});


// ------------------ 2. TECLA PULSADA Y ENTER ------------------------------
const campoTexto = document.getElementById("campo-texto");
const infoTecla = document.getElementById("info-tecla");

campoTexto.addEventListener("keydown", function (event) {
    // event.key -> String con la tecla pulsada ("a", "A", "Enter", "Backspace", "Escape"...)
    infoTecla.textContent = "Tecla presionada: " + event.key;

    if (event.key === "Enter") {
        let texto = campoTexto.value.trim();
        if (texto === "") {
            return; // Si está vacío, no añadimos nada (early return)
        }
        let li = document.createElement("li");
        li.textContent = texto;
        document.getElementById("lista-dinamica").appendChild(li);
        campoTexto.value = ""; // Limpiamos el input
    }
});


// ------------------ 3. ATAJOS GLOBALES (en todo el document) --------------
document.addEventListener("keydown", function (event) {
    // Truco: pasar a minúsculas para que funcione igual con Bloq Mayús puesto
    let tecla = event.key.toLowerCase();

    if (tecla === "r") {
        document.body.style.backgroundColor = "red";
    } else if (tecla === "g") {
        document.body.style.backgroundColor = "green";
    } else if (tecla === "b") {
        document.body.style.backgroundColor = "blue";
    }
});


// ------------------ 4. CONTADORES CON dataset -----------------------------
// REGLA DE ORO: Todo lo que se lee de .dataset es un STRING ("0", no 0).
// Si sumas 1 sin convertir con Number(), concatena ("0" + 1 = "01").

const divTextos = document.getElementById("textos");

divTextos.addEventListener("click", function (event) {
    if (event.target.tagName === "P") {
        // 1. Leer como número y sumar 1
        let contador = Number(event.target.dataset.contador) + 1;
        // 2. Guardar el nuevo valor en el atributo data-contador del HTML
        event.target.dataset.contador = contador;
        // 3. Mostrarlo por pantalla
        console.log("Clics en este párrafo:", contador);
    }
});