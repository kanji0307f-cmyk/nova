import {createApp} from "vue";
import {createPinia} from "pinia";
import {RouterView} from "vue-router";
import {router} from "./router/index.js";

// RouterView показывает компонент текущего маршрута внутри #app.
const app = createApp(RouterView);
app.use(createPinia());
app.use(router);
app.mount("#app");
