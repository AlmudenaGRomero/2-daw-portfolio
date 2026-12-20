from jugador import Jugador


def main() -> None:
    jugador1 = Jugador("Pepe", 750)

    print(jugador1)

    print("\nSumando 300 puntos...")
    jugador1.sumar_puntos(300)
    print(jugador1)


if __name__ == "__main__":
    main()