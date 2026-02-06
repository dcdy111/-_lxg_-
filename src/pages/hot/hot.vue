<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">校园热点</text>
      <view class="navbar-right"></view>
    </view>

    <!-- 热点列表 -->
    <scroll-view class="hot-list" scroll-y>
      <view
        v-for="(item, index) in hotList"
        :key="index"
        class="hot-card"
        @click="handleItemClick(item)"
      >
        <!-- 排名标签 -->
        <view class="rank-badge" :class="'rank-' + (index + 1)">
          <text>{{ index + 1 }}</text>
        </view>

        <!-- 内容区 -->
        <view class="hot-content">
          <view class="hot-header">
            <text class="hot-title">{{ item.title }}</text>
            <view class="hot-tag" v-if="item.tag">
              <text>{{ item.tag }}</text>
            </view>
          </view>
          <view class="hot-desc">
            <text>{{ item.description }}</text>
          </view>
          <view class="hot-meta">
            <view class="meta-item">
              <text style="font-size:24px;color:#909399">👁️</text>
              <text>{{ item.viewCount }} 阅读</text>
            </view>
            <view class="meta-item">
              <text style="font-size:24px;color:#909399">💬</text>
              <text>{{ item.commentCount }} 评论</text>
            </view>
          </view>
        </view>

        <!-- 热度标识 -->
        <view class="hot-indicator">
          <text style="font-size:20px;color:#FF4D4F">↑</text>
          <text class="hot-value">{{ item.hotValue }}</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 热点列表
const hotList = ref([
  {
    id: 1,
    title: '图书馆占座新规惹争议',
    description: '近日图书馆发布了新的座位管理规定，禁止长时间占座',
    tag: '热议',
    viewCount: 12580,
    commentCount: 328,
    hotValue: 98
  },
  {
    id: 2,
    title: '食堂推出新品奶茶',
    description: '第三食堂新开的奶茶窗口，价格实惠味道好',
    tag: '热门',
    viewCount: 8920,
    commentCount: 156,
    hotValue: 85
  },
  {
    id: 3,
    title: '校园歌手大赛开始报名',
    description: '一年一度的校园歌手大赛开始报名，奖金丰厚',
    tag: '活动',
    viewCount: 6540,
    commentCount: 89,
    hotValue: 72
  }
])

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 热点点击
const handleItemClick = (item) => {
  uni.showToast({ title: item.title, icon: 'none' })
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

.hot-list {
  padding: 20rpx;
}

.hot-card {
  display: flex;
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  position: relative;
}

.rank-badge {
  width: 48rpx;
  height: 48rpx;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
  flex-shrink: 0;
}

.rank-badge text {
  font-size: 28rpx;
  font-weight: 600;
  color: #FFFFFF;
}

.rank-1 {
  background: linear-gradient(135deg, #FFD700, #FFA500);
}

.rank-2 {
  background: linear-gradient(135deg, #C0C0C0, #A9A9A9);
}

.rank-3 {
  background: linear-gradient(135deg, #CD7F32, #B87333);
}

.hot-content {
  flex: 1;
}

.hot-header {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.hot-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
  flex: 1;
}

.hot-tag {
  background-color: #FFF7E6;
  color: #FF8D1A;
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 6rpx;
  margin-left: 12rpx;
}

.hot-desc {
  margin-bottom: 12rpx;
}

.hot-desc text {
  font-size: 26rpx;
  color: #606266;
}

.hot-meta {
  display: flex;
  gap: 24rpx;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6rpx;
}

.meta-item text {
  font-size: 22rpx;
  color: #909399;
}

.hot-indicator {
  position: absolute;
  right: 24rpx;
  top: 24rpx;
  display: flex;
  align-items: center;
  gap: 4rpx;
}

.hot-value {
  font-size: 24rpx;
  font-weight: 600;
  color: #FF4D4F;
}
</style>
