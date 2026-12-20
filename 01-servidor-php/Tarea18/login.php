<?php 
    session_start(); 
    $error = ''; 
    
    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        if (isset($_POST['usuario'])) {
            $user = $_POST['usuario'];
        }
        else {
            $user = "";
        }
        // Lo de arriba es equivalente a esto:
        $user = $_POST['usuario'] ?? ""; 
        $pass = $_POST['password'] ?? ""; 
        
        // Simulamos un hash almacenado en BD
        $hash_bd = password_hash("dwes2026", PASSWORD_DEFAULT);
        
        //password_verify, es una funcion q su intencion es q a la hora de comprobar la contaseña tarda siempre lo mismo sea correcta o incorrecta la contraseña
        if ($user == "admin" && password_verify($pass, $hash_bd)) { 
            // Regenerar ID de sesión para prevenir Session Fixation (Buena práctica de seguridad) 
            session_regenerate_id(true); 
            $_SESSION['usuario'] = $user; 
            $_SESSION["hora_Inicial"] = time();
            $_SESSION["estado"]   = "ACTIVA";
            header('Location: panel.php'); 
            exit(); 
        } 
        else { 
            $error = "Usuario o contraseña incorrectos."; 
        } 
    } 
?> 
<!DOCTYPE html> 
<html lang="es"> 
    <head><meta charset="UTF-8"><title>Login</title></head> 
    <body> 
        <h2>Iniciar Sesión</h2> 
        <?php 
            if ($error) {
                echo "<p style=\"color:red;\">$error</p>";
            }
        ?> 
        <form method="POST"> 
            <label>Usuario: <input type="text" name="usuario" required></label><br><br> 
            <label>Contraseña: <input type="password" name="password" required></label><br><br> 
            <button type="submit">Entrar</button> 
        </form> 
    </body>
</html>