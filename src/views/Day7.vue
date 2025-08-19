<template>
  <div class="container">
    <div class="card">
      <h1>📅 Day 7 - 高级特性与最佳实践</h1>
      <p>学习Vue3的高级特性：自定义Hooks、Teleport、Suspense等</p>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 学习目标</h2>
        <ul>
          <li>掌握自定义Hooks（Composables）的设计模式</li>
          <li>学会使用Teleport进行DOM传送</li>
          <li>理解Suspense异步组件处理</li>
          <li>了解Vue3性能优化技巧</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>1. 自定义Hooks (Composables)</h2>
        <div class="grid">
          <div class="card">
            <h3>鼠标追踪Hook</h3>
            <div>
              <p>鼠标位置: X: {{ mouse.x }}, Y: {{ mouse.y }}</p>
              <p>鼠标状态: {{ mouse.isMoving ? '移动中' : '静止' }}</p>
              <div class="mouse-tracker" @mousemove="updateMousePosition">
                在这个区域移动鼠标试试
              </div>
            </div>
            
            <h3>网络状态Hook</h3>
            <div>
              <p>网络状态: {{ network.isOnline ? '在线' : '离线' }}</p>
              <p>连接类型: {{ network.effectiveType || '未知' }}</p>
              <p>下载速度: {{ network.downlink || '未知' }} Mbps</p>
            </div>
            
            <h3>本地存储Hook</h3>
            <div>
              <input v-model="localStorageValue" placeholder="输入要保存的值" />
              <p>保存的值: {{ storedValue }}</p>
              <button @click="clearStorage" class="btn btn-secondary">清空</button>
            </div>
          </div>
          
          <div class="card">
            <h3>自定义Hooks代码</h3>
            <div class="code-example">
<pre>// composables/useMouse.ts
import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)
  const isMoving = ref(false)
  
  let moveTimer: number
  
  const update = (event: MouseEvent) => {
    x.value = event.pageX
    y.value = event.pageY
    isMoving.value = true
    
    clearTimeout(moveTimer)
    moveTimer = setTimeout(() => {
      isMoving.value = false
    }, 100)
  }
  
  onMounted(() => {
    window.addEventListener('mousemove', update)
  })
  
  onUnmounted(() => {
    window.removeEventListener('mousemove', update)
    clearTimeout(moveTimer)
  })
  
  return { x, y, isMoving }
}

// composables/useNetwork.ts
export function useNetwork() {
  const isOnline = ref(navigator.onLine)
  const effectiveType = ref('')
  const downlink = ref(0)
  
  const updateNetworkInfo = () => {
    isOnline.value = navigator.onLine
    const connection = (navigator as any).connection
    if (connection) {
      effectiveType.value = connection.effectiveType
      downlink.value = connection.downlink
    }
  }
  
  onMounted(() => {
    window.addEventListener('online', updateNetworkInfo)
    window.addEventListener('offline', updateNetworkInfo)
    updateNetworkInfo()
  })
  
  onUnmounted(() => {
    window.removeEventListener('online', updateNetworkInfo)
    window.removeEventListener('offline', updateNetworkInfo)
  })
  
  return { isOnline, effectiveType, downlink }
}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>2. Teleport传送门</h2>
        <div class="grid">
          <div class="card">
            <h3>模态框示例</h3>
            <div>
              <button @click="showModal = true" class="btn">打开模态框</button>
              <button @click="showToast = true" class="btn btn-secondary">显示通知</button>
              
              <!-- Teleport到body -->
              <Teleport to="body">
                <div v-if="showModal" class="modal-overlay" @click="showModal = false">
                  <div class="modal-content" @click.stop>
                    <h3>模态框标题</h3>
                    <p>这个模态框使用Teleport传送到了body元素中！</p>
                    <button @click="showModal = false" class="btn">关闭</button>
                  </div>
                </div>
              </Teleport>
              
              <!-- Teleport到指定位置 -->
              <Teleport to="#toast-container">
                <div v-if="showToast" class="toast">
                  <span>这是一个通知消息！</span>
                  <button @click="showToast = false">×</button>
                </div>
              </Teleport>
            </div>
          </div>
          
          <div class="card">
            <h3>Teleport代码</h3>
            <div class="code-example">
<pre>&lt;template&gt;
  &lt;!-- 正常组件内容 --&gt;
  &lt;button @click="showModal = true"&gt;打开模态框&lt;/button&gt;
  
  &lt;!-- 传送到body --&gt;
  &lt;Teleport to="body"&gt;
    &lt;div v-if="showModal" class="modal-overlay"&gt;
      &lt;div class="modal-content"&gt;
        &lt;h3&gt;模态框&lt;/h3&gt;
        &lt;p&gt;内容传送到了body！&lt;/p&gt;
        &lt;button @click="showModal = false"&gt;关闭&lt;/button&gt;
      &lt;/div&gt;
    &lt;/div&gt;
  &lt;/Teleport&gt;
  
  &lt;!-- 传送到指定元素 --&gt;
  &lt;Teleport to="#notification-area"&gt;
    &lt;div v-if="showToast" class="toast"&gt;
      通知内容
    &lt;/div&gt;
  &lt;/Teleport&gt;
  
  &lt;!-- 条件传送 --&gt;
  &lt;Teleport :to="isMobile ? '#mobile-container' : '#desktop-container'"&gt;
    &lt;div&gt;响应式内容&lt;/div&gt;
  &lt;/Teleport&gt;
&lt;/template&gt;</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>3. Suspense异步组件</h2>
        <div class="grid">
          <div class="card">
            <h3>异步组件加载</h3>
            <div>
              <button @click="loadAsyncComponent" class="btn">加载异步组件</button>
              <button @click="triggerError" class="btn btn-secondary">触发错误</button>
              <button @click="resetComponent" class="btn">重置</button>
              
              <Suspense v-if="showAsyncComponent">
                <template #default>
                  <AsyncComponent :should-error="shouldError" />
                </template>
                <template #fallback>
                  <div class="loading">
                    <p>🔄 正在加载异步组件...</p>
                  </div>
                </template>
              </Suspense>
              
              <div v-if="componentError" class="error">
                <p>❌ 组件加载失败: {{ componentError }}</p>
              </div>
            </div>
          </div>
          
          <div class="card">
            <h3>Suspense代码</h3>
            <div class="code-example">
<pre>&lt;template&gt;
  &lt;Suspense&gt;
    &lt;template #default&gt;
      &lt;AsyncComponent /&gt;
    &lt;/template&gt;
    &lt;template #fallback&gt;
      &lt;div class="loading"&gt;加载中...&lt;/div&gt;
    &lt;/template&gt;
  &lt;/Suspense&gt;
&lt;/template&gt;

&lt;script setup&gt;
// AsyncComponent.vue
import { ref } from 'vue'

// 异步setup
const data = await fetchData()
const loading = ref(false)

async function fetchData() {
  const response = await fetch('/api/data')
  return response.json()
}
&lt;/script&gt;

// 或者使用defineAsyncComponent
const AsyncComponent = defineAsyncComponent({
  loader: () => import('./HeavyComponent.vue'),
  loadingComponent: LoadingComponent,
  errorComponent: ErrorComponent,
  delay: 200,
  timeout: 3000
})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>4. 性能优化技巧</h2>
        <div class="grid">
          <div class="card">
            <h3>虚拟列表示例</h3>
            <div>
              <p>大列表渲染 (仅渲染可见项)</p>
              <div class="virtual-list-container">
                <div 
                  class="virtual-list" 
                  @scroll="handleScroll"
                  ref="listContainer"
                >
                  <div :style="{ height: totalHeight + 'px' }" class="virtual-spacer">
                    <div 
                      v-for="item in visibleItems" 
                      :key="item.id"
                      class="virtual-item"
                      :style="{ transform: `translateY(${item.top}px)` }"
                    >
                      <strong>项目 {{ item.id }}</strong> - {{ item.content }}
                    </div>
                  </div>
                </div>
              </div>
              <p>显示 {{ visibleItems.length }} / {{ virtualListData.length }} 项</p>
            </div>
          </div>
          
          <div class="card">
            <h3>性能优化技巧</h3>
            <div class="code-example">
<pre>// 1. 使用shallowRef减少深度响应
const largeObject = shallowRef({ data: [] })

// 2. 使用markRaw避免响应式
const nonReactiveData = markRaw(heavyObject)

// 3. 使用v-memo缓存渲染结果
&lt;div v-for="item in list" :key="item.id" v-memo="[item.id, item.name]"&gt;
  {{ item.name }}
&lt;/div&gt;

// 4. 使用defineAsyncComponent懒加载
const HeavyComponent = defineAsyncComponent(
  () => import('./HeavyComponent.vue')
)

// 5. 使用v-once一次性渲染
&lt;div v-once&gt;{{ expensiveOperation() }}&lt;/div&gt;

// 6. 合理使用computed缓存
const expensiveValue = computed(() => {
  return heavyCalculation(data.value)
})

// 7. 使用nextTick等待DOM更新
await nextTick()
// DOM已更新</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>5. 开发工具和调试</h2>
        <div class="grid">
          <div class="card">
            <h3>Vue DevTools集成</h3>
            <div>
              <p>开发者工具信息:</p>
              <ul>
                <li>Vue版本: {{ vueVersion }}</li>
                <li>开发模式: {{ isDev ? '是' : '否' }}</li>
                <li>组件数量: {{ componentCount }}</li>
              </ul>
              
              <h4>自定义调试信息</h4>
              <button @click="logDebugInfo" class="btn">输出调试信息</button>
              <button @click="triggerPerformanceMark" class="btn btn-secondary">性能标记</button>
            </div>
          </div>
          
          <div class="card">
            <h3>调试技巧</h3>
            <div class="code-example">
<pre>// 1. 使用app.config.globalProperties添加全局调试
app.config.globalProperties.$debug = (data: any) => {
  console.log('[DEBUG]', data)
}

// 2. 自定义渲染函数调试
const DebugComponent = {
  setup(props, { slots }) {
    console.log('DebugComponent props:', props)
    return () => slots.default?.()
  }
}

// 3. 错误边界组件
app.config.errorHandler = (err, instance, info) => {
  console.error('全局错误:', err)
  console.log('错误实例:', instance)
  console.log('错误信息:', info)
}

// 4. 性能监控
const startTime = performance.now()
// ... 一些操作
const endTime = performance.now()
console.log('操作耗时:', endTime - startTime)

// 5. 响应式数据追踪
import { effect, stop } from 'vue'
const runner = effect(() => {
  console.log('响应式数据变化:', state.count)
})
// 停止追踪
stop(runner)</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>💡 最佳实践总结</h2>
        <div class="grid">
          <div class="card">
            <h3>代码组织</h3>
            <ul>
              <li>使用Composition API提高代码复用性</li>
              <li>创建自定义Hooks封装业务逻辑</li>
              <li>合理拆分组件，保持单一职责</li>
              <li>使用TypeScript增强类型安全</li>
            </ul>
          </div>
          
          <div class="card">
            <h3>性能优化</h3>
            <ul>
              <li>使用v-memo缓存复杂渲染</li>
              <li>合理使用异步组件和代码分割</li>
              <li>避免不必要的响应式数据</li>
              <li>使用虚拟列表处理大数据</li>
            </ul>
          </div>
          
          <div class="card">
            <h3>开发体验</h3>
            <ul>
              <li>使用Vue DevTools进行调试</li>
              <li>配置ESLint和Prettier</li>
              <li>编写单元测试和E2E测试</li>
              <li>使用Vite提升开发效率</li>
            </ul>
          </div>
          
          <div class="card">
            <h3>项目架构</h3>
            <ul>
              <li>使用Pinia管理全局状态</li>
              <li>配置路由懒加载</li>
              <li>实现错误边界和异常处理</li>
              <li>设计良好的组件通信模式</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎉 恭喜完成学习!</h2>
        <p>经过7天的学习，你已经掌握了Vue3的核心概念和高级特性！</p>
        
        <h3>📚 进一步学习建议</h3>
        <ul>
          <li>深入学习Vue Router高级功能</li>
          <li>探索Vue3生态系统 (Nuxt 3、Quasar等)</li>
          <li>学习测试驱动开发 (Jest、Cypress)</li>
          <li>研究SSR/SSG解决方案</li>
          <li>关注Vue3新特性和RFC</li>
        </ul>
        
        <div style="margin: 24px 0;">
          <router-link to="/" class="btn">回到首页</router-link>
        </div>
      </div>
    </div>
  </div>

  <!-- Toast容器 -->
  <div id="toast-container" style="position: fixed; top: 20px; right: 20px; z-index: 1000;"></div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, version as vueVersion } from 'vue'
import { useMouse } from '@/composables/useMouse'
import { useNetwork } from '@/composables/useNetwork'
import { useLocalStorage } from '@/composables/useLocalStorage'
import AsyncComponent from '@/components/AsyncComponent.vue'

// 自定义Hooks使用
const mouse = useMouse()
const network = useNetwork()
const { value: localStorageValue, storedValue, clear: clearStorage } = useLocalStorage('vue3-study-demo', '')

// Teleport示例
const showModal = ref(false)
const showToast = ref(false)

// Suspense示例
const showAsyncComponent = ref(false)
const shouldError = ref(false)
const componentError = ref('')

const loadAsyncComponent = () => {
  showAsyncComponent.value = true
  shouldError.value = false
  componentError.value = ''
}

const triggerError = () => {
  shouldError.value = true
  loadAsyncComponent()
}

const resetComponent = () => {
  showAsyncComponent.value = false
  shouldError.value = false
  componentError.value = ''
}

// 虚拟列表示例
const virtualListData = ref(
  Array.from({ length: 10000 }, (_, i) => ({
    id: i,
    content: `这是第 ${i} 项的内容，包含一些描述文字...`
  }))
)

const listContainer = ref<HTMLElement>()
const itemHeight = 50
const containerHeight = 300
const visibleCount = Math.ceil(containerHeight / itemHeight) + 2
const scrollTop = ref(0)

const totalHeight = computed(() => virtualListData.value.length * itemHeight)

const visibleItems = computed(() => {
  const start = Math.floor(scrollTop.value / itemHeight)
  const end = Math.min(start + visibleCount, virtualListData.value.length)
  
  return virtualListData.value.slice(start, end).map((item, index) => ({
    ...item,
    top: (start + index) * itemHeight
  }))
})

const handleScroll = (event: Event) => {
  const target = event.target as HTMLElement
  scrollTop.value = target.scrollTop
}

// 开发工具信息
const isDev = ref(import.meta.env.DEV)
const componentCount = ref(0)

const logDebugInfo = () => {
  const debugInfo = {
    vueVersion,
    isDev: isDev.value,
    mousePosition: { x: mouse.x.value, y: mouse.y.value },
    networkStatus: {
      isOnline: network.isOnline.value,
      effectiveType: network.effectiveType.value
    },
    virtualListInfo: {
      totalItems: virtualListData.value.length,
      visibleItems: visibleItems.value.length,
      scrollPosition: scrollTop.value
    }
  }
  
  console.group('🔍 Vue3 Study Demo - Debug Info')
  console.table(debugInfo)
  console.groupEnd()
}

const triggerPerformanceMark = () => {
  performance.mark('vue3-study-mark-start')
  
  // 模拟一些计算
  let result = 0
  for (let i = 0; i < 1000000; i++) {
    result += Math.random()
  }
  
  performance.mark('vue3-study-mark-end')
  performance.measure('vue3-study-calculation', 'vue3-study-mark-start', 'vue3-study-mark-end')
  
  const measure = performance.getEntriesByName('vue3-study-calculation')[0]
  console.log(`🚀 计算耗时: ${measure.duration.toFixed(2)}ms`)
}

const updateMousePosition = (event: MouseEvent) => {
  // 这个方法会被鼠标追踪区域调用
}

// 组件挂载时的初始化
onMounted(async () => {
  await nextTick()
  componentCount.value = document.querySelectorAll('[data-v-]').length
})
</script>

<style scoped>
.mouse-tracker {
  width: 100%;
  height: 100px;
  border: 2px dashed #ccc;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: crosshair;
  background: #f8f9fa;
  margin: 12px 0;
}

.mouse-tracker:hover {
  background: #e9ecef;
}

.virtual-list-container {
  margin: 16px 0;
}

.virtual-list {
  height: 300px;
  overflow-y: auto;
  border: 1px solid #ddd;
  border-radius: 6px;
  position: relative;
}

.virtual-spacer {
  position: relative;
}

.virtual-item {
  position: absolute;
  width: 100%;
  height: 50px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-bottom: 1px solid #eee;
  background: white;
  box-sizing: border-box;
}

.virtual-item:nth-child(even) {
  background: #f8f9fa;
}

.loading {
  text-align: center;
  padding: 20px;
  color: #666;
}

.error {
  text-align: center;
  padding: 20px;
  color: #dc3545;
  background: #f8d7da;
  border-radius: 6px;
  margin: 12px 0;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 24px;
  border-radius: 12px;
  max-width: 500px;
  width: 90%;
  text-align: center;
}

.toast {
  background: #28a745;
  color: white;
  padding: 12px 16px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 8px 0;
  animation: slideIn 0.3s ease;
}

.toast button {
  background: none;
  border: none;
  color: white;
  font-size: 18px;
  cursor: pointer;
  margin-left: 12px;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>