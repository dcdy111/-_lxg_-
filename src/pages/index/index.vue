<template>
  <view class="page-container">
    <!-- 顶部区域：蓝色渐变背景 + 3D插画效果 -->
    <view class="header-bg">
      <!-- 3D插画容器 -->
      <view class="illustration-container">
        <!-- 主标题 -->
        <text class="main-title">Join us!</text>
        <!-- 装饰性3D元素 -->
        <view class="illustration-elements">
          <view class="element elem-1">
            <text class="elem-icon">🚀</text>
          </view>
          <view class="element elem-2">
            <text class="elem-icon">⭐</text>
          </view>
          <view class="element elem-3">
            <text class="elem-icon">💫</text>
          </view>
          <view class="element elem-4">
            <text class="elem-icon">🎯</text>
          </view>
          <!-- 中央人物剪影 -->
          <view class="character-silhouette">
            <view class="character-body"></view>
            <view class="character-head"></view>
          </view>
        </view>
        <!-- 底部波浪装饰 -->
        <view class="wave-decoration">
          <svg viewBox="0 0 1440 60" class="wave-svg">
            <path fill="#FFFFFF" d="M0,30 Q360,60 720,30 T1440,30 L1440,60 L0,60 Z"/>
          </svg>
        </view>
      </view>
    </view>
    
    <!-- 搜索栏：悬浮于背景之上 -->
    <view class="search-container">
      <view class="search-bar" @click="handleSearch">
        <view class="location">
          <text class="location-icon">📍</text>
          <text class="location-text">西南大学</text>
          <text class="location-arrow">▼</text>
        </view>
        <view class="search-input">
          <text class="search-icon">🔍</text>
          <text class="placeholder">请输入搜索关键词</text>
        </view>
      </view>
    </view>
    
    <!-- 功能矩阵：双列布局 -->
    <view class="service-grid">
      <view 
        v-for="(item, index) in serviceList" 
        :key="index"
        class="service-card"
        :class="{ 'hot-card': item.hot }"
        @click="handleServiceClick(item)"
      >
        <!-- 热门标签 -->
        <view v-if="item.hot" class="hot-tag">🔥热门</view>
        
        <!-- 卡片内容 -->
        <view class="card-content">
          <view class="card-text">
            <text class="card-title">{{ item.name }}</text>
            <text class="card-subtitle">{{ item.subtitle }}</text>
          </view>
          <view class="card-icon">
            <text class="service-emoji">{{ item.icon }}</text>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 底部安全区域 -->
    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { homeServices } from '@/utils/designSystem.js'

// 服务列表数据 - 所有route对应页面都已注册
const serviceList = ref([
  { id: 1, name: '表白墙', subtitle: '说出你的心里话', icon: '❤️', route: 'confession' },
  { id: 2, name: '跑腿', subtitle: '课余时间有收益', icon: '🛵', route: 'order', hot: true },
  { id: 3, name: '吃瓜', subtitle: '新鲜事在这里', icon: '🍉', route: 'gossip' },
  { id: 4, name: '证件照', subtitle: '最美证件照', icon: '📷', route: 'photo' },
  { id: 5, name: '二手市场', subtitle: '闲置物品交易', icon: '🛍️', route: 'market' },
  { id: 6, name: '课程表', subtitle: '每日课程提醒', icon: '📅', route: 'schedule' },
  { id: 7, name: '购物清单', subtitle: '购物不迷路', icon: '🛒', route: 'shopping' },
  { id: 8, name: '彩色打印', subtitle: '打印资料神器', icon: '🖨️', route: 'print' },
  { id: 9, name: '热门活动', subtitle: '精彩活动不错过', icon: '🔥', route: 'hot' },
  { id: 10, name: '服务中心', subtitle: '更多服务', icon: '🎯', route: 'service' },
  { id: 11, name: '官方服务', subtitle: '官方一手信息', icon: '🏢', route: 'official' },
  { id: 12, name: '我的收藏', subtitle: '收藏的商品', icon: '⭐', route: 'favorite' }
])

// 搜索点击
const handleSearch = () => {
  uni.showToast({
    title: '搜索功能开发中',
    icon: 'none'
  })
}

// 服务卡片点击
const handleServiceClick = (item) => {
  // 路由映射表
  const routeMap = {
    order: '/pages/order/order',        // 订单/跑腿（Tab）
    market: '/pages/market/market',     // 二手市场
    photo: '/pages/photo/photo',        // 证件照
    schedule: '/pages/schedule/schedule', // 课程表
    shopping: '/pages/shopping/shopping', // 购物清单
    print: '/pages/print/print',        // 彩色打印
    hot: '/pages/hot/hot',              // 热门活动
    service: '/pages/service/service',  // 服务中心
    official: '/pages/official/official', // 官方服务
    favorite: '/pages/favorite/favorite', // 我的收藏
    withdraw: '/pages/withdraw/withdraw', // 提现
    address: '/pages/address/address',  // 地址管理
    feedback: '/pages/feedback/feedback', // 意见反馈
    guide: '/pages/guide/guide'         // 新手指南
  }

  const targetUrl = routeMap[item.route]
  if (targetUrl) {
    if (item.route === 'order') {
      uni.switchTab({ url: targetUrl })
    } else {
      uni.navigateTo({ url: targetUrl })
    }
  } else {
    uni.showToast({
      title: `${item.name}功能开发中`,
      icon: 'none'
    })
  }
}
</script>

<style lang="scss" scoped>
/* 页面容器 */
.page-container {
  min-height: 100vh;
  background-color: #F5F6F8;
}

/* 顶部区域：蓝色渐变背景 + 3D插画效果 */
.header-bg {
  height: 400rpx;
  background: linear-gradient(135deg, #66A6FF 0%, #5B8DEF 25%, #4080FF 50%, #3668D6 75%, #2D51AD 100%);
  position: relative;
  overflow: hidden;
}

/* 插画容器 */
.illustration-container {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.main-title {
  font-size: 72rpx;
  font-weight: 800;
  color: #FFFFFF;
  text-shadow: 
    0 4rpx 8rpx rgba(0, 0, 0, 0.15),
    0 8rpx 16rpx rgba(0, 0, 0, 0.1),
    0 16rpx 32rpx rgba(64, 128, 255, 0.3);
  position: absolute;
  top: 80rpx;
  left: 40rpx;
  letter-spacing: 4rpx;
}

/* 装饰性3D元素 */
.illustration-elements {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 200rpx;
}

.element {
  position: absolute;
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 
    0 8rpx 16rpx rgba(0, 0, 0, 0.15),
    0 4rpx 8rpx rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10rpx);
}

.elem-1 {
  bottom: 100rpx;
  left: 60rpx;
  background: linear-gradient(135deg, #FFE58F 0%, #FFC53D 100%);
  animation: float 3s ease-in-out infinite;
}

.elem-2 {
  bottom: 120rpx;
  left: 180rpx;
  background: linear-gradient(135deg, #B7EB8F 0%, #73D13D 100%);
  animation: float 3s ease-in-out infinite 0.5s;
}

.elem-3 {
  bottom: 140rpx;
  right: 80rpx;
  background: linear-gradient(135deg, #91D5FF 0%, #40A9FF 100%);
  animation: float 3s ease-in-out infinite 1s;
}

.elem-4 {
  bottom: 80rpx;
  right: 200rpx;
  background: linear-gradient(135deg, #FFADD2 0%, #EB2F96 100%);
  animation: float 3s ease-in-out infinite 1.5s;
}

.elem-icon {
  font-size: 40rpx;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12rpx);
  }
}

/* 人物剪影效果 */
.character-silhouette {
  position: absolute;
  bottom: 0;
  right: 40rpx;
  width: 200rpx;
  height: 180rpx;
}

.character-body {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 120rpx;
  height: 140rpx;
  background: linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 100%);
  border-radius: 60rpx 60rpx 0 0;
  box-shadow: 
    0 -8rpx 32rpx rgba(255, 255, 255, 0.2),
    inset 0 2rpx 4rpx rgba(255, 255, 255, 0.3);
}

.character-head {
  position: absolute;
  bottom: 130rpx;
  right: 30rpx;
  width: 70rpx;
  height: 70rpx;
  background: linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.15) 100%);
  border-radius: 50%;
  box-shadow: 
    0 4rpx 16rpx rgba(255, 255, 255, 0.2),
    inset 0 2rpx 4rpx rgba(255, 255, 255, 0.3);
}

/* 底部波浪装饰 */
.wave-decoration {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60rpx;
}

.wave-svg {
  width: 100%;
  height: 100%;
}

/* 搜索栏：悬浮于背景之上 */
.search-container {
  position: relative;
  margin-top: -100rpx;
  padding: 0 30rpx;
  z-index: 10;
}

.search-bar {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.location {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.location-icon {
  font-size: 28rpx;
  margin-right: 4rpx;
}

.location-text {
  font-size: 28rpx;
  color: #4080FF;
  font-weight: 500;
  margin: 0 8rpx;
}

.location-arrow {
  font-size: 20rpx;
  color: #4080FF;
  margin-left: 4rpx;
}

.search-input {
  display: flex;
  align-items: center;
  background-color: #F5F6F8;
  border-radius: 36rpx;
  padding: 16rpx 24rpx;
}

.search-icon {
  font-size: 28rpx;
}

.placeholder {
  font-size: 26rpx;
  color: #909399;
  margin-left: 12rpx;
}

/* 服务矩阵：双列布局 */
.service-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
  padding: 30rpx;
  margin-top: 20rpx;
}

.service-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  position: relative;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.03);
  transition: all 0.2s ease;
}

.service-card:active {
  transform: scale(0.98);
}

.hot-card {
  background: linear-gradient(135deg, #FFF7E6 0%, #FFFFFF 100%);
  border: 2rpx solid #FF8D1A;
}

.hot-tag {
  position: absolute;
  top: 16rpx;
  right: 16rpx;
  background-color: #FF8D1A;
  color: #FFFFFF;
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 16rpx;
  font-weight: 500;
}

.card-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 140rpx;
}

.card-text {
  display: flex;
  flex-direction: column;
}

.card-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8rpx;
}

.card-subtitle {
  font-size: 22rpx;
  color: #909399;
}

.card-icon {
  align-self: flex-end;
}

.service-emoji {
  font-size: 64rpx;
}

/* 安全底部 */
.safe-bottom {
  height: env(safe-area-inset-bottom);
}
</style>
