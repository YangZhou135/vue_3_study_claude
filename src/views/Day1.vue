<template>
  <div class="container">
    <div class="card">
      <h1>📅 Day 1 - Composition API基础</h1>
      <p>学习Vue3最重要的新特性 - Composition API的基础用法</p>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 学习目标</h2>
        <ul>
          <li>理解setup函数的作用和用法</li>
          <li>掌握ref和reactive的区别</li>
          <li>学会在模板中使用响应式数据</li>
          <li>对比Options API和Composition API</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>1. Setup函数基础</h2>
        <p><code>setup</code>是Composition API的入口点，在组件创建之前执行。</p>
        
        <div class="code-example">
<pre>// Vue2 Options API
export default {
  data() {
    return {
      count: 0,
      message: 'Hello Vue2'
    }
  },
  methods: {
    increment() {
      this.count++
    }
  }
}

// Vue3 Composition API
import { ref } from 'vue'
export default {
  setup() {
    const count = ref(0)
    const message = ref('Hello Vue3')
    
    const increment = () => {
      count.value++
    }
    
    return {
      count,
      message,
      increment
    }
  }
}</pre>
        </div>

        <h3>🆕 Script Setup语法糖 (推荐)</h3>
        <div class="code-example">
<pre>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'

const count = ref(0)
const message = ref('Hello Vue3')

const increment = () => {
  count.value++
}
&lt;/script&gt;</pre>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>2. Ref响应式引用</h2>
        <p><code>ref</code>用于创建响应式的基本类型数据。</p>
        
        <div class="grid">
          <div class="card">
            <h3>实际例子</h3>
            <p>计数器: {{ count }}</p>
            <p>消息: {{ message }}</p>
            <button @click="increment" class="btn">点击 +1</button>
            <button @click="changeMessage" class="btn btn-secondary">改变消息</button>
          </div>
          
          <div class="card">
            <h3>代码说明</h3>
            <div class="code-example">
<pre>const count = ref(0)        // 创建响应式引用
const message = ref('Hello')

// 在JS中访问需要.value
console.log(count.value)    // 0
count.value++              // 修改值

// 在模板中自动解包，不需要.value
&lt;p&gt;{{ count }}&lt;/p&gt;</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>3. Reactive响应式对象</h2>
        <p><code>reactive</code>用于创建响应式的对象和数组。</p>
        
        <div class="grid">
          <div class="card">
            <h3>用户信息示例</h3>
            <div>
              <p>姓名: {{ user.name }}</p>
              <p>年龄: {{ user.age }}</p>
              <p>邮箱: {{ user.email }}</p>
            </div>
            <button @click="updateUser" class="btn">更新用户</button>
          </div>
          
          <div class="card">
            <h3>代码实现</h3>
            <div class="code-example">
<pre>import { reactive } from 'vue'

const user = reactive({
  name: '张三',
  age: 25,
  email: 'zhangsan@example.com'
})

// 直接修改属性，无需.value
const updateUser = () => {
  user.name = '李四'
  user.age = 28
  user.email = 'lisi@example.com'
}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>4. Ref vs Reactive 对比</h2>
        <div class="grid">
          <div class="card">
            <h3>Ref特点</h3>
            <ul>
              <li>适用于基本类型 (string, number, boolean)</li>
              <li>JS中需要 <code>.value</code> 访问</li>
              <li>模板中自动解包</li>
              <li>可以重新赋值整个变量</li>
            </ul>
            <div class="code-example">
<pre>const name = ref('Vue3')
name.value = 'Vue.js'  // ✅ 可以</pre>
            </div>
          </div>
          
          <div class="card">
            <h3>Reactive特点</h3>
            <ul>
              <li>适用于对象和数组</li>
              <li>直接访问属性</li>
              <li>不能重新赋值整个对象</li>
              <li>解构会丢失响应性</li>
            </ul>
            <div class="code-example">
<pre>const state = reactive({ count: 0 })
state = { count: 1 }  // ❌ 会丢失响应性</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>💡 最佳实践</h2>
        <ul>
          <li>优先使用 <code>ref</code>，除非需要响应式对象</li>
          <li>使用 <code>&lt;script setup&gt;</code> 语法糖简化代码</li>
          <li>给ref和reactive的变量添加类型注解</li>
          <li>避免解构reactive对象，使用 <code>toRefs</code> 代替</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <div class="card">
        <h2>🎯 练习任务</h2>
        <ol>
          <li>使用ref创建一个切换开关功能</li>
          <li>使用reactive创建一个表单数据对象</li>
          <li>尝试在控制台中操作这些响应式数据</li>
        </ol>
        <router-link to="/day2" class="btn">继续 Day 2 →</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

// Ref示例
const count = ref<number>(0)
const message = ref<string>('Hello Vue3')

const increment = () => {
  count.value++
}

const changeMessage = () => {
  message.value = message.value === 'Hello Vue3' ? 'Vue3 真棒！' : 'Hello Vue3'
}

// Reactive示例
interface User {
  name: string
  age: number
  email: string
}

const user = reactive<User>({
  name: '张三',
  age: 25,
  email: 'zhangsan@example.com'
})

const updateUser = () => {
  const users = [
    { name: '李四', age: 28, email: 'lisi@example.com' },
    { name: '王五', age: 30, email: 'wangwu@example.com' },
    { name: '赵六', age: 26, email: 'zhaoliu@example.com' }
  ]
  
  const randomUser = users[Math.floor(Math.random() * users.length)]
  Object.assign(user, randomUser)
}
</script>