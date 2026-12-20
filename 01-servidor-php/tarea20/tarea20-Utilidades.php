<?php

// -----------  FUNCIONES DE LÓGICA    -------------------

/* funciones que comprueban la jugada que tiene la tirada de dados
    - devuelve: array con 3 resultados diferentes de las operaciones:
        + booleano, si contiene esa jugada.
        + array, con los descartes que no son necesarios para formar la jugada
        + int, valor númerico que se le dá a la jugada buscada.
*/
function repoker(array $dados): array{
    $frecuencias = array_count_values($dados);

    return [in_array(5, $frecuencias), [], 7];
}
function poker(array $dados): array{
    $frecuencias = array_count_values($dados);
    $ret = in_array(4, $frecuencias);
    $descarte = [];
    if ($ret) {
        $dado_a_descartar = array_keys($frecuencias, 1)[0];
        for ($i = 0; $i < 5; $i++) {
            if ($dados[$i] == $dado_a_descartar)
                $descarte[] = $i;
        }
    }

    return [$ret, $descarte, 6];
}
function escalera(array $dados): array{
    $dados_ordenados = $dados;
    sort($dados_ordenados);
    $ret = $dados_ordenados == [1, 2, 3, 4, 5] || $dados_ordenados == [2, 3, 4, 5, 6];
    return [$ret, [], 5];
}
function full(array $dados): array{
    $frecuencias = array_count_values($dados);
    $ret = in_array(3, $frecuencias) && in_array(2, $frecuencias);
    return [$ret, [], 4];
}
function trio(array $dados): array{
    $frecuencias = array_count_values($dados);
    $ret = in_array(3, $frecuencias) && !in_array(2, $frecuencias);
    $descarte = [];
    if ($ret) {
        $dados_a_descartar = array_keys($frecuencias, 1);
        $dado_a_descartar1 = $dados_a_descartar[0];
        $dado_a_descartar2 = $dados_a_descartar[1];
        for ($i = 0; $i < 5; $i++) {
            if (
                $dados[$i] == $dado_a_descartar1 ||
                $dados[$i] == $dado_a_descartar2
            )
                $descarte[] = $i;
        }
    }
    return [$ret, $descarte, 3];
}
function doblePareja(array $dados): array{
    $frecuencias = array_count_values($dados);
    $contarFrecuencias = array_count_values($frecuencias);
    $ret = false;
    if (isset($contarFrecuencias[2]))
        $ret = $contarFrecuencias[2] == 2;
    $descarte = [];
    if ($ret) {
        $dado_a_descartar = array_keys($frecuencias, 1)[0];
        for ($i = 0; $i < 5; $i++) {
            if ($dados[$i] == $dado_a_descartar)
                $descarte[] = $i;
        }
    }
    return [$ret, $descarte, 2];
}
function pareja(array $dados): array{
    $frecuencias = array_count_values($dados);
    $ret = in_array(2, $frecuencias);

    $descarte = [];
    if ($ret) {
        $dados_a_descartar = array_keys($frecuencias, 1);
        $dado_a_descartar1 = $dados_a_descartar[0];
        $dado_a_descartar2 = $dados_a_descartar[1];
        $dado_a_descartar3 = $dados_a_descartar[2];
        for ($i = 0; $i < 5; $i++) {
            if (
                $dados[$i] == $dado_a_descartar1 ||
                $dados[$i] == $dado_a_descartar2 ||
                $dados[$i] == $dado_a_descartar3
            )
                $descarte[] = $i;
        }
    }
    return [$ret, $descarte, 1];
}


//función que prepara la tirada al azar de cada jugador
function tirarDados(int $n): array{
    $ret = [];
    for ($i = 0; $i < $n; $i++) {
        $ret[] = rand(1, 6);
    }
    return $ret;
}


/* Función que inicia la partida: 
  - la tirada de dados de cada jugador al azar
  - con el decarte del humano vacio y preparado para seleccionarlos
  - con el descarrte del cpu ya calculado
*/
function iniciarPartida(): void{
    $_SESSION["tirada_humano"] = tirarDados(5);
    $_SESSION["tirada_cpu"] = tirarDados(5);
    $_SESSION["descarte_humano"] = [];
    $_SESSION["descarte_cpu"] = dameDescarteCpu($_SESSION["tirada_cpu"]);
}


/* Función q comprueba el resultado de la tirada:
    - bucle que recorre todas las llamadas a funciones y comprueba con la posición[0] si existe esa jugada
    - devuleve: la posición[1] que corresponde a un array con los índices de los descartes
*/
function dameDescarteCpu(array $dados): array{
    $funciones = ["repoker", "poker", "escalera", "full", "trio", "doblePareja", "pareja"];

    foreach ($funciones as $funcion) {
        $resultado = $funcion($dados);
        $ret = $resultado[0];

        if ($ret) {
            return $resultado[1]; 
        }
    }
    return [0, 1, 2, 3, 4];
}


// Función que recorre todos los post de los checkbox para comprobar si está seleccionado y se guarda en un array
//  - devuleve: array con los índices que se han marcado para descartar
function dameDescarteHumano(): array{
    $ret=[];

    for($i=0; $i<5; $i++){
        if(isset($_POST["c$i"])){
            $ret[]=$i;
        }
    }

    return $ret;
}


// Función que recorre las posiciones a descartar y genera un dado random: 
//  - el dado se guarda en la tirada original del jugador en esa possión.
//  - devuelve: array con el resutlado cambiado con la tirada final
function cambiarDescartes(array $tirada, array $descartes): array{

    foreach ($descartes as $indice) {
        $tirada[$indice] = rand(1, 6);
    }
    return $tirada;
}


//Función que un bucle con llamadas a las funciones que comprueban si existe la jugada.
//    - caso de no tener ninguna jugada predefinida, return 0
//    - devuelve: valor numérico de la jugada 
function comprobarJugada(array $tirada): int{
    $funciones = ["repoker", "poker", "escalera", "full", "trio", "doblePareja", "pareja"];

    foreach ($funciones as $funcion) {
        $resultado = $funcion($tirada);
        if ($resultado[0]) {
            return $resultado[2]; 
        }
    }
    
    return 0;
}




// --------------  FUNCIONES DE VISTA  ---------------------------

// Fuinción que muestra el contador de victorias de cada jugador
function mostrarVictorias(int $vHumano, int $vCpu): void{
    echo "<h4>Victorias humano: " . $vHumano . "<br>";
    echo "Victorias cpu: " . $vCpu . "</h4>";
}


// Fuinción que muestra las tiradas de cada jugador
function mostrarTirada(array $dados): void{
    foreach ($dados as $dado) {
        echo "<img src=\"dados/dado_$dado.png\" width=\"50\">";
    }
}


// Fuinción que muestra los checkbox seleccionados por el Cpu 
function mostrarDescarteCpu(array $descarte): void{
    for ($i = 0; $i < 5; $i++) {
        $checked = "";
        if (in_array($i, $descarte))
            $checked = "checked";
        echo "<input type=\"checkbox\" style=\"width: 50px; padding: 0px; margin: 0px;\" $checked disabled>";
    }
}


// Fuinción que muestra el formulario de los checkbox disponibles para seleccionar por el Humano
function mostrarDescarteHumano(): void{
    echo "<form action=\"tarea20-2.php\" method=\"POST\">";

    for ($i = 0; $i < 5; $i++) {
        echo "<input type=\"checkbox\" name=\"c$i\" style=\"width: 50px; padding: 0px; margin: 0px;\">";
    }
    echo "<button type=\"submit\" name=\"descarte\">Descartar</button>";
    echo "</form>";
}


// Función que muestra la jugada final de cada jugador y el formulario con el botón para seguir jugando
//  - en el valor 0, se identifica la jugada como "Carta más Alta"
function mostrarResultado(int $jugadaHum, int $jugadaCpu, array $tiradaHumano, array $tiradaCpu ): void{
    $listaJugadas=["Carta más Alta", "Pareja", "Doble Pareja","Trío", "Full", "Escalera", "Poker", "Repoker"];

    echo "<h4>Jugada Final de la CPU: " . $listaJugadas[$jugadaCpu] . "</h4>";
    mostrarTirada($tiradaCpu);
    echo "<br>";
        
    echo "<h4>Jugada Final del Humano: " . $listaJugadas[$jugadaHum] . "</h4>";
    mostrarTirada($tiradaHumano);
    echo "<br><br>";
    
    echo "<form action=\"tarea20.php\" method=\"POST\">";
    echo "<button type=\"submit\" name=\"seguir\">Seguir</button>";
    echo "</form>";
}


