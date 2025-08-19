<template>
  <div class="brother-component">
    <h5>兄弟组件B</h5>
    <p>消息计数: {{ messageCount }}</p>
    <div>
      <input v-model="message" placeholder="输入消息..." />
      <button @click="sendToBrotherA" class="btn">发送给A</button>
      <button @click="broadcastMessage" class="btn btn-secondary">广播消息</button>
    </div>
    <div>
      <p>收到的消息: {{ receivedMessage }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, inject, onMounted, onBeforeUnmount } from 'vue'

interface EventBus {
  emit: (event: string, data?: any) => void
  on: (event: string, callback: Function) => void
  off: (event: string, callback: Function) => void
}

const eventBus = inject<EventBus>('eventBus')

const message = ref('')
const messageCount = ref(0)
const receivedMessage = ref('')

const sendToBrotherA = () => {
  if (message.value.trim() && eventBus) {
    eventBus.emit('brother-a-message', {
      from: 'B',
      content: message.value,
      timestamp: new Date().toLocaleTimeString()
    })
    messageCount.value++
    message.value = ''
  }
}

const broadcastMessage = () => {
  if (message.value.trim() && eventBus) {
    eventBus.emit('global-event', {
      from: 'BrotherB',
      content: message.value,
      type: 'broadcast'
    })
    messageCount.value++
    message.value = ''
  }
}

const handleMessageFromA = (data: any) => {
  receivedMessage.value = `来自A组件: ${data.content} (${data.timestamp})`
}

onMounted(() => {
  if (eventBus) {
    eventBus.on('brother-b-message', handleMessageFromA)
  }
})

onBeforeUnmount(() => {
  if (eventBus) {
    eventBus.off('brother-b-message', handleMessageFromA)
  }
})
</script>

<style scoped>
.brother-component {
  border: 1px solid #28a745;
  border-radius: 6px;
  padding: 12px;
  margin: 8px 0;
  background: #f0fff0;
}
</style>