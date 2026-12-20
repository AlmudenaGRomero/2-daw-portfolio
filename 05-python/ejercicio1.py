import locale
from datetime import datetime


def validar_fecha(entrada: str, formato: str = "%d/%m/%Y") -> bool:
    """
    Valida si una cadena de texto es una fecha válida y cumple el formato "%d/%m/%Y".

    Argumentos:
        entrada: str - texto que representa la fecha.
        formato: str - El formato (por defecto "%d/%m/%Y").

    Retorna:
        bool - True si la fecha es válida, False en caso contrario.
    """
    try:
        fecha = datetime.strptime(entrada, formato)
        return entrada == fecha.strftime(formato)
    except ValueError:
        return False




def pedir_fecha() -> datetime:
    """
    Solicita al usuario una fecha en formato dd/mm/aaaa hasta que introduzca una válida (se controla con una flag).

    Argumentos:
        Ninguno.

    Retorna:
        datetime - fecha válido introducido por el usuario.
    """

    flag_salida = False

    while not flag_salida:
        entrada = input("Introduce una fecha (dd/mm/aaaa): ").strip()
        try: 
            if not validar_fecha(entrada):
                raise ValueError("Error: La fecha no es correcta.")
            
            fecha_valida = datetime.strptime(entrada, "%d/%m/%Y")
            flag_salida = True
        except ValueError as error:
            print(error)

    return fecha_valida





def formatear_fecha(fecha: datetime) -> str:
    """
    Formatea una fecha en español con el patrón 'dd de <mes> de aaaa'.

    Argumentos:
        fecha: datetime - Objeto fecha validado previamente.

    Retorna:
        str - STRING con la fecha formateada.
    """
    
    for idioma in ("es_ES", "es_ES.UTF-8", "Spanish_Spain.1252"):
        try:
            locale.setlocale(locale.LC_ALL, idioma)    
        except locale.Error:
            print("Se usará el idioma por defecto.") 
            continue
    
    return fecha.strftime("%d de %B de %Y")



def main():
    """
    Función main del programa que controla las llamdas a las funciones y muestra la fecha.
    """
    fecha = pedir_fecha()
    fecha_formateada = formatear_fecha(fecha)
    print(fecha_formateada)



if __name__ == "__main__":
    main()