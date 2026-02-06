<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">用户指南</text>
      <view class="navbar-right"></view>
    </view>

    <!-- 指南列表 -->
    <scroll-view class="guide-list" scroll-y>
      <view
        v-for="(item, index) in guideList"
        :key="index"
        class="guide-card"
        @click="handleGuideClick(item)"
      >
        <view class="guide-icon" :style="{ background: item.iconBg }">
          <text class="guide-emoji">{{ item.icon }}</text>
        </view>
        <view class="guide-content">
          <text class="guide-title">{{ item.title }}</text>
          <text class="guide-desc">{{ item.description }}</text>
        </view>
        <view class="guide-arrow">
          <text style="font-size:28px;color:#C0C4CC">→</text>
        </view>
      </view>

      <!-- 常见问题 -->
      <view class="faq-section">
        <text class="faq-title">常见问题</text>
        <view
          v-for="(faq, index) in faqList"
          :key="index"
          class="faq-item"
          @click="handleFaqClick(faq)"
        >
          <view class="faq-question">
            <text class="faq-num">Q{{ index + 1 }}</text>
            <text class="faq-text">{{ faq.question }}</text>
          </view>
          <text style="font-size:28px;color:#C0C4CC">▼</text>
        </view>
      </view>

      <!-- 联系客服 -->
      <view class="service-card" @click="handleContact">
        <view class="service-icon">
          <text style="font-size:40px;color:#4080FF">🎧</text>
        </view>
        <view class="service-content">
          <text class="service-title">联系客服</text>
          <text class="service-desc">有问题随时联系我们</text>
        </view>
        <text style="font-size:28px;color:#C0C4CC">→</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 指南列表
const guideList = ref([
  {
    id: 1,
    title: '新手入门',
    description: '快速了解校起点的核心功能',
    icon: '📖',
    iconBg: 'linear-gradient(135deg, #E6F7FF 0%, #91D5FF 100%)'
  },
  {
    id: 2,
    title: '跑腿服务',
    description: '如何发布任务、接单、完成任务',
    icon: '🛵',
    iconBg: 'linear-gradient(135deg, #FFF7E6 0%, #FFD591 100%)'
  },
  {
    id: 3,
    title: '二手交易',
    description: '如何发布商品、购买、交易安全',
    icon: '🛍️',
    iconBg: 'linear-gradient(135deg, #FFF0F6 0%, #FFD6E7 100%)'
  },
  {
    id: 4,
    title: '账户安全',
    description: '账户保护、密码设置、实名认证',
    icon: '🛡️',
    iconBg: 'linear-gradient(135deg, #F6FFED 0%, #D9F7BE 100%)'
  },
  {
    id: 5,
    title: '支付相关',
    description: '充值、退款、提现说明',
    icon: '💴',
    iconBg: 'linear-gradient(135deg, #FFF1F0 0%, #FFCCC7 100%)'
  },
  {
    id: 6,
    title: '积分系统',
    description: '如何获取积分、使用积分',
    icon: '⭐',
    iconBg: 'linear-gradient(135deg, #FFF9E6 0%, #FFE58F 100%)'
  }
])

// 常见问题
const faqList = ref([
  { id: 1, question: '如何发布跑腿任务？', answer: '在订单页点击对应的服务图标，填写任务信息后发布。' },
  { id: 2, question: '接单后如何完成任务？', answer: '按照任务要求完成服务后，在订单详情页点击确认完成。' },
  { id: 3, question: '二手商品如何交易？', answer: '在商品页面点击"我想要"，与卖家沟通后线下交易。' },
  { id: 4, question: '如何保证交易安全？', answer: '建议使用平台担保交易，勿私下转账。' }
])

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 指南点击
const handleGuideClick = (item) => {
  uni.showToast({ title: item.title, icon: 'none' })
}

// FAQ点击
const handleFaqClick = (faq) => {
  uni.showModal({
    title: faq.question,
    content: faq.answer,
    showCancel: false,
    confirmColor: '#4080FF'
  })
}

// 联系客服
const handleContact = () => {
  uni.showToast({ title: '联系客服', icon: 'none' })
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

.guide-list {
  padding: 20rpx;
}

.guide-card {
  display: flex;
  align-items: center;
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 16rpx;
}

.guide-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.guide-emoji {
  font-size: 44rpx;
}

.guide-content {
  flex: 1;
}

.guide-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 8rpx;
}

.guide-desc {
  font-size: 24rpx;
  color: #909399;
}

.faq-section {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-top: 20rpx;
}

.faq-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 20rpx;
}

.faq-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #F5F6F8;
}

.faq-item:last-child {
  border-bottom: none;
}

.faq-question {
  display: flex;
  align-items: center;
  flex: 1;
}

.faq-num {
  font-size: 24rpx;
  color: #4080FF;
  font-weight: 600;
  margin-right: 16rpx;
}

.faq-text {
  font-size: 26rpx;
  color: #303133;
}

.service-card {
  display: flex;
  align-items: center;
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-top: 20rpx;
}

.service-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  background-color: #E6F7FF;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.service-content {
  flex: 1;
}

.service-title {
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
</style>
