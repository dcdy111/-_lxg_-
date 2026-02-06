<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">{{ chatTitle }}</text>
      <view class="navbar-right">
        <text style="font-size:40px;color:#303133">⋮</text>
      </view>
    </view>
    
    <!-- 订单上下文卡片 -->
    <view class="order-card" v-if="orderInfo">
      <view class="order-header">
        <view class="order-tag" :style="{ background: orderInfo.tagBg, color: orderInfo.tagColor }">
          {{ orderInfo.serviceName }}
        </view>
        <view class="order-status" :style="{ color: orderInfo.statusColor }">
          {{ orderInfo.statusText }}
        </view>
      </view>
      <view class="order-content">
        <text class="order-title">{{ orderInfo.title }}</text>
      </view>
      <view class="order-address">
        <view class="address-row">
          <view class="address-dot black"></view>
          <text class="address-text">{{ orderInfo.startAddress }}</text>
        </view>
        <view class="address-row">
          <view class="address-dot blue"></view>
          <text class="address-text">{{ orderInfo.endAddress }}</text>
        </view>
      </view>
      <view class="order-footer">
        <view class="price-tags">
          <text class="price-tag">实付款 ¥{{ orderInfo.price }}</text>
          <text class="tip-tag" v-if="Number(orderInfo.tip) > 0">加 ¥{{ orderInfo.tip }}</text>
        </view>
        <text class="deadline">{{ orderInfo.deadline }}</text>
      </view>
    </view>
    
    <!-- 聊天内容区 -->
    <scroll-view 
      class="chat-content" 
      scroll-y 
      :scroll-into-view="scrollIntoView"
      :scroll-with-animation="true"
      @scroll="handleScroll"
    >
      <!-- 按时间分组显示消息 -->
      <view 
        v-for="(group, groupIndex) in groupedMessages" 
        :key="'group-' + groupIndex"
      >
        <!-- 时间戳 -->
        <view class="time-divider" :id="'time-' + groupIndex">
          <text>{{ group.time }}</text>
        </view>
        
        <!-- 该时间组的每条消息 -->
        <view 
          v-for="(msg, msgIndex) in group.messages" 
          :key="'msg-' + groupIndex + '-' + msgIndex"
          class="message-row"
          :class="msg.type"
          :id="'msg-' + groupIndex + '-' + msgIndex"
        >
          <view class="message-avatar">
            <view class="avatar-placeholder" :class="{ 'me': msg.type === 'sender' }">
              {{ msg.type === 'sender' ? '👤' : '🐉' }}
            </view>
          </view>
          <view class="message-bubble" :class="msg.type === 'sender' ? 'green' : 'white'">
            <text class="bubble-text">{{ msg.content }}</text>
          </view>
        </view>
      </view>
      
      <!-- 占位元素，确保最后一条消息可见 -->
      <view style="height: 120rpx;"></view>
    </scroll-view>
    
    <!-- 底部输入栏 -->
    <view class="input-bar">
      <view class="input-bar-inner">
        <!-- 扩展按钮 -->
        <view class="input-action" @click="handleMore">
          <text style="font-size:44px;color:#606266">+</text>
        </view>
        
        <!-- 输入框 -->
        <view class="input-field-wrapper">
          <input 
            class="input-field"
            type="text" 
            placeholder="请输入内容..." 
            v-model="inputMessage"
            @confirm="handleSend"
            :focus="inputFocus"
          />
        </view>
        
        <!-- 发送按钮 -->
        <view 
          class="send-btn" 
          :class="{ 'send-btn-active': canSend }"
          @click="handleSend"
        >
          <text class="send-text">发送</text>
        </view>
      </view>
    </view>
    
    <!-- 底部安全区域 -->
    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'

// 获取页面参数
const pages = getCurrentPages()
const currentPage = pages[pages.length - 1]
const { userId, name } = currentPage.options || {}

// 聊天标题
const chatTitle = ref(name || '聊天')

// 输入相关
const inputMessage = ref('')
const inputFocus = ref(false)
const scrollIntoView = ref('')

// 消息列表 - 初始数据
const initialMessages = [
  { type: 'receiver', content: '管理员测试', time: '16:51' },
  { type: 'receiver', content: '11', time: '03:38' },
  { type: 'sender', content: '收到', time: '03:38' },
  { type: 'receiver', content: '您的快递已经到达西门驿站，请及时取件哦~', time: '今天' },
  { type: 'sender', content: '好的，马上来！', time: '今天' },
  { type: 'receiver', content: '麻烦给个五星好评哦~', time: '今天' },
  { type: 'sender', content: '没问题，已好评！', time: '今天' }
]

const messages = ref([...initialMessages])

// 订单上下文信息
const orderInfo = ref({
  serviceName: '快递代取',
  tagBg: 'linear-gradient(135deg, #E6F1FF 0%, #D0E3FF 100%)',
  tagColor: '#4080FF',
  statusText: '已完成',
  statusColor: '#4080FF',
  title: '小件 x1',
  startAddress: '黑龙江省牡丹江市...',
  endAddress: '主,十一男寝,3',
  price: '2.00',
  tip: '0.00',
  deadline: '12:04截止'
})

// 能否发送
const canSend = computed(() => {
  return inputMessage.value.trim().length > 0
})

// 按时间分组消息
const groupedMessages = computed(() => {
  const groups = []
  let currentGroup = null
  
  messages.value.forEach((msg) => {
    // 判断是否需要新分组（时间不同）
    if (!currentGroup || currentGroup.time !== msg.time) {
      if (currentGroup) {
        groups.push(currentGroup)
      }
      currentGroup = {
        time: msg.time,
        messages: [msg]
      }
    } else {
      currentGroup.messages.push(msg)
    }
  })
  
  // 最后一个分组
  if (currentGroup) {
    groups.push(currentGroup)
  }
  
  return groups.reverse() // 最新的在前面
})

// 格式化时间
const formatTime = () => {
  const now = new Date()
  const hours = now.getHours().toString().padStart(2, '0')
  const minutes = now.getMinutes().toString().padStart(2, '0')
  return `${hours}:${minutes}`
}

// 获取相对时间描述
const getTimeDescription = (timeStr) => {
  if (timeStr === '今天') {
    return formatTime()
  }
  // 如果是时间格式如 "16:51"
  if (/^\d{2}:\d{2}$/.test(timeStr)) {
    return timeStr
  }
  return timeStr
}

// 滚动到底部
const scrollToBottom = async () => {
  await nextTick()
  scrollIntoView.value = 'bottom-anchor'
}

// 滚动处理
const handleScroll = (e) => {
  // 滚动监听
}

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 更多操作
const handleMore = () => {
  uni.showActionSheet({
    itemList: ['图片', '拍摄', '语音输入'],
    success: (res) => {
      if (res.tapIndex === 0) {
        uni.chooseImage({
          count: 1,
          success: () => {
            uni.showToast({ title: '图片已选择', icon: 'none' })
          }
        })
      }
    }
  })
}

// 发送消息
const handleSend = () => {
  if (!inputMessage.value.trim()) {
    uni.showToast({
      title: '请输入内容',
      icon: 'none'
    })
    return
  }
  
  const newMessage = {
    type: 'sender',
    content: inputMessage.value.trim(),
    time: '今天'
  }
  
  // 添加到消息列表
  messages.value.unshift(newMessage)
  
  // 清空输入框
  inputMessage.value = ''
  
  // 滚动到底部
  scrollToBottom()
  
  // 模拟回复（可选）
  setTimeout(() => {
    messages.value.unshift({
      type: 'receiver',
      content: '收到，我马上处理~',
      time: '今天'
    })
    scrollToBottom()
  }, 1000)
}

onMounted(() => {
  // 页面加载时滚动到底部
  scrollToBottom()
})
</script>

<style lang="scss" scoped>
/* 页面容器 */
.page-container {
  min-height: 100vh;
  background-color: #F0F2F5;
  display: flex;
  flex-direction: column;
}

/* 自定义导航栏 */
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
  border-bottom: 1rpx solid #F0F2F5;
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

/* 订单上下文卡片 */
.order-card {
  background-color: #FFFFFF;
  border-radius: 16rpx;
  margin: 20rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.order-tag {
  font-size: 24rpx;
  padding: 6rpx 16rpx;
  border-radius: 8rpx;
  font-weight: 500;
}

.order-status {
  font-size: 26rpx;
  font-weight: 500;
}

.order-content {
  margin-bottom: 16rpx;
}

.order-title {
  font-size: 30rpx;
  color: #303133;
  font-weight: 600;
}

.order-address {
  margin-bottom: 16rpx;
  padding: 16rpx;
  background-color: #F8F9FA;
  border-radius: 12rpx;
}

.address-row {
  display: flex;
  align-items: center;
  padding: 8rpx 0;
}

.address-dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
  margin-right: 12rpx;
  flex-shrink: 0;
}

.address-dot.black {
  background-color: #303133;
}

.address-dot.blue {
  background-color: #4080FF;
}

.address-text {
  font-size: 26rpx;
  color: #606266;
}

.order-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 16rpx;
  border-top: 1rpx solid #F0F2F5;
}

.price-tags {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.price-tag {
  background: linear-gradient(135deg, #FF4D4F 0%, #FF7875 100%);
  color: #FFFFFF;
  font-size: 24rpx;
  padding: 6rpx 16rpx;
  border-radius: 8rpx;
  font-weight: 500;
}

.tip-tag {
  font-size: 24rpx;
  color: #FF4D4F;
  font-weight: 500;
}

.deadline {
  font-size: 24rpx;
  color: #909399;
}

/* 聊天内容区 */
.chat-content {
  flex: 1;
  padding: 24rpx;
  background-color: #F0F2F5;
}

/* 时间戳 */
.time-divider {
  text-align: center;
  margin: 32rpx 0;
}

.time-divider text {
  font-size: 24rpx;
  color: #999;
  background-color: rgba(0, 0, 0, 0.1);
  padding: 8rpx 24rpx;
  border-radius: 8rpx;
}

/* 消息行 */
.message-row {
  display: flex;
  align-items: flex-start;
  margin-bottom: 24rpx;
}

.message-row.receiver {
  flex-direction: row;
}

.message-row.sender {
  flex-direction: row-reverse;
}

.message-avatar {
  flex-shrink: 0;
}

.avatar-placeholder {
  width: 80rpx;
  height: 80rpx;
  border-radius: 12rpx;
  background: linear-gradient(135deg, #FFE58F 0%, #FFC53D 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
}

.avatar-placeholder.me {
  background: linear-gradient(135deg, #E6F1FF 0%, #D0E3FF 100%);
}

/* 消息气泡 */
.message-bubble {
  max-width: 70%;
  padding: 20rpx 28rpx;
  border-radius: 12rpx;
  margin: 0 20rpx;
  position: relative;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.message-bubble.white {
  background-color: #FFFFFF;
}

.message-bubble.green {
  background: linear-gradient(135deg, #95EC69 0%, #7BD555 100%);
}

/* 气泡尖角 */
.message-row.receiver .message-bubble::before {
  content: '';
  position: absolute;
  left: -12rpx;
  top: 24rpx;
  border: 8rpx solid transparent;
  border-right-color: #FFFFFF;
}

.message-row.sender .message-bubble::before {
  content: '';
  position: absolute;
  right: -12rpx;
  top: 24rpx;
  border: 8rpx solid transparent;
  border-left-color: #95EC69;
}

.bubble-text {
  font-size: 28rpx;
  color: #303133;
  line-height: 1.6;
}

/* 底部输入栏 */
.input-bar {
  background-color: #F7F7F7;
  padding: 16rpx 20rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  border-top: 1rpx solid #E5E5E5;
}

.input-bar-inner {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.input-action {
  width: 72rpx;
  height: 72rpx;
  border-radius: 12rpx;
  background-color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.input-field-wrapper {
  flex: 1;
}

.input-field {
  width: 100%;
  background-color: #FFFFFF;
  border-radius: 12rpx;
  padding: 20rpx 24rpx;
  font-size: 28rpx;
  color: #303133;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

/* 发送按钮 */
.send-btn {
  min-width: 100rpx;
  height: 72rpx;
  border-radius: 12rpx;
  background-color: #E0E0E0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.send-btn-active {
  background: linear-gradient(135deg, #4080FF 0%, #66A6FF 100%);
  box-shadow: 0 4rpx 12rpx rgba(64, 128, 255, 0.3);
}

.send-text {
  font-size: 28rpx;
  color: #999;
  font-weight: 500;
}

.send-btn-active .send-text {
  color: #FFFFFF;
}

/* 安全底部 */
.safe-bottom {
  height: env(safe-area-inset-bottom);
}
</style>
