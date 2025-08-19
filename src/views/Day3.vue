<template>
  <div class="container">
    <div class="card">
      <h1>📅 Day 3 - 生命周期钩子</h1>
      <p>学习Composition API中的生命周期钩子函数</p>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 学习目标</h2>
        <ul>
          <li>掌握Composition API中的生命周期钩子</li>
          <li>理解与Options API生命周期的对应关系</li>
          <li>学会在合适的时机执行代码</li>
          <li>了解组件清理和资源释放</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>1. 生命周期对比</h2>
        <div class="grid">
          <div class="card">
            <h3>Options API (Vue2)</h3>
            <div class="code-example">
<pre>export default {
  beforeCreate() {},
  created() {},
  beforeMount() {},
  mounted() {},
  beforeUpdate() {},
  updated() {},
  beforeUnmount() {},
  unmounted() {}
}</pre>
            </div>
          </div>
          
          <div class="card">
            <h3>Composition API (Vue3)</h3>
            <div class="code-example">
<pre>import {
  onBeforeMount,
  onMounted,
  onBeforeUpdate, 
  onUpdated,
  onBeforeUnmount,
  onUnmounted
} from 'vue'

// setup() 相当于 beforeCreate + created
onBeforeMount(() => {})
onMounted(() => {})
onBeforeUpdate(() => {})
onUpdated(() => {})
onBeforeUnmount(() => {})
onUnmounted(() => {})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>2. 实际应用示例</h2>
        <div class="grid">
          <div class="card">
            <h3>组件状态</h3>
            <div>
              <p>组件状态: <span :class="statusClass">{{ currentStatus }}</span></p>
              <p>挂载时间: {{ mountTime }}</p>
              <p>更新次数: {{ updateCount }}</p>
              <p>计时器: {{ timer }}秒</p>
              
              <div style="margin: 16px 0;">
                <button @click="triggerUpdate" class="btn">触发更新</button>
                <button @click="toggleTimer" class="btn btn-secondary">
                  {{ timerRunning ? '停止' : '开始' }}计时器
                </button>
              </div>
              
              <h4>生命周期日志</h4>
              <div class="code-example" style="max-height: 200px; overflow-y: auto;">
                <div v-for="log in lifecycleLogs" :key="log.id">
                  <small>{{ log.timestamp }}: {{ log.message }}</small>
                </div>
              </div>
            </div>
          </div>
          
          <div class="card">
            <h3>生命周期实现</h3>
            <div class="code-example">
<pre>import { 
  ref, onBeforeMount, onMounted, 
  onBeforeUpdate, onUpdated,
  onBeforeUnmount, onUnmounted 
} from 'vue'

const currentStatus = ref('初始化')
const mountTime = ref('')
const updateCount = ref(0)

// 组件挂载前
onBeforeMount(() => {
  currentStatus.value = '准备挂载'
  addLog('onBeforeMount: 准备挂载DOM')
})

// 组件挂载后
onMounted(() => {
  currentStatus.value = '已挂载'
  mountTime.value = new Date().toLocaleTimeString()
  addLog('onMounted: DOM已挂载完成')
})

// 组件更新前
onBeforeUpdate(() => {
  addLog('onBeforeUpdate: 准备更新DOM')
})

// 组件更新后
onUpdated(() => {
  updateCount.value++
  addLog(`onUpdated: DOM更新完成 (第${updateCount.value}次)`)
})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>3. 定时器和清理示例</h2>
        <div class="grid">
          <div class="card">
            <h3>自动清理资源</h3>
            <p>当组件卸载时，定时器会自动清理，防止内存泄漏。</p>
            <div class="code-example">
<pre>let intervalId: number | null = null

const startTimer = () => {
  intervalId = setInterval(() => {
    timer.value++
  }, 1000)
}

const stopTimer = () => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
}

// 组件卸载前清理定时器
onBeforeUnmount(() => {
  stopTimer()
  addLog('onBeforeUnmount: 清理定时器')
})

// 组件卸载后
onUnmounted(() => {
  addLog('onUnmounted: 组件完全卸载')
})</pre>
            </div>
          </div>
          
          <div class="card">
            <h3>常见清理场景</h3>
            <ul>
              <li>清除定时器 (setInterval, setTimeout)</li>
              <li>取消网络请求</li>
              <li>移除事件监听器</li>
              <li>断开WebSocket连接</li>
              <li>清理DOM引用</li>
            </ul>
            <div class="code-example">
<pre>onBeforeUnmount(() => {
  // 清理定时器
  if (timer) clearInterval(timer)
  
  // 取消网络请求
  if (controller) controller.abort()
  
  // 移除事件监听
  window.removeEventListener('resize', handleResize)
  
  // 断开WebSocket
  if (ws) ws.close()
})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>4. 错误处理钩子</h2>
        <div class="grid">
          <div class="card">
            <h3>onErrorCaptured</h3>
            <p>捕获子组件的错误</p>
            <div class="code-example">
<pre>import { onErrorCaptured } from 'vue'

onErrorCaptured((error, instance, info) => {
  console.error('捕获到错误:', error)
  console.log('错误实例:', instance)
  console.log('错误信息:', info)
  
  // 返回false阻止错误继续传播
  return false
})</pre>
            </div>
          </div>
          
          <div class="card">
            <h3>错误边界组件</h3>
            <button @click="triggerError" class="btn btn-secondary">触发错误</button>
            <p v-if="hasError" style="color: red;">
              捕获到错误: {{ errorMessage }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>5. 服务端渲染钩子</h2>
        <div class="code-example">
<pre>import { onServerPrefetch } from 'vue'

// 仅在服务端渲染时执行
onServerPrefetch(async () => {
  // 在服务端预取数据
  const data = await fetchData()
  // 设置到响应式状态中
  state.value = data
})</pre>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>💡 最佳实践</h2>
        <ul>
          <li>在 <code>onMounted</code> 中进行DOM操作和初始化</li>
          <li>在 <code>onBeforeUnmount</code> 中清理资源，避免内存泄漏</li>
          <li>避免在 <code>onUpdated</code> 中修改响应式数据，可能导致无限循环</li>
          <li>使用 <code>onErrorCaptured</code> 创建错误边界组件</li>
          <li>多个相同的生命周期钩子会按注册顺序执行</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 练习任务</h2>
        <ol>
          <li>创建一个组件，在挂载时获取用户位置信息</li>
          <li>实现一个计时器组件，在卸载时自动清理</li>
          <li>创建错误边界组件捕获子组件错误</li>
        </ol>
        <router-link to="/day4" class="btn">继续 Day 4 →</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { 
  ref, computed, 
  onBeforeMount, onMounted, 
  onBeforeUpdate, onUpdated,
  onBeforeUnmount, onUnmounted,
  onErrorCaptured
} from 'vue'

// 响应式数据
const currentStatus = ref('初始化')
const mountTime = ref('')
const updateCount = ref(0)
const timer = ref(0)
const timerRunning = ref(false)
const hasError = ref(false)
const errorMessage = ref('')

// 生命周期日志
interface LifecycleLog {
  id: number
  timestamp: string
  message: string
}

const lifecycleLogs = ref<LifecycleLog[]>([])
let logId = 0

const addLog = (message: string) => {
  lifecycleLogs.value.push({
    id: logId++,
    timestamp: new Date().toLocaleTimeString(),
    message
  })
  
  // 只保留最新的10条日志
  if (lifecycleLogs.value.length > 10) {
    lifecycleLogs.value.shift()
  }
}

// 计算属性
const statusClass = computed(() => {
  switch (currentStatus.value) {
    case '初始化': return 'text-gray-500'
    case '准备挂载': return 'text-yellow-500'
    case '已挂载': return 'text-green-500'
    default: return 'text-blue-500'
  }
})

// 定时器管理
let intervalId: number | null = null

const startTimer = () => {
  if (!intervalId) {
    intervalId = setInterval(() => {
      timer.value++
    }, 1000)
    timerRunning.value = true
  }
}

const stopTimer = () => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
    timerRunning.value = false
  }
}

const toggleTimer = () => {
  if (timerRunning.value) {
    stopTimer()
  } else {
    startTimer()
  }
}

// 触发更新
const triggerUpdate = () => {
  // 强制触发组件更新
  currentStatus.value = `更新于 ${new Date().toLocaleTimeString()}`
}

// 触发错误
const triggerError = () => {
  try {
    throw new Error('这是一个测试错误')
  } catch (error) {
    hasError.value = true
    errorMessage.value = (error as Error).message
  }
}

// 生命周期钩子
onBeforeMount(() => {
  currentStatus.value = '准备挂载'
  addLog('onBeforeMount: 准备挂载DOM')
})

onMounted(() => {
  currentStatus.value = '已挂载'
  mountTime.value = new Date().toLocaleTimeString()
  addLog('onMounted: DOM已挂载完成')
  
  // 自动开始计时器
  startTimer()
})

onBeforeUpdate(() => {
  addLog('onBeforeUpdate: 准备更新DOM')
})

onUpdated(() => {
  updateCount.value++
  addLog(`onUpdated: DOM更新完成 (第${updateCount.value}次)`)
})

onBeforeUnmount(() => {
  stopTimer()
  addLog('onBeforeUnmount: 准备卸载组件，清理定时器')
})

onUnmounted(() => {
  addLog('onUnmounted: 组件完全卸载')
})

// 错误处理
onErrorCaptured((error, instance, info) => {
  console.error('捕获到错误:', error)
  console.log('错误实例:', instance)
  console.log('错误信息:', info)
  
  hasError.value = true
  errorMessage.value = error.message
  
  // 返回false阻止错误继续传播
  return false
})
</script>

<style scoped>
.text-gray-500 { color: #6b7280; }
.text-yellow-500 { color: #f59e0b; }
.text-green-500 { color: #10b981; }
.text-blue-500 { color: #3b82f6; }
</style>