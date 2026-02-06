<template>
  <view class="u-icon-wrapper" :style="iconStyle">
    <text v-if="isText" class="u-icon-text">{{ name }}</text>
    <slot v-else></slot>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // 图标名称（如果是 emoji 或文本）
  name: {
    type: String,
    default: ''
  },
  // 图标大小
  size: {
    type: [String, Number],
    default: 28
  },
  // 图标颜色
  color: {
    type: String,
    default: '#303133'
  },
  // 是否是文本/emoji 图标
  isText: {
    type: Boolean,
    default: true
  }
})

const iconStyle = computed(() => {
  const size = typeof props.size === 'number' ? `${props.size}px` : props.size
  return {
    fontSize: size,
    color: props.color
  }
})
</script>

<style scoped>
.u-icon-wrapper {
  display: inline-flex;
  justify-content: center;
  align-items: center;
}
.u-icon-text {
  font-family: 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji', sans-serif;
}
</style>
