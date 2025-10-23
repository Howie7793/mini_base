import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore(
  'user',
  () => {
    const someState = ref('hello pinia')
    const total = ref(0)
    const addTotal = () => {
      total.value++
    }
    return { someState, total, addTotal }
  },
  {
    persist: true,
  },
)