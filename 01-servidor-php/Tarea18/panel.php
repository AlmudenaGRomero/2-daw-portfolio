<?php 
    session_start(); 
    
    //Variables para control del tiempo en sessión
    $tiempoInactivo=300; //5 min de inactividad sin pulsar btn Acción
    
    if (!isset($_SESSION['usuario'])) {
        header('Location: login.php'); 
        exit; 
    } 

    if ($_SERVER["REQUEST_METHOD"] == "POST"){
        $_SESSION["hora_Accion"]=time();

        $resta=$_SESSION["hora_Accion"]-$_SESSION["hora_Inicial"];

        if($resta>$tiempoInactivo){
            header('Location: logout.php');
            exit;
        }
        else{
            $_SESSION["hora_Inicial"]=$_SESSION["hora_Accion"];
        }

    }


// --------  FUNCIÓN DE VISTA -------

function mostrarBotones(): void{
    echo "<form method=\"POST\">";
    echo "<label>Pulse el botón para registrar una acción: </label><br><br>";
    echo "<button type=\"submit\" name=\"accion1\">Acción 1</button><br><br>";
    echo "<button type=\"submit\" name=\"accion2\">Acción 2</button> ";
    echo "</form>";
}


?> 
<!DOCTYPE html> 
<html lang="es"> 
    <head><meta charset="UTF-8"><title>Panel Privado</title></head> 
    <body> 
        <h1>Área Privada</h1> 
        <p>Bienvenido, <strong>
            <?php
                
                $usuario = $_SESSION["usuario"];
               
                echo htmlspecialchars($usuario) . "<br>";
                
                mostrarBotones();
            ?>
        </strong></p> 
        <a href="logout.php">Cerrar Sesión</a> 
    </body> 
</html>