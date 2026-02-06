<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">联系客服</text>
      <view class="navbar-right"></view>
    </view>

    <!-- 主要内容 -->
    <view class="main-content">
      <!-- 在线客服 -->
      <view class="service-card" @click="handleOnlineService">
        <view class="service-icon">
          <text style="font-size:48px;color:#4080FF">💬</text>
        </view>
        <view class="service-info">
          <text class="service-name">在线客服</text>
          <text class="service-desc">工作日 9:00-18:00</text>
        </view>
        <view class="service-arrow">
          <text style="font-size:28px;color:#C0C4CC">→</text>
        </view>
      </view>

      <!-- 电话客服 -->
      <view class="service-card" @click="handleCallService">
        <view class="service-icon">
          <text style="font-size:48px;color:#52C41A">📞</text>
        </view>
        <view class="service-info">
          <text class="service-name">电话客服</text>
          <text class="service-desc">400-888-8888</text>
        </view>
        <view class="service-arrow">
          <text style="font-size:28px;color:#C0C4CC">→</text>
        </view>
      </view>

      <!-- 常见问题入口 -->
      <view class="service-card" @click="handleFAQ">
        <view class="service-icon">
          <text style="font-size:48px;color:#FF8D1A">❓</text>
        </view>
        <view class="service-info">
          <text class="service-name">常见问题</text>
          <text class="service-desc">查看更多帮助</text>
        </view>
        <view class="service-arrow">
          <text style="font-size:28px;color:#C0C4CC">→</text>
        </view>
      </view>

      <!-- 反馈建议 -->
      <view class="service-card" @click="handleFeedback">
        <view class="service-icon">
          <text style="font-size:48px;color:#FF4D4F">✏️</text>
        </view>
        <view class="service-info">
          <text class="service-name">意见反馈</text>
          <text class="service-desc">提交您的建议和意见</text>
        </view>
        <view class="service-arrow">
          <text style="font-size:28px;color:#C0C4CC">→</text>
        </view>
      </view>

      <!-- 服务时间 -->
      <view class="time-card">
        <text class="time-title">服务时间</text>
        <view class="time-row">
          <text class="time-label">在线客服</text>
          <text class="time-value">工作日 9:00-18:00</text>
        </view>
        <view class="time-row">
          <text class="time-label">电话客服</text>
          <text class="time-value">7×24小时</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
const handleBack = () => {
  uni.navigateBack()
}

const handleOnlineService = () => {
  uni.showToast({ title: '正在连接在线客服...', icon: 'loading' })
}

const handleCallService = () => {
  uni.makePhoneCall({
    phoneNumber: '4008888888',
    fail: () => {
      uni.showToast({ title: '拨打失败', icon: 'none' })
    }
  })
}

const handleFAQ = () => {
  uni.navigateTo({ url: '/pages/guide/guide' })
}

const handleFeedback = () => {
  uni.navigateTo({ url: '/pages/feedback/feedback' })
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background-color: #F5F6F8;
}

.custom-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 88rpx;
  padding: 0 20rpx;
  background-color: #FFFFFF;
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-left,
.navbar-right {
  width: 60rpx;
}

.navbar-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #303133;
}

.main-content {
  padding: 20rpx;
}

.service-card {
  display: flex;
  align-items: center;
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.service-icon {
  width: 96rpx;
  height: 96rpx;
  border-radius: 20rpx;
  background-color: #E6F7FF;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
}

.service-info {
  flex: 1;
}

.service-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 8rpx;
}

.service-desc {
  font-size: 24rpx;
  color: #909399;
}

.time-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-top: 20rpx;
}

.time-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 20rpx;
}

.time-row {
  display: flex;
  justify-content: space-between;
  padding: 12rpx 0;
}

.time-label {
  font-size: 26rpx;
  color: #606266;
}

.time-value {
  font-size: 26rpx;
  color: #909399;
}
</style>
