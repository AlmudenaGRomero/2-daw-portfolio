#3. Escribe los números pares del 2 hasta un número que se pida por teclado previamente. 
# Utilizar excepciones para controlar que se ha introducido un número entero.

try:
    limite = int(input("Escribe un número entero: "))
except ValueError:
        print("Error: No has escrito un número entero válido.")

if limite < 2:
    print("El número debe ser 2 o mayor .")
else:
    print(f"Números pares del 2 al {limite}:")
    for i in range(2, limite + 1, 2):
        print(i)