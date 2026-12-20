#2. Generar un número aleatorio de números aleatorios (de entre 1 y 20) y añadirlos a una lista. 
# Mostrar la lista y el número de elementos de la lista.

import random

numElementos = random.randint(1, 20)

print(f"La lista va contener {numElementos} elementos al azar del 1-20.")

listaRandom = []

for _ in range(numElementos):
    listaRandom.append(random.randint(1, 20))

print(f"Lista: {listaRandom}")
print(f"Número de elementos en la lista: {len(listaRandom)}")