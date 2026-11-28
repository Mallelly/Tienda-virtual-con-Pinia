import { defineStore } from "pinia"
import { ref, computed } from "vue"
import { valorConDescuento } from "../utils/precios"

export const useCarritoStore = defineStore("carrito", () => {
  // ---- STATE ----
  // [{ producto, cantidad }]
  const items = ref([])

  // ---- GETTERS (computed) ----
  const estaVacio = computed(() => items.value.length === 0)

  const cantidadTotal = computed(() =>
    items.value.reduce((acum, i) => acum + i.cantidad, 0),
  )

  // Suma de valor regular × cantidad (sin descuentos)
  const subtotal = computed(() =>
    items.value.reduce((acum, i) => acum + i.producto.valor * i.cantidad, 0),
  )

  // Cuánto se ahorra el cliente en total
  const totalDescuentos = computed(() =>
    items.value.reduce(
      (acum, i) => acum + (i.producto.valor - valorConDescuento(i.producto)) * i.cantidad,
      0,
    ),
  )

  // Lo que se paga antes de IVA
  const total = computed(() => subtotal.value - totalDescuentos.value)

  // ---- ACTIONS ----
  function buscar(id) {
    return items.value.find((i) => i.producto.id === id)
  }

  function agregar(producto) {
    const existente = buscar(producto.id)
    if (existente) {
      existente.cantidad++ // ya está: solo aumenta la cantidad
    } else {
      items.value.push({ producto: { ...producto }, cantidad: 1 })
    }
  }

  function incrementar(id) {
    const item = buscar(id)
    if (item) item.cantidad++
  }

  function decrementar(id) {
    const item = buscar(id)
    if (item && item.cantidad > 1) item.cantidad-- // nunca baja de 1
  }

  function eliminar(id) {
    items.value = items.value.filter((i) => i.producto.id !== id)
  }

  function vaciar() {
    items.value = []
  }

  return {
    items, estaVacio, cantidadTotal, subtotal, totalDescuentos, total,
    agregar, incrementar, decrementar, eliminar, vaciar,
  }
})
