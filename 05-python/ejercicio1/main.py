from empleado import Empleado


def main() -> None:
    empleado1 = Empleado("Almu", 2800.0)

    empleado1.mostrar_datos()
    empleado1.pagar_impuestos()

    print("\nAplicando aumento del 15%...")
    empleado1.aumentar_sueldo(15)
    empleado1.mostrar_datos()
    empleado1.pagar_impuestos()


if __name__ == "__main__":
    main()