<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">万能代办</text>
      <view class="navbar-right"></view>
    </view>

    <!-- 主要内容 -->
    <scroll-view class="main-content" scroll-y>
      <!-- 服务介绍 -->
      <view class="intro-card">
        <view class="intro-icon">
          <text class="icon-emoji">💼</text>
        </view>
        <view class="intro-text">
          <text class="intro-title">万能代办</text>
          <text class="intro-desc">各种校园事务帮您代办，省时省力</text>
        </view>
      </view>

      <!-- 代办类型选择 -->
      <view class="type-section">
        <text class="section-title">代办类型</text>
        <view class="type-grid">
          <view
            v-for="(type, index) in taskTypes"
            :key="index"
            class="type-item"
            :class="{ active: selectedType === type.id }"
            @click="handleTypeSelect(type.id)"
          >
            <text class="type-icon">{{ type.icon }}</text>
            <text class="type-name">{{ type.name }}</text>
          </view>
        </view>
      </view>

      <!-- 代办详情表单 -->
      <view class="form-card">
        <text class="form-title">任务详情</text>
        
        <view class="form-item">
          <text class="form-label">任务标题</text>
          <input 
            class="form-input" 
            type="text" 
            placeholder="简要描述您的需求" 
            v-model="taskTitle"
          />
        </view>
        
        <view class="form-item">
          <text class="form-label">详细描述</text>
          <textarea 
            class="form-textarea" 
            placeholder="请详细描述任务要求、时间地点等" 
            v-model="taskDesc"
          ></textarea>
        </view>
        
        <view class="form-item">
          <text class="form-label">期望完成时间</text>
          <view class="form-input" @click="handleSelectTime">
            <text>{{ selectedTime || '请选择时间' }}</text>
            <text style="font-size:24px;color:#C0C4CC">→</text>
          </view>
        </view>
        
        <view class="form-item">
          <text class="form-label">任务地点</text>
          <input 
            class="form-input" 
            type="text" 
            placeholder="请输入任务执行地点" 
            v-model="taskLocation"
          />
        </view>
      </view>

      <!-- 费用预估 -->
      <view class="fee-card">
        <view class="fee-header">
          <text class="fee-title">设置报酬</text>
        </view>
        <view class="fee-row">
          <text class="fee-label">基础报酬</text>
          <view class="price-input">
            <text class="currency">¥</text>
            <input type="number" v-model="price" />
          </view>
        </view>
        <view class="fee-tip">
          <text>建议报酬：5-50元，根据任务难度自行调整</text>
        </view>
      </view>
    </scroll-view>

    <!-- 底部操作栏 -->
    <view class="footer-bar">
      <view class="price-info">
        <text class="price-label">报酬：</text>
        <text class="price-value">¥{{ price || '0.00' }}</text>
      </view>
      <view class="submit-btn" @click="handleSubmit">
        <text>发布任务</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 代办类型
const taskTypes = [
  { id: 'copy', name: '打印复印', icon: '🖨️' },
  { id: 'buy', name: '代买物品', icon: '🛍️' },
  { id: 'queue', name: '代排队', icon: '👥' },
  { id: 'fetch', name: '代取送', icon: '📦' },
  { id: 'sign', name: '代签到', icon: '✍️' },
  { id: 'other', name: '其他', icon: '📋' }
]

// 表单数据
const selectedType = ref('')
const taskTitle = ref('')
const taskDesc = ref('')
const selectedTime = ref('')
const taskLocation = ref('')
const price = ref('')

// 选择类型
const handleTypeSelect = (id) => {
  selectedType.value = id
}

// 选择时间
const handleSelectTime = () => {
  uni.showActionSheet({
    itemList: ['今天上午', '今天下午', '今天晚上', '明天上午', '明天下午', '后天', '本周内'],
    success: (res) => {
      const times = ['今天上午', '今天下午', '今天晚上', '明天上午', '明天下午', '后天', '本周内']
      selectedTime.value = times[res.tapIndex]
    }
  })
}

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 提交任务
const handleSubmit = () => {
  if (!selectedType.value) {
    uni.showToast({ title: '请选择代办类型', icon: 'none' })
    return
  }
  if (!taskTitle.value) {
    uni.showToast({ title: '请输入任务标题', icon: 'none' })
    return
  }
  if (!taskDesc.value) {
    uni.showToast({ title: '请输入任务描述', icon: 'none' })
    return
  }
  if (!price.value || parseFloat(price.value) <= 0) {
    uni.showToast({ title: '请设置合理报酬', icon: 'none' })
    return
  }
  
  uni.showModal({
    title: '确认发布',
    content: `万能代办任务，报酬 ¥${price.value}`,
    confirmColor: '#4080FF',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '任务发布成功', icon: 'success' })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background-color: #F5F6F8;
  padding-bottom: calc(140rpx + env(safe-area-inset-bottom));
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

.intro-card {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #FFF0F6 0%, #FFD6E7 100%);
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.intro-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 20rpx;
  background: linear-gradient(135deg, #FF69B4 0%, #EB569A 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
}

.icon-emoji {
  font-size: 56rpx;
}

.intro-text {
  flex: 1;
}

.intro-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 8rpx;
}

.intro-desc {
  font-size: 26rpx;
  color: #606266;
}

.type-section {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 20rpx;
}

.type-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
}

.type-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx;
  border-radius: 12rpx;
  background-color: #F5F6F8;
  border: 2rpx solid transparent;
}

.type-item.active {
  background-color: #FFF0F6;
  border-color: #FF69B4;
}

.type-icon {
  font-size: 40rpx;
  margin-bottom: 8rpx;
}

.type-name {
  font-size: 24rpx;
  color: #606266;
}

.type-item.active .type-name {
  color: #EB569A;
}

.form-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}

.form-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 24rpx;
}

.form-item {
  margin-bottom: 24rpx;
}

.form-label {
  font-size: 28rpx;
  color: #303133;
  display: block;
  margin-bottom: 12rpx;
}

.form-input {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #F5F6F8;
  border-radius: 12rpx;
  padding: 20rpx;
  font-size: 28rpx;
  color: #303133;
}

.form-input text {
  flex: 1;
}

.form-input input {
  flex: 1;
  font-size: 28rpx;
  color: #303133;
  text-align: right;
}

.form-textarea {
  width: 100%;
  height: 160rpx;
  background-color: #F5F6F8;
  border-radius: 12rpx;
  padding: 20rpx;
  font-size: 28rpx;
  color: #303133;
  box-sizing: border-box;
}

.fee-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
}

.fee-header {
  margin-bottom: 20rpx;
}

.fee-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
}

.fee-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16rpx 0;
}

.fee-label {
  font-size: 28rpx;
  color: #606266;
}

.price-input {
  display: flex;
  align-items: center;
  background-color: #F5F6F8;
  border-radius: 12rpx;
  padding: 16rpx 20rpx;
}

.currency {
  font-size: 32rpx;
  font-weight: 600;
  color: #FF4D4F;
  margin-right: 8rpx;
}

.price-input input {
  font-size: 32rpx;
  font-weight: 600;
  color: #303133;
  width: 120rpx;
}

.fee-tip {
  margin-top: 16rpx;
  padding: 16rpx;
  background-color: #F5F6F8;
  border-radius: 12rpx;
}

.fee-tip text {
  font-size: 24rpx;
  color: #909399;
}

.footer-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #FFFFFF;
  padding: 20rpx 30rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.price-info {
  display: flex;
  align-items: baseline;
}

.price-label {
  font-size: 26rpx;
  color: #606266;
}

.price-value {
  font-size: 40rpx;
  font-weight: 600;
  color: #FF4D4F;
}

.submit-btn {
  background: linear-gradient(to right, #66A6FF, #4080FF);
  color: #FFFFFF;
  padding: 24rpx 60rpx;
  border-radius: 50rpx;
  font-size: 30rpx;
  font-weight: 500;
}
</style>
