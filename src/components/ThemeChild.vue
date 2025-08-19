<template>
  <div class="theme-child" :style="themeStyles">
    <h4>主题子组件</h4>
    <p>当前主题: {{ theme?.name }}</p>
    <p>主要颜色: {{ theme?.primaryColor }}</p>
    <p>背景颜色: {{ theme?.backgroundColor }}</p>
    <p>语言设置: {{ settings?.language }}</p>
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

const theme = inject<Theme>('theme')
const settings = inject<Settings>('settings')

const themeStyles = computed(() => ({
  backgroundColor: theme?.backgroundColor || '#fff',
  color: theme?.name === 'dark' ? '#fff' : '#333',
  border: `2px solid ${theme?.primaryColor || '#ccc'}`
}))
</script>

<style scoped>
.theme-child {
  padding: 16px;
  border-radius: 8px;
  margin: 12px 0;
  transition: all 0.3s ease;
}
</style>