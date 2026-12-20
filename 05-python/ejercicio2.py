def pedir_num_alumnos() -> int:
    """
    Solicita al usuario el número de alumnos de la clase.

    Argumentos:
        Ninguno.

    Retorna:
        int - Número de alumnos.
    """
    flag_salida = False

    while not flag_salida:
        try:
            cantidad = int(input("¿Cuántos alumnos hay en la clase?: ").strip())
            if cantidad <= 0:
                raise ValueError("Error: debe ser mayor que 0.")
            flag_salida = True
        except ValueError as error:
            print(error)

    return cantidad


def pedir_nombre() -> str:
    """
    Solicita el nombre de un alumno y comprueba que no está vacío.

    Argumentos:
        Ninguno

    Retorna:
        str - Nombre del alumno.
    """
    flag_salida = False

    while not flag_salida:
        nombre = input("Introduce el nombre del alumno: ").strip()
        try:
            if nombre == "":
                raise ValueError("Error: El nombre del alumno no puede estar vacío.")
            
            flag_salida = True
        except ValueError as error:
            print(error)

    return nombre


def pedir_nota() -> int:
    """
    Solicita la nota de un alumno y comprueba que sea entre 0 y 10.

    Argumentos:
        Ninguno

    Retorna:
        int - Nota entre 0 y 10.
    """
    flag_salida = False

    while not flag_salida:
        try:
            nota = int(input("Introduce la nota (0-10): ").strip())
            if nota < 0 or nota > 10:
                raise ValueError("Error: La nota debe ser entre 0 y 10.")
            flag_salida = True
        except ValueError as error:
            print(error)

    return nota


def calcular_media(alumnos: dict) -> float:
    """
    Calcula la nota media de todos los alumnos.

    Argumentos:
        alumnos: dict - Diccionario {nombre: nota}.

    Retorna:
        float - Nota media de la clase.
    """
    suma = 0
    for nombre in alumnos:
        suma += alumnos[nombre]
    return suma / len(alumnos)


def main():
    """
    Función main que controla el registro de alumnos, la media y la consulta.
    """
    #se crea el diccionario alumnos y llama a la función de cuantos son
    alumnos = {}
    total_alumnos = pedir_num_alumnos()

    # se pide a través de llamada a funciones los nombres y notas del total de alumnos
    for i in range(total_alumnos):
        print(f"\n--- Alumno {i + 1} ---")
        nombre = pedir_nombre()
        nota = pedir_nota()
        alumnos[nombre] = nota

    # se muestra en una lista los alumnos y las notas
    print("\n--- Listado de alumnos y notas ---")
    for nombre in alumnos:
        print(f"{nombre}: {alumnos[nombre]}")

    # calcula y se imprime la nota media con 2 decimales
    media = calcular_media(alumnos)
    print(f"\nNota media de la clase: {media:.2f}")

    # se pide al usuario el nombre del alumno q se quiere buscar
    buscar = input("\nIntroduce el nombre de un alumno para consultar su nota: ").strip()

    if buscar in alumnos:
        nota_alumno = alumnos[buscar]
        print(f"La nota de {buscar} es: {nota_alumno}")

        if nota_alumno > media:
            print("Su nota es superior a la media.")
        elif nota_alumno < media:
            print("Su nota es inferior a la media.")
        else:
            print("Su nota es igual a la media.")
    else:
        print(f"El alumno '{buscar}' no existe en el registro.")


if __name__ == "__main__":
    main()