<template>
  <div class="brother-component">
    <h5>兄弟组件A</h5>
    <p>消息计数: {{ messageCount }}</p>
    <div>
      <input v-model="message" placeholder="输入消息..." />
      <button @click="sendToBrotherB" class="btn">发送给B</button>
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

const sendToBrotherB = () => {
  if (message.value.trim() && eventBus) {
    eventBus.emit('brother-b-message', {
      from: 'A',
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
      from: 'BrotherA',
      content: message.value,
      type: 'broadcast'
    })
    messageCount.value++
    message.value = ''
  }
}

const handleMessageFromB = (data: any) => {
  receivedMessage.value = `来自B组件: ${data.content} (${data.timestamp})`
}

onMounted(() => {
  if (eventBus) {
    eventBus.on('brother-a-message', handleMessageFromB)
  }
})

onBeforeUnmount(() => {
  if (eventBus) {
    eventBus.off('brother-a-message', handleMessageFromB)
  }
})
</script>

<style scoped>
.brother-component {
  border: 1px solid #007bff;
  border-radius: 6px;
  padding: 12px;
  margin: 8px 0;
  background: #f0f8ff;
}
</style>