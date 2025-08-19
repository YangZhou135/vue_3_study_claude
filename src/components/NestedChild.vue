<template>
  <div class="nested-child">
    <h4>嵌套子组件 (通过inject获取主题)</h4>
    <div :style="containerStyle">
      <p>深层组件也能访问到主题数据!</p>
      <p>主题: {{ theme?.name }}</p>
      <p>时区: {{ settings?.timezone }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, computed } from 'vue'

interface Theme {
  name: string
  primaryColor: string
  backgroundColor: string
}

interface Settings {
  language: string
  timezone: string
}

// 注入祖先组件提供的数据
const theme = inject<Theme>('theme', {
  name: 'default',
  primaryColor: '#000',
  backgroundColor: '#fff'
})

const settings = inject<Settings>('settings', {
  language: 'zh-CN',
  timezone: 'Asia/Shanghai'
})

const containerStyle = computed(() => ({
  background: `linear-gradient(45deg, ${theme.primaryColor}20, ${theme.backgroundColor})`,
  padding: '12px',
  borderRadius: '6px',
  border: `1px solid ${theme.primaryColor}40`,
  margin: '8px 0'
}))
</script>

<style scoped>
.nested-child {
  margin: 12px 0;
  padding: 16px;
  border: 1px dashed #ccc;
  border-radius: 6px;
}
</style>