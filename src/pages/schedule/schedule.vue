<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <view class="custom-navbar">
      <view class="navbar-left" @click="handleBack">
        <text style="font-size:32px;color:#303133">←</text>
      </view>
      <text class="navbar-title">课程表</text>
      <view class="navbar-right" @click="handleEdit">
        <text class="edit-btn">编辑</text>
      </view>
    </view>

    <!-- 星期选择 -->
    <view class="week-selector">
      <view
        v-for="(day, index) in weekDays"
        :key="index"
        class="week-day"
        :class="{ active: selectedDay === index }"
        @click="handleDaySelect(index)"
      >
        <text class="day-name">{{ day.name }}</text>
        <text class="day-date">{{ day.date }}</text>
      </view>
    </view>

    <!-- 课程表内容 -->
    <scroll-view class="schedule-content" scroll-y>
      <view class="time-column">
        <view
          v-for="(period, index) in timePeriods"
          :key="index"
          class="time-slot"
        >
          <text class="time-label">{{ period }}</text>
        </view>
      </view>

      <view class="courses-column">
        <view
          v-for="(slot, index) in courseSlots"
          :key="index"
          class="course-slot"
        >
          <view
            v-if="slot.course"
            class="course-card"
            :style="{ background: slot.bgColor }"
            @click="handleCourseClick(slot)"
          >
            <text class="course-name">{{ slot.course }}</text>
            <text class="course-location">{{ slot.location }}</text>
            <text class="course-time">{{ slot.time }}</text>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- 本周统计 -->
    <view class="week-stats">
      <view class="stat-item">
        <text class="stat-value">18</text>
        <text class="stat-label">本周课时</text>
      </view>
      <view class="stat-item">
        <text class="stat-value">5</text>
        <text class="stat-label">上课天数</text>
      </view>
      <view class="stat-item">
        <text class="stat-value">3</text>
        <text class="stat-label">明天有课</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 星期数据
const weekDays = ref([
  { name: '周一', date: '02-03' },
  { name: '周二', date: '02-04' },
  { name: '周三', date: '02-05' },
  { name: '周四', date: '02-06' },
  { name: '周五', date: '02-07' },
  { name: '周六', date: '02-08' },
  { name: '周日', date: '02-09' }
])

const selectedDay = ref(0)

// 时间段
const timePeriods = ref(['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'])

// 课程数据
const courseSlots = ref([
  { course: '', time: '08:00-09:40', location: '', bgColor: '' },
  {
    course: '高等数学',
    time: '10:00-11:40',
    location: 'A301',
    bgColor: 'linear-gradient(135deg, #67C8FF 0%, #4080FF 100%)'
  },
  { course: '', time: '12:00-13:40', location: '', bgColor: '' },
  {
    course: '大学英语',
    time: '14:00-15:40',
    location: 'B205',
    bgColor: 'linear-gradient(135deg, #95EC69 0%, #52C41A 100%)'
  },
  {
    course: '计算机基础',
    time: '16:00-17:40',
    location: '实验楼C101',
    bgColor: 'linear-gradient(135deg, #FFD666 0%, #FF8D1A 100%)'
  },
  { course: '', time: '18:00-19:40', location: '', bgColor: '' }
])

// 返回
const handleBack = () => {
  uni.navigateBack()
}

// 星期选择
const handleDaySelect = (index) => {
  selectedDay.value = index
  uni.showToast({ title: `切换到${weekDays.value[index].name}`, icon: 'none' })
}

// 编辑
const handleEdit = () => {
  uni.showToast({ title: '编辑课程表', icon: 'none' })
}

// 课程点击
const handleCourseClick = (slot) => {
  uni.showToast({ title: `${slot.course} - ${slot.location}`, icon: 'none' })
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
  width: 80rpx;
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

.week-selector {
  display: flex;
  background-color: #FFFFFF;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #F5F6F8;
}

.week-day {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10rpx 0;
}

.week-day.active {
  background-color: #E6F7FF;
}

.day-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #606266;
}

.week-day.active .day-name {
  color: #4080FF;
}

.day-date {
  font-size: 22rpx;
  color: #909399;
  margin-top: 4rpx;
}

.schedule-content {
  display: flex;
  padding: 20rpx;
  height: calc(100vh - 250rpx);
}

.time-column {
  width: 100rpx;
  margin-right: 10rpx;
}

.time-slot {
  height: 140rpx;
  display: flex;
  align-items: flex-start;
  justify-content: center;
}

.time-label {
  font-size: 22rpx;
  color: #909399;
  margin-top: -10rpx;
}

.courses-column {
  flex: 1;
}

.course-slot {
  height: 140rpx;
  margin-bottom: 4rpx;
}

.course-card {
  height: 130rpx;
  border-radius: 12rpx;
  padding: 12rpx 16rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.course-name {
  font-size: 26rpx;
  font-weight: 500;
  color: #FFFFFF;
}

.course-location {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 4rpx;
}

.course-time {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 4rpx;
}

.week-stats {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background-color: #FFFFFF;
  padding: 20rpx 30rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 36rpx;
  font-weight: 600;
  color: #4080FF;
}

.stat-label {
  font-size: 24rpx;
  color: #909399;
  margin-top: 4rpx;
}
</style>
