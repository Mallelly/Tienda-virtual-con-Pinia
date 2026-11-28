<script setup>
import { useCarritoStore } from "../stores/carrito"

// Dato de PRESENTACIÓN → llega por props.
defineProps({
  nombreTienda: { type: String, required: true },
})

// Dato COMPARTIDO → se lee directamente del store.
const carrito = useCarritoStore()

function irAlCarrito() {
  document.getElementById("carrito")?.scrollIntoView({ behavior: "smooth" })
}
</script>

<template>
  <header class="header">
    <div class="contenedor header__fila">
      <h1 class="header__marca">🛍️ {{ nombreTienda }}</h1>
      <button class="btn btn--claro" @click="irAlCarrito">
        🛒 Carrito
        <span class="header__contador">{{ carrito.cantidadTotal }}</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.header { background: var(--azul); color: #fff; position: sticky; top: 0; z-index: 10; }
.header__fila { display: flex; align-items: center; justify-content: space-between; padding-block: 0.8rem; }
.header__marca { font-size: 1.3rem; margin: 0; }
.header__contador {
  background: var(--rojo); color: #fff; border-radius: 999px;
  min-width: 1.5rem; padding: 0 0.45rem; margin-left: 0.4rem;
  font-size: 0.85rem; display: inline-block; text-align: center;
}
</style>
