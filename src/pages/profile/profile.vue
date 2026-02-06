<template>
  <view class="page-container">
    <!-- 头部区域：渐变背景 + 用户信息 -->
    <view class="header-section">
      <!-- 背景装饰 -->
      <view class="header-bg-decoration">
        <view class="bg-gradient"></view>
        <view class="bg-pattern"></view>
      </view>
      
      <!-- 用户信息卡片 -->
      <view class="user-card">
        <view class="avatar-wrapper">
          <view class="avatar-container">
            <!-- 使用原生 view + image 替代 u-avatar -->
            <view class="avatar-native">
              <image 
                v-if="userInfo.avatar" 
                :src="userInfo.avatar" 
                class="avatar-image"
                mode="aspectFill"
              ></image>
              <text v-else class="avatar-emoji">👤</text>
            </view>
          </view>
        </view>
        
        <view class="user-info">
          <view class="user-name-row">
            <text class="user-name">{{ userInfo.name }}</text>
            <view class="level-badge">
              <text class="level-text">A</text>
            </view>
            <!-- 编辑图标 - 只有点击这里才跳转 -->
            <view class="edit-icon" @click="handleEdit">
              <text style="font-size:28px;color:#4080FF">📝</text>
            </view>
          </view>
          <text class="user-id">ID: {{ userInfo.id }}</text>
          <view class="signature-row">
            <text class="user-signature">{{ userInfo.signature }}</text>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 成为接单员 Banner -->
    <view class="runner-banner" @click="handleApplyRunner">
      <view class="banner-bg">
        <view class="banner-decoration decoration-1"></view>
        <view class="banner-decoration decoration-2"></view>
        <view class="banner-decoration decoration-3"></view>
      </view>
      <view class="banner-content">
        <view class="banner-text-section">
          <text class="banner-title">课余时间也有收益!</text>
          <text class="banner-subtitle">成为接单员，开启赚钱之旅</text>
        </view>
        <view class="banner-btn-section">
          <view class="apply-btn">
            <text>立即申请</text>
            <text style="font-size:24px;color:#4080FF">→</text>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 常用功能宫格 -->
    <view class="function-section">
      <view class="section-title-row">
        <text class="section-title">常用功能</text>
      </view>
      
      <view class="function-grid">
        <view 
          v-for="(item, index) in functionList" 
          :key="index"
          class="function-item"
          @click="handleFunctionClick(item)"
        >
          <view class="function-icon-wrapper">
            <view class="function-icon-bg" :style="{ background: item.iconBg }">
              <text class="function-emoji">{{ item.icon }}</text>
            </view>
          </view>
          <text class="function-name">{{ item.name }}</text>
        </view>
      </view>
    </view>
    
    <!-- 列表菜单 -->
    <view class="menu-section">
      <view class="menu-card">
        <view 
          v-for="(item, index) in menuList" 
          :key="index"
          class="menu-item"
          @click="handleMenuClick(item)"
        >
          <view class="menu-left">
            <view class="menu-icon-bg" :style="{ background: item.iconBg }">
              <text class="menu-emoji">{{ item.icon }}</text>
            </view>
            <text class="menu-name">{{ item.name }}</text>
          </view>
          <view class="menu-right">
            <text v-if="item.desc" class="menu-desc">{{ item.desc }}</text>
            <text style="font-size:28px;color:#C0C4CC">→</text>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 版本信息 -->
    <view class="version-info">
      <text class="version-text">校起点 v1.0.0</text>
    </view>
    
    <!-- 底部安全区域 -->
    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 用户信息
const userInfo = ref({
  name: '张枝龙',
  id: '80131',
  signature: '因为有能力，所以我自信！',
  avatar: ''
})

// 功能列表
const functionList = ref([
  { name: '我的订单', icon: '📄', iconBg: 'linear-gradient(135deg, #E6F1FF 0%, #D0E3FF 100%)', route: 'orders' },
  { name: '证件照', icon: '📷', iconBg: 'linear-gradient(135deg, #FFF7E6 0%, #FFE4B5 100%)', route: 'photo' },
  { name: '表白墙', icon: '💬', iconBg: 'linear-gradient(135deg, #FFF0F6 0%, #FFD6E7 100%)', route: 'confession' },
  { name: '二手市场', icon: '🛍️', iconBg: 'linear-gradient(135deg, #F6FFED 0%, #D9F7BE 100%)', route: 'market' },
  { name: '热点', icon: '🔥', iconBg: 'linear-gradient(135deg, #FFF1F0 0%, #FFCCC7 100%)', route: 'hot' },
  { name: '我的收藏', icon: '⭐', iconBg: 'linear-gradient(135deg, #FFF9E6 0%, #FFF1B5 100%)', route: 'favorite' },
  { name: '我的地址', icon: '📍', iconBg: 'linear-gradient(135deg, #E6F7FF 0%, #BAE7FF 100%)', route: 'address' },
  { name: '提现', icon: '💴', iconBg: 'linear-gradient(135deg, #F9F0FF 0%, #D3ADF7 100%)', route: 'withdraw' },
  { name: '用户指南', icon: '🧭', iconBg: 'linear-gradient(135deg, #E6FFFB 0%, #95ECEC 100%)', route: 'guide' }
])

// 菜单列表
const menuList = ref([
  { 
    name: '联系客服', 
    icon: '🎧', 
    iconBg: 'linear-gradient(135deg, #E6F1FF 0%, #BAE7FF 100%)',
    route: 'service',
    desc: '' 
  },
  { 
    name: '隐私协议', 
    icon: '🛡️', 
    iconBg: 'linear-gradient(135deg, #E6F7FF 0%, #91D5FF 100%)',
    route: 'privacy',
    desc: '' 
  },
  { 
    name: '投诉建议', 
    icon: '❗', 
    iconBg: 'linear-gradient(135deg, #FFF1F0 0%, #FFCCC7 100%)',
    route: 'feedback',
    desc: '' 
  },
  { 
    name: '关注公众号', 
    icon: '💬', 
    iconBg: 'linear-gradient(135deg, #F6FFED 0%, #D9F7BE 100%)',
    route: 'official',
    desc: '获取新订单消息提醒' 
  }
])

// 编辑点击 - 只有点击📝才会跳转
const handleEdit = () => {
  uni.navigateTo({
    url: '/pages/profile/edit/edit'
  })
}

// 申请接单员
const handleApplyRunner = () => {
  uni.navigateTo({
    url: '/pages/apply/apply'
  })
}

// 功能点击
const handleFunctionClick = (item) => {
  if (item.route === 'orders') {
    uni.navigateTo({
      url: '/pages/order/my-orders/my-orders'
    })
  } else if (item.route === 'market') {
    uni.navigateTo({
      url: '/pages/market/market'
    })
  } else if (item.route === 'photo') {
    uni.navigateTo({
      url: '/pages/photo/photo'
    })
  } else {
    uni.showToast({
      title: `${item.name}功能开发中`,
      icon: 'none'
    })
  }
}

// 菜单点击
const handleMenuClick = (item) => {
  if (item.route === 'official') {
    uni.showToast({
      title: '关注公众号功能',
      icon: 'none'
    })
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
  padding-bottom: env(safe-area-inset-bottom);
}

/* 头部区域 */
.header-section {
  position: relative;
  padding: 30rpx;
  /* 增加底部padding，让头部和Banner分开 */
  padding-bottom: 50rpx;
  margin-bottom: 0;
}

/* 背景装饰 */
.header-bg-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  border-radius: 0 0 40rpx 40rpx;
}

.bg-gradient {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 500rpx;
  background: linear-gradient(135deg, #4080FF 0%, #5B9AFF 25%, #66A6FF 50%, #7EB8FF 75%, #91CBFF 100%);
}

.bg-pattern {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
}

/* 用户卡片 */
.user-card {
  position: relative;
  display: flex;
  align-items: flex-start;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20rpx);
  border-radius: 28rpx;
  padding: 40rpx 30rpx;
  box-shadow: 
    0 8rpx 32rpx rgba(0, 0, 0, 0.1),
    0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.avatar-wrapper {
  margin-right: 28rpx;
}

.avatar-container {
  position: relative;
}

.avatar-placeholder {
  width: 140rpx;
  height: 140rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #E6F1FF 0%, #D0E3FF 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-emoji {
  font-size: 64rpx;
}

/* 编辑图标 - 放在名字旁边 */
.edit-icon {
  margin-left: 16rpx;
  padding: 4rpx;
}

.user-info {
  flex: 1;
}

.user-name-row {
  display: flex;
  align-items: center;
  margin-bottom: 8rpx;
}

.user-name {
  font-size: 36rpx;
  font-weight: 700;
  color: #303133;
  margin-right: 16rpx;
}

.level-badge {
  background: linear-gradient(135deg, #FF4D4F 0%, #FF7875 100%);
  padding: 4rpx 16rpx;
  border-radius: 8rpx;
}

.level-text {
  font-size: 22rpx;
  color: #FFFFFF;
  font-weight: 600;
}

.user-id {
  font-size: 24rpx;
  color: #909399;
  display: block;
  margin-bottom: 12rpx;
}

.signature-row {
  display: flex;
  align-items: center;
}

.user-signature {
  font-size: 26rpx;
  color: #606266;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 400rpx;
}

/* 接单员 Banner */
.runner-banner {
  position: relative;
  /* 增加上下边距，让两个容器分开 */
  margin: 0 30rpx 40rpx;
  border-radius: 24rpx;
  overflow: hidden;
  box-shadow: 0 8rpx 24rpx rgba(64, 128, 255, 0.25);
}

.banner-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #4080FF 0%, #66A6FF 50%, #8CC4FF 100%);
}

.banner-decoration {
  position: absolute;
  border-radius: 50%;
  opacity: 0.2;
}

.decoration-1 {
  width: 200rpx;
  height: 200rpx;
  background: #FFFFFF;
  top: -100rpx;
  right: -50rpx;
}

.decoration-2 {
  width: 150rpx;
  height: 150rpx;
  background: #FFFFFF;
  bottom: -75rpx;
  left: 50rpx;
}

.decoration-3 {
  width: 100rpx;
  height: 100rpx;
  background: rgba(255, 255, 255, 0.3);
  top: 50rpx;
  left: 150rpx;
}

.banner-content {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 36rpx 40rpx;
}

.banner-text-section {
  display: flex;
  flex-direction: column;
}

.banner-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #FFFFFF;
  margin-bottom: 8rpx;
}

.banner-subtitle {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.banner-btn-section {
  flex-shrink: 0;
}

.apply-btn {
  display: flex;
  align-items: center;
  background: #FFFFFF;
  padding: 16rpx 32rpx;
  border-radius: 36rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.15);
}

.apply-btn text {
  font-size: 28rpx;
  color: #4080FF;
  font-weight: 500;
  margin-right: 8rpx;
}

/* 功能区域 */
.function-section {
  padding: 0 30rpx;
  margin-bottom: 30rpx;
}

.section-title-row {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #303133;
}

.function-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1rpx;
  background: #FFFFFF;
  border-radius: 24rpx;
  padding: 24rpx 16rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.function-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx 0;
}

.function-icon-wrapper {
  margin-bottom: 12rpx;
}

.function-icon-bg {
  width: 88rpx;
  height: 88rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
}

.function-emoji {
  font-size: 44rpx;
}

.function-name {
  font-size: 22rpx;
  color: #606266;
  text-align: center;
}

/* 菜单区域 */
.menu-section {
  padding: 0 30rpx;
  margin-bottom: 40rpx;
}

.menu-card {
  background: #FFFFFF;
  border-radius: 24rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28rpx 24rpx;
  border-bottom: 1rpx solid #F5F6F8;
  transition: background-color 0.2s ease;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:active {
  background-color: #FAFAFA;
}

.menu-left {
  display: flex;
  align-items: center;
}

.menu-icon-bg {
  width: 64rpx;
  height: 64rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.menu-emoji {
  font-size: 32rpx;
}

.menu-name {
  font-size: 28rpx;
  color: #303133;
}

.menu-right {
  display: flex;
  align-items: center;
}

.menu-desc {
  font-size: 24rpx;
  color: #909399;
  margin-right: 12rpx;
}

/* 版本信息 */
.version-info {
  text-align: center;
  padding: 20rpx;
}

.version-text {
  font-size: 24rpx;
  color: #C0C4CC;
}

/* 安全底部 */
.safe-bottom {
  height: env(safe-area-inset-bottom);
}
</style>
