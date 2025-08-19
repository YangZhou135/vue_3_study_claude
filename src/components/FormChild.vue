<template>
  <div class="form-child">
    <h4>表单子组件</h4>
    <form @submit.prevent="handleSubmit">
      <div style="margin: 8px 0;">
        <label>姓名:</label>
        <input v-model="formData.name" type="text" />
        <span v-if="errors.name" style="color: red; font-size: 12px;">{{ errors.name }}</span>
      </div>
      
      <div style="margin: 8px 0;">
        <label>邮箱:</label>
        <input v-model="formData.email" type="email" />
        <span v-if="errors.email" style="color: red; font-size: 12px;">{{ errors.email }}</span>
      </div>
      
      <div style="margin: 8px 0;">
        <label>年龄:</label>
        <input v-model.number="formData.age" type="number" />
        <span v-if="errors.age" style="color: red; font-size: 12px;">{{ errors.age }}</span>
      </div>
      
      <button type="submit" class="btn">提交</button>
    </form>
    
    <p v-if="isValid !== null" :style="{ color: isValid ? 'green' : 'red' }">
      表单{{ isValid ? '有效' : '无效' }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

interface FormData {
  name: string
  email: string
  age: number | null
}

interface FormErrors {
  name?: string
  email?: string
  age?: string
}

const formData = reactive<FormData>({
  name: '',
  email: '',
  age: null
})

const errors = reactive<FormErrors>({})
const isValid = ref<boolean | null>(null)

const validateForm = (): boolean => {
  // 清空之前的错误
  Object.keys(errors).forEach(key => {
    delete errors[key as keyof FormErrors]
  })
  
  let valid = true
  
  // 验证姓名
  if (!formData.name.trim()) {
    errors.name = '姓名不能为空'
    valid = false
  }
  
  // 验证邮箱
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!formData.email.trim()) {
    errors.email = '邮箱不能为空'
    valid = false
  } else if (!emailRegex.test(formData.email)) {
    errors.email = '邮箱格式不正确'
    valid = false
  }
  
  // 验证年龄
  if (formData.age === null || formData.age <= 0) {
    errors.age = '年龄必须大于0'
    valid = false
  } else if (formData.age > 150) {
    errors.age = '年龄不能超过150'
    valid = false
  }
  
  isValid.value = valid
  return valid
}

const handleSubmit = () => {
  const valid = validateForm()
  if (valid) {
    console.log('表单提交:', formData)
  }
}

const clearForm = () => {
  formData.name = ''
  formData.email = ''
  formData.age = null
  Object.keys(errors).forEach(key => {
    delete errors[key as keyof FormErrors]
  })
  isValid.value = null
}

const getData = () => {
  return { ...formData }
}

// 暴露给父组件的方法
defineExpose({
  validate: validateForm,
  clear: clearForm,
  getData,
  isValid: () => isValid.value
})
</script>

<style scoped>
.form-child {
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 16px;
  margin: 12px 0;
  background: #f8f9fa;
}

label {
  display: inline-block;
  width: 60px;
  font-weight: bold;
  margin-right: 8px;
}

input {
  padding: 4px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-right: 8px;
}
</style>