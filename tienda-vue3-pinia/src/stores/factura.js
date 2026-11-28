import { defineStore } from "pinia"
import { ref, computed } from "vue"
import { useCarritoStore } from "./carrito"
import { valorConDescuento, TASA_IVA } from "../utils/precios"

export const useFacturaStore = defineStore("factura", () => {
  // ---- STATE ----
  const mostrar = ref(false)
  const consecutivo = ref(0)
  const numero = ref("")
  const fecha = ref("")
  const items = ref([]) // copia ("foto") del carrito al momento de facturar

  // ---- GETTERS ----
  const subtotal = computed(() =>
    items.value.reduce((a, i) => a + i.valor * i.cantidad, 0),
  )
  const totalDescuentos = computed(() =>
    items.value.reduce((a, i) => a + (i.valor - valorConDescuento(i)) * i.cantidad, 0),
  )
  const baseGravable = computed(() => subtotal.value - totalDescuentos.value)
  const iva = computed(() => Math.round(baseGravable.value * TASA_IVA))
  const totalPagar = computed(() => baseGravable.value + iva.value)

  // ---- ACTIONS ----
  function generar() {
    // Un store puede usar otro store dentro de sus actions.
    const carrito = useCarritoStore()
    if (carrito.estaVacio) return

    consecutivo.value++
    numero.value = `FAC-${String(consecutivo.value).padStart(6, "0")}`
    fecha.value = new Intl.DateTimeFormat("es-CO", {
      dateStyle: "long",
      timeStyle: "short",
    }).format(new Date())
    items.value = carrito.items.map((i) => ({ ...i.producto, cantidad: i.cantidad }))
    mostrar.value = true
  }

  function nuevaCompra() {
    const carrito = useCarritoStore()
    carrito.vaciar()
    items.value = []
    mostrar.value = false
  }

  return {
    mostrar, consecutivo, numero, fecha, items,
    subtotal, totalDescuentos, baseGravable, iva, totalPagar,
    generar, nuevaCompra,
  }
})
