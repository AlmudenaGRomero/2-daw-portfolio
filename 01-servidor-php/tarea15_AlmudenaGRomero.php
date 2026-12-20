<?php

$tamano_min=12;
$tamano_max=32;
$nombre_cookie = "tamano_letra";
$tamano_inicial=16;

/*
Esta condicinal aunq funciona y es correcta, no es segura
habría q meter una condicional para comprobar q el valor de 
la cookie q ha entrado no ha sido modificada y metida por GET

En este caso se deberia comprobar q el valor es del tipo q se espera
y q el valor esta dentro del rango q buscamos 
*/

//Condicional que comprueba si esta creada o no la cookie
if (isset($_COOKIE["tamano_letra"])) {
    $tamano_letra = $_COOKIE["tamano_letra"];
} else {
    $tamano_letra= $tamano_inicial;
}

// ---------------------------------------------------------

/*Condicinal que compurueba que la entrada ha sido por POST
    - Se comprueba que el POST es desde el botón de cambiar el tamaño
        - pero no se comprueba el valor de la cookie ya que 
          el rango a introducir por el usuario ya esta dentro del rango permitido
          se guarda el tamaño que viene del post
    - O si el POST es para resetear el valor inicial del tamaño de letra
*/
if ($_SERVER["REQUEST_METHOD"] == "POST"){
    if( isset($_POST["nuevo_tamano"])) {
        $tamano_letra = $_POST["tamano"]; 
    }

    elseif (isset($_POST["reset"])) {
        $tamano_letra= $tamano_inicial;
        setcookie($nombre_cookie, "", time() - 3600);
    }
}

//se crea la cookie 
setcookie($nombre_cookie, $tamano_letra, time() + (3600 *24)*15);

?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LECTURA CÓMODA</title>
</head>

<body style= "font-size: <?= $tamano_letra ?>px">
    <h3>TEXTO DE EJEMPLO </h3>
    <p >Lorem ipsum dolor sit amet consectetur adipiscing elit tempor cubilia fringilla cras, auctor donec natoque hac dictum netus hendrerit per dis orci. Felis lacus curabitur placerat varius id platea cubilia aliquam ante nisl, eros orci suspendisse torquent primis class commodo molestie nibh. Suscipit inceptos diam id dui hac enim purus commodo euismod feugiat non velit, luctus aliquet quisque quis nibh volutpat nostra senectus natoque faucibus.</p><p>Vel rhoncus ultrices congue velit euismod taciti fames mi suspendisse, lacinia faucibus nisl erat auctor massa felis cubilia. Eu lobortis urna per vestibulum diam ad vel platea netus, volutpat sociis orci lacinia ultrices iaculis convallis aliquam ut tincidunt, habitant interdum sollicitudin et augue congue nisi euismod. Sociis dui aliquam nisl turpis curabitur sodales erat a cras risus, taciti congue urna viverra habitant donec condimentum eros hendrerit.</p>

    <form action="tarea15_AlmudenaGRomero.php" method="post">
        <label for="numero">Introduce el tamaño de la letra:</label>
        <input type="number" id="numero" name="tamano" min="<?= $tamano_min ?>" max="<?= $tamano_max ?>">
        <br><br>
        <button type="submit" name="nuevo_tamano">Aplicar nuevo Tamaño</button>
        <br>
        <div>
            <br>
            <button name="reset" type="submit">Restablecer Tamaño </button>
        </div>
    </form>
</body>

</html>