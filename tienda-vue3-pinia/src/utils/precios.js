// Funciones puras (sin estado) para precios y formato de moneda.

export const TASA_IVA = 0.19 // 19 %

const formateadorCOP = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
})

export const formatoCOP = (valor) => formateadorCOP.format(valor)

// valorConDescuento = valor × (1 − descuento / 100)
export const valorConDescuento = (producto) =>
  Math.round(producto.valor * (1 - producto.descuento / 100))
