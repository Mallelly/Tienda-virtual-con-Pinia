<script setup>
// Componente solo de presentación: únicamente props, sin store.
defineProps({
  nombreTienda: { type: String, required: true },
  anio: { type: Number, required: true },
  contacto: { type: String, default: "" },
})
</script>

<template>
  <footer class="footer">
    <div class="contenedor">
      <p>© {{ anio }} {{ nombreTienda }}. Todos los derechos reservados.</p>
      <p v-if="contacto">{{ contacto }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer { background: #0f172a; color: #cbd5e1; text-align: center; padding: 1.2rem 0; margin-top: 2rem; font-size: 0.9rem; }
.footer p { margin: 0.2rem 0; }
</style>
