<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">提现</text>
      <view class="navbar-right"></view>
    </view>

    <!-- 余额卡片 -->
    <view class="balance-card">
      <view class="balance-header">
        <text class="balance-label">可提现余额</text>
      </view>
      <view class="balance-amount">
        <text class="currency">¥</text>
        <text class="amount">{{ balance.toFixed(2) }}</text>
      </view>
      <view class="balance-actions">
        <view class="action-btn" @click="handleWithdraw">
          <text>全部提现</text>
        </view>
      </view>
    </view>

    <!-- 提现记录 -->
    <view class="section-card">
      <text class="section-title">提现记录</text>
      <view class="record-list">
        <view
          v-for="(record, index) in withdrawRecords"
          :key="index"
          class="record-item"
        >
          <view class="record-info">
            <text class="record-title">{{ record.title }}</text>
            <text class="record-time">{{ record.time }}</text>
          </view>
          <view class="record-amount" :class="record.type">
            <text>{{ record.type === 'add' ? '+' : '-' }}¥{{ record.amount.toFixed(2) }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 提现说明 -->
    <view class="notice-card">
      <text class="notice-title">提现说明</text>
      <view class="notice-item">
        <text class="notice-num">1.</text>
        <text class="notice-text">单笔提现限额 100-5000 元</text>
      </view>
      <view class="notice-item">
        <text class="notice-num">2.</text>
        <text class="notice-text">提现将在 1-3 个工作日内到账</text>
      </view>
      <view class="notice-item">
        <text class="notice-num">3.</text>
        <text class="notice-text">每月可免费提现 3 次，超出收取 1% 手续费</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 余额
const balance = ref(86.50)

// 提现记录
const withdrawRecords = ref([
  { title: '提现到微信钱包', time: '2024-01-15 14:30', amount: 50.00, type: 'sub' },
  { title: '订单收入', time: '2024-01-14 10:20', amount: 5.00, type: 'add' },
  { title: '提现到微信钱包', time: '2024-01-10 16:45', amount: 30.00, type: 'sub' },
  { title: '订单收入', time: '2024-01-08 09:15', amount: 3.00, type: 'add' }
])

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 提现
const handleWithdraw = () => {
  if (balance.value <= 0) {
    uni.showToast({ title: '余额不足', icon: 'none' })
    return
  }

  uni.showModal({
    title: '确认提现',
    content: `可提现金额 ¥${balance.value.toFixed(2)}，将提现至微信钱包`,
    confirmColor: '#4080FF',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '提现申请已提交', icon: 'success' })
        balance.value = 0
      }
    }
  })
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

.balance-card {
  background: linear-gradient(135deg, #66A6FF 0%, #4080FF 100%);
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 40rpx 30rpx;
  color: #FFFFFF;
}

.balance-header {
  margin-bottom: 20rpx;
}

.balance-label {
  font-size: 26rpx;
  opacity: 0.9;
}

.balance-amount {
  display: flex;
  align-items: baseline;
  margin-bottom: 40rpx;
}

.currency {
  font-size: 32rpx;
  font-weight: 500;
}

.amount {
  font-size: 64rpx;
  font-weight: 600;
}

.balance-actions {
  display: flex;
  justify-content: flex-end;
}

.action-btn {
  background-color: rgba(255, 255, 255, 0.2);
  padding: 16rpx 40rpx;
  border-radius: 40rpx;
}

.action-btn text {
  font-size: 28rpx;
  color: #FFFFFF;
}

.section-card {
  background-color: #FFFFFF;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 24rpx;
}

.section-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 20rpx;
}

.record-list {
  display: flex;
  flex-direction: column;
}

.record-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #F5F6F8;
}

.record-item:last-child {
  border-bottom: none;
}

.record-info {
  display: flex;
  flex-direction: column;
}

.record-title {
  font-size: 28rpx;
  color: #303133;
}

.record-time {
  font-size: 24rpx;
  color: #909399;
  margin-top: 6rpx;
}

.record-amount {
  font-size: 32rpx;
  font-weight: 600;
}

.record-amount.add {
  color: #52C41A;
}

.record-amount.sub {
  color: #FF4D4F;
}

.notice-card {
  background-color: #FFFFFF;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 24rpx;
}

.notice-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 20rpx;
}

.notice-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 16rpx;
}

.notice-num {
  font-size: 26rpx;
  color: #909399;
  margin-right: 12rpx;
}

.notice-text {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.5;
}
</style>
