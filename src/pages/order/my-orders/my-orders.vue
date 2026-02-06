<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">订单明细</text>
      <view class="navbar-right"></view>
    </view>
    
    <!-- 顶部筛选 - 吸顶 -->
    <view class="filter-section" :class="{ 'filter-sticky': isSticky }">
      <!-- Tab栏 - 原生替代 -->
      <view class="tabs-native">
        <view 
          v-for="(item, index) in statusList" 
          :key="index"
          class="tabs-item"
          :class="{ active: currentTab === index }"
          @click="handleTabChange(index)"
        >
          <text>{{ item.name }}</text>
          <view v-if="currentTab === index" class="tabs-active-bar"></view>
        </view>
      </view>
      
      <!-- 搜索栏容器 -->
      <view class="search-container">
        <view class="search-input">
          <text style="font-size:28px;color:#909399">🔍</text>
          <input 
            type="text" 
            placeholder="请输入内容" 
            v-model="searchKeyword"
            @confirm="handleSearch"
          />
        </view>
        <view class="filter-dropdown" @click="handleFilterClick">
          <text>{{ currentFilter }}</text>
          <text style="font-size:24px;color:#606266">▼</text>
        </view>
      </view>
    </view>
    
    <!-- 订单列表 -->
    <scroll-view class="order-list" scroll-y :scroll-into-view="scrollIntoView" @scroll="handleScroll">
      <view 
        v-for="(order, index) in filteredOrderList" 
        :key="order.id"
        class="order-card"
        @click="handleOrderClick(order)"
      >
        <!-- Part A: 雇主信息（顶部） -->
        <view class="employer-section">
          <view class="employer-left">
            <!-- 原生头像替代 -->
            <view class="avatar-native">
              <image 
                v-if="order.employer.avatar" 
                :src="order.employer.avatar" 
                class="avatar-image"
                mode="aspectFill"
              ></image>
              <text v-else class="avatar-emoji">👤</text>
            </view>
            <view class="employer-info">
              <text class="employer-name">{{ order.employer.name }}</text>
              <text class="employer-id">ID:{{ order.employer.id }}</text>
            </view>
            <!-- 服务标签 -->
            <view class="service-tag" :style="{ background: order.tagBg, color: order.tagColor }">
              {{ order.serviceName }}
            </view>
          </view>
          <!-- 状态文字（右侧） -->
          <text class="order-status" :style="{ color: order.statusColor }">
            {{ order.statusText }}
          </text>
        </view>
        
        <!-- Part B: 接单员信息（中间） -->
        <view class="runner-section">
          <!-- 头部：图标+文字"接单员" + 评分五星 -->
          <view class="runner-header">
            <view class="runner-title-row">
              <text style="font-size:28px;color:#909399">👤</text>
              <text class="runner-label">接单员</text>
            </view>
            <view class="runner-rate">
              <!-- 星级评分 - 原生替代 -->
              <view class="rate-stars">
                <text v-for="i in 5" :key="i" class="star" :class="{ filled: i <= 5 }">★</text>
              </view>
              <text class="rate-text">5.0</text>
            </view>
          </view>
          <!-- 内容：接单员头像+名字+ID -->
          <view class="runner-content">
            <view class="runner-avatar">
              <text>🏃</text>
            </view>
            <text class="runner-name">{{ order.runner.name }}</text>
            <text class="runner-id">ID:{{ order.runner.id }}</text>
          </view>
        </view>
        
        <!-- Part C: 金额信息 -->
        <view class="money-row">
          <text class="order-amount">订单金额 ¥{{ order.orderAmount }}</text>
          <text class="order-time">{{ order.orderTime }}</text>
        </view>
      </view>
      
      <!-- 到底提示 -->
      <view class="bottom-tip">
        <text>— 已显示全部订单 —</text>
      </view>
    </scroll-view>
    
    <!-- 底部安全区域 -->
    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

// 状态列表
const statusList = ref([
  { name: '待接单', value: 'pending' },
  { name: '进行中', value: 'in_progress' },
  { name: '待确认', value: 'pending_confirm' },
  { name: '已完成', value: 'completed' }
])

// 当前选中的Tab索引
const currentTab = ref(0)
const searchKeyword = ref('')
const currentFilter = ref('全部')
const isSticky = ref(false)
const scrollIntoView = ref('')

// 模拟数据
const orderList = ref([
  {
    id: '1001',
    status: 'completed',
    statusText: '待评价',
    statusColor: '#52C41A',
    serviceName: '帮我送',
    tagBg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    tagColor: '#FFFFFF',
    employer: {
      name: '张张',
      id: '10086',
      avatar: ''
    },
    runner: {
      name: '王同学',
      id: '10021',
      avatar: ''
    },
    orderAmount: '28.00',
    orderTime: '10-23 14:30'
  },
  {
    id: '1002',
    status: 'pending_confirm',
    statusText: '待确认',
    statusColor: '#FF8D1A',
    serviceName: '帮我取',
    tagBg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    tagColor: '#FFFFFF',
    employer: {
      name: '李雷',
      id: '10088',
      avatar: ''
    },
    runner: {
      name: '赵同学',
      id: '10022',
      avatar: ''
    },
    orderAmount: '15.00',
    orderTime: '10-23 10:20'
  },
  {
    id: '1003',
    status: 'in_progress',
    statusText: '进行中',
    statusColor: '#4080FF',
    serviceName: '帮我排',
    tagBg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    tagColor: '#FFFFFF',
    employer: {
      name: '韩梅梅',
      id: '10090',
      avatar: ''
    },
    runner: {
      name: '钱同学',
      id: '10023',
      avatar: ''
    },
    orderAmount: '35.00',
    orderTime: '10-22 09:15'
  },
  {
    id: '1004',
    status: 'pending',
    statusText: '待接单',
    statusColor: '#FF4D4F',
    serviceName: '帮我做',
    tagBg: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    tagColor: '#FFFFFF',
    employer: {
      name: 'Tom',
      id: '10092',
      avatar: ''
    },
    runner: {
      name: '孙同学',
      id: '10024',
      avatar: ''
    },
    orderAmount: '50.00',
    orderTime: '10-21 16:45'
  }
])

// 计算属性：根据Tab筛选
const filteredOrderList = computed(() => {
  if (currentTab.value === 0) {
    return orderList.value.filter(item => item.status === 'pending')
  } else if (currentTab.value === 1) {
    return orderList.value.filter(item => item.status === 'in_progress')
  } else if (currentTab.value === 2) {
    return orderList.value.filter(item => item.status === 'pending_confirm')
  } else {
    return orderList.value.filter(item => item.status === 'completed')
  }
})

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// Tab切换
const handleTabChange = (index) => {
  currentTab.value = index
  scrollIntoView.value = ''
}

// 搜索
const handleSearch = () => {
  uni.showToast({ title: '搜索：' + searchKeyword.value, icon: 'none' })
}

// 筛选点击
const handleFilterClick = () => {
  uni.showActionSheet({
    itemList: ['全部', '近三天', '近一周', '近一月'],
    success: (res) => {
      const options = ['全部', '近三天', '近一周', '近一月']
      currentFilter.value = options[res.tapIndex]
    }
  })
}

// 订单点击
const handleOrderClick = (order) => {
  uni.showToast({ title: '订单ID：' + order.id, icon: 'none' })
}

// 滚动处理
const handleScroll = (e) => {
  isSticky.value = e.detail.scrollTop > 50
}

onMounted(() => {
  uni.onPageScroll((res) => {
    isSticky.value = res.scrollTop > 50
  })
})

onUnmounted(() => {
  uni.offPageScroll()
})
</script>

<style lang="scss" scoped>
/* ==================== 页面容器 ==================== */
.page-container {
  min-height: 100vh;
  background-color: #F5F6F8;
}

/* ==================== 自定义导航栏 ==================== */
.custom-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 30rpx;
  padding-top: 60rpx;
  background-color: #FFFFFF;
  position: sticky;
  top: 0;
  z-index: 200;
}

.navbar-left,
.navbar-right {
  width: 80rpx;
}

.navbar-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #303133;
}

/* ==================== 顶部筛选区域 ==================== */
.filter-section {
  background-color: #FFFFFF;
  transition: all 0.3s;
}

.filter-section.filter-sticky {
  position: sticky;
  top: 120rpx;
  z-index: 100;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

/* 原生Tabs替代 */
.tabs-native {
  display: flex;
  padding: 0 20rpx;
  border-bottom: 1rpx solid #F0F0F0;
}

.tabs-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24rpx 0;
  position: relative;
  cursor: pointer;
}

.tabs-item text {
  font-size: 28rpx;
  color: #606266;
}

.tabs-item.active text {
  color: #4080FF;
  font-weight: 600;
}

.tabs-active-bar {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60rpx;
  height: 6rpx;
  background: linear-gradient(90deg, #66A6FF 0%, #4080FF 100%);
  border-radius: 3rpx;
}

/* 搜索容器 */
.search-container {
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx;
  gap: 20rpx;
}

.search-input {
  flex: 1;
  display: flex;
  align-items: center;
  background-color: #F5F6F8;
  border-radius: 36rpx;
  padding: 16rpx 24rpx;
  gap: 12rpx;
}

.search-input input {
  flex: 1;
  font-size: 26rpx;
  color: #303133;
}

.filter-dropdown {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 16rpx 20rpx;
  background-color: #F5F6F8;
  border-radius: 36rpx;
  font-size: 26rpx;
  color: #606266;
}

/* ==================== 订单列表 ==================== */
.order-list {
  padding: 20rpx;
  height: calc(100vh - 300rpx);
}

.order-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.order-card:active {
  background-color: #FAFAFA;
}

/* 雇主信息 */
.employer-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid #F0F0F0;
  margin-bottom: 20rpx;
}

.employer-left {
  display: flex;
  align-items: center;
  flex: 1;
}

/* 原生头像 */
.avatar-native {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  overflow: hidden;
  background-color: #F5F6F8;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 16rpx;
}

.avatar-image {
  width: 100%;
  height: 100%;
}

.avatar-emoji {
  font-size: 32rpx;
}

.employer-info {
  display: flex;
  flex-direction: column;
  margin-right: 16rpx;
}

.employer-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #303133;
}

.employer-id {
  font-size: 22rpx;
  color: #909399;
}

.service-tag {
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  font-size: 22rpx;
}

.order-status {
  font-size: 26rpx;
  font-weight: 500;
}

/* 接单员信息 */
.runner-section {
  background-color: #FAFAFA;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
}

.runner-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16rpx;
}

.runner-title-row {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.runner-label {
  font-size: 26rpx;
  color: #606266;
}

.runner-rate {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

/* 星级评分 */
.rate-stars {
  display: flex;
  gap: 2rpx;
}

.star {
  font-size: 24rpx;
  color: #E4E7ED;
}

.star.filled {
  color: #FF8D1A;
}

.rate-text {
  font-size: 24rpx;
  color: #909399;
}

.runner-content {
  display: flex;
  align-items: center;
}

.runner-avatar {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background-color: #E4E7ED;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 28rpx;
  margin-right: 12rpx;
}

.runner-name {
  font-size: 26rpx;
  color: #303133;
  margin-right: 12rpx;
}

.runner-id {
  font-size: 22rpx;
  color: #909399;
}

/* 金额信息 */
.money-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.order-amount {
  font-size: 30rpx;
  font-weight: 600;
  color: #FF4D4F;
}

.order-time {
  font-size: 24rpx;
  color: #909399;
}

/* 到底提示 */
.bottom-tip {
  text-align: center;
  padding: 40rpx 0;
}

.bottom-tip text {
  font-size: 24rpx;
  color: #C0C4CC;
}

/* ==================== 底部安全区域 ==================== */
.safe-bottom {
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
}
</style>
