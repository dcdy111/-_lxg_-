<template>
  <view class="page-container">
    <!-- 顶部蓝色渐变背景 -->
    <view class="header-bg">
      <!-- 装饰圆点 -->
      <view class="decorative-dot dot-1"></view>
      <view class="decorative-dot dot-2"></view>
      <view class="decorative-dot dot-3"></view>
    </view>
    
    <!-- 自定义导航栏 - 白色文字叠加在蓝色背景上 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#FFFFFF">←</text>
      </view>
      <text class="navbar-title">个人资料</text>
      <view class="navbar-right"></view>
    </view>
    
    <!-- 头像区域 -->
    <view class="avatar-section">
      <view class="avatar-container">
        <!-- 头像上传 - 使用原生替代 -->
        <view class="avatar-wrapper" @click="handleAvatarClick">
          <view class="avatar-native">
            <image 
              v-if="userInfo.avatar" 
              :src="userInfo.avatar" 
              class="avatar-image"
              mode="aspectFill"
            ></image>
            <text v-else class="avatar-emoji">👤</text>
          </view>
          <!-- 相机图标覆盖层 -->
          <view class="camera-overlay">
            <view class="camera-icon">
              <text style="font-size:32px;color:#FFFFFF">📷</text>
            </view>
          </view>
        </view>
        <text class="avatar-tip">点击更换头像</text>
      </view>
    </view>
    
    <!-- 表单区域 -->
    <view class="form-section">
      <view class="form-card">
        <!-- 标题 -->
        <view class="form-header">
          <text class="form-title">个人资料</text>
        </view>
        
        <!-- ID（不可修改） -->
        <view class="form-item">
          <view class="form-label-row">
            <text class="form-label">ID</text>
            <text class="form-label-hint">（不可修改）</text>
          </view>
          <view class="form-value">
            <text class="id-text">{{ userInfo.id }}</text>
          </view>
        </view>
        <view class="form-divider"></view>
        
        <!-- 昵称 -->
        <view class="form-item">
          <view class="form-label-row">
            <text class="form-label">昵称</text>
            <text class="required-star">*</text>
          </view>
          <input 
            class="form-input" 
            type="text" 
            placeholder="请输入昵称" 
            v-model="userInfo.name"
            placeholder-class="input-placeholder"
          />
        </view>
        <view class="form-divider"></view>
        
        <!-- 真实姓名 -->
        <view class="form-item">
          <view class="form-label-row">
            <text class="form-label">真实姓名</text>
            <text class="required-star">*</text>
          </view>
          <input 
            class="form-input" 
            type="text" 
            placeholder="请输入真实姓名" 
            v-model="userInfo.realName"
            placeholder-class="input-placeholder"
          />
        </view>
        <view class="form-divider"></view>
        
        <!-- 性别 -->
        <view class="form-item">
          <view class="form-label-row">
            <text class="form-label">性别</text>
            <text class="required-star">*</text>
          </view>
          <view class="gender-selector">
            <view 
              class="gender-option"
              :class="{ active: userInfo.gender === 'male' }"
              @click="handleGenderSelect('male')"
            >
              <view class="gender-icon">👦</view>
              <text>男</text>
            </view>
            <view 
              class="gender-option"
              :class="{ active: userInfo.gender === 'female' }"
              @click="handleGenderSelect('female')"
            >
              <view class="gender-icon">👧</view>
              <text>女</text>
            </view>
          </view>
        </view>
        <view class="form-divider"></view>
        
        <!-- 学校 -->
        <view class="form-item" @click="handleSchoolSelect">
          <view class="form-label-row">
            <text class="form-label">我的学校</text>
            <text class="required-star">*</text>
          </view>
          <view class="form-value">
            <text :class="{ 'value-placeholder': !userInfo.school }">{{ userInfo.school || '请选择学校' }}</text>
            <text style="font-size:28px;color:#C0C4CC">→</text>
          </view>
        </view>
        <view class="form-divider"></view>
        
        <!-- 专业 -->
        <view class="form-item">
          <view class="form-label-row">
            <text class="form-label">专业</text>
          </view>
          <input 
            class="form-input" 
            type="text" 
            placeholder="请输入您的专业" 
            v-model="userInfo.major"
            placeholder-class="input-placeholder"
          />
        </view>
        <view class="form-divider"></view>
        
        <!-- 个性签名 -->
        <view class="form-item signature-item">
          <view class="form-label-row">
            <text class="form-label">个性签名</text>
          </view>
          <textarea 
            class="form-textarea" 
            placeholder="请输入个性签名，展现你的个性..." 
            v-model="userInfo.signature"
            placeholder-class="textarea-placeholder"
            :maxlength="100"
          ></textarea>
          <text class="signature-count">{{ userInfo.signature.length }}/100</text>
        </view>
      </view>
    </view>
    
    <!-- 底部按钮 -->
    <view class="footer-section">
      <view class="save-btn" @click="handleSave">
        <text>保存资料</text>
      </view>
      <view class="logout-btn" @click="handleLogout">
        <text>退出登录</text>
      </view>
    </view>
    
    <!-- 头像上传弹窗 - 原生替代 -->
    <view v-if="showAvatarPopup" class="popup-mask" @click="showAvatarPopup = false">
      <view class="avatar-popup" @click.stop>
        <view class="popup-header">
          <text class="popup-cancel" @click="showAvatarPopup = false">取消</text>
          <text class="popup-title">更换头像</text>
          <text class="popup-confirm" @click="confirmAvatar">确定</text>
        </view>
        <view class="popup-content">
          <view class="avatar-preview-large">
            <view class="avatar-native avatar-large">
              <image 
                v-if="tempAvatar" 
                :src="tempAvatar" 
                class="avatar-image"
                mode="aspectFill"
              ></image>
              <text v-else class="avatar-emoji">👤</text>
            </view>
          </view>
          <view class="upload-actions">
            <view class="upload-btn" @click="chooseImage">
              <text style="font-size:48px;color:#4080FF">📷</text>
              <text>从相册选择</text>
            </view>
            <view class="upload-btn" @click="takePhoto">
              <text style="font-size:48px;color:#52C41A">📷</text>
              <text>拍照</text>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 底部安全区域 -->
    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 用户信息
const userInfo = ref({
  name: '张枝龙',
  id: '80131',
  realName: '张枝龙',
  gender: 'female',
  school: '西南大学',
  major: '',
  signature: '因为有能力，所以我自信！',
  avatar: ''
})

// 头像上传相关
const showAvatarPopup = ref(false)
const tempAvatar = ref('')

// 点击头像
const handleAvatarClick = () => {
  tempAvatar.value = userInfo.value.avatar
  showAvatarPopup.value = true
}

// 选择图片
const chooseImage = () => {
  uni.chooseImage({
    count: 1,
    success: (res) => {
      tempAvatar.value = res.tempFilePaths[0]
    }
  })
}

// 拍照
const takePhoto = () => {
  uni.chooseImage({
    count: 1,
    sourceType: ['camera'],
    success: (res) => {
      tempAvatar.value = res.tempFilePaths[0]
    }
  })
}

// 确认头像
const confirmAvatar = () => {
  userInfo.value.avatar = tempAvatar.value
  showAvatarPopup.value = false
  uni.showToast({
    title: '头像已更新',
    icon: 'success'
  })
}

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 性别选择
const handleGenderSelect = (gender) => {
  userInfo.value.gender = gender
}

// 学校选择
const handleSchoolSelect = () => {
  uni.showToast({
    title: '学校选择',
    icon: 'none'
  })
}

// 保存
const handleSave = () => {
  if (!userInfo.value.name.trim()) {
    uni.showToast({
      title: '请输入昵称',
      icon: 'none'
    })
    return
  }
  if (!userInfo.value.realName.trim()) {
    uni.showToast({
      title: '请输入真实姓名',
      icon: 'none'
    })
    return
  }
  uni.showToast({
    title: '保存成功',
    icon: 'success'
  })
}

// 退出登录
const handleLogout = () => {
  uni.showModal({
    title: '提示',
    content: '确定要退出登录吗？',
    confirmColor: '#4080FF',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({
          title: '已退出登录',
          icon: 'none'
        })
      }
    }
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
  height: 280rpx;
  background: linear-gradient(135deg, #66A6FF 0%, #4080FF 50%, #3668D6 100%);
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
  width: 200rpx;
  height: 200rpx;
  top: -50rpx;
  right: -50rpx;
}

.dot-2 {
  width: 100rpx;
  height: 100rpx;
  bottom: 20rpx;
  right: 100rpx;
}

.dot-3 {
  width: 60rpx;
  height: 60rpx;
  bottom: -20rpx;
  left: 50%;
  background: rgba(255, 255, 255, 0.15);
}

/* 自定义导航栏 */
.custom-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 88rpx;
  padding: 0 20rpx;
  background-color: transparent;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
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

/* 头像区域 */
.avatar-section {
  margin-top: -100rpx;
  padding: 0;
  display: flex;
  justify-content: center;
  position: relative;
  z-index: 10;
}

.avatar-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar-wrapper {
  position: relative;
  width: 160rpx;
  height: 160rpx;
}

.avatar-placeholder {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #E6F1FF 0%, #D0E3FF 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-emoji {
  font-size: 80rpx;
}

.camera-overlay {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 56rpx;
  height: 56rpx;
  background: linear-gradient(135deg, #66A6FF 0%, #4080FF 100%);
  border-radius: 50%;
  border: 4rpx solid #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(64, 128, 255, 0.3);
}

.camera-icon {
  width: 40rpx;
  height: 40rpx;
  background: linear-gradient(135deg, #66A6FF 0%, #4080FF 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-tip {
  font-size: 24rpx;
  color: #909399;
  margin-top: 16rpx;
}

/* ==================== 弹窗遮罩 ==================== */
.popup-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

/* 表单区域 */
.form-section {
  padding: 30rpx;
  margin-top: 10rpx;
}

.form-card {
  background-color: #FFFFFF;
  border-radius: 24rpx;
  padding: 0 8rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);
}

.form-header {
  padding: 30rpx 24rpx 20rpx;
  border-bottom: 1rpx solid #F5F6F8;
  margin-bottom: 10rpx;
}

.form-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #303133;
}

.form-item {
  display: flex;
  flex-direction: column;
  padding: 24rpx;
}

.form-label-row {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
}

.form-label {
  font-size: 28rpx;
  color: #303133;
  font-weight: 500;
}

.form-label-hint {
  font-size: 24rpx;
  color: #909399;
  margin-left: 8rpx;
}

.required-star {
  color: #FF4D4F;
  margin-left: 8rpx;
  font-size: 28rpx;
}

.form-value {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  font-size: 28rpx;
  color: #606266;
}

.id-text {
  font-size: 28rpx;
  color: #909399;
}

.value-placeholder {
  color: #C0C4CC !important;
}

.form-input {
  width: 100%;
  text-align: right;
  font-size: 28rpx;
  color: #303133;
  background-color: #F5F6F8;
  border-radius: 12rpx;
  padding: 16rpx 20rpx;
}

.input-placeholder {
  color: #C0C4CC;
}

.form-divider {
  height: 1rpx;
  background-color: #F5F6F8;
  margin: 0 24rpx;
}

/* 性别选择 */
.gender-selector {
  display: flex;
  gap: 24rpx;
  width: 100%;
}

.gender-option {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20rpx;
  border-radius: 16rpx;
  background-color: #F5F6F8;
  border: 2rpx solid transparent;
  transition: all 0.3s ease;
}

.gender-option.active {
  background-color: #E6F7FF;
  border-color: #4080FF;
}

.gender-icon {
  font-size: 36rpx;
  margin-right: 12rpx;
}

.gender-option text {
  font-size: 28rpx;
  color: #606266;
  font-weight: 500;
}

.gender-option.active text {
  color: #4080FF;
}

/* 个性签名 */
.signature-item {
  align-items: flex-start;
}

.form-textarea {
  width: 100%;
  height: 160rpx;
  background-color: #F5F6F8;
  border-radius: 16rpx;
  padding: 20rpx;
  font-size: 28rpx;
  color: #303133;
  line-height: 1.6;
}

.textarea-placeholder {
  color: #C0C4CC;
}

.signature-count {
  font-size: 22rpx;
  color: #909399;
  margin-top: 12rpx;
  text-align: right;
}

/* 底部按钮 */
.footer-section {
  padding: 40rpx 30rpx;
  padding-bottom: calc(40rpx + env(safe-area-inset-bottom));
}

.save-btn {
  background: linear-gradient(135deg, #66A6FF 0%, #4080FF 100%);
  color: #FFFFFF;
  padding: 28rpx;
  border-radius: 50rpx;
  text-align: center;
  font-size: 32rpx;
  font-weight: 600;
  margin-bottom: 20rpx;
  box-shadow: 0 8rpx 24rpx rgba(64, 128, 255, 0.3);
}

.save-btn:active {
  transform: scale(0.98);
}

.logout-btn {
  text-align: center;
  padding: 28rpx;
  font-size: 28rpx;
  color: #909399;
}

/* 头像弹窗 */
.avatar-popup {
  background-color: #FFFFFF;
  border-radius: 24rpx 24rpx 0 0;
  overflow: hidden;
}

.popup-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #F5F6F8;
}

.popup-cancel {
  font-size: 28rpx;
  color: #909399;
}

.popup-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #303133;
}

.popup-confirm {
  font-size: 28rpx;
  color: #4080FF;
  font-weight: 500;
}

.popup-content {
  padding: 40rpx 30rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar-preview-large {
  margin-bottom: 40rpx;
}

.upload-actions {
  display: flex;
  gap: 40rpx;
  width: 100%;
}

.upload-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30rpx;
  background-color: #F5F6F8;
  border-radius: 16rpx;
}

.upload-btn text {
  font-size: 26rpx;
  color: #606266;
  margin-top: 12rpx;
}

/* 安全底部 */
.safe-bottom {
  height: env(safe-area-inset-bottom);
}
</style>
