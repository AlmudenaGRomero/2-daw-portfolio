import random

#3. Pide al usuario un número. Crea una lista de palabras, que se irán pidiendo al usuario. 
#La cantidad de palabras que se pidan será el número que se introdujo. Muestra la lista. 

cantPalabra= int(input("Escribe un número de palabras que va querer introducir: "))
listaPalabras=[]

for i in range(cantPalabra):
    palabra=input(f"Introduce la palabra: ")
    listaPalabras.append(palabra)
    print("Lista palabras:", listaPalabras)


#A continuación, pide al usuario una nueva palabra y cambia la palabra que está posicionada en la mitad de la lista por la nueva palabra.
#Muestra la lista de nuevo. 

palabraNueva=input(f"Introduce la palabra nueva que quiere cambiar por la original: ")
listaPalabras[len(listaPalabras)//2]=palabraNueva
print("Lista palabras modificada:", listaPalabras)

#Pide al usuario una palabra y muestra un mensaje indicando si esa palabra está o no en la lista.

palabraABuscar=input(f"Introduce la palabra que quiere buscar en la lista")

if palabraABuscar in listaPalabras:
    print(f"La paralabra {palabraABuscar} se ha encontrado")
else:
    print(f"La paralabra {palabraABuscar} NO se ha encontrado")

#Muestra de entre toda la lista una palabra de forma aleatoria.

palabraAleatoria=random.randint(0, len(listaPalabras) - 1)
print (f"Palabra aleatoria: {listaPalabras[palabraAleatoria]}")