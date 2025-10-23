<template>
  <view class=" h-full">
    <h-navbar title="我的"></h-navbar>
    <view>{{ userStore.total }}</view>
    <wd-button>主要按钮</wd-button>
    <wd-button type="success">成功按钮</wd-button>
    <wd-button type="info">信息按钮</wd-button>
    <wd-button type="warning">警告按钮</wd-button>
    <wd-button type="error">危险按钮</wd-button>
    <wd-icon name="add-circle" />
    <wd-tabs v-model="tab">
      <block v-for="item in 4" :key="item">
        <wd-tab :title="`标签${item}`">
          <view class="content">内容{{ item }}</view>
        </wd-tab>
      </block>
    </wd-tabs>
    <wd-toast></wd-toast>
  </view>
  <h-tabbar></h-tabbar>
</template>


<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/store'
const userStore = useUserStore()
const title = ref('Hello')
const tab = ref<number>(0)
const tabbar = ref(1)

function handleChange({ value }: { value: string }) {
  console.log("Va", value);

  uni.switchTab({
    url: '/pages/home/index'
  })
}
</script>

<style></style>
