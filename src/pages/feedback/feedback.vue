<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">投诉建议</text>
      <view class="navbar-right"></view>
    </view>

    <!-- 主要内容 -->
    <scroll-view class="main-content" scroll-y>
      <!-- 反馈类型 -->
      <view class="section-card">
        <text class="section-title">反馈类型</text>
        <view class="type-grid">
          <view
            v-for="(type, index) in feedbackTypes"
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

      <!-- 问题描述 -->
      <view class="section-card">
        <text class="section-title">问题描述</text>
        <textarea
          class="feedback-input"
          placeholder="请详细描述您遇到的问题或您的建议..."
          v-model="feedbackContent"
          maxlength="500"
        ></textarea>
        <text class="char-count">{{ feedbackContent.length }}/500</text>
      </view>

      <!-- 图片上传 -->
      <view class="section-card">
        <text class="section-title">上传图片（选填）</text>
        <view class="image-grid">
          <view
            v-for="(img, index) in imageList"
            :key="index"
            class="image-item"
          >
            <image :src="img" mode="aspectFill" class="uploaded-image"></image>
            <view class="remove-btn" @click="handleRemoveImage(index)">
              <text style="font-size:20px;color:#FFFFFF">✕</text>
            </view>
          </view>
          <view class="add-image" @click="handleAddImage" v-if="imageList.length < 3">
            <text style="font-size:48px;color:#C0C4CC">+</text>
          </view>
        </view>
      </view>

      <!-- 联系方式 -->
      <view class="section-card">
        <text class="section-title">联系方式（选填）</text>
        <input
          class="contact-input"
          type="text"
          placeholder="您的手机号或微信号"
          v-model="contactInfo"
        />
        <text class="section-tip">方便我们与您联系解决问题</text>
      </view>

      <!-- 提交按钮 -->
      <view class="submit-section">
        <view class="submit-btn" @click="handleSubmit">
          <text>提交反馈</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const feedbackTypes = [
  { id: 'bug', name: '功能Bug', icon: '🐛' },
  { id: 'suggest', name: '功能建议', icon: '💡' },
  { id: 'service', name: '服务问题', icon: '⚠️' },
  { id: 'complaint', name: '投诉', icon: '😠' },
  { id: 'other', name: '其他', icon: '📝' }
]

const selectedType = ref('')
const feedbackContent = ref('')
const imageList = ref([])
const contactInfo = ref('')

const handleBack = () => {
  uni.navigateBack()
}

const handleTypeSelect = (id) => {
  selectedType.value = id
}

const handleAddImage = () => {
  uni.chooseImage({
    count: 3 - imageList.value.length,
    success: (res) => {
      imageList.value = [...imageList.value, ...res.tempFilePaths]
    }
  })
}

const handleRemoveImage = (index) => {
  imageList.value.splice(index, 1)
}

const handleSubmit = () => {
  if (!selectedType.value) {
    uni.showToast({ title: '请选择反馈类型', icon: 'none' })
    return
  }
  if (!feedbackContent.value.trim()) {
    uni.showToast({ title: '请填写问题描述', icon: 'none' })
    return
  }

  uni.showLoading({ title: '提交中...' })

  setTimeout(() => {
    uni.hideLoading()
    uni.showModal({
      title: '提交成功',
      content: '感谢您的反馈，我们会尽快处理！',
      showCancel: false,
      confirmColor: '#4080FF',
      success: () => {
        uni.navigateBack()
      }
    })
  }, 1000)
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
  padding-bottom: 120rpx;
}

.section-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 20rpx;
}

.type-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16rpx;
}

.type-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx;
  border-radius: 12rpx;
  background-color: #F5F6F8;
  border: 2rpx solid transparent;
}

.type-item.active {
  background-color: #E6F7FF;
  border-color: #4080FF;
}

.type-icon {
  font-size: 36rpx;
  margin-bottom: 8rpx;
}

.type-name {
  font-size: 22rpx;
  color: #606266;
}

.type-item.active .type-name {
  color: #4080FF;
}

.feedback-input {
  width: 100%;
  height: 240rpx;
  background-color: #F5F6F8;
  border-radius: 12rpx;
  padding: 20rpx;
  font-size: 28rpx;
  color: #303133;
  box-sizing: border-box;
}

.char-count {
  font-size: 24rpx;
  color: #909399;
  display: block;
  text-align: right;
  margin-top: 12rpx;
}

.image-grid {
  display: flex;
  gap: 16rpx;
  flex-wrap: wrap;
}

.image-item {
  position: relative;
  width: 180rpx;
  height: 180rpx;
}

.uploaded-image {
  width: 100%;
  height: 100%;
  border-radius: 12rpx;
}

.remove-btn {
  position: absolute;
  top: 8rpx;
  right: 8rpx;
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-image {
  width: 180rpx;
  height: 180rpx;
  border-radius: 12rpx;
  border: 2rpx dashed #E4E7ED;
  background-color: #F5F6F8;
  display: flex;
  align-items: center;
  justify-content: center;
}

.contact-input {
  width: 100%;
  height: 80rpx;
  background-color: #F5F6F8;
  border-radius: 12rpx;
  padding: 0 20rpx;
  font-size: 28rpx;
  color: #303133;
  box-sizing: border-box;
}

.section-tip {
  font-size: 24rpx;
  color: #909399;
  display: block;
  margin-top: 12rpx;
}

.submit-section {
  padding: 20rpx 0;
}

.submit-btn {
  background: linear-gradient(to right, #66A6FF, #4080FF);
  color: #FFFFFF;
  padding: 28rpx;
  border-radius: 50rpx;
  text-align: center;
}

.submit-btn text {
  font-size: 32rpx;
  font-weight: 500;
}
</style>
