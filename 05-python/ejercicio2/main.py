from familia import Familia


def main() -> None:
    familia1 = Familia("Gael", "Alma", ["Julia"])

    print(familia1)
    print(f"Número de hijos inicial: {familia1.numero_hijos()}")

    print("\nAgregando nuevos hijos...")
    familia1.agregar_hijo("Maria")
    familia1.agregar_hijo("Lucía")

    print(familia1)
    print(f"Número de hijos actual: {familia1.numero_hijos()}")


if __name__ == "__main__":
    main()