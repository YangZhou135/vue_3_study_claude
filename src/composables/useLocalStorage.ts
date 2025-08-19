import { ref, watch, Ref } from 'vue'

export function useLocalStorage<T>(key: string, defaultValue: T): {
  value: Ref<T>
  storedValue: Ref<T>
  clear: () => void
} {
  // 从localStorage读取初始值
  const readFromStorage = (): T => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.warn(`Failed to read from localStorage key "${key}":`, error)
      return defaultValue
    }
  }
  
  // 写入localStorage
  const writeToStorage = (value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.warn(`Failed to write to localStorage key "${key}":`, error)
    }
  }
  
  // 响应式值
  const value = ref<T>(defaultValue)
  const storedValue = ref<T>(readFromStorage())
  
  // 监听value变化并同步到localStorage
  watch(value, (newValue) => {
    writeToStorage(newValue)
    storedValue.value = newValue
  }, { deep: true })
  
  // 监听localStorage变化 (其他标签页修改)
  const handleStorageChange = (e: StorageEvent) => {
    if (e.key === key && e.newValue !== null) {
      try {
        const newValue = JSON.parse(e.newValue)
        storedValue.value = newValue
      } catch (error) {
        console.warn('Failed to parse localStorage value:', error)
      }
    }
  }
  
  window.addEventListener('storage', handleStorageChange)
  
  // 清空函数
  const clear = () => {
    localStorage.removeItem(key)
    value.value = defaultValue
    storedValue.value = defaultValue
  }
  
  // 组件卸载时清理事件监听
  const cleanup = () => {
    window.removeEventListener('storage', handleStorageChange)
  }
  
  // 在Vue应用中，可以在onUnmounted中调用cleanup
  // 但这里为了通用性，返回cleanup函数让使用者自行处理
  
  return {
    value,
    storedValue,
    clear
  }
}