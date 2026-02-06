<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">我的地址</text>
      <view class="navbar-right" @click="handleAdd">
        <text class="add-btn">添加</text>
      </view>
    </view>

    <!-- 地址列表 -->
    <scroll-view class="address-list" scroll-y>
      <view
        v-for="(addr, index) in addressList"
        :key="index"
        class="address-card"
        @click="handleAddressClick(addr)"
      >
        <view class="address-header">
          <view class="user-info">
            <text class="user-name">{{ addr.name }}</text>
            <text class="user-phone">{{ addr.phone }}</text>
          </view>
          <view class="address-tag" v-if="addr.isDefault">
            <text>默认</text>
          </view>
        </view>
        <view class="address-content">
          <text class="address-text">{{ addr.province }}{{ addr.city }}{{ addr.detail }}</text>
        </view>
        <view class="address-actions">
          <view class="action-item" @click.stop="handleSetDefault(addr)">
            <text style="font-size:28px;color:#909399">✓</text>
            <text>设为默认</text>
          </view>
          <view class="action-item" @click.stop="handleEdit(addr)">
            <text style="font-size:28px;color:#4080FF">✏️</text>
            <text>编辑</text>
          </view>
          <view class="action-item" @click.stop="handleDelete(addr)">
            <text style="font-size:28px;color:#FF4D4F">🗑️</text>
            <text>删除</text>
          </view>
        </view>
      </view>

      <!-- 空状态 -->
      <view v-if="addressList.length === 0" class="empty-state">
        <text style="font-size:80px;color:#C0C4CC">📍</text>
        <text class="empty-text">还没有收货地址</text>
        <view class="add-btn-box" @click="handleAdd">
          <text>添加地址</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 地址列表
const addressList = ref([
  {
    id: 1,
    name: '张枝龙',
    phone: '138****1234',
    province: '黑龙江省',
    city: '牡丹江市',
    detail: '西安区平安街1号 牡丹江师范学院东区宿舍3号楼302',
    isDefault: true
  },
  {
    id: 2,
    name: '张枝龙',
    phone: '138****5678',
    province: '黑龙江省',
    city: '哈尔滨市',
    detail: '南岗区学府路74号',
    isDefault: false
  }
])

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 添加
const handleAdd = () => {
  uni.showToast({ title: '添加地址', icon: 'none' })
}

// 地址点击
const handleAddressClick = (addr) => {
  uni.showToast({ title: addr.detail, icon: 'none' })
}

// 设为默认
const handleSetDefault = (addr) => {
  addressList.value.forEach(a => {
    a.isDefault = (a.id === addr.id)
  })
  uni.showToast({ title: '已设为默认', icon: 'success' })
}

// 编辑
const handleEdit = (addr) => {
  uni.showToast({ title: '编辑地址', icon: 'none' })
}

// 删除
const handleDelete = (addr) => {
  uni.showModal({
    title: '确认删除',
    content: '确定删除该收货地址吗？',
    confirmColor: '#FF4D4F',
    success: (res) => {
      if (res.confirm) {
        const index = addressList.value.findIndex(a => a.id === addr.id)
        if (index > -1) {
          addressList.value.splice(index, 1)
          uni.showToast({ title: '已删除', icon: 'success' })
        }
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

.add-btn {
  font-size: 28rpx;
  color: #4080FF;
}

.address-list {
  padding: 20rpx;
}

.address-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}

.address-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16rpx;
}

.user-info {
  display: flex;
  align-items: center;
}

.user-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
  margin-right: 20rpx;
}

.user-phone {
  font-size: 28rpx;
  color: #606266;
}

.address-tag {
  background-color: #E6F7FF;
  color: #4080FF;
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 6rpx;
}

.address-content {
  margin-bottom: 16rpx;
}

.address-text {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.5;
}

.address-actions {
  display: flex;
  gap: 32rpx;
  padding-top: 16rpx;
  border-top: 1rpx solid #F5F6F8;
}

.action-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.action-item text {
  font-size: 24rpx;
  color: #909399;
}

.action-item:nth-child(1) text {
  color: #909399;
}

.action-item:nth-child(2) text {
  color: #4080FF;
}

.action-item:nth-child(3) text {
  color: #FF4D4F;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
}

.empty-text {
  font-size: 28rpx;
  color: #909399;
  margin-top: 20rpx;
}

.add-btn-box {
  background: linear-gradient(to right, #66A6FF, #4080FF);
  color: #FFFFFF;
  padding: 20rpx 60rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
  margin-top: 30rpx;
}
</style>
