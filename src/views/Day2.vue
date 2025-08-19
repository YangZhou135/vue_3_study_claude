<template>
  <div class="container">
    <div class="card">
      <h1>📅 Day 2 - 响应式系统深入</h1>
      <p>深入学习computed、readonly、toRefs等响应式API</p>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 学习目标</h2>
        <ul>
          <li>掌握computed计算属性的新用法</li>
          <li>理解readonly的应用场景</li>
          <li>学会使用toRefs解决解构问题</li>
          <li>了解响应式工具函数</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>1. Computed计算属性</h2>
        <p>Vue3中的computed可以是只读的，也可以是可写的。</p>
        
        <div class="grid">
          <div class="card">
            <h3>购物车示例</h3>
            <div>
              <h4>商品列表</h4>
              <div v-for="item in cartItems" :key="item.id" style="margin: 8px 0;">
                <span>{{ item.name }} - ¥{{ item.price }} x </span>
                <button @click="item.quantity--" :disabled="item.quantity <= 0">-</button>
                <span style="margin: 0 8px;">{{ item.quantity }}</span>
                <button @click="item.quantity++">+</button>
              </div>
              
              <hr style="margin: 16px 0;">
              <p><strong>商品总数: {{ totalItems }}</strong></p>
              <p><strong>总价格: ¥{{ totalPrice }}</strong></p>
              <p><strong>平均价格: ¥{{ averagePrice }}</strong></p>
            </div>
          </div>
          
          <div class="card">
            <h3>计算属性代码</h3>
            <div class="code-example">
<pre>// 只读计算属性
const totalItems = computed(() => {
  return cartItems.reduce((sum, item) => 
    sum + item.quantity, 0)
})

const totalPrice = computed(() => {
  return cartItems.reduce((sum, item) => 
    sum + item.price * item.quantity, 0)
})

// 可写计算属性
const averagePrice = computed({
  get: () => totalItems.value > 0 
    ? (totalPrice.value / totalItems.value).toFixed(2)
    : '0.00',
  set: (newValue) => {
    console.log('设置平均价格:', newValue)
  }
})</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>2. Readonly只读代理</h2>
        <p><code>readonly</code>创建一个只读的响应式代理，防止修改。</p>
        
        <div class="grid">
          <div class="card">
            <h3>配置管理示例</h3>
            <div>
              <h4>应用配置 (只读)</h4>
              <p>主题: {{ readonlyConfig.theme }}</p>
              <p>语言: {{ readonlyConfig.language }}</p>
              <p>版本: {{ readonlyConfig.version }}</p>
              
              <button @click="tryModifyConfig" class="btn btn-secondary">
                尝试修改配置 (会失败)
              </button>
              
              <h4>用户设置 (可修改)</h4>
              <p>昵称: {{ userSettings.nickname }}</p>
              <button @click="changeNickname" class="btn">修改昵称</button>
            </div>
          </div>
          
          <div class="card">
            <h3>Readonly代码</h3>
            <div class="code-example">
<pre>import { reactive, readonly } from 'vue'

// 原始配置
const config = reactive({
  theme: 'dark',
  language: 'zh-CN', 
  version: '1.0.0'
})

// 创建只读代理
const readonlyConfig = readonly(config)

// 用户设置
const userSettings = reactive({
  nickname: '用户123'
})

const tryModifyConfig = () => {
  // 这不会生效，控制台会有警告
  readonlyConfig.theme = 'light'
}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>3. ToRefs和ToRef</h2>
        <p>解决reactive对象解构后丢失响应性的问题。</p>
        
        <div class="grid">
          <div class="card">
            <h3>解构问题演示</h3>
            <div>
              <h4>正常使用 (有响应性)</h4>
              <p>姓名: {{ person.name }}</p>
              <p>年龄: {{ person.age }}</p>
              
              <h4>解构后 (无响应性)</h4>
              <p>解构的姓名: {{ destructuredName }}</p>
              <p>解构的年龄: {{ destructuredAge }}</p>
              
              <h4>toRefs解决 (恢复响应性)</h4>
              <p>toRefs姓名: {{ toRefsName }}</p>
              <p>toRefs年龄: {{ toRefsAge }}</p>
              
              <button @click="updatePerson" class="btn">更新人员信息</button>
            </div>
          </div>
          
          <div class="card">
            <h3>ToRefs代码</h3>
            <div class="code-example">
<pre>import { reactive, toRefs, toRef } from 'vue'

const person = reactive({
  name: '张三',
  age: 25
})

// ❌ 直接解构会丢失响应性
const { name: destructuredName, age: destructuredAge } = person

// ✅ 使用toRefs保持响应性
const { name: toRefsName, age: toRefsAge } = toRefs(person)

// ✅ 单个属性使用toRef
const personName = toRef(person, 'name')

const updatePerson = () => {
  person.name = '李四'
  person.age = 30
}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>4. 响应式工具函数</h2>
        <div class="grid">
          <div class="card">
            <h3>isRef / isReactive / isProxy</h3>
            <div class="code-example">
<pre>import { 
  ref, reactive, readonly, 
  isRef, isReactive, isProxy, isReadonly 
} from 'vue'

const refValue = ref(0)
const reactiveObj = reactive({})
const readonlyObj = readonly({})

console.log(isRef(refValue))        // true
console.log(isReactive(reactiveObj)) // true
console.log(isProxy(readonlyObj))   // true
console.log(isReadonly(readonlyObj)) // true</pre>
            </div>
          </div>
          
          <div class="card">
            <h3>unref / toRaw</h3>
            <div class="code-example">
<pre>import { ref, reactive, unref, toRaw } from 'vue'

const count = ref(42)
const state = reactive({ name: 'Vue' })

// unref: 如果是ref则返回.value，否则返回原值
console.log(unref(count))  // 42
console.log(unref(10))     // 10

// toRaw: 返回原始对象
const raw = toRaw(state)
console.log(raw === state) // false</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>💡 最佳实践</h2>
        <ul>
          <li>合理使用computed进行数据计算，避免在模板中写复杂逻辑</li>
          <li>使用readonly保护不应被修改的数据</li>
          <li>需要解构reactive对象时，使用toRefs或toRef</li>
          <li>适当使用响应式工具函数进行类型检查</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 练习任务</h2>
        <ol>
          <li>创建一个计算属性来统计字符串的字数</li>
          <li>使用readonly创建一个应用配置</li>
          <li>练习toRefs的使用，解构一个reactive对象</li>
        </ol>
        <router-link to="/day3" class="btn">继续 Day 3 →</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, readonly, computed, toRefs, toRef } from 'vue'

// 购物车示例
interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
}

const cartItems = reactive<CartItem[]>([
  { id: 1, name: 'Vue3教程', price: 99, quantity: 1 },
  { id: 2, name: 'TypeScript指南', price: 79, quantity: 2 },
  { id: 3, name: '前端工具包', price: 129, quantity: 0 }
])

// 计算属性
const totalItems = computed(() => {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0)
})

const totalPrice = computed(() => {
  return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

const averagePrice = computed({
  get: () => totalItems.value > 0 ? (totalPrice.value / totalItems.value).toFixed(2) : '0.00',
  set: (newValue: string) => {
    console.log('设置平均价格:', newValue)
  }
})

// Readonly示例
const config = reactive({
  theme: 'dark',
  language: 'zh-CN',
  version: '1.0.0'
})

const readonlyConfig = readonly(config)

const userSettings = reactive({
  nickname: '用户123'
})

const tryModifyConfig = () => {
  // 这不会生效，控制台会有警告
  try {
    (readonlyConfig as any).theme = 'light'
  } catch (error) {
    console.warn('Cannot modify readonly object')
  }
}

const changeNickname = () => {
  const nicknames = ['小明', '小红', '小刚', '小丽']
  userSettings.nickname = nicknames[Math.floor(Math.random() * nicknames.length)]
}

// ToRefs示例
const person = reactive({
  name: '张三',
  age: 25
})

// 直接解构 (丢失响应性)
const { name: destructuredName, age: destructuredAge } = person

// 使用toRefs (保持响应性)
const { name: toRefsName, age: toRefsAge } = toRefs(person)

const updatePerson = () => {
  const persons = [
    { name: '李四', age: 30 },
    { name: '王五', age: 28 },
    { name: '赵六', age: 32 }
  ]
  const randomPerson = persons[Math.floor(Math.random() * persons.length)]
  Object.assign(person, randomPerson)
}
</script>