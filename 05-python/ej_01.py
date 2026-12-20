# 1. Escribir un programa que almacene en una lista los números del 1 al 100 y los muestre por pantalla en orden inverso separados por comas.

numeros = list(range(1, 101))
numeros.reverse()

for i in range(len(numeros)):

    print(numeros[i], end=", ")