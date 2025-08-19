import { ref, onMounted, onUnmounted } from 'vue'

export function useNetwork() {
  const isOnline = ref(navigator.onLine)
  const effectiveType = ref('')
  const downlink = ref(0)
  
  const updateNetworkInfo = () => {
    isOnline.value = navigator.onLine
    
    // 检查Network Information API支持
    const connection = (navigator as any).connection || 
                      (navigator as any).mozConnection || 
                      (navigator as any).webkitConnection
    
    if (connection) {
      effectiveType.value = connection.effectiveType || '未知'
      downlink.value = connection.downlink || 0
    }
  }
  
  onMounted(() => {
    window.addEventListener('online', updateNetworkInfo)
    window.addEventListener('offline', updateNetworkInfo)
    
    // 初始化网络信息
    updateNetworkInfo()
  })
  
  onUnmounted(() => {
    window.removeEventListener('online', updateNetworkInfo)
    window.removeEventListener('offline', updateNetworkInfo)
  })
  
  return { 
    isOnline, 
    effectiveType, 
    downlink 
  }
}