import { createPinia } from 'pinia'
import { createUnistorage } from 'pinia-plugin-unistorage'

const store = createPinia()

// 持久
store.use(createUnistorage())
export default store

export * from './modules/userStore'