<template>
  <view class="page-container">
    <!-- ==================== 导航栏 (Sticky) ==================== -->
    <view class="navbar-section">
      <view class="navbar-content">
        <view class="location-selector" @click="handleLocationClick">
          <text style="font-size:28px;color:#303133">📍</text>
          <text class="location-text">本校</text>
          <text style="font-size:20px;color:#606266">▼</text>
        </view>
        
        <view class="search-wrapper" @click="handleSearchClick">
          <view class="search-bar">
            <text style="font-size:28px;color:#909399">🔍</text>
            <text class="search-placeholder">搜索校园好物</text>
          </view>
        </view>
        
        <view class="message-btn" @click="handleMessageClick">
          <text style="font-size:40px;color:#303133">💬</text>
        </view>
      </view>
    </view>

    <!-- ==================== A区: 滚动公告 (保留) ==================== -->
    <view class="notice-bar notice-bar-orange">
      <text class="notice-bar-icon">📢</text>
      <scroll-view scroll-x class="notice-bar-content animating">
        <text>毕业季大甩卖，学长学姐带带你... 毕业季大甩卖，学长学姐带带你...</text>
      </scroll-view>
    </view>

    <!-- ==================== B区: 筛选悬浮条 (包含原来A区的分类图标) ==================== -->
    <view class="filter-sticky-bar" :class="{ 'filter-active': isFilterSticky }">
      <!-- 筛选标签 -->
      <view class="filter-tags-row">
        <view 
          class="filter-tag" 
          :class="{ active: isVerifyActive }"
          @click="handleVerifyFilter"
        >
          <text :style="{fontSize:'24px',color:isVerifyActive ? '#52C41A' : '#C0C4CC'}">✓</text>
          <text :class="{ active: isVerifyActive }">实名认证</text>
        </view>
        <view 
          class="filter-tag" 
          :class="{ active: isMeetActive }"
          @click="handleMeetFilter"
        >
          <text :style="{fontSize:'24px',color:isMeetActive ? '#4080FF' : '#C0C4CC'}">📍</text>
          <text :class="{ active: isMeetActive }">支持面交</text>
        </view>
      </view>
      
      <!-- 排序标签 + 分类图标 (横向滚动) -->
      <view class="sort-tabs-row scrollable">
        <view 
          class="sort-tab" 
          :class="{ active: currentSort === index }"
          v-for="(item, index) in sortTabs" 
          :key="index"
          @click="selectSort(index)"
        >
          <text>{{ item }}</text>
          <text v-if="index === 3" class="sort-arrow" :class="{ asc: priceSortAsc }">
            {{ priceSortAsc ? '▼' : '↑' }}
          </text>
        </view>
        <!-- 分类图标作为筛选按钮 -->
        <view 
          class="sort-tab category-filter-btn" 
          :class="{ active: showCategoryPanel }"
          @click="toggleCategoryPanel"
        >
          <text style="font-size:28px">📱</text>
          <text>全部分类</text>
          <text style="font-size:20px">▼</text>
        </view>
      </view>
      
      <!-- 分类展开面板 -->
      <view v-if="showCategoryPanel" class="category-panel">
        <view class="category-grid">
          <view 
            class="category-item" 
            v-for="(item, index) in categoryList" 
            :key="index"
            @click="handleCategoryClick(item)"
          >
            <view class="category-icon" :style="{ background: item.bgGradient }">
              <text class="category-emoji">{{ item.icon }}</text>
            </view>
            <text class="category-name">{{ item.name }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- ==================== C区: 双列瀑布流 ==================== -->
    <view class="goods-container">
      <!-- 左侧列 -->
      <view class="waterfall-column left">
        <view 
          v-for="(item) in leftGoodsList" 
          :key="'left-'+item.id"
          class="goods-card"
          @click="handleGoodsClick(item)"
        >
          <image class="goods-image" :src="item.image" mode="widthFix"></image>
          <view class="goods-info">
            <view class="goods-tags" v-if="item.tags && item.tags.length > 0">
              <view 
                v-for="(tag, tagIndex) in item.tags.slice(0, 2)" 
                :key="tagIndex"
                class="goods-tag"
                :class="tag.type"
              >
                <text>{{ tag.text }}</text>
              </view>
            </view>
            <text class="goods-title">{{ item.title }}</text>
            <view class="goods-price-row">
              <text class="goods-price">¥{{ item.price }}</text>
              <text v-if="item.originalPrice" class="goods-original">¥{{ item.originalPrice }}</text>
            </view>
            <view class="goods-footer">
              <view class="seller-info">
                <view class="seller-avatar">{{ item.seller.name.charAt(0) }}</view>
                <text class="seller-name">{{ item.seller.name }}</text>
                <view v-if="item.seller.verified" class="verify-badge">
                  <text style="font-size:16px;color:#52C41A">✓</text>
                </view>
              </view>
              <view class="goods-meta">
                <text class="goods-location">{{ item.location }}</text>
                <text class="goods-views">{{ item.views }}人看过</text>
              </view>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 右侧列 -->
      <view class="waterfall-column right">
        <view 
          v-for="(item) in rightGoodsList" 
          :key="'right-'+item.id"
          class="goods-card"
          @click="handleGoodsClick(item)"
        >
          <image class="goods-image" :src="item.image" mode="widthFix"></image>
          <view class="goods-info">
            <view class="goods-tags" v-if="item.tags && item.tags.length > 0">
              <view 
                v-for="(tag, tagIndex) in item.tags.slice(0, 2)" 
                :key="tagIndex"
                class="goods-tag"
                :class="tag.type"
              >
                <text>{{ tag.text }}</text>
              </view>
            </view>
            <text class="goods-title">{{ item.title }}</text>
            <view class="goods-price-row">
              <text class="goods-price">¥{{ item.price }}</text>
              <text v-if="item.originalPrice" class="goods-original">¥{{ item.originalPrice }}</text>
            </view>
            <view class="goods-footer">
              <view class="seller-info">
                <view class="seller-avatar">{{ item.seller.name.charAt(0) }}</view>
                <text class="seller-name">{{ item.seller.name }}</text>
                <view v-if="item.seller.verified" class="verify-badge">
                  <text style="font-size:16px;color:#52C41A">✓</text>
                </view>
              </view>
              <view class="goods-meta">
                <text class="goods-location">{{ item.location }}</text>
                <text class="goods-views">{{ item.views }}人看过</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- ==================== 悬浮按钮 (FAB) ==================== -->
    <view class="fab fab-orange" @click="handlePublishClick">
      <text>➕</text>
    </view>
    
    <!-- 底部安全区域 -->
    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

// ==================== 模拟数据 ====================
// 分类列表 (10个分类)
const categoryList = ref([
  { id: 1, name: '数码', icon: '📱', bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { id: 2, name: '书籍', icon: '📚', bgGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { id: 3, name: '美妆', icon: '💄', bgGradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { id: 4, name: '出行', icon: '🚲', bgGradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { id: 5, name: '鞋服', icon: '👟', bgGradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { id: 6, name: '游戏', icon: '🎮', bgGradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)' },
  { id: 7, name: '票务', icon: '🎫', bgGradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
  { id: 8, name: '兼职', icon: '🛠️', bgGradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)' },
  { id: 9, name: '免费', icon: '📦', bgGradient: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)' },
  { id: 10, name: '全部', icon: '📂', bgGradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)' }
])

// 排序标签
const sortTabs = ref(['综合', '最新', '离我最近', '价格'])

// 商品列表 (瀑布流模拟数据)
const allGoodsList = ref([
  {
    id: 1,
    title: 'iPad Air 5 紫色 64G WiFi版',
    price: 3500,
    originalPrice: 4399,
    image: '',
    tags: [{ text: '99新', type: 'tag-blue' }, { text: '急出', type: 'tag-orange' }],
    seller: { name: '学霸姐', verified: true },
    location: '15号楼',
    views: 128
  },
  {
    id: 2,
    title: '考研英语红宝书+真题',
    price: 25,
    originalPrice: 58,
    image: '',
    tags: [{ text: '全新', type: 'tag-green' }, { text: '送真题', type: 'tag-orange' }],
    seller: { name: '考研学长', verified: true },
    location: '图书馆',
    views: 45
  },
  {
    id: 3,
    title: '捷安特山地自行车',
    price: 800,
    originalPrice: 1500,
    image: '',
    tags: [{ text: '自提减50', type: 'tag-orange' }],
    seller: { name: '骑行爱好者', verified: false },
    location: '南门',
    views: 256
  },
  {
    id: 4,
    title: '小米手环7 NFC版',
    price: 180,
    originalPrice: 249,
    image: '',
    tags: [{ text: '95新', type: 'tag-blue' }],
    seller: { name: '数码控', verified: true },
    location: '教学楼A',
    views: 89
  },
  {
    id: 5,
    title: '遮阳伞、防晒衣全套',
    price: 45,
    originalPrice: 120,
    image: '',
    tags: [{ text: '夏日必备', type: 'tag-orange' }],
    seller: { name: '毕业学姐', verified: true },
    location: '宿舍区',
    views: 67
  },
  {
    id: 6,
    title: '台式电脑显示器 24寸',
    price: 500,
    originalPrice: 899,
    image: '',
    tags: [{ text: '二手', type: 'tag-gray' }],
    seller: { name: '装机达人', verified: false },
    location: '实验室楼',
    views: 134
  },
  {
    id: 7,
    title: '无线蓝牙耳机 AirPods 2',
    price: 580,
    originalPrice: 999,
    image: '',
    tags: [{ text: '9新', type: 'tag-blue' }, { text: '送充电盒', type: 'tag-green' }],
    seller: { name: '音乐发烧友', verified: true },
    location: '音乐楼',
    views: 201
  },
  {
    id: 8,
    title: '高数、线性代数教材',
    price: 15,
    originalPrice: 80,
    image: '',
    tags: [{ text: '教材', type: 'tag-purple' }],
    seller: { name: '数学系学霸', verified: true },
    location: '图书馆',
    views: 56
  },
  {
    id: 9,
    title: '折叠小桌子 宿舍用',
    price: 35,
    originalPrice: 69,
    image: '',
    tags: [{ text: '几乎全新', type: 'tag-green' }],
    seller: { name: '收纳达人', verified: false },
    location: '6号楼',
    views: 78
  },
  {
    id: 10,
    title: '电动牙刷 粉色',
    price: 65,
    originalPrice: 199,
    image: '',
    tags: [{ text: '用了一次', type: 'tag-blue' }],
    seller: { name: '精致生活', verified: true },
    location: '女生宿舍',
    views: 92
  },
  {
    id: 11,
    title: 'Switch 游戏卡带',
    price: 200,
    originalPrice: 350,
    image: '',
    tags: [{ text: '通关出', type: 'tag-orange' }],
    seller: { name: '游戏玩家', verified: true },
    location: '社团楼',
    views: 145
  },
  {
    id: 12,
    title: '全身镜 落地式',
    price: 80,
    originalPrice: 180,
    image: '',
    tags: [{ text: '可小刀', type: 'tag-orange' }],
    seller: { name: '穿搭博主', verified: true },
    location: '女生区',
    views: 167
  }
])

// ==================== 状态管理 ====================
const currentSort = ref(0)
const priceSortAsc = ref(false)
const isVerifyActive = ref(false)
const isMeetActive = ref(false)
const showCategoryPanel = ref(false)
const isFilterSticky = ref(false)

// 滚动监听
const onPageScroll = (e) => {
  // 当滚动超过一定距离时，筛选栏吸顶
  isFilterSticky.value = e.scrollTop > 100
}

// ==================== 计算属性 ====================
// 简单模拟左右两列数据分配
const leftGoodsList = computed(() => {
  return allGoodsList.value.filter((_, index) => index % 2 === 0)
})

const rightGoodsList = computed(() => {
  return allGoodsList.value.filter((_, index) => index % 2 === 1)
})

// ==================== 事件处理 ====================
const handleLocationClick = () => {
  uni.showToast({ title: '选择校区', icon: 'none' })
}

const handleSearchClick = () => {
  uni.showToast({ title: '搜索功能', icon: 'none' })
}

const handleMessageClick = () => {
  uni.showToast({ title: '消息中心', icon: 'none' })
}

const handleVerifyFilter = () => {
  isVerifyActive.value = !isVerifyActive.value
}

const handleMeetFilter = () => {
  isMeetActive.value = !isMeetActive.value
}

const selectSort = (index) => {
  currentSort.value = index
  if (index === 3) {
    // 价格排序：切换升序/降序
    priceSortAsc.value = !priceSortAsc.value
  }
}

const toggleCategoryPanel = () => {
  showCategoryPanel.value = !showCategoryPanel.value
}

const handleCategoryClick = (item) => {
  showCategoryPanel.value = false
  uni.showToast({ title: `选择分类: ${item.name}`, icon: 'none' })
}

const handleGoodsClick = (item) => {
  uni.showToast({ title: `查看: ${item.title}`, icon: 'none' })
}

const handlePublishClick = () => {
  uni.showToast({ title: '发布闲置', icon: 'none' })
}

// ==================== 生命周期 ====================
onMounted(() => {
  // 监听页面滚动
  uni.onPageScroll(onPageScroll)
})

onUnmounted(() => {
  // 移除滚动监听
  uni.offPageScroll(onPageScroll)
})
</script>

<style lang="scss" scoped>
/* ==================== 页面容器 ==================== */
.page-container {
  min-height: 100vh;
  background-color: #F5F6F8;
}

/* ==================== 导航栏 ==================== */
.navbar-section {
  position: sticky;
  top: 0;
  z-index: 200;
  background-color: #FFFFFF;
  padding: 16rpx 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.navbar-content {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.location-selector {
  display: flex;
  align-items: center;
  gap: 6rpx;
  padding: 8rpx 0;
}

.location-text {
  font-size: 28rpx;
  font-weight: 500;
  color: #303133;
}

.search-wrapper {
  flex: 1;
}

.search-placeholder {
  margin-left: 12rpx;
  font-size: 26rpx;
  color: #C0C4CC;
}

.message-btn {
  padding: 8rpx;
}

/* ==================== 滚动公告 ==================== */
.notice-bar {
  display: flex;
  align-items: center;
  padding: 16rpx 24rpx;
  background-color: #FFF7E6;
}

.notice-bar-icon {
  margin-right: 16rpx;
  font-size: 28rpx;
}

.notice-bar-content {
  flex: 1;
  overflow: hidden;
  white-space: nowrap;
}

.notice-bar-content.animating {
  animation: noticeScroll 20s linear infinite;
}

@keyframes noticeScroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-100%); }
}

/* ==================== 筛选悬浮条 ==================== */
.filter-sticky-bar {
  background-color: #FFFFFF;
  transition: all 0.3s;
}

.filter-sticky-bar.filter-active {
  position: sticky;
  top: 88rpx;
  z-index: 100;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

/* 筛选标签行 */
.filter-tags-row {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 16rpx 24rpx;
  overflow-x: auto;
  white-space: nowrap;
}

.filter-tags-row::-webkit-scrollbar {
  display: none;
}

.filter-tag {
  display: inline-flex;
  align-items: center;
  gap: 6rpx;
  padding: 10rpx 20rpx;
  background-color: #F5F5F5;
  border-radius: 30rpx;
  font-size: 24rpx;
  color: #909399;
  transition: all 0.2s;
}

.filter-tag.active {
  background-color: #F6FFED;
  color: #52C41A;
}

/* 排序标签行 */
.sort-tabs-row {
  display: flex;
  align-items: center;
  padding: 16rpx 24rpx;
  gap: 8rpx;
  border-top: 1rpx solid #F0F0F0;
  overflow-x: auto;
  white-space: nowrap;
}

.sort-tabs-row::-webkit-scrollbar {
  display: none;
}

.sort-tab {
  display: flex;
  align-items: center;
  gap: 4rpx;
  padding: 12rpx 20rpx;
  font-size: 26rpx;
  color: #606266;
  transition: all 0.2s;
}

.sort-tab.active {
  color: #4080FF;
  font-weight: 600;
}

.sort-arrow {
  font-size: 20rpx;
  color: #C0C4CC;
  transition: transform 0.3s;
}

.sort-arrow.asc {
  color: #FF4D4F;
}

/* 分类筛选按钮 */
.category-filter-btn {
  background-color: #F0F7FF;
  border-radius: 30rpx;
  padding-right: 24rpx;
}

.category-filter-btn.active {
  background-color: #E6F7FF;
  color: #4080FF;
}

/* ==================== 分类展开面板 ==================== */
.category-panel {
  padding: 24rpx;
  background-color: #FFFFFF;
  border-top: 1rpx solid #F0F0F0;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16rpx;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx 8rpx;
  transition: all 0.2s;
}

.category-item:active {
  opacity: 0.8;
  transform: scale(0.95);
}

.category-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 12rpx;
  font-size: 40rpx;
}

.category-name {
  font-size: 22rpx;
  color: #606266;
  text-align: center;
}

/* ==================== 瀑布流商品 ==================== */
.goods-container {
  display: flex;
  gap: 20rpx;
  padding: 20rpx;
  background-color: #F5F6F8;
}

.waterfall-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.goods-card {
  background-color: #FFFFFF;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.goods-image {
  width: 100%;
  display: block;
}

.goods-info {
  padding: 16rpx;
}

.goods-tags {
  display: flex;
  gap: 8rpx;
  margin-bottom: 12rpx;
  flex-wrap: wrap;
}

.goods-tag {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  padding: 4rpx 12rpx;
  font-size: 20rpx;
  border-radius: 8rpx;
}

.goods-tag.tag-blue {
  background-color: #E6F7FF;
  color: #4080FF;
}

.goods-tag.tag-orange {
  background-color: #FFF7E6;
  color: #FF8D1A;
}

.goods-tag.tag-green {
  background-color: #F6FFED;
  color: #52C41A;
}

.goods-tag.tag-purple {
  background-color: #F2E6FF;
  color: #9C27B0;
}

.goods-tag.tag-gray {
  background-color: #F5F5F5;
  color: #909399;
}

.goods-title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 28rpx;
  font-weight: 500;
  color: #303133;
  line-height: 1.4;
  margin-bottom: 12rpx;
}

.goods-price-row {
  display: flex;
  align-items: baseline;
  margin-bottom: 16rpx;
}

.goods-price {
  color: #FF4D4F;
  font-size: 36rpx;
  font-weight: 600;
}

.goods-original {
  color: #C0C4CC;
  font-size: 24rpx;
  text-decoration: line-through;
  margin-left: 12rpx;
}

.goods-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.seller-info {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.seller-avatar {
  width: 32rpx;
  height: 32rpx;
  border-radius: 50%;
  background-color: #E4E7ED;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20rpx;
  color: #606266;
}

.seller-name {
  font-size: 24rpx;
  color: #909399;
}

.verify-badge {
  margin-left: 4rpx;
}

.goods-meta {
  display: flex;
  gap: 12rpx;
  font-size: 22rpx;
  color: #C0C4CC;
}

/* ==================== 悬浮按钮 ==================== */
.fab {
  position: fixed;
  bottom: 60rpx;
  right: 40rpx;
  width: 100rpx;
  height: 100rpx;
  border-radius: 50rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 48rpx;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.15);
  z-index: 999;
}

.fab:active {
  transform: scale(0.95);
}

.fab-orange {
  background: linear-gradient(135deg, #FFD04B 0%, #FFBD2E 100%);
  color: #FFFFFF;
}

/* ==================== 底部安全区域 ==================== */
.safe-bottom {
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
}
</style>
