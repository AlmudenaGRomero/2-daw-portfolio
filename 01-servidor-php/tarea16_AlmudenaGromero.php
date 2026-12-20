<?php


//se inicia session, si no la recupera
session_start();

//si no esta seteada la session [estado], se crea una
if (!isset($_SESSION["estado"])) {
    $_SESSION["estado"] = "INICIAL";
    $_SESSION["humano"] = 0;
    $_SESSION["computador"] = 0;
    $_SESSION["rondas"] = 0;
}




// Array con las opciones válidas para usar aleatoriamente la computadorra
$opciones = ["piedra", "papel", "tijera"];
$resultadoRonda = "";
$turnoHumano="";
$turnoComp="";

// se comprueba el method post
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    if (isset($_POST["reiniciar"])) {
        $_SESSION["estado"] = "INICIAL";
        $_SESSION["humano"] = 0;
        $_SESSION["computador"] = 0;
        $_SESSION["rondas"] = 0;
        $resultadoRonda = "";
    }

    // post btn de la opción
    elseif (isset($_POST["opcion"])) {
        $_SESSION["estado"] = "JUGANDO";
        $_SESSION["rondas"]++;
        $turnoHumano = $_POST["opcion"];
        // la computadora elige con rand entre las opciones del array
        $indiceAleatorio = rand(0, 2);
        $turnoComp = $opciones[$indiceAleatorio];


        //se comprueba el resultado 
        if ($turnoHumano == $turnoComp) {
            $resultadoRonda = "Empate, ambos elegisteis la misma opción";
        } elseif (
            $turnoHumano == "piedra"  && $turnoComp == "tijera" ||
            $turnoHumano == "tijera" && $turnoComp == "papel" ||
            $turnoHumano == "papel"   && $turnoComp == "piedra"
        ) {
            $_SESSION["humano"]++;
            $resultadoRonda = "El HUMANO";
        } else {
            $_SESSION["computador"]++;
            $resultadoRonda = "La COMPUTADORA";
            
        }
    }
}



$humano = $_SESSION["humano"];
$computador = $_SESSION["computador"];
$rondas = $_SESSION["rondas"];
$piedraE="\u{270A}";
$papelE="\u{270B}";
$tijeraE="\u{270C}\u{FE0F}";


//FUNCIONES 

function mostrarRonda($turnoHumano , $turnoComp, $rondas, $resultadoRonda):void{
    echo "<h3>RONDA: ". $rondas."</h3>";
    echo "<br>Humano: " . $turnoHumano . "<br>";
    echo "<br>Computador: " . $turnoComp . "<br>";
    echo "<br>Esta ronda la ha ganado: ".$resultadoRonda;
}

function mostrarGanador( $humano, $computador): bool
{
    if ($humano == 5) {
        echo "<h3> Enhorabuena HUMANO ha ganado esta partida con una vistoria de 5 rondas</h3>";
        return true;
    } elseif ($computador == 5) {
        echo "<h3> Enhorabuena EL COMPUTADOR ha ganado esta partida con una vistoria de 5 rondas</h3>";
        return true;
    } else {
        return false;
    }
}

function mostrarContadores( $humano, $computador): void
{
    echo "<h3>Resultado Acumulado</h3>";
    echo "<br><strong>Humano: " . $humano . "<br>";
    echo "<br><strong>Computador: " . $computador . "<br>";
}

function mostrarBotonesJuego($piedraE, $tijeraE, $papelE): void
{
    echo "<form action=\"\" method=\"POST\">";
    echo "<p>Elige tu opcion:</p>";
    echo "<button type=\"submit\" name=\"opcion\" value=\"piedra\">$piedraE</button> ";
    echo "<button type=\"submit\" name=\"opcion\" value=\"papel\">$papelE</button> ";
    echo "<button type=\"submit\" name=\"opcion\" value=\"tijera\">$tijeraE</button><br><br>";
    echo "<button type=\"submit\" name=\"reiniciar\">Reiniciar juego</button>";
    echo "</form>";
}
?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Piedra, Papel o Tijera</title>
</head>

<body>
    <h1>Piedra, Papel o Tijera</h1>

    <?php
    

    mostrarRonda($turnoHumano , $turnoComp, $rondas, $resultadoRonda);
    if(mostrarGanador($humano, $computador)){
        
    }
    
        
   

    mostrarBotonesJuego($piedraE, $tijeraE, $papelE);

     mostrarContadores($humano, $computador);
    ?>
</body>

</html>