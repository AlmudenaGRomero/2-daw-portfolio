<?php

//se crea la sessión si no existe, si no se recupera
session_start();

include_once("tarea20-Utilidades.php");

// Si no está seteado el Post se redirige a la primera página
if (!isset($_POST["descarte"])) {
    header("Location: tarea20.php");
    exit();
}
/*Condición si entra por $_POST["descarte]
    - se llama a función para guardad los descartes registrados del Humano
    - se llama a función para generar los cambios en ambas tiradas y se guardan
    - se llama a función para guardar el valor ambas jugadas 
*/
else {
    $_SESSION["descarte_humano"] = dameDescarteHumano();
    $_SESSION["tirada_humano"]=cambiarDescartes($_SESSION["tirada_humano"], $_SESSION["descarte_humano"]);
    $_SESSION["tirada_cpu"]= cambiarDescartes($_SESSION["tirada_cpu"], $_SESSION["descarte_cpu"]);
    $jugadaHum=comprobarJugada($_SESSION["tirada_humano"]);
    $jugadaCpu=comprobarJugada($_SESSION["tirada_cpu"]);

    //condición para comprobar que jugador tiene la jugada más alta, se suma la victoria
    //  - en caso de empate, no se hace ninguna acción
    if($jugadaHum>$jugadaCpu){
        $_SESSION["v_humano"]++;
    }
    elseif($jugadaCpu>$jugadaHum){
        $_SESSION["v_cpu"]++;
    }
}

// Variables para las funciones de vista
$vHumano= $_SESSION["v_humano"];
$vCpu= $_SESSION["v_cpu"];
$tiradaCpu = $_SESSION["tirada_cpu"];
$tiradaHumano = $_SESSION["tirada_humano"];


?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>Póker con descartes</h1>
    <?php

        mostrarVictorias($vHumano, $vCpu);

        mostrarResultado($jugadaHum, $jugadaCpu, $tiradaHumano, $tiradaCpu)
        

    ?>
    
</body>
</html>