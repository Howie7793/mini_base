<script lang="ts" setup>
const props = withDefaults(
  defineProps<{
    title?: string
    leftArrow?: boolean
    safeAreaInsetTop?: boolean
    // customBack?: () => void
    showBack?: boolean
    bgColor?: string
    url?: string
  }>(),
  {
    title: '',
    leftArrow: true,
    safeAreaInsetTop: true,
    // customBack: null,
    showBack: true,
    bgColor: 'transparent',
    url: '',
  },
)

const goToBack = (url: string) => {
  const pageList = getCurrentPages()
  if (pageList.length < 2) {
    uni.reLaunch({ url: `/pages/${url}/index` })
  } else {
    uni.navigateBack()
  }
}

function handleClickLeft() {
  if (props.url) {
    goToBack(props.url)
  } else {
    uni.navigateBack()
  }
}
</script>

<template>
  <view>
    <!-- <view :style="{ height: safeAreaInsets?.top + 'px' }"></view> -->
    <!-- <view style="height: 44px">t</view> -->
    <!-- <sar-navbar
      :title="title"
      status-bar
      :show-back="showBack"
      @back="handleClickLeft"
      fixed
      :root-style="`
        --sar-navbar-bg: ${bgColor};
        --sar-navbar-item-color: #000;
        --sar-navbar-title-color: #000;
        `"
    /> -->

    <wd-navbar :title="title"></wd-navbar>
  </view>
</template>
