<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">彩色打印</text>
      <view class="navbar-right"></view>
    </view>

    <!-- 主要内容 -->
    <scroll-view class="main-content" scroll-y>
      <!-- 服务介绍 -->
      <view class="intro-card">
        <view class="intro-icon">
          <text class="icon-emoji">🖨️</text>
        </view>
        <view class="intro-text">
          <text class="intro-title">校园打印店</text>
          <text class="intro-desc">支持多种格式，即印即取</text>
        </view>
      </view>

      <!-- 打印类型 -->
      <view class="section-card">
        <text class="section-title">打印类型</text>
        <view class="type-grid">
          <view
            v-for="(type, index) in printTypes"
            :key="index"
            class="type-item"
            :class="{ active: selectedType === type.id }"
            @click="handleTypeSelect(type.id)"
          >
            <text class="type-icon">{{ type.icon }}</text>
            <text class="type-name">{{ type.name }}</text>
            <text class="type-price">{{ type.price }}</text>
          </view>
        </view>
      </view>

      <!-- 文件上传 -->
      <view class="section-card">
        <text class="section-title">上传文件</text>
        <view class="upload-area" @click="handleUpload">
          <view v-if="!uploadedFile" class="upload-placeholder">
            <text style="font-size:80px;color:#C0C4CC">➕</text>
            <text class="upload-text">点击上传文件</text>
            <text class="upload-hint">支持 PDF、Word、图片格式</text>
          </view>
          <view v-else class="file-info">
            <text style="font-size:60px;color:#4080FF">📄</text>
            <text class="file-name">{{ uploadedFile.name }}</text>
            <text class="file-size">{{ uploadedFile.size }}</text>
            <view class="remove-btn" @click.stop="handleRemoveFile">
              <text style="font-size:24px;color:#909399">✕</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 打印设置 -->
      <view class="section-card">
        <text class="section-title">打印设置</text>
        <view class="setting-item">
          <text class="setting-label">纸张大小</text>
          <view class="setting-control" @click="handlePageSizeSelect">
            <text>{{ selectedPageSize }}</text>
            <text style="font-size:24px;color:#C0C4CC">→</text>
          </view>
        </view>
        <view class="setting-item">
          <text class="setting-label">打印份数</text>
          <view class="quantity-control">
            <view class="qty-btn" @click="handleQtyDecrease">-</view>
            <text class="qty-value">{{ quantity }}</text>
            <view class="qty-btn" @click="handleQtyIncrease">+</view>
          </view>
        </view>
        <view class="setting-item">
          <text class="setting-label">单双面</text>
          <view class="setting-control" @click="handleSideSelect">
            <text>{{ selectedSide }}</text>
            <text style="font-size:24px;color:#C0C4CC">→</text>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- 底部价格栏 -->
    <view class="footer-bar">
      <view class="price-info">
        <text class="price-label">预计价格：</text>
        <text class="price-value">¥{{ estimatedPrice }}</text>
      </view>
      <view class="submit-btn" @click="handleSubmit">
        <text>提交打印</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

// 打印类型
const printTypes = ref([
  { id: 'bw', name: '黑白打印', icon: '📄', price: '0.5元/页' },
  { id: 'color', name: '彩色打印', icon: '🌈', price: '2元/页' },
  { id: 'photo', name: '照片打印', icon: '🖼️', price: '3元/张' },
  { id: 'poster', name: '海报打印', icon: '📰', price: '5元/张' }
])

const selectedType = ref('bw')
const uploadedFile = ref(null)
const selectedPageSize = ref('A4')
const selectedSide = ref('单面')
const quantity = ref(1)

// 计算价格
const estimatedPrice = computed(() => {
  const prices = { bw: 0.5, color: 2, photo: 3, poster: 5 }
  return (prices[selectedType.value] * quantity.value).toFixed(2)
})

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 类型选择
const handleTypeSelect = (id) => {
  selectedType.value = id
}

// 上传文件
const handleUpload = () => {
  uni.chooseMessageFile({
    count: 1,
    type: 'file',
    success: (res) => {
      uploadedFile.value = {
        name: res.tempFiles[0].name,
        size: formatFileSize(res.tempFiles[0].size),
        path: res.tempFiles[0].path
      }
    }
  })
}

// 移除文件
const handleRemoveFile = () => {
  uploadedFile.value = null
}

// 页面大小选择
const handlePageSizeSelect = () => {
  uni.showActionSheet({
    itemList: ['A4', 'A3', 'A5', 'B5'],
    success: (res) => {
      const sizes = ['A4', 'A3', 'A5', 'B5']
      selectedPageSize.value = sizes[res.tapIndex]
    }
  })
}

// 数量减少
const handleQtyDecrease = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

// 数量增加
const handleQtyIncrease = () => {
  if (quantity.value < 99) {
    quantity.value++
  }
}

// 单双面选择
const handleSideSelect = () => {
  uni.showActionSheet({
    itemList: ['单面', '双面'],
    success: (res) => {
      selectedSide.value = res.tapIndex === 0 ? '单面' : '双面'
    }
  })
}

// 提交
const handleSubmit = () => {
  if (!uploadedFile.value) {
    uni.showToast({ title: '请先上传文件', icon: 'none' })
    return
  }

  uni.showModal({
    title: '确认打印',
    content: `打印类型：${printTypes.value.find(t => t.id === selectedType.value).name}\n份数：${quantity.value}\n预计价格：¥${estimatedPrice.value}`,
    confirmColor: '#4080FF',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '提交成功', icon: 'success' })
      }
    }
  })
}

// 格式化文件大小
const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + 'B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + 'KB'
  return (bytes / (1024 * 1024)).toFixed(1) + 'MB'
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
  height: calc(100vh - 88rpx);
  box-sizing: border-box;
}

.intro-card {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #F0F5FF 0%, #FFFFFF 100%);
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

.type-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16rpx;
}

.type-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 10rpx;
  border-radius: 12rpx;
  background-color: #F5F6F8;
  border: 2rpx solid transparent;
}

.type-item.active {
  background-color: #E6F7FF;
  border-color: #4080FF;
}

.type-icon {
  font-size: 40rpx;
  margin-bottom: 8rpx;
}

.type-name {
  font-size: 22rpx;
  color: #303133;
  text-align: center;
}

.type-item.active .type-name {
  color: #4080FF;
}

.type-price {
  font-size: 20rpx;
  color: #909399;
  margin-top: 4rpx;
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

.file-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.file-name {
  font-size: 26rpx;
  color: #303133;
  margin-top: 16rpx;
  max-width: 400rpx;
  overflow: hidden;
  text-overflow: ellipsis;
}

.file-size {
  font-size: 24rpx;
  color: #909399;
  margin-top: 8rpx;
}

.remove-btn {
  position: absolute;
  top: -10rpx;
  right: -10rpx;
  width: 40rpx;
  height: 40rpx;
  background-color: #F5F6F8;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #F5F6F8;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-label {
  font-size: 28rpx;
  color: #303133;
}

.setting-control {
  display: flex;
  align-items: center;
}

.setting-control text {
  font-size: 28rpx;
  color: #606266;
  margin-right: 8rpx;
}

.quantity-control {
  display: flex;
  align-items: center;
}

.qty-btn {
  width: 56rpx;
  height: 56rpx;
  border-radius: 12rpx;
  background-color: #F5F6F8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  color: #606266;
}

.qty-value {
  font-size: 28rpx;
  color: #303133;
  margin: 0 24rpx;
  min-width: 60rpx;
  text-align: center;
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
