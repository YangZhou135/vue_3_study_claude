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