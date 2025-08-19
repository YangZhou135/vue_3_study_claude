<template>
  <div class="container">
    <div class="card">
      <h1>📅 Day 4 - 侦听器 Watch & WatchEffect</h1>
      <p>学习Vue3中强大的数据侦听功能</p>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 学习目标</h2>
        <ul>
          <li>掌握watch的各种用法和配置</li>
          <li>理解watchEffect的自动依赖追踪</li>
          <li>学会停止侦听器和资源清理</li>
          <li>了解侦听器的最佳实践</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>1. Watch基础用法</h2>
        <div class="grid">
          <div class="card">
            <h3>基本侦听示例</h3>
            <div>
              <p>搜索关键词: <input v-model="searchKeyword" placeholder="输入搜索内容..." /></p>
              <p>计数器: {{ count }} <button @click="count++" class="btn">+1</button></p>
              <p>用户信息: 姓名 {{ user.name }}, 年龄 {{ user.age }}</p>
              <button @click="updateUser" class="btn btn-secondary">更新用户</button>
              
              <h4>侦听日志</h4>
              <div class="code-example" style="max-height: 150px; overflow-y: auto;">
                <div v-for="log in watchLogs" :key="log.id">
                  <small>{{ log.timestamp }}: {{ log.message }}</small>
                </div>
              </div>
            </div>
          </div>
          
          <div class="card">
            <h3>Watch代码示例</h3>
            <div class="code-example">
<pre>import { ref, reactive, watch } from 'vue'

const searchKeyword = ref('')
const count = ref(0)
const user = reactive({ name: '张三', age: 25 })

// 1. 侦听ref
watch(searchKeyword, (newVal, oldVal) => {
  console.log(`搜索从 "${oldVal}" 改为 "${newVal}"`)
})

// 2. 侦听reactive对象的属性
watch(() => user.name, (newName) => {
  console.log('用户名改为:', newName)
})

// 3. 侦听多个数据源
watch([count, searchKeyword], ([newCount, newKeyword]) => {
  console.log('计数或搜索词发生变化')
})

// 4. 深度侦听整个对象
watch(user, (newUser) => {
  console.log('用户对象发生变化:', newUser)
}, { deep: true })</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>2. Watch配置选项</h2>
        <div class="grid">
          <div class="card">
            <h3>配置演示</h3>
            <div>
              <p>延迟输入 (防抖): <input v-model="delayedInput" placeholder="300ms后触发..." /></p>
              <p>立即执行: <input v-model="immediateInput" placeholder="立即触发..." /></p>
              <p>深度对象: 
                <button @click="deepObject.nested.value++" class="btn">修改嵌套值: {{ deepObject.nested.value }}</button>
              </p>
              <p>数组: 
                <button @click="addArrayItem" class="btn">添加项目</button>
                <span v-for="item in arrayData" :key="item">{{ item }} </span>
              </p>
            </div>
          </div>
          
          <div class="card">
            <h3>配置选项代码</h3>
            <div class="code-example">
<pre>// immediate: 立即执行
watch(immediateInput, (val) => {
  addLog(`立即侦听: ${val}`)
}, { immediate: true })

// deep: 深度侦听
watch(deepObject, (val) => {
  addLog(`深度侦听: ${JSON.stringify(val)}`)
}, { deep: true })

// flush: 控制执行时机
watch(count, (val) => {
  addLog(`DOM更新后执行: ${val}`)
}, { flush: 'post' })

// 手动防抖
let debounceTimer: number
watch(delayedInput, (val) => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    addLog(`防抖输入: ${val}`)
  }, 300)
})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>3. WatchEffect自动依赖</h2>
        <div class="grid">
          <div class="card">
            <h3>自动依赖追踪</h3>
            <div>
              <p>名字: <input v-model="firstName" /></p>
              <p>姓氏: <input v-model="lastName" /></p>
              <p>全名: {{ fullName }}</p>
              <p>API状态: {{ apiStatus }}</p>
              <button @click="toggleApiCall" class="btn">{{ apiCallEnabled ? '禁用' : '启用' }}API调用</button>
            </div>
          </div>
          
          <div class="card">
            <h3>WatchEffect代码</h3>
            <div class="code-example">
<pre>import { ref, watchEffect } from 'vue'

const firstName = ref('张')
const lastName = ref('三')
const fullName = ref('')

// watchEffect会自动追踪依赖
watchEffect(() => {
  // 自动追踪 firstName 和 lastName
  fullName.value = `${firstName.value}${lastName.value}`
  addLog(`全名更新: ${fullName.value}`)
})

// 条件依赖追踪
const apiCallEnabled = ref(true)
const apiStatus = ref('就绪')

watchEffect(() => {
  if (apiCallEnabled.value) {
    // 只有启用时才会追踪 firstName
    apiStatus.value = `为 ${firstName.value} 调用API...`
  } else {
    apiStatus.value = '已禁用'
  }
})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>4. 停止侦听器</h2>
        <div class="grid">
          <div class="card">
            <h3>侦听器控制</h3>
            <div>
              <p>自动停止计数: {{ autoStopCount }}</p>
              <button @click="autoStopCount++" class="btn">增加 (到5自动停止)</button>
              
              <p>手动控制: {{ manualCount }}</p>
              <button @click="manualCount++" class="btn">增加</button>
              <button @click="stopManualWatcher" class="btn btn-secondary">停止侦听</button>
              <button @click="startManualWatcher" class="btn">重新开始</button>
            </div>
          </div>
          
          <div class="card">
            <h3>停止侦听代码</h3>
            <div class="code-example">
<pre>// 保存停止函数
const stopWatcher = watch(source, callback)

// 手动停止
stopWatcher()

// 自动停止 (条件)
const stopAutoWatcher = watch(autoStopCount, (val) => {
  addLog(`自动停止计数: ${val}`)
  if (val >= 5) {
    stopAutoWatcher() // 自动停止
    addLog('已自动停止侦听')
  }
})

// watchEffect停止
const stopEffect = watchEffect(() => {
  if (someCondition) {
    stopEffect() // 停止自己
  }
})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>5. 异步操作和清理</h2>
        <div class="grid">
          <div class="card">
            <h3>异步搜索示例</h3>
            <div>
              <p>异步搜索: <input v-model="asyncSearch" placeholder="输入搜索..." /></p>
              <p>搜索状态: {{ searchStatus }}</p>
              <div v-if="searchResults.length">
                <h4>搜索结果:</h4>
                <ul>
                  <li v-for="result in searchResults" :key="result.id">{{ result.name }}</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div class="card">
            <h3>异步清理代码</h3>
            <div class="code-example">
<pre>import { ref, watch } from 'vue'

const asyncSearch = ref('')
const searchResults = ref([])
const searchStatus = ref('就绪')

watch(asyncSearch, async (newVal, oldVal, onCleanup) => {
  if (!newVal) return
  
  searchStatus.value = '搜索中...'
  
  // 创建取消令牌
  const controller = new AbortController()
  
  // 注册清理函数
  onCleanup(() => {
    controller.abort()
    console.log('取消之前的搜索请求')
  })
  
  try {
    // 模拟API调用
    const results = await mockApiCall(newVal, controller.signal)
    searchResults.value = results
    searchStatus.value = '搜索完成'
  } catch (error) {
    if (error.name === 'AbortError') {
      console.log('搜索被取消')
    } else {
      searchStatus.value = '搜索失败'
    }
  }
})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>💡 最佳实践</h2>
        <ul>
          <li>使用 <code>watchEffect</code> 进行自动依赖追踪，代码更简洁</li>
          <li>使用 <code>watch</code> 精确控制侦听目标和时机</li>
          <li>合理使用 <code>immediate</code> 和 <code>deep</code> 选项</li>
          <li>在组件卸载前停止侦听器，避免内存泄漏</li>
          <li>使用 <code>onCleanup</code> 清理异步操作</li>
          <li>避免在侦听器中修改被侦听的数据，可能导致无限循环</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 练习任务</h2>
        <ol>
          <li>创建一个搜索组件，使用防抖优化搜索请求</li>
          <li>实现一个表单验证器，使用watch侦听输入变化</li>
          <li>用watchEffect创建一个自动保存功能</li>
        </ol>
        <router-link to="/day5" class="btn">继续 Day 5 →</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, watchEffect, onBeforeUnmount } from 'vue'

// 基础响应式数据
const searchKeyword = ref('')
const count = ref(0)
const user = reactive({ name: '张三', age: 25 })

// 配置选项示例数据
const delayedInput = ref('')
const immediateInput = ref('')
const deepObject = reactive({
  nested: { value: 0 }
})
const arrayData = ref([1, 2, 3])

// WatchEffect示例数据
const firstName = ref('张')
const lastName = ref('三')
const fullName = ref('')
const apiCallEnabled = ref(true)
const apiStatus = ref('就绪')

// 停止侦听器示例
const autoStopCount = ref(0)
const manualCount = ref(0)
let manualWatcher: (() => void) | null = null

// 异步搜索示例
const asyncSearch = ref('')
const searchResults = ref<Array<{id: number, name: string}>>([])
const searchStatus = ref('就绪')

// 日志系统
interface WatchLog {
  id: number
  timestamp: string
  message: string
}

const watchLogs = ref<WatchLog[]>([])
let logId = 0

const addLog = (message: string) => {
  watchLogs.value.push({
    id: logId++,
    timestamp: new Date().toLocaleTimeString(),
    message
  })
  
  if (watchLogs.value.length > 15) {
    watchLogs.value.shift()
  }
}

// 工具函数
const updateUser = () => {
  const users = [
    { name: '李四', age: 30 },
    { name: '王五', age: 28 },
    { name: '赵六', age: 32 }
  ]
  const randomUser = users[Math.floor(Math.random() * users.length)]
  Object.assign(user, randomUser)
}

const addArrayItem = () => {
  arrayData.value.push(arrayData.value.length + 1)
}

// Mock API调用
const mockApiCall = (keyword: string, signal: AbortSignal): Promise<Array<{id: number, name: string}>> => {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      const results = [
        { id: 1, name: `${keyword} 结果 1` },
        { id: 2, name: `${keyword} 结果 2` },
        { id: 3, name: `${keyword} 结果 3` }
      ]
      resolve(results)
    }, 1000)
    
    signal.addEventListener('abort', () => {
      clearTimeout(timeout)
      reject(new DOMException('操作被中止', 'AbortError'))
    })
  })
}

// 1. 基础watch示例
watch(searchKeyword, (newVal, oldVal) => {
  addLog(`搜索从 "${oldVal}" 改为 "${newVal}"`)
})

watch(() => user.name, (newName) => {
  addLog(`用户名改为: ${newName}`)
})

watch([count, searchKeyword], ([newCount, newKeyword]) => {
  addLog(`计数(${newCount})或搜索词(${newKeyword})发生变化`)
})

watch(user, (newUser) => {
  addLog(`用户对象发生变化: ${JSON.stringify(newUser)}`)
}, { deep: true })

// 2. 配置选项示例
watch(immediateInput, (val) => {
  addLog(`立即侦听: ${val}`)
}, { immediate: true })

watch(deepObject, (val) => {
  addLog(`深度侦听: ${JSON.stringify(val)}`)
}, { deep: true })

// 防抖示例
let debounceTimer: number
watch(delayedInput, (val) => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    addLog(`防抖输入: ${val}`)
  }, 300)
})

// 3. WatchEffect示例
watchEffect(() => {
  fullName.value = `${firstName.value}${lastName.value}`
  addLog(`全名更新: ${fullName.value}`)
})

watchEffect(() => {
  if (apiCallEnabled.value) {
    apiStatus.value = `为 ${firstName.value} 调用API...`
  } else {
    apiStatus.value = '已禁用'
  }
})

const toggleApiCall = () => {
  apiCallEnabled.value = !apiCallEnabled.value
}

// 4. 停止侦听器示例
const stopAutoWatcher = watch(autoStopCount, (val) => {
  addLog(`自动停止计数: ${val}`)
  if (val >= 5) {
    stopAutoWatcher()
    addLog('已自动停止侦听')
  }
})

const startManualWatcher = () => {
  if (!manualWatcher) {
    manualWatcher = watch(manualCount, (val) => {
      addLog(`手动控制计数: ${val}`)
    })
  }
}

const stopManualWatcher = () => {
  if (manualWatcher) {
    manualWatcher()
    manualWatcher = null
    addLog('手动停止侦听')
  }
}

// 初始启动手动侦听器
startManualWatcher()

// 5. 异步搜索示例
watch(asyncSearch, async (newVal, oldVal, onCleanup) => {
  if (!newVal.trim()) {
    searchResults.value = []
    searchStatus.value = '就绪'
    return
  }
  
  searchStatus.value = '搜索中...'
  
  const controller = new AbortController()
  
  onCleanup(() => {
    controller.abort()
    addLog('取消之前的搜索请求')
  })
  
  try {
    const results = await mockApiCall(newVal, controller.signal)
    searchResults.value = results
    searchStatus.value = '搜索完成'
    addLog(`搜索 "${newVal}" 完成，找到 ${results.length} 个结果`)
  } catch (error) {
    if ((error as Error).name === 'AbortError') {
      addLog('搜索被取消')
    } else {
      searchStatus.value = '搜索失败'
      addLog('搜索失败')
    }
  }
})

// 组件卸载时清理
onBeforeUnmount(() => {
  if (manualWatcher) {
    manualWatcher()
  }
  clearTimeout(debounceTimer)
})
</script>