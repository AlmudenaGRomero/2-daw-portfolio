class Empleado:
    def __init__(self, nombre: str, sueldo: float) -> None:
        self.nombre: str = nombre
        self.sueldo: float = sueldo

    def mostrar_datos(self) -> None:
        print(f"Empleado: {self.nombre} | Sueldo: {self.sueldo:.2f} €")

    def pagar_impuestos(self) -> None:
        if self.sueldo > 3000:
            print(f"{self.nombre} debe pagar impuestos.")
        else:
            print(f"{self.nombre} no debe pagar impuestos.")

    def aumentar_sueldo(self, porcentaje: float) -> None:
        incremento: float = self.sueldo * (porcentaje / 100)
        self.sueldo += incremento