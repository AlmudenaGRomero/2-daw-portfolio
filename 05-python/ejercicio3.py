from datetime import datetime


def validar_fecha(entrada: str, formato: str = "%d/%m/%Y") -> bool:
    """
    Valida si es una fecha válida y cumple con "%d/%m/%Y".

    Argumentos:
        entrada: str - texto con la fecha.
        formato: str - El formato  "%d/%m/%Y".

    Retorna:
        bool - True si la fecha es válida, False si no.
    """
    try:
        fecha = datetime.strptime(entrada, formato)
        return entrada == fecha.strftime(formato)
    except ValueError:
        return False


def pedir_num_personas() -> int:
    """
    Pide al usuario el número que se van a registrar.

    Argumentos:
        Ninguno.

    Retorna:
        int - Número de personas.
    """
    flag_salida = False

    while not flag_salida:
        try:
            cantidad = int(input("¿Cuántas personas vas a registrar?: ").strip())
            if cantidad <= 0:
                raise ValueError("Error: El número de personas debe ser mayor.")
            flag_salida = True
        except ValueError as error:
            print(error)

    return cantidad


def pedir_nombre() -> str:
    """
    Solicita el nombre de una persona comprobando que no esté vacío ni repetido.

    Argumentos:
        Ninguno

    Retorna:
        str - Nombre válido.
    """
    flag_salida = False

    while not flag_salida:
        nombre = input("Introduce el nombre de la persona: ").strip()
        try:
            if nombre == "":
                raise ValueError("Error: El nombre no puede estar vacío.")
            flag_salida = True
        except ValueError as error:
            print(error)

    return nombre


def pedir_fecha_nacimiento() -> str:
    """
    Pide una fecha de nacimiento en formato dd/mm/aaaa, valida que exista
    y comprueba que esté entre 1900 y el año actual.

    Argumentos:
        Ninguno.

    Retorna:
        str - Fecha de nacimiento válida en formato dd/mm/aaaa.
    """
    flag_salida = False
    anio_actual = 2026

    while not flag_salida:
        entrada = input("Introduce la fecha de nacimiento (dd/mm/aaaa): ").strip()
        try:
            if not validar_fecha(entrada):
                raise ValueError("Error: La fecha no válida.")

            fecha = datetime.strptime(entrada, "%d/%m/%Y")
            if fecha.year < 1900 or fecha.year > anio_actual:
                raise ValueError(f"Error: El año debe estar entre 1900 y 2026.")

            flag_salida = True
        except ValueError as error:
            print(error)

    return entrada


def main():
    """
    Función main q controla el registro de personas, muestra la lista
    y permite consultar la fecha de nacimiento de una persona.
    """
    personas = {}
    total_personas = pedir_num_personas()

    
    for i in range(total_personas):
        print(f"\n--- Persona {i + 1} ---")
        nombre = pedir_nombre()
        fecha_nac = pedir_fecha_nacimiento()
        personas[nombre] = fecha_nac

    
    print("\n--- Lista ---")
    for nombre in personas:
        print(f"{nombre}: {personas[nombre]}")

    
    buscar = input("\nIntroduce el nombre para consultar: ").strip()
    if buscar in personas:
        print(f"La fecha de nacimiento de {buscar} es: {personas[buscar]}")
    else:
        print("La persona no está registrada.")


if __name__ == "__main__":
    main()