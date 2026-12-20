<?php

session_start();

// ------   FUNCIONES DE LÓGICA   -------------

//se prepara la partida con todas las variables de sesion limpias y el estado INICIAL
function iniciarPartida(array $cartas): void
{

    shuffle($cartas); //se barajan

    // Estados: INICIAL, JUGANDO, INTENTO, FINAL
    $_SESSION["estado"] = "INICIAL";
    $_SESSION["baraja"] = $cartas;
    $_SESSION["cartas_descubiertas"] = [];
    $_SESSION["carta1"] = 0;
    $_SESSION["carta2"] = 0;
}



function validarPosicion(string $posicion): bool
{
    //se pasa a int dentro de la función para cubrir q entre un string diferente del btn
    $posicion = (int)$posicion;

    // 2. Comprobamos que esté dentro del tablero (1 a 20)
    if ($posicion < 1 || $posicion > 20) {
        return false;
    }

    // 3. Comprobamos que no sea una carta ya emparejada
    if (in_array($posicion, $_SESSION["cartas_descubiertas"])) {
        return false;
    }

    return true;
}



// Comprueba la carta pulsada y actualiza el estado del juego
function comprobarCarta(int $posicion): void
{

    //si es INICIAL, comienza el juego, se da inicio al tiempo y se cambia el estado y se guarda la 1º carta levantada
    if ($_SESSION["estado"] == "INICIAL") {
        $_SESSION["tiempo"] = time();
        $_SESSION["estado"] = "JUGANDO";
        $_SESSION["carta1"] = $posicion;
        return;
    }

    //si es JUGANDO, se comprueba si se ha levantado la 1º carta y se guarda en ese caso o es la 2º carta y se guardan las posiciones
    if ($_SESSION["estado"] == "JUGANDO") {

        if ($_SESSION["carta1"] == 0) {
            $_SESSION["carta1"] = $posicion;
        } else {
            $_SESSION["carta2"] = $posicion;

            $carta1 = $_SESSION["carta1"];
            $carta2 = $_SESSION["carta2"];

            //se comprueba por el índice del array $baraja si son iguales y hay pareja, 
            // - si se da el caso se guardan en descubiertas 
            if ($_SESSION["baraja"][$carta1 - 1] == $_SESSION["baraja"][$carta2 - 1]) {

                $_SESSION["cartas_descubiertas"][] = $carta1;
                $_SESSION["cartas_descubiertas"][] = $carta2;
            }

            // se comprueba si en descubiertas hay 20 cartas (Final del juego), se guarda el tiempo de la partida
            if (count($_SESSION["cartas_descubiertas"]) == 20) {
                $_SESSION["estado"] = "FINAL";
            } else {
                $_SESSION["estado"] = "INTENTO";
            }
        }
    }
}


//Post Continuar: se limpian carta1 y carta2 y se cambia de estado a JUgando para q salgan las cartas disponibles para pulsar
function continuarJuego(): void
{

    $_SESSION["carta1"] = 0;
    $_SESSION["carta2"] = 0;
    $_SESSION["estado"] = "JUGANDO";
}



// -----------   FUNCIONES DE VISTA   ------------------- 

//Función q pinta los botones con un bucle según la situación del juego
function mostrarCartas(array $baraja, array $descubiertas, int $carta1, int $carta2, string $estado): void
{

    echo "<form method=\"POST\">";

    foreach ($baraja as $indice => $valor) {
        $num = $indice + 1;
        $habilitarBtn = "";

        //condicón para cuadrar los botones al mostrarlos
        if ($num == 6 || $num == 11 || $num == 16) {
            echo "<br>";
        }

        // Se comprueban si se dan los casos en el que el botón debe aparecer disabled
        if (in_array($num, $descubiertas) || $num == $carta1 || $estado == "INTENTO" || $estado == "FINAL") {
            $habilitarBtn = " disabled";
        }

        //se pinta el botón
        echo "<button type=\"submit\" name=\"posicion\" style=\"font-size:36px; width:65px; height:90px; vertical-align:middle\" value=\"" . $num . "\"" . $habilitarBtn . ">";


        //Se comprueba si el valor de la carta debe estar oculto o descubierto
        if (in_array($num, $descubiertas) || $num == $carta1 || $num == $carta2) {
            echo "<img src=\"cartas/c" . $valor . ".svg\" width=\"50\">";
        } else {
            echo "?";
        }

        echo "</button>";
    }

    echo "</form>";
}


//Dependiendo del estado del juego se muestra un resultado
function mostrarResultado(string $estado, array $baraja, int $carta1, int $carta2): void
{
    echo "<form method=\"POST\">";

    //se muestra el mensje de los pasos a seguir
    if ($estado == "INICIAL" || $estado == "JUGANDO") {
        echo "<p><strong>Levanta dos cartas...</strong></p>";
    }
    //se muestra el resultado al intento de hacer pareja y btn Continuar
    elseif ($estado == "INTENTO") {
        // Caso que si tiene pareja 
        if ($baraja[$carta1 - 1] == $baraja[$carta2 - 1]) {
            echo "<h4>Ha DESCUBIERTO una nueva pareja!</h4>";
        } else {
            echo "<h4>Siga intentandolo...</h4>";
        }
        echo "<button type=\"submit\" name=\"continuar\">Continuar</button>";
    }
    //se muestra el resultado de la partida y el tiempo transcurrido
    elseif ($estado == "FINAL") {
        $tiempoTotal = time() - $_SESSION["tiempo"];
        echo "<h3> Ha GANADO!! <br>La partida ha durado: " . $tiempoTotal . " segundos</h3>";
    }

    // Botón Reiniciar 
    echo "<button type=\"submit\" name=\"reiniciar\">Reiniciar</button>";

    echo "</form>";
}





/// COMIENZA EL FLUJO PRINCIPAL DEL JUEGO

$cartas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Primera vez que se abre la página
if (!isset($_SESSION["estado"])) {
    iniciarPartida($cartas);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // A) Reiniciar partida desde cero
    if (isset($_POST["reiniciar"])) {
        iniciarPartida($cartas);
    }

    // B) Pulsar una carta (desde INICIAL para la 1ª carta, o desde JUGANDO para la 2ª)
    elseif (isset($_POST["posicion"]) && ($_SESSION["estado"] == "INICIAL" || $_SESSION["estado"] == "JUGANDO")) {
        if (validarPosicion($_POST["posicion"])) {
            $posicion = (int)$_POST["posicion"];
            comprobarCarta($posicion);
        }
    }

    // C) Pulsar Continuar tras evaluar una pareja (estado INTENTO)
    elseif (isset($_POST["continuar"]) && $_SESSION["estado"] == "INTENTO") {
        continuarJuego();
    }
}

// Variables para las funciones de vista
$estado = $_SESSION["estado"];
$baraja = $_SESSION["baraja"];
$descubiertas = $_SESSION["cartas_descubiertas"];
$carta1 = $_SESSION["carta1"];
$carta2 = $_SESSION["carta2"];

?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Juego de Memoria</title>
</head>

<body>
    <?php
    mostrarCartas($baraja, $descubiertas, $carta1, $carta2, $estado);
    mostrarResultado($estado, $baraja, $carta1, $carta2);
    ?>
</body>

</html>