<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">关注公众号</text>
      <view class="navbar-right"></view>
    </view>

    <!-- 主要内容 -->
    <view class="main-content">
      <view class="qrcode-card">
        <view class="qrcode-area">
          <image src="https://via.placeholder.com/400x400/4080FF/FFFFFF?text=公众号二维码" mode="aspectFit" class="qrcode-image"></image>
        </view>
        <text class="qrcode-tip">扫码关注，获取订单消息提醒</text>
      </view>

      <view class="info-card">
        <text class="info-title">公众号功能</text>
        <view class="feature-list">
          <view class="feature-item">
            <text style="font-size:32px;color:#4080FF">🔔</text>
            <text class="feature-text">实时接收订单推送</text>
          </view>
          <view class="feature-item">
            <text style="font-size:32px;color:#4080FF">📋</text>
            <text class="feature-text">订单状态实时通知</text>
          </view>
          <view class="feature-item">
            <text style="font-size:32px;color:#4080FF">💰</text>
            <text class="feature-text">收益到账提醒</text>
          </view>
        </view>
      </view>

      <view class="action-card">
        <text class="action-title">如何关注</text>
        <view class="step-list">
          <view class="step-item">
            <text class="step-num">1</text>
            <text class="step-text">扫描上方二维码</text>
          </view>
          <view class="step-item">
            <text class="step-num">2</text>
            <text class="step-text">点击关注按钮</text>
          </view>
          <view class="step-item">
            <text class="step-num">3</text>
            <text class="step-text">绑定您的账号</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
const handleBack = () => {
  uni.navigateBack()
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

.qrcode-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 60rpx 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20rpx;
}

.qrcode-area {
  width: 400rpx;
  height: 400rpx;
  margin-bottom: 24rpx;
}

.qrcode-image {
  width: 100%;
  height: 100%;
}

.qrcode-tip {
  font-size: 26rpx;
  color: #606266;
}

.info-card,
.action-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.info-title,
.action-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 24rpx;
}

.feature-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.feature-text {
  font-size: 28rpx;
  color: #606266;
}

.step-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.step-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.step-num {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #67C8FF 0%, #4080FF 100%);
  color: #FFFFFF;
  font-size: 28rpx;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.step-text {
  font-size: 28rpx;
  color: #606266;
}
</style>
