<template>
  <div class="user-card" :class="themeClass">
    <h3>{{ props.user.username }}</h3>
    <p>主题: {{ props.user.theme }}</p>
    <p>会员状态: {{ props.isPremium ? '高级会员' : '普通用户' }}</p>
    
    <div style="margin: 12px 0;">
      <input v-model="localName" placeholder="修改用户名" />
      <button @click="updateUsername" class="btn">更新用户名</button>
    </div>
    
    <div style="margin: 12px 0;">
      <input v-model="message" placeholder="发送消息" />
      <button @click="sendMessage" class="btn">发送</button>
    </div>
    
    <button @click="$emit('toggle-premium')" class="btn btn-secondary">
      切换会员状态
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  user: {
    username: string
    theme: string
  }
  isPremium?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isPremium: false
})

const emit = defineEmits<{
  'update-username': [name: string]
  'send-message': [content: string]
  'toggle-premium': []
}>()

const localName = ref(props.user.username)
const message = ref('')

const themeClass = computed(() => `theme-${props.user.theme}`)

const updateUsername = () => {
  if (localName.value.trim()) {
    emit('update-username', localName.value)
  }
}

const sendMessage = () => {
  if (message.value.trim()) {
    emit('send-message', message.value)
    message.value = ''
  }
}
</script>

<style scoped>
.user-card {
  border: 2px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  margin: 12px 0;
}

.theme-light {
  background: #f8f9fa;
  border-color: #007bff;
}

.theme-dark {
  background: #343a40;
  color: white;
  border-color: #6c757d;
}

.theme-blue {
  background: #e3f2fd;
  border-color: #2196f3;
}
</style>