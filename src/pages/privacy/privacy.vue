<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">隐私协议</text>
      <view class="navbar-right"></view>
    </view>

    <!-- 主要内容 -->
    <scroll-view class="main-content" scroll-y>
      <view class="content-card">
        <text class="chapter-title">1. 引言</text>
        <text class="chapter-content">
          欢迎使用校起点！我们致力于保护您的个人信息和隐私权益。本隐私协议说明了我们如何收集、使用、存储和共享您的个人信息，以及您对这些信息享有的权利。
        </text>

        <text class="chapter-title">2. 信息收集</text>
        <text class="chapter-content">
          我们收集以下类型的信息：<br>
          · 您在注册账户时提供的信息（姓名、学校、学号等）<br>
          · 您在使用服务时产生的信息（订单记录、聊天记录等）<br>
          · 设备信息（设备型号、操作系统版本等）<br>
          · 位置信息（仅在您授权时获取）
        </text>

        <text class="chapter-title">3. 信息使用</text>
        <text class="chapter-content">
          我们使用您的信息用于：<br>
          · 提供、维护和优化我们的服务<br>
          · 处理您的订单和支付<br>
          · 与您沟通关于服务的重要通知<br>
          · 防止欺诈和保障安全
        </text>

        <text class="chapter-title">4. 信息共享</text>
        <text class="chapter-content">
          我们不会出售您的个人信息。在以下情况下，我们可能共享您的信息：<br>
          · 与服务提供商共享（仅用于提供服务）<br>
          · 法律法规要求时<br>
          · 保护我们或他人的权益时
        </text>

        <text class="chapter-title">5. 信息安全</text>
        <text class="chapter-content">
          我们采用行业领先的加密技术和安全措施保护您的信息安全。但请注意，互联网传输并非绝对安全。
        </text>

        <text class="chapter-title">6. 您的权利</text>
        <text class="chapter-content">
          您有权：<br>
          · 访问和更正您的个人信息<br>
          · 删除您的账户和相关信息<br>
          · 撤回同意<br>
          · 注销订阅
        </text>

        <text class="chapter-title">7. 联系我们</text>
        <text class="chapter-content">
          如有任何隐私相关问题，请联系我们的客服或发送邮件至 privacy@xiaoqidian.com
        </text>

        <text class="update-time">最后更新：2024年1月</text>
      </view>
    </scroll-view>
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
  height: calc(100vh - 88rpx);
}

.content-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 40rpx;
}

.chapter-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 20rpx;
  margin-top: 30rpx;
}

.chapter-title:first-child {
  margin-top: 0;
}

.chapter-content {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.8;
  display: block;
}

.update-time {
  font-size: 24rpx;
  color: #909399;
  display: block;
  margin-top: 40rpx;
  text-align: center;
}
</style>
