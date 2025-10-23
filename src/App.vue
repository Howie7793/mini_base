<script setup lang="ts">
import { onLaunch, onShow, onHide } from "@dcloudio/uni-app";
onLaunch(() => {
  console.log("App Launch");
});
onShow(() => {
  console.log("App Show");
});
onHide(() => {
  console.log("App Hide");
});


</script>

<template>
  <view class="container flex flex-col items-center justify-center min-h-screen bg-gray-50">
    <view class="card w-3/4 bg-white p-6 rounded-lg shadow-md">
      <text class="text-2xl font-bold text-primary mb-4">UnoCSS 已成功集成</text>
      <view class="flex items-center gap-2 mb-4">
        <text class="text-lg">这是一个测试示例：</text>
        <view class="w-4 h-4 rounded-full bg-secondary"></view>
      </view>
      <text class="text-gray-600 mb-6">
        您可以使用UnoCSS的类来快速构建界面，无需编写传统的CSS代码。
      </text>
      <view class="flex gap-2">
        <button class="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90 transition">
          主要按钮
        </button>
        <button class="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition">
          次要按钮
        </button>
      </view>
    </view>
  </view>
</template>

<style></style>
