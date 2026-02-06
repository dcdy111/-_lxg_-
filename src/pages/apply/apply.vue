<template>
  <view class="page-container">
    <!-- 顶部蓝色渐变背景 -->
    <view class="header-bg">
      <!-- 装饰圆点 -->
      <view class="decorative-dot dot-1"></view>
      <view class="decorative-dot dot-2"></view>
      
      <view class="custom-navbar">
        <view class="navbar-left" @click="handleBack">
          <text style="font-size:32px;color:#FFFFFF">←</text>
        </view>
        <text class="navbar-title">申请接单员</text>
        <view class="navbar-right"></view>
      </view>
      
      <!-- 学校选择区域 - 融合在蓝色背景中 -->
      <view class="school-section">
        <view class="school-select" @click="handleSchoolSelect">
          <view class="school-label">
            <text class="required">*</text>
            <text>选择学校</text>
          </view>
          <view class="school-input">
            <text :class="{ 'school-placeholder': !school }">{{ school || '请选择学校' }}</text>
            <text style="font-size:28px;color:#909399">→</text>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 表单区域 -->
    <view class="form-section">
      <!-- 证件上传 -->
      <view class="form-card">
        <view class="card-header">
          <text class="card-title">证件上传</text>
          <text class="card-hint">点击图片上传学生证或学籍证明</text>
        </view>
        <view class="upload-area" @click="handleUpload">
          <view v-if="idCardImage" class="upload-preview">
            <image class="preview-image" :src="idCardImage" mode="aspectFit"></image>
            <view class="preview-overlay" @click.stop="removeImage">
              <text style="font-size:32px;color:#FFFFFF">✕</text>
            </view>
          </view>
          <view v-else class="upload-placeholder">
            <view class="id-card-illustration">
              <view class="id-card-icon">
                <text style="font-size:80px;color:#4080FF">📋</text>
              </view>
              <view class="scan-frame"></view>
            </view>
            <text class="upload-hint">点击上传证件</text>
          </view>
          
          <!-- 扫描框角标 -->
          <view class="corner corner-tl"></view>
          <view class="corner corner-tr"></view>
          <view class="corner corner-bl"></view>
          <view class="corner corner-br"></view>
        </view>
      </view>
      
      <!-- 个人信息 -->
      <view class="form-card">
        <view class="card-header">
          <text class="card-title">个人信息</text>
        </view>
        
        <view class="form-item">
          <view class="form-label">
            <text class="required">*</text>
            <text>姓名</text>
          </view>
          <input 
            class="form-input" 
            type="text" 
            placeholder="请输入真实姓名" 
            v-model="formData.name"
            placeholder-class="input-placeholder"
          />
        </view>
        <view class="form-divider"></view>
        
        <view class="form-item">
          <view class="form-label">
            <text class="required">*</text>
            <text>证件号</text>
          </view>
          <input 
            class="form-input" 
            type="idcard" 
            placeholder="请输入身份证号码" 
            v-model="formData.idCard"
            placeholder-class="input-placeholder"
          />
        </view>
        <view class="form-divider"></view>
        
        <view class="form-item">
          <view class="form-label">
            <text class="required">*</text>
            <text>手机号</text>
          </view>
          <input 
            class="form-input" 
            type="number" 
            placeholder="请输入手机号" 
            v-model="formData.phone"
            placeholder-class="input-placeholder"
          />
        </view>
      </view>
    </view>
    
    <!-- 底部说明 -->
    <view class="footer-section">
      <view class="fee-info-card">
        <view class="fee-header">
          <text style="font-size:32px;color:#4080FF">ℹ️</text>
          <text class="fee-title">手续费说明</text>
        </view>
        <text class="fee-desc">
          以下为本平台各项服务的手续费收费标准，请在申请前仔细阅读。平台将收取订单金额的5%作为服务费，接单员提现时需扣除相应手续费。
        </text>
      </view>
      
      <!-- 协议 -->
      <view class="agreement-row" @click="toggleAgreement">
        <view class="checkbox" :class="{ checked: agreementChecked }">
          <text v-if="agreementChecked" style="font-size:24px;color:#FFFFFF">✓</text>
        </view>
        <text class="agreement-text">我已同意并阅读</text>
        <text class="agreement-link">《申请接单员协议》</text>
      </view>
      
      <!-- 提交按钮 -->
      <view 
        class="submit-btn" 
        :class="{ disabled: !canSubmit }" 
        @click="handleSubmit"
      >
        <text>提交审核</text>
      </view>
    </view>
    
    <!-- 底部安全区域 -->
    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

// 学校
const school = ref('西南大学')

// 表单数据
const formData = ref({
  name: '',
  idCard: '',
  phone: ''
})

// 证件图片
const idCardImage = ref('')

// 协议勾选状态
const agreementChecked = ref(false)

// 是否可以提交
const canSubmit = computed(() => {
  return school.value && 
         formData.value.name && 
         formData.value.idCard && 
         formData.value.phone &&
         agreementChecked.value
})

// 学校选择
const handleSchoolSelect = () => {
  uni.showToast({
    title: '学校选择',
    icon: 'none'
  })
}

// 上传证件
const handleUpload = () => {
  uni.chooseImage({
    count: 1,
    success: (res) => {
      idCardImage.value = res.tempFilePaths[0]
      uni.showToast({
        title: '上传成功',
        icon: 'success'
      })
    }
  })
}

// 移除图片
const removeImage = () => {
  idCardImage.value = ''
}

// 切换协议勾选
const toggleAgreement = () => {
  agreementChecked.value = !agreementChecked.value
}

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 提交
const handleSubmit = () => {
  if (!school.value) {
    uni.showToast({
      title: '请选择学校',
      icon: 'none'
    })
    return
  }
  if (!formData.value.name) {
    uni.showToast({
      title: '请输入姓名',
      icon: 'none'
    })
    return
  }
  if (!formData.value.idCard) {
    uni.showToast({
      title: '请输入证件号',
      icon: 'none'
    })
    return
  }
  if (!formData.value.phone) {
    uni.showToast({
      title: '请输入手机号',
      icon: 'none'
    })
    return
  }
  if (!agreementChecked.value) {
    uni.showToast({
      title: '请同意协议',
      icon: 'none'
    })
    return
  }
  uni.showToast({
    title: '提交成功',
    icon: 'success'
  })
}
</script>

<style lang="scss" scoped>
/* 页面容器 */
.page-container {
  min-height: 100vh;
  background-color: #F5F6F8;
}

/* 顶部蓝色渐变背景 */
.header-bg {
  background: linear-gradient(135deg, #66A6FF 0%, #4080FF 50%, #3668D6 100%);
  padding: 120rpx 30rpx 40rpx;
  position: relative;
  overflow: hidden;
}

/* 装饰圆点 */
.decorative-dot {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
}

.dot-1 {
  width: 300rpx;
  height: 300rpx;
  top: -100rpx;
  right: -100rpx;
}

.dot-2 {
  width: 150rpx;
  height: 150rpx;
  bottom: 20rpx;
  left: -50rpx;
}

/* 自定义导航栏 */
.custom-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 88rpx;
  padding: 0 20rpx;
  margin-bottom: 20rpx;
}

.navbar-left,
.navbar-right {
  width: 60rpx;
}

.navbar-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #FFFFFF;
}

/* 学校选择区域 */
.school-section {
  margin-top: 20rpx;
}

.school-select {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10rpx);
  border-radius: 16rpx;
  padding: 20rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.2);
}

.school-label {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.required {
  color: #FFD700;
  margin-right: 8rpx;
  font-size: 28rpx;
}

.school-label text {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.9);
}

.school-input {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #FFFFFF;
  border-radius: 12rpx;
  padding: 16rpx 20rpx;
}

.school-input text {
  font-size: 28rpx;
  color: #303133;
}

.school-placeholder {
  color: #C0C4CC !important;
}

/* 表单区域 */
.form-section {
  padding: 0 30rpx;
  margin-top: -20rpx;
  position: relative;
  z-index: 10;
}

.form-card {
  background-color: #FFFFFF;
  border-radius: 24rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.card-header {
  margin-bottom: 20rpx;
}

.card-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #303133;
  display: block;
  margin-bottom: 8rpx;
}

.card-hint {
  font-size: 24rpx;
  color: #909399;
}

.form-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 0;
}

.form-label {
  display: flex;
  align-items: center;
  font-size: 28rpx;
  color: #303133;
}

.required {
  color: #FF4D4F;
  margin-right: 8rpx;
}

.form-input {
  flex: 1;
  text-align: right;
  font-size: 28rpx;
  color: #303133;
}

.input-placeholder {
  color: #C0C4CC;
}

.form-divider {
  height: 1rpx;
  background-color: #F5F6F8;
}

/* 上传区域 */
.upload-area {
  position: relative;
  width: 100%;
  height: 320rpx;
  background-color: #F0F5FF;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 2rpx dashed #4080FF;
}

.upload-preview {
  width: 100%;
  height: 100%;
  position: relative;
}

.preview-image {
  width: 100%;
  height: 100%;
}

.preview-overlay {
  position: absolute;
  top: 16rpx;
  right: 16rpx;
  width: 48rpx;
  height: 48rpx;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.id-card-illustration {
  position: relative;
  margin-bottom: 16rpx;
}

.id-card-icon {
  width: 120rpx;
  height: 80rpx;
  background: linear-gradient(135deg, #E6F1FF 0%, #D0E3FF 100%);
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.scan-frame {
  position: absolute;
  top: -10rpx;
  left: -10rpx;
  right: -10rpx;
  bottom: -10rpx;
  border: 4rpx solid rgba(64, 128, 255, 0.3);
  border-radius: 16rpx;
}

.upload-hint {
  font-size: 24rpx;
  color: #909399;
}

/* 扫描框角标 */
.corner {
  position: absolute;
  width: 24rpx;
  height: 24rpx;
  border-color: #4080FF;
  border-style: solid;
}

.corner-tl {
  top: 16rpx;
  left: 16rpx;
  border-width: 4rpx 0 0 4rpx;
}

.corner-tr {
  top: 16rpx;
  right: 16rpx;
  border-width: 4rpx 4rpx 0 0;
}

.corner-bl {
  bottom: 16rpx;
  left: 16rpx;
  border-width: 0 0 4rpx 4rpx;
}

.corner-br {
  bottom: 16rpx;
  right: 16rpx;
  border-width: 0 4rpx 4rpx 0;
}

/* 底部说明 */
.footer-section {
  padding: 30rpx;
  padding-bottom: calc(30rpx + env(safe-area-inset-bottom));
}

.fee-info-card {
  background-color: #E6F7FF;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 30rpx;
}

.fee-header {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.fee-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #303133;
  margin-left: 12rpx;
}

.fee-desc {
  font-size: 24rpx;
  color: #606266;
  line-height: 1.6;
  display: block;
}

/* 协议 */
.agreement-row {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30rpx;
}

.checkbox {
  width: 36rpx;
  height: 36rpx;
  border-radius: 8rpx;
  border: 2rpx solid #DCDFE6;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.checkbox.checked {
  background: linear-gradient(135deg, #66A6FF 0%, #4080FF 100%);
  border-color: #4080FF;
}

.agreement-text {
  font-size: 26rpx;
  color: #606266;
  margin-left: 12rpx;
}

.agreement-link {
  font-size: 26rpx;
  color: #4080FF;
}

/* 提交按钮 */
.submit-btn {
  background: linear-gradient(135deg, #66A6FF 0%, #4080FF 100%);
  color: #FFFFFF;
  padding: 28rpx;
  border-radius: 50rpx;
  text-align: center;
  font-size: 32rpx;
  font-weight: 600;
  box-shadow: 0 8rpx 24rpx rgba(64, 128, 255, 0.3);
  transition: all 0.2s ease;
}

.submit-btn:active {
  transform: scale(0.98);
}

.submit-btn.disabled {
  background: #C0C4CC;
  box-shadow: none;
}

/* 安全底部 */
.safe-bottom {
  height: env(safe-area-inset-bottom);
}
</style>
