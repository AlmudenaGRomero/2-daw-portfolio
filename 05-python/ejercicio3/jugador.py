class Jugador:
    def __init__(self, nombre: str, puntos: int) -> None:
        self.nombre: str = nombre
        self.puntos: int = puntos

    def __str__(self) -> str:
        nivel: str = "Experto" if self.puntos >= 1000 else "Principiante"
        return f"Jugador: {self.nombre} | Nivel: {nivel} ({self.puntos} puntos)"

    def sumar_puntos(self, puntos: int) -> None:
        self.puntos += puntos