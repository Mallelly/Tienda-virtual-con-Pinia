<script setup>
import ProductoCard from "./ProductoCard.vue"
import { useProductosStore } from "../stores/productos"

const store = useProductosStore()
// Compara con la versión props/emits: aquí NO hay defineEmits ni reenvío
// de eventos. La tarjeta habla directo con el store del carrito.
</script>

<template>
  <section>
    <h2>Catálogo</h2>
    <div class="grilla">
      <ProductoCard
        v-for="producto in store.productos"
        :key="producto.id"
        :producto="producto"
      />
    </div>
  </section>
</template>

<style scoped>
.grilla { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); }
</style>
