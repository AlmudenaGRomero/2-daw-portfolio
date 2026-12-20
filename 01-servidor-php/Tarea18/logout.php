<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <p>Cierre de sesión!</p>
    
    <?php
        session_start();

        // 1. Vaciar el array $_SESSION
        $usuario = $_SESSION["usuario"];
        $_SESSION = array();
        
        // 2. Destruir la cookie de sesión en el cliente (opcional pero recomendado)
        setcookie(session_name(), '', time() - 10);
                
        // 3. Destruir el archivo de sesión en el servidor
        session_destroy();
        echo "Sesión cerrada correctamente";
?>

</body>
</html>
