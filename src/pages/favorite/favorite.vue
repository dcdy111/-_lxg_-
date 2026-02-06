<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">我的收藏</text>
      <view class="navbar-right" @click="handleEdit">
        <text class="edit-btn">编辑</text>
      </view>
    </view>

    <!-- 收藏列表 -->
    <scroll-view class="favorite-list" scroll-y>
      <view
        v-for="(item, index) in favoriteList"
        :key="index"
        class="favorite-card"
        @click="handleItemClick(item)"
      >
        <image :src="item.image" mode="aspectFill" class="item-image"></image>
        <view class="item-content">
          <text class="item-title">{{ item.title }}</text>
          <text class="item-desc">{{ item.description }}</text>
          <view class="item-footer">
            <text class="item-price">¥{{ item.price }}</text>
            <text class="item-time">{{ item.time }}</text>
          </view>
        </view>
        <view class="delete-btn" @click.stop="handleDelete(item)">
          <text style="font-size:28px;color:#FF4D4F">🗑️</text>
        </view>
      </view>

      <!-- 空状态 -->
      <view v-if="favoriteList.length === 0" class="empty-state">
        <text style="font-size:80px;color:#C0C4CC">⭐</text>
        <text class="empty-text">还没有收藏内容</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 收藏列表
const favoriteList = ref([
  {
    id: 1,
    title: 'iPad Air 5 256GB',
    description: '99新，无划痕，配件齐全',
    price: '2800.00',
    image: 'https://via.placeholder.com/200x200/4080FF/FFFFFF?text=iPad',
    time: '收藏于 2024-01-15'
  },
  {
    id: 2,
    title: '高等数学教材',
    description: '8成新，笔记少',
    price: '25.00',
    image: 'https://via.placeholder.com/200x200/52C41A/FFFFFF?text=教材',
    time: '收藏于 2024-01-12'
  },
  {
    id: 3,
    title: '折叠自行车',
    description: '9成新，可折叠便于存放',
    price: '180.00',
    image: 'https://via.placeholder.com/200x200/FF8D1A/FFFFFF?text=自行车',
    time: '收藏于 2024-01-10'
  }
])

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 编辑
const handleEdit = () => {
  uni.showToast({ title: '编辑收藏', icon: 'none' })
}

// 点击
const handleItemClick = (item) => {
  uni.showToast({ title: item.title, icon: 'none' })
}

// 删除
const handleDelete = (item) => {
  uni.showModal({
    title: '确认取消收藏',
    content: `取消收藏「${item.title}」？`,
    confirmColor: '#FF4D4F',
    success: (res) => {
      if (res.confirm) {
        const index = favoriteList.value.findIndex(f => f.id === item.id)
        if (index > -1) {
          favoriteList.value.splice(index, 1)
          uni.showToast({ title: '已取消收藏', icon: 'success' })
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

.edit-btn {
  font-size: 28rpx;
  color: #4080FF;
}

.favorite-list {
  padding: 20rpx;
}

.favorite-card {
  display: flex;
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  position: relative;
}

.item-image {
  width: 180rpx;
  height: 180rpx;
  border-radius: 12rpx;
  flex-shrink: 0;
}

.item-content {
  flex: 1;
  margin-left: 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.item-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #303133;
}

.item-desc {
  font-size: 24rpx;
  color: #909399;
  margin-top: 8rpx;
}

.item-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16rpx;
}

.item-price {
  font-size: 32rpx;
  font-weight: 600;
  color: #FF4D4F;
}

.item-time {
  font-size: 22rpx;
  color: #909399;
}

.delete-btn {
  position: absolute;
  top: 20rpx;
  right: 20rpx;
  padding: 10rpx;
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
</style>
