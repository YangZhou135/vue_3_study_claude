<template>
  <div class="counter-child">
    <h4>计数器子组件</h4>
    <p>当前计数: {{ count }}</p>
    <div>
      <button @click="increment" class="btn">+1</button>
      <button @click="decrement" class="btn btn-secondary">-1</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

// 暴露给父组件的方法和数据
defineExpose({
  getValue: () => count.value,
  reset: () => {
    count.value = 0
  },
  setValue: (val: number) => {
    count.value = val
  },
  increment,
  decrement
})
</script>

<style scoped>
.counter-child {
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 16px;
  margin: 12px 0;
  background: #f8f9fa;
}
</style>