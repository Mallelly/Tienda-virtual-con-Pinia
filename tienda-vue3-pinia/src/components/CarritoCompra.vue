<script setup>
import { useCarritoStore } from "../stores/carrito"
import { useFacturaStore } from "../stores/factura"
import { formatoCOP, valorConDescuento } from "../utils/precios"

const carrito = useCarritoStore()
const factura = useFacturaStore()
</script>

<template>
  <aside id="carrito" class="carrito">
    <h2>Tu carrito</h2>

    <p v-if="carrito.estaVacio" class="carrito__vacio">
      Tu carrito está vacío. ¡Agrega algún producto!
    </p>

    <ul v-else class="carrito__lista">
      <li v-for="item in carrito.items" :key="item.producto.id" class="item">
        <div class="item__info">
          <strong>{{ item.producto.descripcion }}</strong>
          <small>{{ formatoCOP(valorConDescuento(item.producto)) }} c/u</small>
        </div>
        <div class="item__controles">
          <button class="btn-mini" :disabled="item.cantidad <= 1" @click="carrito.decrementar(item.producto.id)">−</button>
          <span>{{ item.cantidad }}</span>
          <button class="btn-mini" @click="carrito.incrementar(item.producto.id)">+</button>
          <button class="btn-mini btn-mini--peligro" title="Eliminar" @click="carrito.eliminar(item.producto.id)">🗑</button>
        </div>
        <span class="item__subtotal">{{ formatoCOP(valorConDescuento(item.producto) * item.cantidad) }}</span>
      </li>
    </ul>

    <dl class="resumen">
      <div><dt>Subtotal</dt><dd>{{ formatoCOP(carrito.subtotal) }}</dd></div>
      <div><dt>Descuentos</dt><dd class="verde">− {{ formatoCOP(carrito.totalDescuentos) }}</dd></div>
      <div class="resumen__total"><dt>Total (antes de IVA)</dt><dd>{{ formatoCOP(carrito.total) }}</dd></div>
    </dl>

    <button class="btn btn--ancho" :disabled="carrito.estaVacio" @click="factura.generar()">
      Finalizar compra
    </button>
  </aside>
</template>

<style scoped>
.carrito { background: #fff; border-radius: 12px; padding: 1rem; box-shadow: var(--sombra); align-self: start; }
.carrito h2 { margin-top: 0; }
.carrito__vacio { color: var(--gris); text-align: center; padding: 1.5rem 0; }
.carrito__lista { list-style: none; margin: 0 0 1rem; padding: 0; display: flex; flex-direction: column; gap: 0.8rem; }
.item { display: grid; grid-template-columns: 1fr auto; gap: 0.3rem 0.6rem; padding-bottom: 0.8rem; border-bottom: 1px solid #e5e9f0; }
.item__info { display: flex; flex-direction: column; font-size: 0.9rem; }
.item__info small { color: var(--gris); }
.item__controles { display: flex; align-items: center; gap: 0.4rem; justify-self: end; }
.item__subtotal { grid-column: 1 / -1; text-align: right; font-weight: 700; }
.btn-mini { border: 1px solid #cfd6e2; background: #f6f8fb; border-radius: 6px; width: 1.8rem; height: 1.8rem; cursor: pointer; }
.btn-mini:disabled { opacity: 0.4; cursor: not-allowed; }
.btn-mini--peligro { border-color: #f1b5b5; }
.resumen { margin: 0 0 1rem; }
.resumen div { display: flex; justify-content: space-between; padding: 0.2rem 0; }
.resumen dt, .resumen dd { margin: 0; }
.resumen__total { font-weight: 700; font-size: 1.1rem; border-top: 2px solid var(--azul); margin-top: 0.4rem; padding-top: 0.5rem !important; }
.verde { color: var(--verde); }
</style>
