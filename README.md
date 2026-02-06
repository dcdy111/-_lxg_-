# 校起点 - 校园综合服务平台

## 基本信息
- **技术栈**：uni-app + Vue3 + Vite + Sass + uview-plus
- **UI 框架**：uview-plus v3.7.0（基于 uView 2.0 的 Vue3 版本）
- **构建工具**：Vite 5.2.8
- **运行环境**：Node.js 20.20.0
- **多端支持**：H5、微信小程序、快手小程序、抖音小程序等 10+ 平台
- **项目类型**：校园综合服务小程序（面向高校学生）

## 快速启动

### 环境要求
- Node.js >= 18.0.0（推荐 20.x）
- npm / pnpm / yarn

### 安装依赖

```bash
# 使用 npm
npm install

# 或使用 pnpm（推荐）
pnpm install
```

### 开发命令

```bash
# H5 开发（推荐首选）
npm run dev:h5

# H5 SSR 模式
npm run dev:h5:ssr

# 微信小程序
npm run dev:mp-weixin

# 快手小程序
npm run dev:mp-kuaishou

# 抖音小程序
npm run dev:mp-lark

# 支付宝小程序
npm run dev:mp-alipay

# 通用开发命令
npm run dev:custom
```

### 构建命令

```bash
# H5 构建
npm run build:h5

# 微信小程序构建
npm run build:mp-weixin

# 其他平台构建
npm run build:mp-[platform]
```

### 开发服务器
- 默认端口：`5178`
- 访问地址：`http://localhost:5178/`
- 支持热更新（Hot Module Replacement）

## 项目结构

```
my-vue3-project/
├── src/
│   ├── pages/                    # 页面文件
│   │   ├── index/                # 首页（服务入口矩阵）
│   │   ├── order/                # 跑腿/订单模块
│   │   │   ├── express/          # 快递代取
│   │   │   ├── takeout/          # 代拿外卖
│   │   │   ├── errands/          # 万能代办
│   │   │   ├── hall/             # 接单大厅
│   │   │   └── my-orders/        # 我的订单
│   │   ├── profile/              # 个人中心
│   │   │   └── edit/             # 编辑资料
│   │   ├── notice/              # 通知页面
│   │   ├── message/             # 消息模块
│   │   │   └── chat/            # 聊天详情
│   │   ├── market/              # 二手市场
│   │   ├── schedule/            # 课程表
│   │   ├── photo/               # 证件照
│   │   ├── shopping/            # 购物清单
│   │   ├── print/               # 彩色打印
│   │   ├── hot/                 # 热门活动
│   │   ├── official/            # 官方服务
│   │   ├── service/             # 服务中心
│   │   ├── apply/               # 申请接单员
│   │   ├── withdraw/            # 提现
│   │   ├── address/             # 地址管理
│   │   ├── favorite/            # 我的收藏
│   │   ├── guide/               # 用户指南
│   │   ├── feedback/            # 投诉建议
│   │   └── privacy/             # 隐私协议
│   ├── components/              # 公共组件
│   │   └── u-icon.vue           # 图标组件
│   ├── utils/                   # 工具函数
│   │   └── designSystem.js      # 设计系统（颜色、字体、间距等）
│   ├── static/                  # 静态资源
│   │   └── logo.png
│   ├── App.vue                  # 应用入口
│   └── main.js                  # 主入口（SSR 支持）
├── index.html                   # HTML 模板
├── vite.config.js               # Vite 配置
├── package.json                 # 依赖配置
├── shims-uni.d.ts              # TypeScript 声明
└── .gitignore
```

## 核心功能模块

### 1. 首页（Index）
- **服务入口矩阵**：12 个功能入口（表白墙、跑腿、吃瓜、证件照等）
- **搜索栏**：支持服务搜索
- **位置定位**：显示当前学校（西南大学）
- **热门标签**：高亮展示热门服务

### 2. 跑腿订单（Order）
- **沉浸式蓝色头部**：位置选择 + 通知 + 搜索
- **营销 Banner**：品牌展示 + 立即下单入口
- **核心金刚区**：
  - "帮我送" 大卡片
  - "帮我取" 大卡片
  - 6 个功能入口网格
- **猜你喜欢**：二手商品瀑布流推荐

### 3. 个人中心（Profile）
- **用户信息卡片**：头像、昵称、ID、个性签名
- **接单员申请 Banner**：引导用户成为接单员
- **常用功能宫格**：9 个快捷功能入口
- **列表菜单**：联系客服、隐私协议、投诉建议、关注公众号

### 4. 通知中心（Notice）
- **Tab 切换**：消息 / 通知
- **消息列表**：会话卡片 + 未读红点 + 已读状态
- **通知卡片**：重要标记 + 操作按钮
- **空状态设计**：提升用户体验

### 5. 二手市场（Market）
- **商品分类**：全部、数码、书籍、美妆、出行、生活、服饰、其他
- **商品卡片**：图片占位 + 价格 + 发布时间
- **搜索功能**

### 6. 订单模块
- **快递代取**：下单 + 接单
- **代拿外卖**：校园内外卖代取
- **万能代办**：各种校园代办服务
- **接单大厅**：任务大厅 + 抢单

## 设计系统

项目内置完整的设计系统（`src/utils/designSystem.js`），基于 **Visual DNA：#4080FF 活力蓝**：

### 颜色系统
| 类型 | 主色 | 用途 |
|------|------|------|
| 主色调 | `#4080FF` | 主要按钮、链接、强调 |
| 辅助色 | `#FF8D1A` | 热门标签、进行中 |
| 成功色 | `#52C41A` | 已完成、成功状态 |
| 警告色 | `#FF4D4F` | 错误、取消、价格 |

### 字体系统
- 基础字号：`28rpx`（约 14px）
- 标题：`30rpx - 34rpx`
- 大标题：`36rpx - 48rpx`
- 支持字重：400 / 500 / 600 / 700

### 间距系统
- 页面边距：`30rpx`
- 卡片间距：`20rpx`
- 基础间距：`16rpx`

### 圆角系统
- 小圆角：`10rpx`
- 标准卡片：`20rpx`
- 胶囊按钮：`9999rpx`（pill）

### 阴影系统
- 微弥散：`0 2rpx 12rpx rgba(0,0,0,0.03)`
- 基础阴影：`0 4rpx 16rpx rgba(0,0,0,0.05)`
- 主色阴影：`0 4rpx 16rpx rgba(64,128,255,0.25)`

### 动画系统
- 快：`150ms`
- 标准：`300ms`
- 慢：`500ms`
- 缓动函数：`cubic-bezier(0.4, 0, 0.2, 1)`

## 关键配置

### Vite 配置（`vite.config.js`）
- **别名配置**：`@` 指向 `src` 目录
- **CSS 预处理器**：Sass + 全局引入 `uni.scss`
- **构建目标**：ES2015
- **开发服务器**：
  - 主机：`0.0.0.0`（支持局域网访问）
  - 端口：`5178`
  - HMR：启用
  - CORS：启用
- **依赖转译**：包含 `uview-plus`

### 设计 Token 导出
```javascript
// 导出供页面使用的设计 token
import { colors, fontSizes, space, radii, shadows } from '@/utils/designSystem.js'
```

### 状态颜色映射
```javascript
// 订单状态样式
const statusStyles = {
  pending: { bg: '#E6F7FF', color: '#4080FF' },   // 待接单
  processing: { bg: '#FFF7E6', color: '#FF8D1A' },  // 进行中
  completed: { bg: '#F6FFED', color: '#52C41A' },   // 已完成
  cancelled: { bg: '#F5F5F5', color: '#909399' }    // 已取消
}
```

## 架构设计

### 技术架构
```
┌─────────────────────────────────────────────────┐
│                 uni-app 跨端框架                 │
│         (支持 H5 + 10+ 小程序平台)              │
├─────────────────────────────────────────────────┤
│                   Vue 3 Composition API         │
│               (使用 <script setup> 语法)        │
├─────────────────────────────────────────────────┤
│              uview-plus 3.x UI 组件库            │
│           (仿小程序原生体验的组件)               │
├─────────────────────────────────────────────────┤
│                    Vite 5 构建工具               │
│              (快速 HMR + 优化构建)               │
└─────────────────────────────────────────────────┘
```

### 页面路由
- **TabBar 页面**：首页、订单、个人中心
- **普通页面**：通知、二手市场、课程表等
- **路由跳转**：`uni.navigateTo` / `uni.switchTab`

### 数据流
- 页面级状态（`ref` / `reactive`）
- 组件间通信（Props / Emit）
- 全局配置（`designSystem.js` 设计 Token）

## 开发规范

### 样式规范
- 使用 **rpx** 单位（响应式适配）
- 遵循设计系统的颜色、间距、圆角
- 使用 SCSS 预处理器
- 组件样式加 `scoped`

### 命名规范
- 页面文件夹：kebab-case（如 `my-orders`）
- Vue 文件：PascalCase（如 `OrderDetail.vue`）
- CSS 类名：kebab-case

### 代码风格
- 使用 `<script setup>` 语法糖
- 组件按功能模块组织
- 工具函数统一在 `utils/` 目录

## License

MIT
