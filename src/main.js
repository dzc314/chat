import { createApp } from "vue";
import App from "./App.vue";
import ElementPlus from "element-plus";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import ElementPlusX from "vue-element-plus-x";
import router from "./router/index.js";
import store from "./store";
import "element-plus/dist/index.css";
// import "highlight.js/styles/github.css";
import "prismjs/themes/prism.css";
// import i18n from './i18n'

const app = createApp(App)
// app.use(i18n)
app.use(ElementPlus);
app.use(ElementPlusX);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}
app.use(router);
app.use(store);
app.mount("#app");
