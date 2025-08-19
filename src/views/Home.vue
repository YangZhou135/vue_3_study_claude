<template>
  <div class="container">
    <div class="card">
      <h1>🎯 Vue3 一周学习指引</h1>
      <p>这是一个专为有Vue2基础的前端开发者设计的Vue3快速学习项目。</p>
      
      <div class="section">
        <h2>🗓️ 学习计划</h2>
        <div class="grid">
          <div class="card" v-for="day in learningPlan" :key="day.id">
            <h3>{{ day.title }}</h3>
            <p>{{ day.description }}</p>
            <ul>
              <li v-for="topic in day.topics" :key="topic">{{ topic }}</li>
            </ul>
            <router-link :to="day.route" class="btn">开始学习</router-link>
          </div>
        </div>
      </div>
      
      <div class="section">
        <h2>📚 学习重点</h2>
        <div class="card">
          <h3>从Vue2到Vue3的主要变化</h3>
          <ul>
            <li><span class="highlight">Composition API</span> - 更好的逻辑复用和代码组织</li>
            <li><span class="highlight">响应式系统重构</span> - 基于Proxy的新实现</li>
            <li><span class="highlight">性能提升</span> - 更小的包体积，更快的渲染</li>
            <li><span class="highlight">TypeScript支持</span> - 原生的TypeScript集成</li>
            <li><span class="highlight">新特性</span> - Fragment、Suspense、Teleport等</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface LearningDay {
  id: number
  title: string
  description: string
  topics: string[]
  route: string
}

const learningPlan = ref<LearningDay[]>([
  {
    id: 1,
    title: 'Day 1 - Composition API基础',
    description: '学习setup函数和基础响应式API',
    topics: ['setup函数', 'ref和reactive', '基础用法对比'],
    route: '/day1'
  },
  {
    id: 2,
    title: 'Day 2 - 响应式深入',
    description: '深入理解Vue3的响应式系统',
    topics: ['computed计算属性', 'readonly只读代理', 'toRefs和toRef'],
    route: '/day2'
  },
  {
    id: 3,
    title: 'Day 3 - 生命周期',
    description: '掌握Composition API中的生命周期',
    topics: ['onMounted', 'onUpdated', 'onUnmounted', '与Vue2对比'],
    route: '/day3'
  },
  {
    id: 4,
    title: 'Day 4 - 侦听器',
    description: '学习watch和watchEffect',
    topics: ['watch深度侦听', 'watchEffect自动依赖', '停止侦听'],
    route: '/day4'
  },
  {
    id: 5,
    title: 'Day 5 - 组件通信',
    description: '组件间数据传递的各种方式',
    topics: ['Props和Emits', 'provide/inject', 'ref访问子组件'],
    route: '/day5'
  },
  {
    id: 6,
    title: 'Day 6 - 状态管理',
    description: '使用Pinia进行状态管理',
    topics: ['Pinia基础', 'Store定义', 'Actions和Getters'],
    route: '/day6'
  },
  {
    id: 7,
    title: 'Day 7 - 高级特性',
    description: '学习Vue3的高级特性和最佳实践',
    topics: ['自定义Hooks', 'Teleport传送门', 'Suspense异步组件'],
    route: '/day7'
  }
])
</script>