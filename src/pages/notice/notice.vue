<template>
  <view class="page-container">
    <!-- 顶部渐变装饰 -->
    <view class="top-decoration"></view>
    
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <text class="navbar-title">通知</text>
    </view>
    
    <!-- 顶部切换栏 - 玻璃拟态效果 -->
    <view class="tabs-wrapper">
      <view class="tabs-container">
        <view 
          class="tab-item" 
          :class="{ active: currentTab === 0 }"
          @click="switchTab(0)"
        >
          <view class="tab-icon">
            <text :style="{fontSize:'36px',color:currentTab === 0 ? '#FFFFFF' : '#909399'}">💬</text>
          </view>
          <text class="tab-text" :class="{ active: currentTab === 0 }">消息</text>
          <view v-if="currentTab === 0" class="tab-indicator"></view>
        </view>
        <view 
          class="tab-item" 
          :class="{ active: currentTab === 1 }"
          @click="switchTab(1)"
        >
          <view class="tab-icon">
            <text :style="{fontSize:'36px',color:currentTab === 1 ? '#FFFFFF' : '#909399'}">🔔</text>
          </view>
          <text class="tab-text" :class="{ active: currentTab === 1 }">通知</text>
          <view v-if="currentTab === 1" class="tab-indicator"></view>
        </view>
      </view>
    </view>
    
    <!-- 消息列表 (Tab 0) - 白色卡片列表 -->
    <scroll-view v-if="currentTab === 0" class="tab-scroll" scroll-y>
      <view class="messages-container">
        <view 
          v-for="msg in messageList" 
          :key="msg.id"
          class="message-card"
          @click="handleMessageClick(msg)"
        >
          <!-- 头像区域 -->
          <view class="message-avatar-wrapper">
            <view class="avatar-ring">
              <!-- 原生头像替代 -->
              <view class="avatar-native">
                <text class="avatar-emoji">{{ msg.emoji }}</text>
              </view>
            </view>
            <!-- 未读红点 - 点击后消失 -->
            <view v-if="msg.unread > 0" class="unread-badge" :class="{ 'unread-hidden': msg.isRead }">
              <text>{{ msg.unread > 99 ? '99+' : msg.unread }}</text>
            </view>
          </view>
          
          <!-- 内容区域 -->
          <view class="message-body">
            <view class="message-header">
              <view class="message-user">
                <text class="message-name">{{ msg.name }}</text>
                <view v-if="msg.vip" class="vip-badge">
                  <text>VIP</text>
                </view>
              </view>
              <text class="message-time">{{ msg.time }}</text>
            </view>
            <view class="message-content">
              <text class="message-preview" :class="{ 'message-read': msg.isRead }">{{ msg.preview }}</text>
              <view v-if="msg.hasImage" class="image-indicator">
                <text style="font-size:28px;color:#909399">📷</text>
              </view>
            </view>
          </view>
        </view>
        
        <!-- 空状态 -->
        <view v-if="messageList.length === 0" class="empty-state">
          <view class="empty-icon">
            <text style="font-size:80px;color:#C0C4CC">💬</text>
          </view>
          <text class="empty-text">暂无消息</text>
        </view>
      </view>
    </scroll-view>
    
    <!-- 通知列表 (Tab 1) - 卡片流样式 -->
    <scroll-view v-if="currentTab === 1" class="tab-scroll" scroll-y>
      <view class="notices-container">
        <view 
          v-for="notice in noticeList" 
          :key="notice.id"
          class="notice-card"
          @click="handleNoticeClick(notice)"
        >
          <!-- 通知图标 -->
          <view class="notice-icon-wrapper">
            <view class="notice-icon-bg" :style="{ background: notice.iconBg }">
              <text :style="{fontSize:'40px',color:'#FFFFFF'}">{{ notice.icon || '🔔' }}</text>
            </view>
          </view>
          
          <!-- 通知内容 -->
          <view class="notice-body">
            <view class="notice-header">
              <view class="notice-title-row">
                <text class="notice-title">{{ notice.title }}</text>
                <view v-if="notice.important && !notice.isRead" class="important-badge">
                  <text>重要</text>
                </view>
              </view>
              <text class="notice-time">{{ notice.time }}</text>
            </view>
            <view class="notice-content">
              <text class="notice-text" :class="{ 'notice-read': notice.isRead }">{{ notice.content }}</text>
            </view>
            <view v-if="notice.action" class="notice-action">
              <text class="action-text">{{ notice.action }}</text>
              <text style="font-size:24px;color:#4080FF">→</text>
            </view>
          </view>
        </view>
        
        <!-- 空状态 -->
        <view v-if="noticeList.length === 0" class="empty-state">
          <view class="empty-icon">
            <text style="font-size:80px;color:#C0C4CC">🔔</text>
          </view>
          <text class="empty-text">暂无通知</text>
        </view>
      </view>
    </scroll-view>
    
    <!-- 底部安全区域 -->
    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 当前选中的Tab
const currentTab = ref(0)

// 消息列表数据
const messageList = ref([
  {
    id: 1,
    name: '哈哈龙1',
    avatar: '',
    emoji: '🐉',
    preview: '管理员测试',
    time: '16:51',
    unread: 3,
    isRead: false,
    hasImage: false,
    vip: false
  },
  {
    id: 2,
    name: '校园助手',
    avatar: '',
    emoji: '🎓',
    preview: '欢迎使用校起点！有任何问题可以随时联系我...',
    time: '14:30',
    unread: 0,
    isRead: true,
    hasImage: false,
    vip: true
  },
  {
    id: 3,
    name: '跑腿客服',
    avatar: '',
    emoji: '🚴',
    preview: '您的订单已经完成，请及时评价...',
    time: '昨天',
    unread: 1,
    isRead: false,
    hasImage: false,
    vip: false
  },
  {
    id: 4,
    name: '二手交易',
    avatar: '',
    emoji: '🛍️',
    preview: '[图片]',
    time: '昨天',
    unread: 0,
    isRead: true,
    hasImage: true,
    vip: false
  }
])

// 通知列表数据
const noticeList = ref([
  {
    id: 1,
    title: '绑定学校管理员客服',
    content: '未绑定企业客服的用户，请及时绑定，以免错过重要订单消息通知',
    time: '10:28',
    icon: 'service',
    iconBg: 'linear-gradient(135deg, #4080FF 0%, #66A6FF 100%)',
    important: true,
    isRead: false,
    action: '去绑定'
  },
  {
    id: 2,
    title: '系统消息',
    content: '开学季跑腿紧缺，诚招广大学生加入接单员队伍，课余时间也能赚取零花钱，快来申请吧！',
    time: '10:24',
    icon: 'info-circle',
    iconBg: 'linear-gradient(135deg, #52C41A 0%, #73D13D 100%)',
    important: false,
    isRead: false,
    action: ''
  },
  {
    id: 3,
    title: '订单提醒',
    content: '您有一个新订单待接单，快去任务大厅看看吧！',
    time: '09:15',
    icon: 'clock',
    iconBg: 'linear-gradient(135deg, #FF8D1A 0%, #FFA940 100%)',
    important: true,
    isRead: true,
    action: '查看'
  },
  {
    id: 4,
    title: '账户安全',
    content: '您的账号已开启设备登录保护，建议定期修改密码以确保账户安全。',
    time: '前天',
    icon: 'lock',
    iconBg: 'linear-gradient(135deg, #EB2F96 0%, #F759AB 100%)',
    important: false,
    isRead: true,
    action: ''
  }
])

// 切换Tab
const switchTab = (index) => {
  currentTab.value = index
}

// 点击消息 - 标记已读并跳转
const handleMessageClick = (msg) => {
  // 标记为已读
  msg.isRead = true
  msg.unread = 0
  
  uni.navigateTo({
    url: `/pages/message/chat/chat?userId=${msg.id}&name=${msg.name}`
  })
}

// 点击通知 - 标记已读
const handleNoticeClick = (notice) => {
  // 标记为已读
  notice.isRead = true
  
  uni.showToast({
    title: notice.title,
    icon: 'none'
  })
}
</script>

<style lang="scss" scoped>
/* 页面容器 */
.page-container {
  min-height: 100vh;
  background-color: #F5F6F8;
  position: relative;
}

/* 顶部装饰 */
.top-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 400rpx;
  background: linear-gradient(180deg, #F0F5FF 0%, #F5F6F8 100%);
  border-radius: 0 0 40rpx 40rpx;
}

/* 自定义导航栏 */
.custom-navbar {
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 10;
}

.navbar-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #303133;
}

/* Tabs包装器 */
.tabs-wrapper {
  padding: 0 30rpx;
  position: relative;
  z-index: 10;
}

/* Tabs容器 - 玻璃拟态 */
.tabs-container {
  display: flex;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  border-radius: 20rpx;
  padding: 10rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.tab-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16rpx 0;
  position: relative;
  border-radius: 16rpx;
  transition: all 0.3s ease;
}

.tab-item.active {
  background: linear-gradient(135deg, #4080FF 0%, #66A6FF 100%);
}

.tab-icon {
  margin-right: 12rpx;
}

.tab-text {
  font-size: 28rpx;
  font-weight: 500;
  color: #909399;
  transition: all 0.3s ease;
}

.tab-text.active {
  color: #FFFFFF;
}

.tab-indicator {
  position: absolute;
  bottom: -4rpx;
  left: 50%;
  transform: translateX(-50%);
  width: 40rpx;
  height: 6rpx;
  background: linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 100%);
  border-radius: 3rpx;
}

/* Tab内容滚动区域 */
.tab-scroll {
  padding: 20rpx 30rpx;
  height: calc(100vh - 200rpx);
}

/* 消息容器 */
.messages-container {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

/* 消息卡片 */
.message-card {
  display: flex;
  align-items: center;
  background: #FFFFFF;
  border-radius: 24rpx;
  padding: 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
  transition: all 0.2s ease;
}

.message-card:active {
  transform: scale(0.98);
  box-shadow: 0 1rpx 8rpx rgba(0, 0, 0, 0.04);
}

.message-avatar-wrapper {
  position: relative;
  margin-right: 20rpx;
}

.avatar-ring {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #F0F5FF 0%, #E6F1FF 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-placeholder {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #FFE58F 0%, #FFC53D 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-emoji {
  font-size: 40rpx;
}

/* 未读红点 - 点击后消失 */
.unread-badge {
  position: absolute;
  top: -4rpx;
  right: -4rpx;
  min-width: 36rpx;
  height: 36rpx;
  background: linear-gradient(135deg, #FF4D4F 0%, #FF7875 100%);
  border-radius: 18rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8rpx;
  border: 3rpx solid #FFFFFF;
  transition: all 0.3s ease;
  opacity: 1;
  transform: scale(1);
}

.unread-badge.unread-hidden {
  opacity: 0;
  transform: scale(0);
}

.unread-badge text {
  font-size: 20rpx;
  color: #FFFFFF;
  font-weight: 600;
}

.message-body {
  flex: 1;
  overflow: hidden;
}

.message-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8rpx;
}

.message-user {
  display: flex;
  align-items: center;
}

.message-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #303133;
  margin-right: 12rpx;
}

.vip-badge {
  background: linear-gradient(135deg, #FFD700 0%, #FFA940 100%);
  padding: 4rpx 12rpx;
  border-radius: 6rpx;
}

.vip-badge text {
  font-size: 18rpx;
  color: #FFFFFF;
  font-weight: 600;
}

.message-time {
  font-size: 24rpx;
  color: #909399;
}

.message-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.message-preview {
  font-size: 26rpx;
  color: #606266;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-right: 12rpx;
  transition: all 0.3s ease;
}

.message-preview.message-read {
  color: #C0C4CC;
}

.image-indicator {
  width: 48rpx;
  height: 48rpx;
  background: #F5F6F8;
  border-radius: 8rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 通知容器 */
.notices-container {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

/* 通知卡片 */
.notice-card {
  display: flex;
  background: #FFFFFF;
  border-radius: 24rpx;
  padding: 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
  transition: all 0.2s ease;
}

.notice-card:active {
  transform: scale(0.98);
}

.notice-icon-wrapper {
  margin-right: 20rpx;
}

.notice-icon-bg {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
}

.notice-body {
  flex: 1;
  overflow: hidden;
}

.notice-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12rpx;
  min-width: 0;
}

.notice-title-row {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.notice-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #303133;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 70%;
}

.important-badge {
  background: linear-gradient(135deg, #FF4D4F 0%, #FF7875 100%);
  padding: 4rpx 12rpx;
  border-radius: 6rpx;
  margin-left: 12rpx;
  flex-shrink: 0;
}

.important-badge text {
  font-size: 18rpx;
  color: #FFFFFF;
  font-weight: 600;
}

.notice-time {
  font-size: 22rpx;
  color: #909399;
  flex-shrink: 0;
  margin-left: 20rpx;
}

.notice-content {
  margin-bottom: 12rpx;
}

.notice-text {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.5;
  /* 移除行数限制，显示完整内容 */
  overflow: hidden;
  transition: all 0.3s ease;
}

.notice-text.notice-read {
  color: #C0C4CC;
}

.notice-action {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.action-text {
  font-size: 24rpx;
  color: #4080FF;
  margin-right: 8rpx;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
}

.empty-icon {
  margin-bottom: 20rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #909399;
}

/* 安全底部 */
.safe-bottom {
  height: env(safe-area-inset-bottom);
}
</style>
