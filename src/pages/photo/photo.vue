<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">证件照</text>
      <view class="navbar-right"></view>
    </view>

    <!-- 主要内容区 -->
    <view class="main-content">
      <!-- 服务介绍卡片 -->
      <view class="intro-card">
        <view class="intro-icon">
          <text class="icon-emoji">📷</text>
        </view>
        <view class="intro-text">
          <text class="intro-title">最美证件照</text>
          <text class="intro-desc">AI智能优化，一键生成最美证件照</text>
        </view>
      </view>

      <!-- 尺寸选择 -->
      <view class="section-card">
        <text class="section-title">选择尺寸</text>
        <view class="size-grid">
          <view
            v-for="(size, index) in sizeList"
            :key="index"
            class="size-item"
            :class="{ active: selectedSize === size.id }"
            @click="handleSizeSelect(size.id)"
          >
            <text class="size-name">{{ size.name }}</text>
            <text class="size-spec">{{ size.spec }}</text>
          </view>
        </view>
      </view>

      <!-- 背景颜色 -->
      <view class="section-card">
        <text class="section-title">背景颜色</text>
        <view class="color-grid">
          <view
            v-for="(color, index) in colorList"
            :key="index"
            class="color-item"
            :class="{ active: selectedColor === color.id }"
            :style="{ background: color.value }"
            @click="handleColorSelect(color.id)"
          >
            <text v-if="selectedColor === color.id" style="font-size:24px;color:#FFFFFF">✓</text>
          </view>
        </view>
      </view>

      <!-- 上传区域 -->
      <view class="section-card upload-section">
        <text class="section-title">上传照片</text>
        <view class="upload-area" @click="handleUpload">
          <view v-if="!uploadedImage" class="upload-placeholder">
            <text style="font-size:80px;color:#C0C4CC">📷</text>
            <text class="upload-text">点击上传照片</text>
            <text class="upload-hint">支持 JPG、PNG 格式</text>
          </view>
          <image v-else :src="uploadedImage" mode="aspectFit" class="preview-image"></image>
        </view>
      </view>

      <!-- 预览效果 -->
      <view v-if="uploadedImage" class="section-card">
        <text class="section-title">预览效果</text>
        <view class="preview-area">
          <view class="photo-preview" :style="{ background: selectedColorObj.value }">
            <image :src="uploadedImage" mode="aspectFill" class="photo-result"></image>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="footer-bar">
      <view class="price-info">
        <text class="price-label">价格：</text>
        <text class="price-value">¥9.9</text>
      </view>
      <view class="submit-btn" @click="handleSubmit">
        <text>一键美颜</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 尺寸列表
const sizeList = ref([
  { id: 'id_1', name: '一寸', spec: '25x35mm' },
  { id: 'id_2', name: '二寸', spec: '35x49mm' },
  { id: 'id_3', name: '小一寸', spec: '22x32mm' },
  { id: 'id_4', name: '大一寸', spec: '33x48mm' },
  { id: 'id_5', name: '简历照', spec: '30x40mm' },
  { id: 'id_6', name: '考试照', spec: '30x40mm' }
])

// 背景颜色列表
const colorList = ref([
  { id: 'white', name: '白色', value: '#FFFFFF' },
  { id: 'blue', name: '蓝色', value: '#4080FF' },
  { id: 'red', name: '红色', value: '#FF4D4F' },
  { id: 'gray', name: '灰色', value: '#F5F5F5' }
])

// 选中状态
const selectedSize = ref('id_1')
const selectedColor = ref('white')
const selectedColorObj = ref(colorList.value[0])
const uploadedImage = ref('')

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 尺寸选择
const handleSizeSelect = (id) => {
  selectedSize.value = id
}

// 颜色选择
const handleColorSelect = (id) => {
  selectedColor.value = id
  selectedColorObj.value = colorList.value.find(c => c.id === id)
}

// 上传照片
const handleUpload = () => {
  uni.chooseImage({
    count: 1,
    success: (res) => {
      uploadedImage.value = res.tempFilePaths[0]
    }
  })
}

// 提交
const handleSubmit = () => {
  if (!uploadedImage.value) {
    uni.showToast({ title: '请先上传照片', icon: 'none' })
    return
  }

  uni.showToast({ title: 'AI美颜处理中...', icon: 'loading' })

  setTimeout(() => {
    uni.showToast({ title: '处理完成', icon: 'success' })
  }, 2000)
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
  background: linear-gradient(135deg, #E6F7FF 0%, #FFFFFF 100%);
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.intro-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 20rpx;
  background: linear-gradient(135deg, #67C8FF 0%, #4080FF 100%);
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

.size-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
}

.size-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx;
  border-radius: 12rpx;
  background-color: #F5F6F8;
  border: 2rpx solid transparent;
}

.size-item.active {
  background-color: #E6F7FF;
  border-color: #4080FF;
}

.size-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #303133;
  margin-bottom: 6rpx;
}

.size-item.active .size-name {
  color: #4080FF;
}

.size-spec {
  font-size: 22rpx;
  color: #909399;
}

.color-grid {
  display: flex;
  gap: 20rpx;
}

.color-item {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4rpx solid transparent;
}

.color-item.active {
  border-color: #4080FF;
  box-shadow: 0 4rpx 12rpx rgba(64, 128, 255, 0.3);
}

.upload-area {
  background-color: #F5F6F8;
  border-radius: 16rpx;
  padding: 60rpx 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2rpx dashed #E4E7ED;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.upload-text {
  font-size: 28rpx;
  color: #606266;
  margin-top: 16rpx;
}

.upload-hint {
  font-size: 24rpx;
  color: #909399;
  margin-top: 8rpx;
}

.preview-image {
  width: 300rpx;
  height: 300rpx;
}

.preview-area {
  display: flex;
  justify-content: center;
}

.photo-preview {
  width: 300rpx;
  height: 400rpx;
  border-radius: 12rpx;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.photo-result {
  width: 280rpx;
  height: 380rpx;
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
