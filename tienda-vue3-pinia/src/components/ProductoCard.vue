<script setup>
import { computed } from "vue"
import { useCarritoStore } from "../stores/carrito"
import { formatoCOP, valorConDescuento } from "../utils/precios"

const props = defineProps({
  producto: { type: Object, required: true },
})

const carrito = useCarritoStore()

const tieneDescuento = computed(() => props.producto.descuento > 0)
const precioFinal = computed(() => valorConDescuento(props.producto))
</script>

<template>
  <article class="card">
    <span v-if="tieneDescuento" class="card__etiqueta">-{{ producto.descuento }}%</span>
    <img class="card__img" :src="producto.imagen" :alt="producto.descripcion" />
    <div class="card__cuerpo">
      <p class="card__desc">{{ producto.descripcion }}</p>
      <p v-if="tieneDescuento" class="card__tachado">{{ formatoCOP(producto.valor) }}</p>
      <p class="card__precio">{{ formatoCOP(precioFinal) }}</p>
      <button class="btn" @click="carrito.agregar(producto)">Comprar</button>
    </div>
  </article>
</template>

<style scoped>
.card { position: relative; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: var(--sombra); display: flex; flex-direction: column; }
.card__img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; background: #eef2f7; }
.card__etiqueta { position: absolute; top: 0.6rem; left: 0.6rem; background: var(--rojo); color: #fff; font-weight: 700; font-size: 0.85rem; padding: 0.2rem 0.55rem; border-radius: 6px; }
.card__cuerpo { padding: 0.9rem; display: flex; flex-direction: column; gap: 0.35rem; flex: 1; }
.card__desc { margin: 0; font-size: 0.95rem; flex: 1; }
.card__tachado { margin: 0; color: var(--gris); text-decoration: line-through; font-size: 0.9rem; }
.card__precio { margin: 0 0 0.4rem; font-size: 1.2rem; font-weight: 700; color: var(--azul); }
</style>
