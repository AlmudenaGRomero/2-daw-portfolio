<?php
session_start();


require_once "palabras.php";

$abecedario = [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z"
];


if (!isset($_SESSION["palabra"])) {
    // Estado del juego "jugando"/ "ganada"/ "perdida")
    $_SESSION["estado"] = "JUGANDO";
    $_SESSION["categoria"] = "";
    $_SESSION["letras_usadas"] = [];
    $_SESSION["fallos"] = 0;
    $datosPalabra = escogePalabra();
    $_SESSION["categoria"] = $datosPalabra[0];
    $_SESSION["palabra"] = $datosPalabra[1];
}

//para mostrar abajo en el html
$mensaje = "";



if ($_SERVER["REQUEST_METHOD"] == "POST") {

    //si devuelve reiniciar el juego
    if (isset($_POST["reiniciar"])) {
        $datosPalabra = escogePalabra();
        $_SESSION["categoria"] = $datosPalabra[0];
        $_SESSION["palabra"] = $datosPalabra[1];
        $_SESSION["letras_usadas"] = [];
        $_SESSION["fallos"] = 0;
        $_SESSION["estado"] = "JUGANDO";
    }
    //Si ha pulsado letra y estado es JUGANDO
    elseif (isset($_POST["letra"]) && $_SESSION["estado"] == "JUGANDO") {
        $letraPulsada = $_POST["letra"];

        // comprobación q la letra esté en el abcedarioy  se guarda en el array de letraPulsada para cambiar el disabled
        if (in_array($letraPulsada, $abecedario)) {
            $_SESSION["letras_usadas"][] = $letraPulsada;
            $palabra = $_SESSION["palabra"];

            // posición o false de la letra en la palabra
            if (strpos($palabra, $letraPulsada) !== false) {

                //bandera para si gna o no y llama a función
                $flag = comprobarPalabra($palabra);
            }
        
        }
    }
}


//variables para acceso de las funciones sin pasar por el $_SEESION
$categoria = $_SESSION["categoria"];
$palabra = $_SESSION["palabra"];
$letrasUsadas = $_SESSION["letras_usadas"];
$fallosRestantes = 6 - $_SESSION["fallos"];
$estadoPartida = $_SESSION["estado"];

// Se monta la palabra con guiones para mostrar al usuario
$palabraUsuario = "";
for ($i = 0; $i < strlen($palabra); $i++) {
    $letraActual = $palabra[$i];
    if (in_array($letraActual, $letrasUsadas)) {
        $palabraUsuario = $palabraUsuario . $letraActual . " ";
    } else {
        $palabraUsuario = $palabraUsuario . "_ ";
    }
}


//FUNCIONES 

// para recoger la palabra y ver si se ha descubierto toads las letras
function comprobarPalabra(string $palabra): bool{

    for ($i = 0; $i < strlen($palabra); $i++) {
        $letraActual = $palabra[$i];
        if (!in_array($letraActual, $_SESSION["letras_usadas"])) {
            return false;
        }
    }
    return true;
}


function comprobarFin(bool $flag, string $palabra): string {
    if ($flag) {
        $_SESSION["estado"] = "GANAR";
        $mensaje = "¡ENHORABUENA! Has adivinado la palabra: " . $palabra;
    } 
    else {
        //count de los fallos
            $_SESSION["fallos"]++;
            $mensaje="";

        if ($_SESSION["fallos"] >= 6) {
            $_SESSION["estado"] = "PERDER";
            $mensaje = "¡HAS PERDIDO! Has fallado 6 veces. La palabra era: " . $palabra;
        }
        
    }
    return $mensaje;
}


function mostrarResultado(string $categoria, int $fallosRestantes, string $palabraUsuario): void{
    echo "<h4>Categoría: " . htmlspecialchars($categoria) . "</h4>";
    echo "<h4>Fallos restantes: " . $fallosRestantes . "</h4>";
    echo "<h3>" . htmlspecialchars($palabraUsuario) . "</h3>";
}

// muestra los botones y desabilita los botones de las letras usadas
function mostrarBotones(array $abecedario, array $letrasUsadas, string $estadoPartida): void{
    echo "<form action=\"\" method=\"POST\">";

    for ($i = 0; $i < count($abecedario); $i++) {
        $letra = $abecedario[$i];
        $atributoDisabled = "";

       
        if (in_array($letra, $letrasUsadas) || $estadoPartida != "JUGANDO") {
            $atributoDisabled = " disabled";
        }

        //name="letra" / value="$letra"+ atributo
        echo "<button type=\"submit\" name=\"letra\" value=\"" . $letra . "\"" . $atributoDisabled . ">" . $letra . "</button> ";
    }

    echo "<br><br>";

    //si gana o pierde el juego, boton para reiniciar un nuevo juego
    if ($estadoPartida == "GANAR" || $estadoPartida == "PERDER") {
        echo "<button type=\"submit\" name=\"reiniciar\">Nueva partida</button>";
    }

    echo "</form>";
}






?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tarea 17</title>
</head>

<body>
    <h1>Juego del ahorcado</h1>

    <?php
    mostrarResultado($categoria, $fallosRestantes, $palabraUsuario);

        //si el mensaje no esta vacio se muestra en pantalla
        if (!empty($mensaje)) {
            echo "<h3>" . htmlspecialchars($mensaje) . "</h3>";
        }

    mostrarBotones($abecedario, $letrasUsadas, $estadoPartida);
    ?>
</body>

</html>