<template>
  <view class="page-container">
    <!-- ==================== 第一层: 沉浸式蓝色头部 ==================== -->
    <view class="header-blue-area">
      <view class="header-content">
        <!-- 位置选择器 + 通知 -->
        <view class="header-top">
          <view class="location-wrapper" @click="handleLocation">
            <text class="location-icon">📍</text>
            <text class="location-text">西南大学</text>
            <text style="font-size:20px;color:#FFFFFF">▼</text>
          </view>
          <view class="notification-btn" @click="handleNotification">
            <text style="font-size:24px;color:#FFFFFF">🔔</text>
          </view>
        </view>
        
        <!-- 搜索框 -->
        <view class="search-wrapper" @click="handleSearch">
          <view class="search-icon">
            <text style="font-size:20px;color:#909399">🔍</text>
          </view>
          <text class="search-placeholder">搜索服务: 取快递 / 二手书 / 打印</text>
        </view>
      </view>
    </view>

    <!-- ==================== 第二层: 营销 Banner (悬浮卡片1) ==================== -->
    <view class="banner-card">
      <view class="banner-content">
        <view class="banner-text-section">
          <text class="banner-title">新学期，新起点</text>
          <text class="banner-subtitle">哈哈龙跑腿，你的校园生活助手</text>
          <view class="banner-btn" @click="handleQuickOrder">
            <text>立即下单</text>
          </view>
        </view>
        <!-- 插画区域 -->
        <view class="banner-illustration">
          <view class="illustration-circle"></view>
          <text class="illustration-emoji">🛵</text>
        </view>
      </view>
    </view>

    <!-- ==================== 第三层: 核心金刚区 (悬浮卡片2) ==================== -->
    <view class="grid-card">
      <!-- 大卡片区：帮我送 + 帮我取 -->
      <view class="big-cards-row">
        <view class="big-card delivery-card" @click="handleServiceClick('takeout')">
          <view class="big-card-content">
            <text class="big-card-title">帮我送</text>
            <text class="big-card-desc">同校快送 省时省力</text>
          </view>
          <view class="big-card-icon delivery-icon">
            <text>📦</text>
          </view>
        </view>
        <view class="big-card pickup-card" @click="handleServiceClick('express')">
          <view class="big-card-content">
            <text class="big-card-title">帮我取</text>
            <text class="big-card-desc">快递外卖 轻松到手</text>
          </view>
          <view class="big-card-icon pickup-icon">
            <text>🍟</text>
          </view>
        </view>
      </view>

      <!-- 6个服务入口网格 -->
      <view class="service-grid">
        <view 
          v-for="(item, index) in serviceList" 
          :key="index"
          class="grid-item"
          @click="handleServiceClick(item.route)"
        >
          <view class="grid-icon-box" :style="{ backgroundColor: item.iconBg }">
            <text class="grid-icon">{{ item.icon }}</text>
          </view>
          <text class="grid-name">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <!-- ==================== 第四层: 猜你喜欢 (瀑布流) ==================== -->
    <view class="recommend-section">
      <view class="recommend-header">
        <text class="recommend-heart">❤️</text>
        <text class="recommend-title">猜你喜欢</text>
      </view>
      
      <view class="recommend-grid">
        <view 
          v-for="(item, index) in recommendList" 
          :key="index"
          class="recommend-card"
          @click="handleRecommendClick(item)"
        >
          <view class="recommend-image">
            <text class="image-placeholder">{{ item.imageText }}</text>
          </view>
          <view class="recommend-info">
            <text class="recommend-name">{{ item.name }}</text>
            <view class="recommend-meta">
              <text class="recommend-price">¥{{ item.price.toFixed(2) }}</text>
              <text class="recommend-time">{{ item.time }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- ==================== 底部安全区域 ==================== -->
    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// ==================== 6个服务入口 (按需求文档214-221的颜色配置) ====================
const serviceList = ref([
  // Row 1:
  { 
    name: '快递代取', 
    icon: '📦', 
    iconBg: '#F2E6FF', 
    iconColor: '#9C27B0',
    route: 'express' 
  },
  { 
    name: '代拿外卖', 
    icon: '🛵', 
    iconBg: '#E6F7FF', 
    iconColor: '#4080FF',
    route: 'takeout' 
  },
  { 
    name: '万能代办', 
    icon: '💼', 
    iconBg: '#FFE6F0', 
    iconColor: '#FF4D94',
    route: 'errands' 
  },
  { 
    name: '接单大厅', 
    icon: '🧾', 
    iconBg: '#FFE6E6', 
    iconColor: '#FF4D4F',
    route: 'hall' 
  },
  // Row 2:
  { 
    name: '二手市场', 
    icon: '🛍️', 
    iconBg: '#FFF0E6', 
    iconColor: '#FF8D1A',
    route: 'market' 
  },
  { 
    name: '管理员测试', 
    icon: '💬', 
    iconBg: '#FFFBE6', 
    iconColor: '#FAAD14',
    route: 'admin' 
  }
])

// ==================== 猜你喜欢数据 ====================
const recommendList = ref([
  {
    id: 1,
    name: '毕业出闲置 护眼台灯',
    price: 15.00,
    time: '刚刚发布',
    imageText: '[Image: 闲置台灯]',
    type: 'secondhand'
  },
  {
    id: 2,
    name: '肖秀荣考研精讲全套',
    price: 35.00,
    time: '5分钟前',
    imageText: '[Image: 考研资料]',
    type: 'secondhand'
  },
  {
    id: 3,
    name: 'macOS 闲置键盘',
    price: 88.00,
    time: '10分钟前',
    imageText: '[Image: 键盘]',
    type: 'secondhand'
  },
  {
    id: 4,
    name: '高等数学教材',
    price: 20.00,
    time: '30分钟前',
    imageText: '[Image: 教材]',
    type: 'secondhand'
  }
])

// ==================== 交互处理函数 ====================

// 位置点击
const handleLocation = () => {
  uni.showToast({
    title: '当前：牡丹江师范学院',
    icon: 'none'
  })
}

// 通知点击
const handleNotification = () => {
  uni.showToast({
    title: '暂无新通知',
    icon: 'none'
  })
}

// 搜索点击
const handleSearch = () => {
  uni.showToast({
    title: '搜索功能开发中',
    icon: 'none'
  })
}

// 立即下单 - 修改为显示"开发中"
const handleQuickOrder = () => {
  uni.showToast({
    title: '开发中，敬请期待',
    icon: 'none',
    duration: 2000
  })
}

// 服务入口点击 - "立即下单"、"帮我送"、"帮我取"大按钮显示"开发中"，6个功能入口可正常跳转
const handleServiceClick = (route) => {
  // 路由映射表 - 6个功能入口可正常跳转
  const routeMap = {
    express: '/pages/order/express/express',    // 快递代取
    takeout: '/pages/order/takeout/takeout',  // 代拿外卖
    errands: '/pages/order/errands/errands',  // 万能代办
    hall: '/pages/order/hall/hall',            // 接单大厅
    market: '/pages/market/market'             // 二手市场
  }

  const targetUrl = routeMap[route]
  if (targetUrl) {
    uni.navigateTo({ url: targetUrl })
  } else if (route === 'admin') {
    uni.showToast({
      title: '管理员测试功能',
      icon: 'none'
    })
  } else {
    uni.showToast({
      title: `${route}功能开发中`,
      icon: 'none'
    })
  }
}

// 推荐商品点击
const handleRecommendClick = (item) => {
  uni.navigateTo({
    url: `/pages/market/market?id=${item.id}`
  })
}
</script>

<style lang="scss" scoped>
/* ==================== 页面容器 ==================== */
.page-container {
  min-height: 100vh;
  background-color: #F5F6F8;
  padding-bottom: env(safe-area-inset-bottom);
}

/* ==================== 第一层: 沉浸式蓝色头部 ==================== */
.header-blue-area {
  background: linear-gradient(180deg, #4080FF 0%, #5A9AFF 100%);
  padding: 160rpx 30rpx 0;
  border-bottom-left-radius: 40rpx;
  border-bottom-right-radius: 40rpx;
  position: relative;
  z-index: 0;
}

.header-content {
  padding-bottom: 30rpx;
}

/* 头部顶部：位置 + 通知 */
.header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30rpx;
}

.location-wrapper {
  display: flex;
  align-items: center;
  padding: 10rpx 0;
}

.location-icon {
  font-size: 28rpx;
  margin-right: 8rpx;
}

.location-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #FFFFFF;
  margin-right: 8rpx;
}

.notification-btn {
  width: 72rpx;
  height: 72rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 搜索框 */
.search-wrapper {
  display: flex;
  align-items: center;
  background-color: #FFFFFF;
  border-radius: 100rpx;
  padding: 24rpx 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
}

.search-icon {
  margin-right: 16rpx;
}

.search-placeholder {
  font-size: 28rpx;
  color: #909399;
  flex: 1;
}

/* ==================== 第二层: 营销 Banner (悬浮卡片) ==================== */
.banner-card {
  background-color: #FFFFFF;
  /* 修改：移除负margin，让Banner和搜索区分开 */
  margin: 30rpx 30rpx 30rpx;
  border-radius: 24rpx;
  padding: 30rpx;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
  position: relative;
  z-index: 1;
}

.banner-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.banner-text-section {
  flex: 1;
}

.banner-title {
  font-size: 34rpx;
  font-weight: 700;
  color: #303133;
  display: block;
  margin-bottom: 12rpx;
}

.banner-subtitle {
  font-size: 24rpx;
  color: #909399;
  display: block;
  margin-bottom: 24rpx;
}

.banner-btn {
  display: inline-flex;
  align-items: center;
  background: linear-gradient(135deg, #4080FF 0%, #66A6FF 100%);
  padding: 16rpx 32rpx;
  border-radius: 100rpx;
}

.banner-btn text {
  font-size: 26rpx;
  color: #FFFFFF;
  font-weight: 500;
}

/* Banner插画 */
.banner-illustration {
  position: relative;
  width: 200rpx;
  height: 160rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.illustration-circle {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 120rpx;
  height: 120rpx;
  background-color: #E6F1FF;
  border-radius: 50%;
  opacity: 0.6;
  transform: translateX(40rpx) translateY(40rpx);
}

.illustration-emoji {
  position: absolute;
  right: 20rpx;
  top: 10rpx;
  font-size: 100rpx;
  transform: rotate(12deg);
}

/* ==================== 第三层: 金刚区卡片 ==================== */
.grid-card {
  background-color: #FFFFFF;
  margin: 0 30rpx 30rpx;
  border-radius: 24rpx;
  padding: 30rpx 0;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
}

/* 大卡片行 */
.big-cards-row {
  display: flex;
  gap: 20rpx;
  padding: 0 20rpx 30rpx;
  border-bottom: 1rpx solid #F5F6F8;
  margin-bottom: 20rpx;
}

.big-card {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx;
  border-radius: 20rpx;
  transition: all 0.2s ease;
}

.big-card:active {
  transform: scale(0.96);
}

.delivery-card {
  background: linear-gradient(135deg, #E6F7FF 0%, #D0E3FF 100%);
}

.pickup-card {
  background: linear-gradient(135deg, #FFF7E6 0%, #FFE4B5 100%);
}

.big-card-content {
  display: flex;
  flex-direction: column;
}

.big-card-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #303133;
  margin-bottom: 8rpx;
}

.big-card-desc {
  font-size: 22rpx;
  color: #909399;
}

.big-card-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 44rpx;
}

.delivery-icon {
  background-color: rgba(64, 128, 255, 0.1);
}

.pickup-icon {
  background-color: rgba(255, 141, 26, 0.1);
}

/* 6个服务入口网格 */
.service-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx;
  padding: 0 20rpx;
}

.grid-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx 0;
  transition: all 0.2s ease;
}

.grid-item:active {
  transform: scale(0.95);
}

.grid-icon-box {
  width: 96rpx;
  height: 96rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.grid-icon {
  font-size: 48rpx;
}

.grid-name {
  font-size: 24rpx;
  color: #606266;
  font-weight: 500;
}

/* ==================== 第四层: 猜你喜欢 ==================== */
.recommend-section {
  padding: 0 30rpx 30rpx;
}

.recommend-header {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
}

.recommend-heart {
  font-size: 32rpx;
  margin-right: 12rpx;
}

.recommend-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #303133;
}

.recommend-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.recommend-card {
  background-color: #FFFFFF;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  transition: all 0.2s ease;
}

.recommend-card:active {
  transform: scale(0.98);
}

.recommend-image {
  height: 240rpx;
  background-color: #F5F6F8;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-placeholder {
  font-size: 24rpx;
  color: #C0C4CC;
}

.recommend-info {
  padding: 20rpx;
}

.recommend-name {
  font-size: 28rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 12rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.recommend-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.recommend-price {
  font-size: 28rpx;
  font-weight: 700;
  color: #FF4D4F;
}

.recommend-time {
  font-size: 22rpx;
  color: #909399;
}

/* ==================== 底部安全区域 ==================== */
.safe-bottom {
  height: env(safe-area-inset-bottom);
}
</style>
