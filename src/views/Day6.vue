<template>
  <div class="container">
    <div class="card">
      <h1>📅 Day 6 - Pinia状态管理</h1>
      <p>学习Vue3官方推荐的状态管理库Pinia</p>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 学习目标</h2>
        <ul>
          <li>掌握Pinia的基础概念和用法</li>
          <li>学会定义和使用Store</li>
          <li>理解Actions、Getters和State</li>
          <li>实践组合式Store的写法</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>1. 用户状态管理</h2>
        <div class="grid">
          <div class="card">
            <h3>用户信息</h3>
            <div v-if="userStore.isLoggedIn">
              <p>欢迎, {{ userStore.user?.name }}!</p>
              <p>邮箱: {{ userStore.user?.email }}</p>
              <p>角色: {{ userStore.user?.role }}</p>
              <p>登录状态: {{ userStore.isLoggedIn ? '已登录' : '未登录' }}</p>
              <button @click="userStore.logout" class="btn btn-secondary">退出登录</button>
            </div>
            <div v-else>
              <h4>登录</h4>
              <input v-model="loginForm.email" type="email" placeholder="邮箱" />
              <input v-model="loginForm.password" type="password" placeholder="密码" />
              <button @click="handleLogin" class="btn">登录</button>
            </div>
          </div>
          
          <div class="card">
            <h3>用户Store代码</h3>
            <div class="code-example">
<pre>// stores/user.ts
import { defineStore } from 'pinia'

interface User {
  id: number
  name: string
  email: string
  role: string
}

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as User | null,
    token: '',
    isLoading: false
  }),
  
  getters: {
    isLoggedIn: (state) => !!state.token,
    userName: (state) => state.user?.name || '',
    isAdmin: (state) => state.user?.role === 'admin'
  },
  
  actions: {
    async login(email: string, password: string) {
      this.isLoading = true
      try {
        // 模拟API调用
        const response = await mockLogin(email, password)
        this.user = response.user
        this.token = response.token
      } finally {
        this.isLoading = false
      }
    },
    
    logout() {
      this.user = null
      this.token = ''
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
        <h2>2. 购物车状态管理</h2>
        <div class="grid">
          <div class="card">
            <h3>商品列表</h3>
            <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
              <div v-for="product in products" :key="product.id" class="product-card">
                <h4>{{ product.name }}</h4>
                <p>价格: ¥{{ product.price }}</p>
                <p>库存: {{ product.stock }}</p>
                <button 
                  @click="cartStore.addItem(product)" 
                  class="btn"
                  :disabled="product.stock === 0"
                >
                  加入购物车
                </button>
              </div>
            </div>
          </div>
          
          <div class="card">
            <h3>购物车</h3>
            <div v-if="cartStore.items.length === 0">
              <p>购物车为空</p>
            </div>
            <div v-else>
              <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
                <span>{{ item.name }} x{{ item.quantity }}</span>
                <span>¥{{ item.price * item.quantity }}</span>
                <button @click="cartStore.removeItem(item.id)" class="btn btn-secondary">移除</button>
              </div>
              <hr>
              <p><strong>总计: ¥{{ cartStore.totalPrice }}</strong></p>
              <p><strong>商品数量: {{ cartStore.totalItems }}</strong></p>
              <button @click="cartStore.clearCart" class="btn btn-secondary">清空购物车</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>3. 组合式Store</h2>
        <div class="grid">
          <div class="card">
            <h3>计数器 (组合式写法)</h3>
            <div>
              <p>当前计数: {{ counterStore.count }}</p>
              <p>双倍计数: {{ counterStore.doubleCount }}</p>
              <p>是否为偶数: {{ counterStore.isEven ? '是' : '否' }}</p>
              <div>
                <button @click="counterStore.increment" class="btn">+1</button>
                <button @click="counterStore.decrement" class="btn">-1</button>
                <button @click="counterStore.incrementBy(5)" class="btn">+5</button>
                <button @click="counterStore.reset" class="btn btn-secondary">重置</button>
              </div>
            </div>
          </div>
          
          <div class="card">
            <h3>组合式Store代码</h3>
            <div class="code-example">
<pre>// stores/counter.ts (组合式写法)
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  // state
  const count = ref(0)
  
  // getters
  const doubleCount = computed(() => count.value * 2)
  const isEven = computed(() => count.value % 2 === 0)
  
  // actions
  const increment = () => {
    count.value++
  }
  
  const decrement = () => {
    count.value--
  }
  
  const incrementBy = (amount: number) => {
    count.value += amount
  }
  
  const reset = () => {
    count.value = 0
  }
  
  return {
    count,
    doubleCount,
    isEven,
    increment,
    decrement,
    incrementBy,
    reset
  }
})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>4. Store组合和插件</h2>
        <div class="grid">
          <div class="card">
            <h3>通知系统</h3>
            <div>
              <div v-for="notification in notificationStore.notifications" :key="notification.id" 
                   class="notification" :class="notification.type">
                <span>{{ notification.message }}</span>
                <button @click="notificationStore.removeNotification(notification.id)">×</button>
              </div>
              <div style="margin: 16px 0;">
                <input v-model="notificationMessage" placeholder="通知消息" />
                <select v-model="notificationType">
                  <option value="info">信息</option>
                  <option value="success">成功</option>
                  <option value="warning">警告</option>
                  <option value="error">错误</option>
                </select>
                <button @click="addNotification" class="btn">添加通知</button>
              </div>
            </div>
          </div>
          
          <div class="card">
            <h3>Store订阅和监听</h3>
            <div class="code-example">
<pre>// 订阅state变化
const unsubscribe = counterStore.$subscribe((mutation, state) => {
  console.log('State changed:', mutation.type, state)
})

// 订阅action
const unsubscribeAction = counterStore.$onAction((action) => {
  console.log('Action called:', action.name, action.args)
})

// 监听特定属性
watch(() => counterStore.count, (newCount, oldCount) => {
  if (newCount > oldCount) {
    notificationStore.addNotification('计数增加了!', 'success')
  }
})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>5. 持久化和重置</h2>
        <div class="grid">
          <div class="card">
            <h3>数据持久化</h3>
            <div>
              <p>设置会自动保存到localStorage</p>
              <div>
                <label>主题: 
                  <select v-model="settingsStore.theme">
                    <option value="light">浅色</option>
                    <option value="dark">深色</option>
                    <option value="auto">自动</option>
                  </select>
                </label>
              </div>
              <div>
                <label>语言: 
                  <select v-model="settingsStore.language">
                    <option value="zh-CN">中文</option>
                    <option value="en-US">English</option>
                    <option value="ja-JP">日本语</option>
                  </select>
                </label>
              </div>
              <div>
                <label>
                  <input type="checkbox" v-model="settingsStore.notifications" />
                  启用通知
                </label>
              </div>
              <button @click="settingsStore.$reset" class="btn btn-secondary">重置设置</button>
            </div>
          </div>
          
          <div class="card">
            <h3>持久化插件</h3>
            <div class="code-example">
<pre>// 自定义持久化插件
function persistencePlugin(context: PiniaPluginContext) {
  const { store } = context
  
  // 从localStorage恢复状态
  const stored = localStorage.getItem(`pinia-${store.$id}`)
  if (stored) {
    store.$patch(JSON.parse(stored))
  }
  
  // 监听变化并保存
  store.$subscribe((mutation, state) => {
    localStorage.setItem(
      `pinia-${store.$id}`, 
      JSON.stringify(state)
    )
  })
}

// 使用插件
const pinia = createPinia()
pinia.use(persistencePlugin)</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>💡 最佳实践</h2>
        <ul>
          <li>使用组合式Store语法，更接近Composition API</li>
          <li>合理拆分Store，避免单个Store过于庞大</li>
          <li>使用TypeScript增强类型安全</li>
          <li>在Actions中处理异步逻辑</li>
          <li>使用Getters进行派生状态计算</li>
          <li>适当使用插件扩展功能 (持久化、开发工具等)</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 练习任务</h2>
        <ol>
          <li>创建一个待办事项Store，实现增删改查</li>
          <li>实现一个用户权限管理系统</li>
          <li>添加数据持久化功能</li>
        </ol>
        <router-link to="/day7" class="btn">继续 Day 7 →</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { useCounterStore } from '@/stores/counter'
import { useNotificationStore } from '@/stores/notification'
import { useSettingsStore } from '@/stores/settings'

// 使用各种Store
const userStore = useUserStore()
const cartStore = useCartStore()
const counterStore = useCounterStore()
const notificationStore = useNotificationStore()
const settingsStore = useSettingsStore()

// 登录表单
const loginForm = ref({
  email: 'admin@example.com',
  password: '123456'
})

const handleLogin = async () => {
  await userStore.login(loginForm.value.email, loginForm.value.password)
}

// 商品列表
const products = ref([
  { id: 1, name: 'Vue3教程', price: 99, stock: 10 },
  { id: 2, name: 'TypeScript指南', price: 79, stock: 5 },
  { id: 3, name: 'Pinia状态管理', price: 89, stock: 8 },
  { id: 4, name: '前端工具包', price: 129, stock: 0 }
])

// 通知系统
const notificationMessage = ref('')
const notificationType = ref<'info' | 'success' | 'warning' | 'error'>('info')

const addNotification = () => {
  if (notificationMessage.value.trim()) {
    notificationStore.addNotification(notificationMessage.value, notificationType.value)
    notificationMessage.value = ''
  }
}
</script>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 12px;
  margin: 8px;
  text-align: center;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.notification {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  margin: 4px 0;
  border-radius: 4px;
  font-size: 14px;
}

.notification.info { background: #e3f2fd; color: #1976d2; }
.notification.success { background: #e8f5e8; color: #388e3c; }
.notification.warning { background: #fff3e0; color: #f57c00; }
.notification.error { background: #ffebee; color: #d32f2f; }

.notification button {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: inherit;
}
</style>