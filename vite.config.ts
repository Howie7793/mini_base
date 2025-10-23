import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";
import Unocss from "unocss/vite";
import { presetAttributify, presetIcons } from "unocss";
import { presetWind3 } from "@unocss/preset-wind3";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    uni(),
    Unocss({
      presets: [
        presetWind3(),
        presetAttributify(),
        presetIcons(),
      ],
    }),
  ],
});
