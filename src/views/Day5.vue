<template>
  <div class="container">
    <div class="card">
      <h1>📅 Day 5 - 组件通信</h1>
      <p>学习Vue3中各种组件间数据传递和通信方式</p>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 学习目标</h2>
        <ul>
          <li>掌握Props和Emits的新语法</li>
          <li>学会使用provide/inject进行跨级通信</li>
          <li>了解ref访问子组件的方法</li>
          <li>实践组件通信的最佳模式</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>1. Props和Emits</h2>
        <div class="grid">
          <div class="card">
            <h3>父子组件通信</h3>
            <div>
              <h4>父组件数据</h4>
              <p>用户名: <input v-model="parentData.username" /></p>
              <p>主题: 
                <select v-model="parentData.theme">
                  <option value="light">浅色</option>
                  <option value="dark">深色</option>
                  <option value="blue">蓝色</option>
                </select>
              </p>
              <p>消息计数: {{ messageCount }}</p>
              
              <h4>子组件</h4>
              <UserCard 
                :user="parentData"
                :is-premium="isPremium"
                @update-username="handleUsernameUpdate"
                @send-message="handleMessage"
                @toggle-premium="togglePremium"
              />
            </div>
          </div>
          
          <div class="card">
            <h3>Props & Emits代码</h3>
            <div class="code-example">
<pre>// 父组件
const parentData = reactive({
  username: '张三',
  theme: 'light'
})

const handleUsernameUpdate = (newName: string) => {
  parentData.username = newName
}

// 子组件 UserCard.vue
&lt;script setup lang="ts"&gt;
interface Props {
  user: {
    username: string
    theme: string
  }
  isPremium?: boolean
}

// 定义props
const props = withDefaults(defineProps&lt;Props&gt;(), {
  isPremium: false
})

// 定义emits
const emit = defineEmits&lt;{
  'update-username': [name: string]
  'send-message': [content: string]
  'toggle-premium': []
}&gt;()

// 发射事件
const updateName = () => {
  emit('update-username', '新用户名')
}
&lt;/script&gt;</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>2. Provide/Inject跨级通信</h2>
        <div class="grid">
          <div class="card">
            <h3>应用主题系统</h3>
            <div>
              <h4>全局主题控制</h4>
              <p>当前主题: {{ globalTheme.name }}</p>
              <p>当前语言: {{ globalSettings.language }}</p>
              <button @click="changeTheme" class="btn">切换主题</button>
              <button @click="changeLanguage" class="btn btn-secondary">切换语言</button>
              
              <h4>子组件 (自动响应主题)</h4>
              <ThemeChild />
              <NestedChild />
            </div>
          </div>
          
          <div class="card">
            <h3>Provide/Inject代码</h3>
            <div class="code-example">
<pre>// 祖先组件 - 提供数据
import { provide, reactive } from 'vue'

const globalTheme = reactive({
  name: 'light',
  primaryColor: '#007bff',
  backgroundColor: '#ffffff'
})

// 提供响应式数据
provide('theme', globalTheme)
provide('settings', globalSettings)

// 孙子组件 - 注入数据
import { inject } from 'vue'

const theme = inject('theme')
const settings = inject('settings')

// 带默认值的注入
const theme = inject('theme', {
  name: 'default',
  primaryColor: '#000',
  backgroundColor: '#fff'
})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>3. Template Refs访问子组件</h2>
        <div class="grid">
          <div class="card">
            <h3>父组件控制子组件</h3>
            <div>
              <h4>计数器组件控制</h4>
              <CounterChild ref="counterRef" />
              <div style="margin: 16px 0;">
                <button @click="getCounterValue" class="btn">获取计数值</button>
                <button @click="resetCounter" class="btn btn-secondary">重置计数器</button>
                <button @click="setCounterValue" class="btn">设置为100</button>
              </div>
              <p v-if="counterValue !== null">当前计数值: {{ counterValue }}</p>
              
              <h4>表单组件控制</h4>
              <FormChild ref="formRef" />
              <div style="margin: 16px 0;">
                <button @click="validateForm" class="btn">验证表单</button>
                <button @click="clearForm" class="btn btn-secondary">清空表单</button>
                <button @click="getFormData" class="btn">获取表单数据</button>
              </div>
              <pre v-if="formData">{{ JSON.stringify(formData, null, 2) }}</pre>
            </div>
          </div>
          
          <div class="card">
            <h3>Template Refs代码</h3>
            <div class="code-example">
<pre>// 父组件
import { ref } from 'vue'

// 创建ref引用
const counterRef = ref()
const formRef = ref()

// 调用子组件方法
const resetCounter = () => {
  counterRef.value?.reset()
}

const getCounterValue = () => {
  counterValue.value = counterRef.value?.getValue()
}

// 子组件需要暴露方法
// CounterChild.vue
&lt;script setup lang="ts"&gt;
const count = ref(0)

// 暴露给父组件的方法和数据
defineExpose({
  getValue: () => count.value,
  reset: () => count.value = 0,
  setValue: (val: number) => count.value = val
})
&lt;/script&gt;</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>4. 事件总线模式</h2>
        <div class="grid">
          <div class="card">
            <h3>全局事件通信</h3>
            <div>
              <h4>兄弟组件A</h4>
              <BrotherA />
              
              <h4>兄弟组件B</h4>
              <BrotherB />
              
              <h4>事件日志</h4>
              <div class="code-example" style="max-height: 150px; overflow-y: auto;">
                <div v-for="log in eventLogs" :key="log.id">
                  <small>{{ log.timestamp }}: {{ log.message }}</small>
                </div>
              </div>
            </div>
          </div>
          
          <div class="card">
            <h3>事件总线代码</h3>
            <div class="code-example">
<pre>// eventBus.ts
import { ref } from 'vue'

export interface EventBus {
  emit: (event: string, data?: any) => void
  on: (event: string, callback: Function) => void
  off: (event: string, callback: Function) => void
}

class SimpleEventBus implements EventBus {
  private events: Map&lt;string, Function[]&gt; = new Map()
  
  emit(event: string, data?: any) {
    const callbacks = this.events.get(event) || []
    callbacks.forEach(callback => callback(data))
  }
  
  on(event: string, callback: Function) {
    const callbacks = this.events.get(event) || []
    callbacks.push(callback)
    this.events.set(event, callbacks)
  }
  
  off(event: string, callback: Function) {
    const callbacks = this.events.get(event) || []
    const index = callbacks.indexOf(callback)
    if (index > -1) callbacks.splice(index, 1)
  }
}

export const eventBus = new SimpleEventBus()</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>💡 最佳实践</h2>
        <ul>
          <li>优先使用 Props/Emits 进行父子组件通信</li>
          <li>使用 provide/inject 进行深层组件通信，避免props drilling</li>
          <li>Template refs 仅用于调用子组件方法，避免直接访问数据</li>
          <li>复杂应用使用状态管理库 (Pinia) 替代事件总线</li>
          <li>定义清晰的组件接口，使用TypeScript增强类型安全</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 练习任务</h2>
        <ol>
          <li>创建一个评论组件，实现点赞和回复功能</li>
          <li>实现一个多步骤表单，组件间传递表单数据</li>
          <li>创建一个主题切换系统，使用provide/inject</li>
        </ol>
        <router-link to="/day6" class="btn">继续 Day 6 →</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, provide, onMounted, onBeforeUnmount } from 'vue'
import UserCard from '@/components/UserCard.vue'
import ThemeChild from '@/components/ThemeChild.vue'
import NestedChild from '@/components/NestedChild.vue'
import CounterChild from '@/components/CounterChild.vue'
import FormChild from '@/components/FormChild.vue'
import BrotherA from '@/components/BrotherA.vue'
import BrotherB from '@/components/BrotherB.vue'

// 1. Props和Emits示例数据
const parentData = reactive({
  username: '张三',
  theme: 'light'
})

const isPremium = ref(false)
const messageCount = ref(0)

const handleUsernameUpdate = (newName: string) => {
  parentData.username = newName
}

const handleMessage = (content: string) => {
  messageCount.value++
  console.log('收到消息:', content)
}

const togglePremium = () => {
  isPremium.value = !isPremium.value
}

// 2. Provide/Inject示例
interface Theme {
  name: string
  primaryColor: string
  backgroundColor: string
}

interface Settings {
  language: string
  timezone: string
}

const globalTheme = reactive<Theme>({
  name: 'light',
  primaryColor: '#007bff',
  backgroundColor: '#ffffff'
})

const globalSettings = reactive<Settings>({
  language: 'zh-CN',
  timezone: 'Asia/Shanghai'
})

// 提供给子组件
provide('theme', globalTheme)
provide('settings', globalSettings)

const changeTheme = () => {
  const themes = [
    { name: 'light', primaryColor: '#007bff', backgroundColor: '#ffffff' },
    { name: 'dark', primaryColor: '#6c757d', backgroundColor: '#343a40' },
    { name: 'blue', primaryColor: '#0d6efd', backgroundColor: '#f8f9fa' }
  ]
  const currentIndex = themes.findIndex(t => t.name === globalTheme.name)
  const nextTheme = themes[(currentIndex + 1) % themes.length]
  Object.assign(globalTheme, nextTheme)
}

const changeLanguage = () => {
  const languages = ['zh-CN', 'en-US', 'ja-JP']
  const currentIndex = languages.findIndex(l => l === globalSettings.language)
  globalSettings.language = languages[(currentIndex + 1) % languages.length]
}

// 3. Template Refs示例
const counterRef = ref()
const formRef = ref()
const counterValue = ref<number | null>(null)
const formData = ref<any>(null)

const getCounterValue = () => {
  counterValue.value = counterRef.value?.getValue()
}

const resetCounter = () => {
  counterRef.value?.reset()
  counterValue.value = null
}

const setCounterValue = () => {
  counterRef.value?.setValue(100)
}

const validateForm = () => {
  const isValid = formRef.value?.validate()
  console.log('表单验证结果:', isValid)
}

const clearForm = () => {
  formRef.value?.clear()
  formData.value = null
}

const getFormData = () => {
  formData.value = formRef.value?.getData()
}

// 4. 事件总线示例
interface EventLog {
  id: number
  timestamp: string
  message: string
}

const eventLogs = ref<EventLog[]>([])
let logId = 0

// 简单事件总线实现
class SimpleEventBus {
  private events: Map<string, Function[]> = new Map()
  
  emit(event: string, data?: any) {
    const callbacks = this.events.get(event) || []
    callbacks.forEach(callback => callback(data))
  }
  
  on(event: string, callback: Function) {
    const callbacks = this.events.get(event) || []
    callbacks.push(callback)
    this.events.set(event, callbacks)
  }
  
  off(event: string, callback: Function) {
    const callbacks = this.events.get(event) || []
    const index = callbacks.indexOf(callback)
    if (index > -1) callbacks.splice(index, 1)
  }
}

const eventBus = new SimpleEventBus()

// 提供事件总线
provide('eventBus', eventBus)

const addEventLog = (message: string) => {
  eventLogs.value.push({
    id: logId++,
    timestamp: new Date().toLocaleTimeString(),
    message
  })
  
  if (eventLogs.value.length > 10) {
    eventLogs.value.shift()
  }
}

// 监听全局事件
const handleGlobalEvent = (data: any) => {
  addEventLog(`全局事件: ${JSON.stringify(data)}`)
}

onMounted(() => {
  eventBus.on('global-event', handleGlobalEvent)
})

onBeforeUnmount(() => {
  eventBus.off('global-event', handleGlobalEvent)
})
</script>