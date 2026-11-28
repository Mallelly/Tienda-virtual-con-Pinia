<script setup>
import AppHeader from "./components/AppHeader.vue"
import ListaProductos from "./components/ListaProductos.vue"
import CarritoCompra from "./components/CarritoCompra.vue"
import FacturaCompra from "./components/FacturaCompra.vue"
import AppFooter from "./components/AppFooter.vue"
import { useFacturaStore } from "./stores/factura"

// App.vue YA NO guarda productos, carrito ni funciones.
// Solo decide qué componentes se dibujan.
const factura = useFacturaStore()
const anio = new Date().getFullYear()
</script>

<template>
  <AppHeader nombre-tienda="TecnoTienda" />

  <main class="contenedor layout">
    <ListaProductos />
    <CarritoCompra />
  </main>

  <FacturaCompra v-if="factura.mostrar" />

  <AppFooter
    nombre-tienda="TecnoTienda"
    :anio="anio"
    contacto="ventas@tecnotienda.co · +57 300 000 0000"
  />
</template>
