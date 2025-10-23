<template>
  <view>
    <view :style="{ height: 120 + safeAreaInsets.bottom + 'rpx' }"></view>
    <view class="tabbar-layout bg-white px-30rpx" :style="{ height: 120 + safeAreaInsets.bottom + 'rpx' }">
      <view 
        class="tabbar-item" 
        :class="{ active: item.pagePath === `/${pageUrl}` }" 
        v-for="(item, index) in list"
        :key="index" 
        @tap.stop="clickHandler(index)"
      >
        <i 
          class="iconfont text-42rpx"
          :class="renderIconName(item)" 
          :style="{ color: renderIconColor(item) }"
        ></i>
        <view 
          class="tabbar-text" 
          :style="{ color: renderIconColor(item) }"
        >
          {{ item.text }}
        </view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

// 定义页面实例的接口
interface PageInstance {
  route?: string
}

// 定义窗口信息接口
interface WindowInfo {
  safeAreaInsets?: {
    bottom: number
  }
}

// 安全获取窗口信息
const getWindowInfo = (): WindowInfo => {
  try {
    return uni.getWindowInfo() as unknown as WindowInfo
  } catch (error) {
    console.error('获取窗口信息失败:', error)
    return {}
  }
}

const windowInfo = getWindowInfo()
const safeAreaInsets = windowInfo.safeAreaInsets || { bottom: 0 }

type TabbarInfo = {
  iconPath: string
  selectedIconPath: string
  text: string
  pagePath: string
}

const list: TabbarInfo[] = [
  {
    iconPath: 'icon-tabbar-home1',
    selectedIconPath: 'icon-tabbar-home2',
    text: '首页',
    pagePath: '/pages/home/index',
  },
  {
    iconPath: 'icon-tabbar-tongao1',
    selectedIconPath: 'icon-tabbar-tongao2',
    text: '我的',
    pagePath: '/pages/user/index',
  },
]

const pageUrl = ref<string>('')

// 安全地获取当前页面路由
const updateCurrentPageUrl = (): void => {
  try {
    const pages = getCurrentPages() as unknown as PageInstance[]
    if (Array.isArray(pages) && pages.length > 0) {
      const lastIndex = pages.length - 1
      const currentPage = pages[lastIndex]
      if (currentPage && typeof currentPage.route === 'string') {
        pageUrl.value = currentPage.route
      }
    }
  } catch (error) {
    console.error('获取当前页面路由失败:', error)
    pageUrl.value = ''
  }
}

// 组件挂载时更新页面URL
onMounted(() => {
  updateCurrentPageUrl()
})

const clickHandler = (index: number): void => {
  if (typeof index === 'number' && index >= 0 && index < list.length) {
    const targetItem = list[index]
    if (targetItem && targetItem.pagePath) {
      uni.switchTab({
        url: targetItem.pagePath,
        success: () => {
          // 切换页面后更新当前页面URL
          updateCurrentPageUrl()
        },
        fail: (err) => {
          console.error('切换tab失败:', err)
        }
      })
    }
  }
}

const renderIconName = (item: TabbarInfo | undefined | null): string => {
  if (!item || !item.pagePath || !item.iconPath || !item.selectedIconPath) {
    return ''
  }
  const currentPath = pageUrl.value ? `/${pageUrl.value}` : ''
  return item.pagePath === currentPath ? item.selectedIconPath : item.iconPath
}

const renderIconColor = (item: TabbarInfo | undefined | null): string => {
  if (!item || !item.pagePath) {
    return '#000000'
  }
  const currentPath = pageUrl.value ? `/${pageUrl.value}` : ''
  return item.pagePath === currentPath ? '#D53028FF' : '#000000'
}

onLoad(() => {
  // 解决原生 tabBar 未隐藏导致有2个 tabBar 的问题
  // #ifdef APP-PLUS | H5
  try {
    uni.hideTabBar({
      fail(err) {
        console.log('hideTabBar fail: ', err)
      },
      success(res) {
        console.log('hideTabBar success: ', res)
      },
    })
  } catch (error) {
    console.error('隐藏tabBar失败:', error)
  }
  // #endif
})
</script>

<style scoped lang="scss">
.tabbar-layout {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  border-top: 1rpx solid #ececec;

  .tabbar-item {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex: 1;
    height: 120rpx;

    .tabbar-text {
      margin-top: 4rpx;
      font-size: 24rpx;
      color: #000000;
      transition: color 0.3s ease;
    }

    &.active {
      .tabbar-text {
        color: #D53028FF;
      }
    }
  }
}
</style>
