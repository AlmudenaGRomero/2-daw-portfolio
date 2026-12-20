<?php

//se crea la sessión si no existe, si no se recupera
session_start();

include_once("tarea20-Utilidades.php");



//  --------------  FLUJO PRINCIPAL DEL JUEGO  -----------------------------

// Si no está seteado las victorias, se inician a 0 y se llama a la función para preparar las tiradas
if (!isset($_SESSION["v_humano"])) {
    $_SESSION["v_humano"] = 0;
    $_SESSION["v_cpu"] = 0;
    iniciarPartida();
}

//iniciarPartida();

// Si la entrada es por POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Si entra por el botón Seguir, se llama a la función que corresponde
    if (isset($_POST["seguir"])) {
        iniciarPartida();
    }
    
}


// Variables para las funciones de vista
$vHumano= $_SESSION["v_humano"];
$vCpu= $_SESSION["v_cpu"];
$tiradaCpu= $_SESSION["tirada_cpu"];
$tiradaHumano= $_SESSION["tirada_humano"];
$descarteCpu= $_SESSION["descarte_cpu"];
$descarteHumano= $_SESSION["descarte_humano"];

?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>POKER DE DADOS</title>
</head>

<body>
    <h1>Póker con descartes</h1>
    <?php
        mostrarVictorias($vHumano, $vCpu);

        echo "<h4>Jugada y Descartes CPU:</h4>";
        mostrarTirada($tiradaCpu);
        echo "<br>";
        mostrarDescarteCpu($descarteCpu);

        echo "<h4>Jugada y Descartes Humano:</h4>";
        mostrarTirada($tiradaHumano);
        echo "<br>";
        mostrarDescarteHumano();

    ?>

</body>

</html>