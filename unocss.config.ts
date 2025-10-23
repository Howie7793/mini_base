import { defineConfig, presetAttributify, presetIcons } from 'unocss'
import { presetWind3 } from '@unocss/preset-wind3'

export default defineConfig({
  presets: [
    presetWind3(),
    presetAttributify(),
    presetIcons(),
  ],
  // 可以在这里添加自定义配置，如主题色、自定义规则等
  theme: {
    colors: {
      primary: '#1890ff',
      secondary: '#52c41a',
      accent: '#722ed1',
      success: '#52c41a',
      warning: '#faad14',
      error: '#f5222d',
      info: '#1890ff',
    },
  },
})