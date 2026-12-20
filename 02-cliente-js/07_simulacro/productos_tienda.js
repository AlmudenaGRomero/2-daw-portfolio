/* ============================================================================
   CLASES DE BOOTSTRAP PARA COPIAR Y PEGAR:

   - Fila base:          "fila-item d-flex justify-content-between align-items-center p-3 border-bottom bg-white text-center"
   - Celda base:         "flex-fill"
   - Subtotal > 100€:    "bg-warning-subtle border-start border-4 border-warning fw-bold"
   - Cantidad >= 3:      "badge bg-success fs-6"
   - Botón Modificar:    "btn btn-warning btn-sm me-1"
   - Botón Guardar:      "btn btn-success btn-sm me-1"
   - Botón Eliminar:     "btn btn-danger btn-sm"
   - Input inline:       "form-control form-control-sm d-inline-block w-25 me-1"
   - Caja totales:       "alert alert-primary mt-3 fw-bold text-center"
   ============================================================================ */

let carrito = [
    { nombre: "Aceite de Oliva Virgen Extra 5L", categoria: "Alimentación", precio: 42, cantidad: 2 },
    { nombre: "Auriculares Inalámbricos JBL", categoria: "Electrónica", precio: 65, cantidad: 2 },
    { nombre: "Café en Grano Natural 1kg", categoria: "Alimentación", precio: 18, cantidad: 4 },
    { nombre: "Lámpara de Escritorio LED", categoria: "Hogar", precio: 35, cantidad: 1 },
    { nombre: "Cafetera Express Automática", categoria: "Hogar", precio: 145, cantidad: 1 },
    { nombre: "Disco Duro Externo 2TB", categoria: "Electrónica", precio: 79, cantidad: 1 },
    { nombre: "Pack 6 Botellas Vino Rioja", categoria: "Alimentación", precio: 54, cantidad: 2 },
    { nombre: "Juego de Sábanas Algodón", categoria: "Hogar", precio: 29, cantidad: 3 },
    { nombre: "Ratón Ergonómico Inalámbrico", categoria: "Electrónica", precio: 32, cantidad: 1 },
    { nombre: "Miel Artesanal de Romero 1kg", categoria: "Alimentación", precio: 14, cantidad: 3 }
];