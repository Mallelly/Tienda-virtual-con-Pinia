# TecnoTienda · Vue 3 + Pinia

Tienda virtual (catálogo, carrito y factura) para la clase de **Fundamentos de programación**.
Es la versión con **Pinia** de la actividad "Tienda virtual por componentes", que originalmente
se resolvía con props y emits.

## Integrantes
- _Nombre 1_
- _Nombre 2_

## Instalación y ejecución
```bash
npm install
npm run dev      # abre http://localhost:5173
npm run build    # genera la carpeta dist/
```

## Estructura
```
src/
├── main.js                  ← crea la app y registra Pinia
├── App.vue                  ← solo compone la pantalla (sin estado)
├── stores/
│   ├── productos.js         ← catálogo
│   ├── carrito.js           ← items, totales y acciones del carrito
│   └── factura.js           ← consecutivo, fecha, IVA y total a pagar
├── components/
│   ├── AppHeader.vue
│   ├── ListaProductos.vue
│   ├── ProductoCard.vue
│   ├── CarritoCompra.vue
│   ├── FacturaCompra.vue
│   └── AppFooter.vue
└── utils/precios.js         ← formato COP, descuento e IVA
```

## ¿Qué cambia respecto a props/emits?

| Versión props/emits | Versión Pinia |
| --- | --- |
| Estado en `App.vue` | Estado en stores (`productos`, `carrito`, `factura`) |
| `ProductoCard` emite → `ListaProductos` reenvía → `App` actualiza | `ProductoCard` llama `carrito.agregar(producto)` |
| `CarritoCompra` emite `incrementar`, `decrementar`, `eliminar`... | Llama directamente a las actions del store |
| Header recibe `cantidadItems` por prop | Header lee `carrito.cantidadTotal` |
| Totales con `computed` en `App.vue` | Getters (`computed`) dentro del store |

Se mantienen las **props** para datos de presentación (`producto` en la tarjeta,
`nombreTienda`, `anio`, `contacto`), porque Pinia sustituye la *comunicación de estado compartido*,
no las props.

## Reglas de negocio
- Valor con descuento = `valor × (1 − descuento / 100)`, redondeado.
- Si el producto ya está en el carrito, se incrementa la cantidad.
- La cantidad mínima en el carrito es 1 (para quitar un producto se usa 🗑).
- IVA del 19 % aplicado sobre el total con descuento (constante `TASA_IVA` en `utils/precios.js`).
- Valores en COP con `Intl.NumberFormat("es-CO")`.

## Ejercicios propuestos
1. Guardar el carrito en `localStorage` con `watch` dentro del store (o con `pinia-plugin-persistedstate`).
2. Agregar un getter `productosEnOferta` en la vista (filtro "Solo ofertas").
3. Agregar un campo de búsqueda con un getter que filtre `productos` por descripción.
4. Agregar un cupón de descuento adicional en el store `carrito`.
5. Escribir pruebas del store con `@pinia/testing` y Vitest.
