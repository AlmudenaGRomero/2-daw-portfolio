from datetime import datetime

#1. Escribe un programa que pregunte el nombre y si el usuario no escribe nada deberá volver a preguntar el nombre.  
# Después debe preguntarle el año de nacimiento. 
# Utiliza excepciones para controlar que se ha introducido un número entero.


nombre = ""
while not nombre:
    nombre = input("Escribe tu nombre: ").strip()
    if not nombre:
        print("El nombre no es válido. Inténtalo de nuevo.")


while True:
    try:
        añoNacimiento = int(input("Escribe año de nacimiento: "))
        break
    except ValueError:
        print("Error: Valor no válido.")

añoActual=2026
edad = añoActual - añoNacimiento

print(f"¡Hola {nombre}! - Naciste hace {edad} años")