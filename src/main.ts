import { createSSRApp } from "vue";
import App from "./App.vue";
import pinia from '@/store/index'

import "uno.css";
export function createApp() {
  const app = createSSRApp(App);
  app.use(pinia)
  return {
    app,
    pinia
  };
}
