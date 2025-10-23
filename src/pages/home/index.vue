<template>
  <view class=" h-full">
    <h-navbar title="主页"></h-navbar>
    <view class=" text-100rpx">{{ userStore.total }}</view>
    <wd-button @click="userStore.addTotal">增加</wd-button>
    <h-tabbar></h-tabbar>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const title = ref('Hello')
const tab = ref<number>(0)
const tabbar = ref(1)
import { useUserStore } from '@/store'
const userStore = useUserStore()

function handleChange({ value }: { value: string }) {
  console.log("Va", value);

  uni.switchTab({
    url: '/pages/index/index'
  })
}
</script>

<style></style>
