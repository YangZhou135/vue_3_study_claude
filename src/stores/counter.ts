import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useNotificationStore } from './notification'

// 组合式Store写法
export const useCounterStore = defineStore('counter', () => {
  // state
  const count = ref(0)
  const history = ref<Array<{ action: string, value: number, timestamp: Date }>>([])
  
  // getters
  const doubleCount = computed(() => count.value * 2)
  const tripleCount = computed(() => count.value * 3)
  const isEven = computed(() => count.value % 2 === 0)
  const isPositive = computed(() => count.value > 0)
  const isNegative = computed(() => count.value < 0)
  const isZero = computed(() => count.value === 0)
  
  // 历史记录相关getters
  const historyCount = computed(() => history.value.length)
  const lastAction = computed(() => history.value[history.value.length - 1] || null)
  
  // 私有方法
  const addToHistory = (action: string, value: number) => {
    history.value.push({
      action,
      value,
      timestamp: new Date()
    })
    
    // 只保留最近20条记录
    if (history.value.length > 20) {
      history.value.shift()
    }
  }
  
  // actions
  const increment = () => {
    count.value++
    addToHistory('increment', count.value)
    
    // 特殊数值提醒
    if (count.value === 10) {
      const notificationStore = useNotificationStore()
      notificationStore.addNotification('恭喜达到10！', 'success')
    }
  }
  
  const decrement = () => {
    count.value--
    addToHistory('decrement', count.value)
    
    if (count.value === 0) {
      const notificationStore = useNotificationStore()
      notificationStore.addNotification('计数归零了', 'info')
    }
  }
  
  const incrementBy = (amount: number) => {
    const oldValue = count.value
    count.value += amount
    addToHistory(`incrementBy(${amount})`, count.value)
    
    if (amount > 10) {
      const notificationStore = useNotificationStore()
      notificationStore.addNotification(`大幅增加了 ${amount}！`, 'info')
    }
  }
  
  const decrementBy = (amount: number) => {
    const oldValue = count.value
    count.value -= amount
    addToHistory(`decrementBy(${amount})`, count.value)
  }
  
  const multiplyBy = (multiplier: number) => {
    const oldValue = count.value
    count.value *= multiplier
    addToHistory(`multiplyBy(${multiplier})`, count.value)
    
    const notificationStore = useNotificationStore()
    notificationStore.addNotification(`计数从 ${oldValue} 乘以 ${multiplier} 变为 ${count.value}`, 'info')
  }
  
  const divideBy = (divisor: number) => {
    if (divisor === 0) {
      const notificationStore = useNotificationStore()
      notificationStore.addNotification('不能除以零！', 'error')
      return
    }
    
    const oldValue = count.value
    count.value = Math.floor(count.value / divisor)
    addToHistory(`divideBy(${divisor})`, count.value)
  }
  
  const reset = () => {
    const oldValue = count.value
    count.value = 0
    addToHistory('reset', count.value)
    
    if (oldValue !== 0) {
      const notificationStore = useNotificationStore()
      notificationStore.addNotification('计数器已重置', 'info')
    }
  }
  
  const setValue = (value: number) => {
    count.value = value
    addToHistory(`setValue(${value})`, count.value)
  }
  
  const clearHistory = () => {
    history.value = []
    
    const notificationStore = useNotificationStore()
    notificationStore.addNotification('历史记录已清空', 'info')
  }
  
  // 异步action示例
  const asyncIncrement = async (delay: number = 1000) => {
    const notificationStore = useNotificationStore()
    notificationStore.addNotification(`${delay}ms后将自动增加...`, 'info')
    
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        increment()
        notificationStore.addNotification('异步增加完成！', 'success')
        resolve()
      }, delay)
    })
  }
  
  // 批量操作
  const batchOperation = (operations: Array<{ type: string, value?: number }>) => {
    operations.forEach(op => {
      switch (op.type) {
        case 'increment':
          increment()
          break
        case 'decrement':
          decrement()
          break
        case 'incrementBy':
          if (op.value !== undefined) incrementBy(op.value)
          break
        case 'decrementBy':
          if (op.value !== undefined) decrementBy(op.value)
          break
        case 'reset':
          reset()
          break
        default:
          console.warn('未知操作类型:', op.type)
      }
    })
    
    const notificationStore = useNotificationStore()
    notificationStore.addNotification(`批量执行了 ${operations.length} 个操作`, 'success')
  }
  
  return {
    // state
    count,
    history,
    
    // getters
    doubleCount,
    tripleCount,
    isEven,
    isPositive,
    isNegative,
    isZero,
    historyCount,
    lastAction,
    
    // actions
    increment,
    decrement,
    incrementBy,
    decrementBy,
    multiplyBy,
    divideBy,
    reset,
    setValue,
    clearHistory,
    asyncIncrement,
    batchOperation
  }
})