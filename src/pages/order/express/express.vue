<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">快递代取</text>
      <view class="navbar-right"></view>
    </view>

    <!-- 主要内容 -->
    <scroll-view class="main-content" scroll-y>
      <!-- 服务介绍 -->
      <view class="intro-card">
        <view class="intro-icon">
          <text class="icon-emoji">📦</text>
        </view>
        <view class="intro-text">
          <text class="intro-title">快递代取</text>
          <text class="intro-desc">在校内取件点帮您取快递送到宿舍</text>
        </view>
      </view>

      <!-- 取件信息表单 -->
      <view class="form-card">
        <text class="form-title">取件信息</text>
        
        <view class="form-item">
          <text class="form-label">快递公司</text>
          <view class="form-input" @click="handleSelectCompany">
            <text>{{ selectedCompany || '请选择快递公司' }}</text>
            <text style="font-size:24px;color:#C0C4CC">→</text>
          </view>
        </view>
        
        <view class="form-item">
          <text class="form-label">取件码</text>
          <input 
            class="form-input" 
            type="text" 
            placeholder="请输入取件码" 
            v-model="pickupCode"
          />
        </view>
        
        <view class="form-item">
          <text class="form-label">取件地点</text>
          <view class="form-input" @click="handleSelectLocation">
            <text>{{ selectedLocation || '请选择取件地点' }}</text>
            <text style="font-size:24px;color:#C0C4CC">→</text>
          </view>
        </view>
        
        <view class="form-item">
          <text class="form-label">送达地址</text>
          <input 
            class="form-input" 
            type="text" 
            placeholder="如：新区宿舍二区3号楼301" 
            v-model="deliveryAddress"
          />
        </view>
        
        <view class="form-item">
          <text class="form-label">备注</text>
          <textarea 
            class="form-textarea" 
            placeholder="如有特殊要求请在此说明" 
            v-model="remark"
          ></textarea>
        </view>
      </view>

      <!-- 费用预估 -->
      <view class="fee-card">
        <view class="fee-header">
          <text class="fee-title">费用预估</text>
        </view>
        <view class="fee-row">
          <text class="fee-label">基础费用</text>
          <text class="fee-value">¥3.00</text>
        </view>
        <view class="fee-row">
          <text class="fee-label">小件加价</text>
          <text class="fee-value">¥0.00</text>
        </view>
        <view class="fee-divider"></view>
        <view class="fee-row total">
          <text class="fee-label">预计总价</text>
          <text class="fee-value price">¥3.00</text>
        </view>
      </view>
    </scroll-view>

    <!-- 底部操作栏 -->
    <view class="footer-bar">
      <view class="price-info">
        <text class="price-label">预计：</text>
        <text class="price-value">¥3.00</text>
      </view>
      <view class="submit-btn" @click="handleSubmit">
        <text>发布订单</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 快递公司列表
const companies = ['中通快递', '圆通快递', '申通快递', '韵达快递', '极兔快递', '顺丰快递', '京东快递', '邮政快递', '其他']

// 取件地点列表
const locations = ['东区快递驿站', '西区快递驿站', '南区快递驿站', '北区快递驿站', '图书馆快递柜', '食堂快递柜']

// 表单数据
const selectedCompany = ref('')
const pickupCode = ref('')
const selectedLocation = ref('')
const deliveryAddress = ref('')
const remark = ref('')

// 选择快递公司
const handleSelectCompany = () => {
  uni.showActionSheet({
    itemList: companies,
    success: (res) => {
      selectedCompany.value = companies[res.tapIndex]
    }
  })
}

// 选择取件地点
const handleSelectLocation = () => {
  uni.showActionSheet({
    itemList: locations,
    success: (res) => {
      selectedLocation.value = locations[res.tapIndex]
    }
  })
}

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 提交订单
const handleSubmit = () => {
  if (!selectedCompany.value) {
    uni.showToast({ title: '请选择快递公司', icon: 'none' })
    return
  }
  if (!pickupCode.value) {
    uni.showToast({ title: '请输入取件码', icon: 'none' })
    return
  }
  if (!selectedLocation.value) {
    uni.showToast({ title: '请选择取件地点', icon: 'none' })
    return
  }
  if (!deliveryAddress.value) {
    uni.showToast({ title: '请输入送达地址', icon: 'none' })
    return
  }
  
  uni.showModal({
    title: '确认发布',
    content: '快递代取订单，预计费用 ¥3.00',
    confirmColor: '#4080FF',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '订单发布成功', icon: 'success' })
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
  background: linear-gradient(135deg, #F3E8FF 0%, #D8B4FE 100%);
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.intro-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 20rpx;
  background: linear-gradient(135deg, #9C27B0 0%, #673AB7 100%);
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
}

.form-textarea {
  width: 100%;
  height: 120rpx;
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

.fee-value {
  font-size: 28rpx;
  color: #303133;
}

.fee-value.price {
  font-size: 36rpx;
  font-weight: 600;
  color: #FF4D4F;
}

.fee-divider {
  height: 1rpx;
  background-color: #F5F6F8;
  margin: 16rpx 0;
}

.fee-row.total {
  padding-top: 16rpx;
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
