import { createApp } from "vue"
import { createPinia } from "pinia"
import App from "./App.vue"
import "./assets/main.css"

// Pinia se registra UNA sola vez como plugin de la aplicación.
// A partir de aquí, cualquier componente puede usar los stores.
const app = createApp(App)
app.use(createPinia())
app.mount("#app")
