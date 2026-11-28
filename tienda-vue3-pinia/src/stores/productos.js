import { defineStore } from "pinia"
import { ref, computed } from "vue"

// Store del catálogo. Usa la sintaxis "setup store":
//   ref()      → state
//   computed() → getters
//   function   → actions
export const useProductosStore = defineStore("productos", () => {
  const productos = ref([
    { id: 1, imagen: "/img/portatil.svg", descripcion: "Portátil 14\" Ryzen 5, 16 GB RAM", valor: 2899000, descuento: 15 },
    { id: 2, imagen: "/img/audifonos.svg", descripcion: "Audífonos Bluetooth con cancelación de ruido", valor: 349000, descuento: 20 },
    { id: 3, imagen: "/img/celular.svg", descripcion: "Smartphone 128 GB, cámara de 50 MP", valor: 1299000, descuento: 10 },
    { id: 4, imagen: "/img/teclado.svg", descripcion: "Teclado mecánico inalámbrico RGB", valor: 259000, descuento: 0 },
    { id: 5, imagen: "/img/mouse.svg", descripcion: "Mouse ergonómico inalámbrico", valor: 89000, descuento: 25 },
    { id: 6, imagen: "/img/monitor.svg", descripcion: "Monitor 24\" Full HD 75 Hz", valor: 649000, descuento: 0 },
    { id: 7, imagen: "/img/tablet.svg", descripcion: "Tablet 10\" 64 GB con funda", valor: 799000, descuento: 12 },
    { id: 8, imagen: "/img/camara.svg", descripcion: "Cámara web Full HD con micrófono", valor: 159000, descuento: 30 },
    { id: 9, imagen: "/img/ssd.svg", descripcion: "Disco SSD NVMe 1 TB", valor: 329000, descuento: 0 },
    { id: 10, imagen: "/img/parlante.svg", descripcion: "Parlante portátil resistente al agua", valor: 199000, descuento: 18 },
  ])

  const enOferta = computed(() => productos.value.filter((p) => p.descuento > 0))

  return { productos, enOferta }
})
