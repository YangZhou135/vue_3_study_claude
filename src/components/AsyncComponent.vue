<template>
  <div class="async-component">
    <h4>✅ 异步组件加载成功!</h4>
    <p>当前时间: {{ currentTime }}</p>
    <p>随机数据: {{ randomData }}</p>
    <div>
      <button @click="refreshData" class="btn">刷新数据</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Props {
  shouldError?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  shouldError: false
})

// 模拟异步数据获取
const fetchAsyncData = async (): Promise<string> => {
  // 如果shouldError为true，抛出错误
  if (props.shouldError) {
    throw new Error('模拟异步组件加载失败')
  }
  
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))
  
  // 返回模拟数据
  const responses = [
    '服务器数据已获取',
    'API调用成功',
    '数据库连接正常',
    '远程服务响应良好',
    '缓存数据有效'
  ]
  
  return responses[Math.floor(Math.random() * responses.length)]
}

// 使用async setup
const asyncData = await fetchAsyncData()

// 响应式数据
const currentTime = ref(new Date().toLocaleTimeString())
const randomData = ref(asyncData)

// 定时更新时间
let timeInterval: number

const refreshData = async () => {
  try {
    randomData.value = '正在刷新...'
    const newData = await fetchAsyncData()
    randomData.value = newData
  } catch (error) {
    randomData.value = '刷新失败: ' + (error as Error).message
  }
}

onMounted(() => {
  timeInterval = setInterval(() => {
    currentTime.value = new Date().toLocaleTimeString()
  }, 1000)
})

// 清理定时器
const cleanup = () => {
  if (timeInterval) {
    clearInterval(timeInterval)
  }
}

// 组件卸载时清理
defineExpose({
  cleanup
})
</script>

<style scoped>
.async-component {
  border: 2px solid #28a745;
  border-radius: 8px;
  padding: 16px;
  margin: 16px 0;
  background: #f8fff8;
}

.async-component h4 {
  color: #28a745;
  margin-bottom: 12px;
}
</style>