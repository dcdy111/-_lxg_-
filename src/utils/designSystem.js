/**
 * 校起点 - 设计系统工具文件
 * 提供统一的颜色、间距、字体等设计Token
 * 基于 Visual DNA: #4080FF 活力蓝主色调
 */

// ========================
// 颜色系统 - Visual DNA
// ========================

// 主色调 - 活力蓝 #4080FF
export const colors = {
  primary: {
    main: '#4080FF',
    light: '#66A6FF',
    dark: '#2D6ED9',
    gradient: 'linear-gradient(to right, #66A6FF, #4080FF)',
    gradientReverse: 'linear-gradient(to right, #4080FF, #66A6FF)'
  },
  // 强调/价格 - 红色
  accent: {
    main: '#FF4D4F',
    light: '#FF7B7D',
    dark: '#E63537'
  },
  // 进行中/热门 - 橙色
  warning: {
    main: '#FF8D1A',
    light: '#FFA347',
    dark: '#E67D0F'
  },
  // 已完成/成功 - 绿色
  success: {
    main: '#52C41A',
    light: '#73D13D',
    dark: '#389E0D'
  }
}

// 文本颜色
export const textColors = {
  primary: '#303133',    // 主标题
  secondary: '#606266',  // 正文
  tertiary: '#909399',   // 提示/时间
  placeholder: '#C0C4CC',
  white: '#FFFFFF'
}

// 背景颜色
export const bgColors = {
  primary: '#FFFFFF',    // 卡片表面
  secondary: '#F5F6F8', // 页面背景 - 重要！
  dark: '#303133',
  lightBlue: '#E6F7FF'  // 浅蓝背景（公告等）
}

// 边框颜色
export const borderColors = {
  base: '#E4E7ED',
  light: '#EBEEF5',
  dark: '#DCDFE6'
}

// 状态颜色
export const statusColors = {
  pending: { bg: '#E6F7FF', color: '#4080FF' },      // 待接单 - 蓝色
  processing: { bg: '#FFF7E6', color: '#FF8D1A' },    // 进行中 - 橙色
  completed: { bg: '#F6FFED', color: '#52C41A' },     // 已完成 - 绿色
  cancelled: { bg: '#F5F5F5', color: '#909399' }       // 已取消 - 灰色
}

// 服务类型颜色映射
export const serviceColors = {
  express: { bg: '#E6F7FF', color: '#4080FF', name: '快递代取' },
  takeout: { bg: '#FFF7E6', color: '#FF8D1A', name: '代拿外卖' },
  errands: { bg: '#FCF0F6', color: '#EB569A', name: '万能代办' },
  market: { bg: '#FFF1F0', color: '#FF4D4F', name: '二手市场' },
  admin: { bg: '#FFF9E6', color: '#FFC53D', name: '管理员测试' }
}

// ========================
// 字体系统
// ========================

export const fontSizes = {
  xs: '24rpx',      // 标签/说明
  sm: '26rpx',
  base: '28rpx',    // 正文
  md: '30rpx',      // 卡片标题
  lg: '34rpx',      // 页面标题
  xl: '36rpx',      // 价格
  xxl: '40rpx',
  xxxl: '48rpx'     // 大标题
}

export const fontWeights = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700'
}

export const lineHeights = {
  tight: '1.2',
  base: '1.5',
  relaxed: '1.6',
  loose: '1.8'
}

// ========================
// 间距系统
// ========================

export const space = {
  xs: '8rpx',
  sm: '12rpx',
  base: '16rpx',
  md: '20rpx',      // 卡片间距
  lg: '24rpx',
  xl: '30rpx',      // 页面边距
  xxl: '40rpx'
}

// ========================
// 圆角系统 - Visual DNA
// ========================

export const radii = {
  sm: '10rpx',      // 小按钮
  base: '16rpx',
  md: '20rpx',      // 标准卡片
  lg: '24rpx',
  pill: '9999rpx',  // 胶囊按钮
  circle: '50%'     // 头像
}

// ========================
// 阴影系统
// ========================

export const shadows = {
  sm: '0 2rpx 12rpx rgba(0, 0, 0, 0.03)',   // 微弥散投影
  base: '0 4rpx 16rpx rgba(0, 0, 0, 0.05)',
  md: '0 6rpx 20rpx rgba(0, 0, 0, 0.08)',
  lg: '0 8rpx 24rpx rgba(0, 0, 0, 0.12)',
  primary: '0 4rpx 16rpx rgba(64, 128, 255, 0.25)',
  hover: '0 8rpx 24rpx rgba(0, 0, 0, 0.15)',
  floating: '0 12rpx 40rpx rgba(0, 0, 0, 0.16)'
}

// ========================
// 动画系统
// ========================

export const animation = {
  durations: {
    fast: '150ms',
    base: '300ms',
    slow: '500ms'
  },
  easing: {
    base: 'cubic-bezier(0.4, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)'
  }
}

// ========================
// 首页服务入口配置
// ========================

export const homeServices = [
  { id: 1, name: '表白墙', icon: '❤️', color: '#FF69B4', route: 'confession' },
  { id: 2, name: '跑腿', icon: '🛵', color: '#FF8D1A', route: 'order', hot: true },
  { id: 3, name: '吃瓜', icon: '🍉', color: '#52C41A', route: 'gossip' },
  { id: 4, name: '证件照', icon: '📷', color: '#4080FF', route: 'photo' },
  { id: 5, name: '二手市场', icon: '🛍️', color: '#FF4D4F', route: 'market' },
  { id: 6, name: '课程表', icon: '📅', color: '#722ED1', route: 'schedule' },
  { id: 7, name: '购物清单', icon: '🛒', color: '#FA8C16', route: 'shopping' },
  { id: 8, name: '彩色打印', icon: '🖨️', color: '#13C2C2', route: 'print' }
]

// ========================
// 跑腿金刚区配置
// ========================

export const errandServices = [
  { id: 1, name: '快递代取', icon: '📦', color: '#9C27B0', route: 'express' },
  { id: 2, name: '代拿外卖', icon: '🛵', color: '#4080FF', route: 'takeout' },
  { id: 3, name: '万能代办', icon: '💼', color: '#E91E63', route: 'errands' },
  { id: 4, name: '接单大厅', icon: '🧾', color: '#FF4D4F', route: 'hall' },
  { id: 5, name: '二手市场', icon: '🛍️', color: '#FF8D1A', route: 'market' },
  { id: 6, name: '管理员测试', icon: '💬', color: '#FFC107', route: 'admin' }
]

// ========================
// 个人中心功能配置
// ========================

export const profileFunctions = [
  { id: 1, name: '我的订单', icon: '📄', route: 'orders' },
  { id: 2, name: '证件照', icon: '📷', route: 'photo' },
  { id: 3, name: '表白墙', icon: '💬', route: 'confession' },
  { id: 4, name: '二手市场', icon: '🛍️', route: 'market' },
  { id: 5, name: '热点', icon: '🔥', route: 'hot' },
  { id: 6, name: '我的收藏', icon: '⭐', route: 'favorite' },
  { id: 7, name: '我的地址', icon: '📍', route: 'address' },
  { id: 8, name: '提现', icon: '💴', route: 'withdraw' },
  { id: 9, name: '用户指南', icon: '🧭', route: 'guide' }
]

export const profileMenus = [
  { id: 1, name: '联系客服', icon: '🎧', color: '#4080FF', route: 'service' },
  { id: 2, name: '隐私协议', icon: '🛡️', color: '#4080FF', route: 'privacy' },
  { id: 3, name: '投诉建议', icon: '❗', color: '#FF4D4F', route: 'feedback' },
  { id: 4, name: '关注公众号', icon: '💬', color: '#07C160', route: 'official', desc: '获取新订单消息提醒' }
]

// ========================
// 二手市场分类配置
// ========================

export const marketCategories = [
  { id: 0, name: '全部', type: 'all' },
  { id: 1, name: '数码', type: 'digital' },
  { id: 2, name: '书籍', type: 'books' },
  { id: 3, name: '美妆', type: 'beauty' },
  { id: 4, name: '出行', type: 'travel' },
  { id: 5, name: '生活', type: 'life' },
  { id: 6, name: '服饰', type: 'clothes' },
  { id: 7, name: '其他', type: 'other' }
]

// ========================
// 订单状态配置
// ========================

export const orderStatuses = {
  pending: { text: '待接单', color: '#4080FF', bg: '#E6F7FF' },
  processing: { text: '进行中', color: '#FF8D1A', bg: '#FFF7E6' },
  completed: { text: '已完成', color: '#52C41A', bg: '#F6FFED' },
  cancelled: { text: '已取消', color: '#909399', bg: '#F5F5F5' }
}

// ========================
// 工具函数
// ========================

/**
 * 格式化价格
 */
export const formatPrice = (price) => {
  if (typeof price === 'string') return price
  return Number(price).toFixed(2)
}

/**
 * 获取状态样式
 */
export const getStatusStyle = (status) => {
  return statusColors[status] || statusColors.pending
}

/**
 * 获取服务类型颜色
 */
export const getServiceColor = (type) => {
  return serviceColors[type] || serviceColors.express
}

/**
 * 格式化时间
 */
export const formatTime = (time) => {
  if (!time) return ''
  return time
}

/**
 * 生成订单号
 */
export const generateOrderNo = () => {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `XQ${year}${month}${day}${random}`
}

export default {
  colors,
  textColors,
  bgColors,
  borderColors,
  statusColors,
  serviceColors,
  fontSizes,
  fontWeights,
  lineHeights,
  space,
  radii,
  shadows,
  animation,
  homeServices,
  errandServices,
  profileFunctions,
  profileMenus,
  marketCategories,
  orderStatuses,
  formatPrice,
  getStatusStyle,
  getServiceColor,
  formatTime,
  generateOrderNo
}
