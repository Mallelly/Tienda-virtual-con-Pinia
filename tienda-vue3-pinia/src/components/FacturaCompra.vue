<script setup>
import { storeToRefs } from "pinia"
import { useFacturaStore } from "../stores/factura"
import { formatoCOP, valorConDescuento, TASA_IVA } from "../utils/precios"

const factura = useFacturaStore()

// storeToRefs conserva la reactividad al desestructurar state y getters.
// Las ACTIONS (nuevaCompra) se llaman desde el store, no con storeToRefs.
const { numero, fecha, items, subtotal, totalDescuentos, baseGravable, iva, totalPagar } =
  storeToRefs(factura)
</script>

<template>
  <div class="fondo">
    <section class="factura" role="dialog" aria-label="Factura de compra">
      <header class="factura__cab">
        <div>
          <h2>Factura de compra</h2>
          <p>N.º <strong>{{ numero }}</strong></p>
        </div>
        <p>{{ fecha }}</p>
      </header>

      <div class="factura__tabla">
        <table>
          <thead>
            <tr>
              <th>Descripción</th><th>Cant.</th><th>Valor unit.</th>
              <th>Desc.</th><th>Valor c/ desc.</th><th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in items" :key="item.id">
              <td>{{ item.descripcion }}</td>
              <td>{{ item.cantidad }}</td>
              <td>{{ formatoCOP(item.valor) }}</td>
              <td>{{ item.descuento }}%</td>
              <td>{{ formatoCOP(valorConDescuento(item)) }}</td>
              <td>{{ formatoCOP(valorConDescuento(item) * item.cantidad) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <dl class="totales">
        <div><dt>Subtotal (sin descuentos)</dt><dd>{{ formatoCOP(subtotal) }}</dd></div>
        <div><dt>Total descuentos</dt><dd>− {{ formatoCOP(totalDescuentos) }}</dd></div>
        <div><dt>Base gravable</dt><dd>{{ formatoCOP(baseGravable) }}</dd></div>
        <div><dt>IVA ({{ TASA_IVA * 100 }} %)</dt><dd>{{ formatoCOP(iva) }}</dd></div>
        <div class="totales__pagar"><dt>Total a pagar</dt><dd>{{ formatoCOP(totalPagar) }}</dd></div>
      </dl>

      <button class="btn btn--ancho" @click="factura.nuevaCompra()">Nueva compra</button>
    </section>
  </div>
</template>

<style scoped>
.fondo { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.6); display: flex; align-items: center; justify-content: center; padding: 1rem; z-index: 20; overflow-y: auto; }
.factura { background: #fff; border-radius: 14px; padding: 1.4rem; width: min(720px, 100%); max-height: 95vh; overflow-y: auto; }
.factura__cab { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; border-bottom: 2px solid var(--azul); margin-bottom: 1rem; }
.factura__cab h2, .factura__cab p { margin: 0 0 0.4rem; }
.factura__tabla { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
th, td { padding: 0.45rem 0.5rem; border-bottom: 1px solid #e5e9f0; text-align: right; white-space: nowrap; }
th:first-child, td:first-child { text-align: left; white-space: normal; min-width: 180px; }
thead { background: #f1f5fb; }
.totales { margin: 1rem 0 1.2rem auto; max-width: 340px; }
.totales div { display: flex; justify-content: space-between; padding: 0.25rem 0; }
.totales dt, .totales dd { margin: 0; }
.totales__pagar { font-weight: 700; font-size: 1.2rem; border-top: 2px solid var(--azul); margin-top: 0.4rem; padding-top: 0.5rem !important; color: var(--azul); }
</style>
