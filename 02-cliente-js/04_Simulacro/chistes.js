

function jueguen() {
    let inputNombre = document.getElementById("nombre");
    let protaLimpio = inputNombre.value.trim();

    if (protaLimpio == "") {
        alert("No ha introducido ningún nombre");
        //q podemos poner aqui para parar la ejecución de la función??
        return;
    }

    let inputTipo = document.querySelector("input[name='tipo']:checked"); // el radio marcado
    let tipo = "";
    //en este if como gestionamos q el radio no este checked??
    //si no hay nda seleccionado devuelve un null
    if (inputTipo == null) {
        alert("No ha seleccionado nigún tipo de chiste");
        //q podemos poner aqui para parar la ejecución de la función??
        return;
    }

    tipo = inputTipo.value;

    let elemP = document.getElementById("chiste");
    elemP.textContent = "";
    if (tipo == "lepero") {
        elemP.textContent = "Esto era un lepero que se llamaba " + protaLimpio + " iba un dia....";
    }
    else {
        elemP.textContent = "Estaba Jaimito sentado junto a " + protaLimpio + " en un banco y pasó un señor... ";
    }
}