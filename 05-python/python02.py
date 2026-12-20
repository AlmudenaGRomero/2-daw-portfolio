# 2. Escribe un programa que pregunte el nombre y después de que el usuario lo introduzca 
# muestre por pantalla el nombre en mayúsculas y el número de caracteres que tiene. 
# Después deberá escribir el nombre tantas veces como letras contiene el nombre en líneas distintas.

nombre = input("Escribe tu nombre: ").strip()

nombreMayus = nombre.upper()
totalCaracteres = len(nombre)

print(f"Nombre en mayúsculas: {nombreMayus}")
print(f"Número de caracteres: {totalCaracteres}")


print("\nRepetición del nombre:")
for _ in range(totalCaracteres):
    print(nombre)