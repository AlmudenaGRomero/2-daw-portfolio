class Familia:
    def __init__(self, padre: str, madre: str, hijos: list[str] | None = None) -> None:
        self.padre: str = padre
        self.madre: str = madre
        self.hijos: list[str] = hijos if hijos is not None else []

    def __str__(self) -> str:
        nombres_hijos: str = ", ".join(self.hijos) if self.hijos else "Ninguno"
        return f"Padre: {self.padre} | Madre: {self.madre} | Hijos: {nombres_hijos}"

    def agregar_hijo(self, nombre: str) -> None:
        self.hijos.append(nombre)

    def numero_hijos(self) -> int:
        return len(self.hijos)