<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">任务大厅</text>
      <view class="navbar-right"></view>
    </view>
    
    <!-- 搜索区 -->
    <view class="search-section">
      <view class="search-bar">
        <view class="search-input-wrapper">
          <text style="font-size:28px;color:#909399">🔍</text>
          <input 
            class="search-input" 
            type="text" 
            placeholder="请输入搜索关键词" 
            v-model="searchKeyword"
            @confirm="handleSearch"
          />
        </view>
        <view class="search-btn" @click="handleSearch">
          <text>搜索</text>
        </view>
      </view>
    </view>
    
    <!-- 筛选条 - 原生替代 -->
    <view class="filter-bar">
      <view 
        v-for="item in filterList" 
        :key="item.key"
        class="filter-item"
        :class="{ active: activeFilter === item.key }"
        @click="handleFilterClick(item.key)"
      >
        <text>{{ item.label }}</text>
        <text v-if="item.key === 'category'" class="filter-arrow">▼</text>
      </view>
    </view>
    
    <!-- 任务列表 -->
    <scroll-view class="task-list" scroll-y @scroll="handleScroll">
      <view 
        v-for="task in filteredTaskList" 
        :key="task.id"
        class="task-card"
        @click="handleTaskClick(task)"
      >
        <!-- 卡片顶部：用户信息 + 状态 -->
        <view class="task-header">
          <view class="user-info">
            <!-- 原生头像替代 -->
            <view class="avatar-native">
              <text class="avatar-emoji">{{ task.emoji }}</text>
            </view>
            <view class="user-detail">
              <view class="user-row">
                <text class="user-name">{{ task.userName }}</text>
                <!-- 服务类型标签 -->
                <view class="service-tag" :class="task.serviceType">
                  <text>{{ getServiceLabel(task.serviceType) }}</text>
                </view>
              </view>
              <view class="task-meta">
                <text class="deadline" v-if="task.deadline">
                  <text style="font-size:24px;color:#909399">🕐</text>
                  {{ task.deadline }}
                </text>
              </view>
            </view>
          </view>
          <view class="status-tag" :class="task.status">
            <text>{{ getStatusLabel(task.status) }}</text>
          </view>
        </view>
        
        <!-- 卡片内容 -->
        <view class="task-body">
          <text class="task-title">{{ task.title }}</text>
          <text class="privacy-tip">取件信息已隐藏</text>
          
          <!-- 路线信息 -->
          <view class="route-info" v-if="task.startPoint || task.endPoint">
            <view class="route-item">
              <view class="route-dot start"></view>
              <text class="route-text">{{ task.startPoint }}</text>
            </view>
            <view class="route-connector">
              <view class="connector-line"></view>
              <text style="font-size:20px;color:#C0C4CC">▼</text>
            </view>
            <view class="route-item">
              <view class="route-dot end"></view>
              <text class="route-text">{{ task.endPoint }}</text>
            </view>
          </view>
        </view>
        
        <!-- 卡片底部：价格 + 发布时间 + 操作 -->
        <view class="task-footer">
          <view class="price-info">
            <text class="price-label">赏金</text>
            <text class="price-value">¥{{ task.price }}</text>
          </view>
          <view class="footer-right">
            <text class="publish-time">{{ task.publishTime }}</text>
            <view class="action-btns">
              <view class="action-btn favorite" @click.stop="handleFavorite(task)">
                <text style="font-size:28px">{{ task.isFavorite ? '❤️' : '🤍' }}</text>
              </view>
              <view class="action-btn grab" @click.stop="handleGrab(task)">
                <text>去接单</text>
              </view>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 到底提示 -->
      <view class="bottom-tip">
        <text>— 已显示全部任务 —</text>
      </view>
    </scroll-view>
    
    <!-- 底部安全区域 -->
    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

// 搜索关键词
const searchKeyword = ref('')

// 筛选条件
const filterList = ref([
  { key: 'all', label: '全部' },
  { key: 'nearby', label: '距离最近' },
  { key: 'highest', label: '赏金最高' },
  { key: 'latest', label: '最新发布' },
  { key: 'category', label: '类型筛选' }
])

const activeFilter = ref('all')

// 模拟任务数据
const taskList = ref([
  {
    id: '1',
    userName: '七七',
    emoji: '👩',
    serviceType: 'delivery',
    status: 'pending',
    title: '帮忙取快递，中通，圆通，极兔任选',
    deadline: '今天 18:00 前',
    startPoint: '西南大学南门快递点',
    endPoint: '梅园宿舍楼下',
    price: '3.00',
    publishTime: '10分钟前',
    isFavorite: false
  },
  {
    id: '2',
    userName: '白子画',
    emoji: '👨',
    serviceType: 'queue',
    status: 'urgent',
    title: '图书馆帮我占个位置，靠近窗边',
    deadline: '今天 10:00 前',
    startPoint: '图书馆三楼',
    endPoint: '',
    price: '5.00',
    publishTime: '15分钟前',
    isFavorite: true
  },
  {
    id: '3',
    userName: '卯师傅',
    emoji: '👴',
    serviceType: 'purchase',
    status: 'pending',
    title: '帮我带一份二食堂的牛肉粉，加香菜',
    deadline: '今天 12:00 前',
    startPoint: '二食堂一楼',
    endPoint: '研究生公寓',
    price: '4.00',
    publishTime: '30分钟前',
    isFavorite: false
  },
  {
    id: '4',
    userName: '甘雨',
    emoji: '🧜‍♀️',
    serviceType: 'delivery',
    status: 'pending',
    title: '取快递，顺丰加急件',
    deadline: '今天 17:00 前',
    startPoint: '顺丰快递点',
    endPoint: '图书馆',
    price: '5.00',
    publishTime: '1小时前',
    isFavorite: false
  },
  {
    id: '5',
    userName: '迪卢克',
    emoji: '🧔',
    serviceType: 'other',
    status: 'pending',
    title: '帮我把电脑送到维修店重装系统',
    deadline: '明天 18:00 前',
    startPoint: '桃园宿舍',
    endPoint: '校内电脑维修店',
    price: '15.00',
    publishTime: '2小时前',
    isFavorite: false
  }
])

// 模拟数据：服务类型
const getServiceLabel = (type) => {
  const labels = {
    delivery: '帮我送',
    purchase: '帮我买',
    queue: '帮我排',
    other: '其他'
  }
  return labels[type] || '其他'
}

// 模拟数据：状态
const getStatusLabel = (status) => {
  const labels = {
    pending: '待接单',
    in_progress: '进行中',
    completed: '已完成',
    urgent: '加急'
  }
  return labels[status] || '待接单'
}

// 筛选后的任务列表
const filteredTaskList = computed(() => {
  let result = [...taskList.value]
  
  // 按筛选条件排序
  switch (activeFilter.value) {
    case 'highest':
      result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
      break
    case 'latest':
      result.sort((a, b) => b.publishTime.localeCompare(a.publishTime))
      break
    case 'nearby':
      // 模拟距离排序
      break
    default:
      break
  }
  
  return result
})

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 搜索
const handleSearch = () => {
  uni.showToast({ title: '搜索：' + searchKeyword.value, icon: 'none' })
}

// 筛选点击
const handleFilterClick = (key) => {
  activeFilter.value = key
  if (key === 'category') {
    uni.showActionSheet({
      itemList: ['全部', '帮我送', '帮我买', '帮我排', '其他'],
      success: (res) => {
        const labels = ['全部', '帮我送', '帮我买', '帮我排', '其他']
        uni.showToast({ title: '选择：' + labels[res.tapIndex], icon: 'none' })
      }
    })
  }
}

// 任务点击
const handleTaskClick = (task) => {
  uni.showToast({ title: '任务ID：' + task.id, icon: 'none' })
}

// 收藏
const handleFavorite = (task) => {
  task.isFavorite = !task.isFavorite
  uni.showToast({ 
    title: task.isFavorite ? '已收藏' : '取消收藏', 
    icon: 'none' 
  })
}

// 接单
const handleGrab = (task) => {
  uni.showModal({
    title: '确认接单',
    content: `确定要接单"${task.title}"吗？`,
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '接单成功', icon: 'success' })
      }
    }
  })
}

// 滚动处理
const handleScroll = (e) => {
  // 滚动处理逻辑
}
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

/* ==================== 搜索区 ==================== */
.search-section {
  background-color: #FFFFFF;
  padding: 20rpx 30rpx;
  border-bottom: 1rpx solid #F0F0F0;
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.search-input-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12rpx;
  background-color: #F5F6F8;
  border-radius: 36rpx;
  padding: 16rpx 24rpx;
}

.search-input {
  flex: 1;
  font-size: 28rpx;
  color: #303133;
}

.search-btn {
  padding: 16rpx 32rpx;
  background: linear-gradient(135deg, #66A6FF 0%, #4080FF 100%);
  border-radius: 36rpx;
  font-size: 28rpx;
  color: #FFFFFF;
}

/* ==================== 筛选条 ==================== */
.filter-bar {
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx;
  gap: 30rpx;
  background-color: #FFFFFF;
  border-bottom: 1rpx solid #F0F0F0;
  overflow-x: auto;
  white-space: nowrap;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 6rpx;
  font-size: 28rpx;
  color: #606266;
  cursor: pointer;
}

.filter-item.active {
  color: #4080FF;
  font-weight: 600;
}

.filter-arrow {
  font-size: 20rpx;
}

/* ==================== 任务列表 ==================== */
.task-list {
  padding: 20rpx;
  height: calc(100vh - 300rpx);
}

.task-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.task-card:active {
  background-color: #FAFAFA;
}

/* 任务头部 */
.task-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.user-info {
  display: flex;
  align-items: center;
  flex: 1;
}

/* 原生头像 */
.avatar-native {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 16rpx;
}

.avatar-emoji {
  font-size: 40rpx;
}

.user-detail {
  flex: 1;
}

.user-row {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 8rpx;
}

.user-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #303133;
}

/* 服务类型标签 */
.service-tag {
  padding: 4rpx 12rpx;
  border-radius: 12rpx;
  font-size: 20rpx;
}

.service-tag.delivery {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #FFFFFF;
}

.service-tag.purchase {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: #FFFFFF;
}

.service-tag.queue {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #FFFFFF;
}

.service-tag.other {
  background-color: #F5F5F5;
  color: #606266;
}

.task-meta {
  display: flex;
  align-items: center;
}

.deadline {
  display: flex;
  align-items: center;
  gap: 6rpx;
  font-size: 22rpx;
  color: #909399;
}

/* 状态标签 */
.status-tag {
  padding: 6rpx 16rpx;
  border-radius: 16rpx;
  font-size: 22rpx;
  font-weight: 500;
}

.status-tag.pending {
  background-color: #FFF7E6;
  color: #FF8D1A;
}

.status-tag.in_progress {
  background-color: #E6F7FF;
  color: #4080FF;
}

.status-tag.completed {
  background-color: #F6FFED;
  color: #52C41A;
}

.status-tag.urgent {
  background-color: #FFF2F0;
  color: #FF4D4F;
}

/* 任务内容 */
.task-body {
  background-color: #FAFAFA;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
}

.task-title {
  display: block;
  font-size: 28rpx;
  color: #303133;
  line-height: 1.5;
  margin-bottom: 12rpx;
}

.privacy-tip {
  display: inline-block;
  padding: 4rpx 12rpx;
  background-color: #E4E7ED;
  border-radius: 8rpx;
  font-size: 20rpx;
  color: #909399;
  margin-bottom: 16rpx;
}

/* 路线信息 */
.route-info {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.route-item {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.route-dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
}

.route-dot.start {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.route-dot.end {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.route-text {
  font-size: 24rpx;
  color: #606266;
}

.route-connector {
  display: flex;
  align-items: center;
  margin-left: 6rpx;
}

.connector-line {
  width: 4rpx;
  height: 24rpx;
  background-color: #E4E7ED;
  margin-left: 6rpx;
}

/* 任务底部 */
.task-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.price-info {
  display: flex;
  align-items: baseline;
  gap: 8rpx;
}

.price-label {
  font-size: 24rpx;
  color: #909399;
}

.price-value {
  font-size: 40rpx;
  font-weight: 600;
  color: #FF4D4F;
}

.footer-right {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.publish-time {
  font-size: 22rpx;
  color: #C0C4CC;
}

.action-btns {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-btn.favorite {
  font-size: 32rpx;
}

.action-btn.grab {
  padding: 10rpx 24rpx;
  background: linear-gradient(135deg, #66A6FF 0%, #4080FF 100%);
  border-radius: 24rpx;
  font-size: 24rpx;
  color: #FFFFFF;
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
