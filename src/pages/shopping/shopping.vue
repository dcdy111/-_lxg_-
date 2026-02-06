<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">购物清单</text>
      <view class="navbar-right" @click="handleAdd">
        <text class="add-btn">添加</text>
      </view>
    </view>

    <!-- 清单列表 -->
    <scroll-view class="list-content" scroll-y>
      <view
        v-for="(item, index) in shoppingLists"
        :key="index"
        class="list-card"
        @click="handleListClick(item)"
      >
        <view class="list-header">
          <view class="list-icon" :style="{ background: item.iconBg }">
            <text class="list-emoji">{{ item.icon }}</text>
          </view>
          <view class="list-info">
            <text class="list-name">{{ item.name }}</text>
            <text class="list-count">{{ item.itemCount }}个物品</text>
          </view>
          <view class="list-status">
            <view class="status-tag" :class="{ completed: item.completed }">
              <text>{{ item.completed ? '已完成' : '进行中' }}</text>
            </view>
          </view>
        </view>

        <!-- 物品列表 -->
        <view class="items-section">
          <view
            v-for="(product, pIndex) in item.products.slice(0, 3)"
            :key="pIndex"
            class="product-item"
          >
            <view class="product-checkbox" @click.stop="handleToggle(item, product)">
              <text :style="{fontSize:'32px',color:product.checked ? '#52C41A' : '#C0C4CC'}">{{ product.checked ? '✓' : '✓' }}</text>
            </view>
            <text class="product-name" :class="{ completed: product.checked }">
              {{ product.name }}
            </text>
            <text class="product-qty">{{ product.qty }}</text>
          </view>
          <text v-if="item.products.length > 3" class="more-items">
            还有{{ item.products.length - 3 }}个物品...
          </text>
        </view>

        <view class="list-footer">
          <text class="list-date">{{ item.createTime }}</text>
          <view class="list-actions">
            <view class="action-btn" @click.stop="handleShare(item)">
              <text style="font-size:28px;color:#4080FF">📤</text>
              <text>分享</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 空状态 -->
      <view v-if="shoppingLists.length === 0" class="empty-state">
        <text style="font-size:80px;color:#C0C4CC">📝</text>
        <text class="empty-text">还没有购物清单</text>
        <view class="create-btn" @click="handleAdd">
          <text>创建清单</text>
        </view>
      </view>
    </scroll-view>

    <!-- 悬浮添加按钮 -->
    <view class="fab-btn" @click="handleAdd">
      <text style="font-size:40px;color:#FFFFFF">+</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 购物清单数据
const shoppingLists = ref([
  {
    id: 1,
    name: '日常用品采购',
    icon: '🛒',
    iconBg: 'linear-gradient(135deg, #FFF7E6 0%, #FFD591 100%)',
    itemCount: 5,
    completed: false,
    createTime: '创建于 2024-01-15',
    products: [
      { name: '洗发水', qty: '1瓶', checked: false },
      { name: '牙膏', qty: '2支', checked: true },
      { name: '洗面奶', qty: '1支', checked: false },
      { name: '沐浴露', qty: '1瓶', checked: false },
      { name: '牙刷', qty: '3支', checked: false }
    ]
  },
  {
    id: 2,
    name: '零食囤货',
    icon: '🍪',
    iconBg: 'linear-gradient(135deg, #FFF0F6 0%, #FFD6E7 100%)',
    itemCount: 4,
    completed: true,
    createTime: '创建于 2024-01-10',
    products: [
      { name: '薯片', qty: '3包', checked: true },
      { name: '可乐', qty: '6瓶', checked: true },
      { name: '坚果', qty: '2包', checked: true },
      { name: '巧克力', qty: '5块', checked: true }
    ]
  },
  {
    id: 3,
    name: '学习用品',
    icon: '📚',
    iconBg: 'linear-gradient(135deg, #E6F7FF 0%, #91D5FF 100%)',
    itemCount: 6,
    completed: false,
    createTime: '创建于 2024-01-12',
    products: [
      { name: '笔记本', qty: '5本', checked: false },
      { name: '中性笔', qty: '10支', checked: false },
      { name: '荧光笔', qty: '3支', checked: false },
      { name: '文件夹', qty: '2个', checked: false },
      { name: '便签纸', qty: '1包', checked: false },
      { name: '橡皮擦', qty: '2块', checked: false }
    ]
  }
])

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 添加清单
const handleAdd = () => {
  uni.showToast({ title: '添加购物清单', icon: 'none' })
}

// 清单点击
const handleListClick = (item) => {
  uni.showToast({ title: item.name, icon: 'none' })
}

// 切换物品状态
const handleToggle = (list, product) => {
  product.checked = !product.checked
  // 检查是否全部完成
  list.completed = list.products.every(p => p.checked)
}

// 分享清单
const handleShare = (item) => {
  uni.showToast({ title: '分享清单', icon: 'none' })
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
  font-weight: 500;
}

.list-content {
  padding: 20rpx;
  padding-bottom: 120rpx;
}

.list-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}

.list-header {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.list-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.list-emoji {
  font-size: 44rpx;
}

.list-info {
  flex: 1;
}

.list-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
  display: block;
}

.list-count {
  font-size: 24rpx;
  color: #909399;
}

.status-tag {
  font-size: 22rpx;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  background-color: #FFF7E6;
  color: #FF8D1A;
}

.status-tag.completed {
  background-color: #F6FFED;
  color: #52C41A;
}

.items-section {
  background-color: #F5F6F8;
  border-radius: 12rpx;
  padding: 16rpx 20rpx;
  margin-bottom: 16rpx;
}

.product-item {
  display: flex;
  align-items: center;
  padding: 12rpx 0;
}

.product-checkbox {
  margin-right: 16rpx;
}

.product-name {
  flex: 1;
  font-size: 26rpx;
  color: #303133;
}

.product-name.completed {
  text-decoration: line-through;
  color: #C0C4CC;
}

.product-qty {
  font-size: 24rpx;
  color: #909399;
}

.more-items {
  font-size: 22rpx;
  color: #909399;
  display: block;
  margin-top: 8rpx;
}

.list-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.list-date {
  font-size: 22rpx;
  color: #909399;
}

.list-actions {
  display: flex;
  gap: 24rpx;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.action-btn text {
  font-size: 24rpx;
  color: #4080FF;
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

.create-btn {
  background: linear-gradient(to right, #66A6FF, #4080FF);
  color: #FFFFFF;
  padding: 20rpx 60rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
  margin-top: 30rpx;
}

.fab-btn {
  position: fixed;
  right: 40rpx;
  bottom: 100rpx;
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  background: linear-gradient(to right, #66A6FF, #4080FF);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(64, 128, 255, 0.3);
}
</style>
