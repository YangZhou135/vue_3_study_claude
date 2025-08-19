import { defineStore } from 'pinia'
import { useNotificationStore } from './notification'

interface User {
  id: number
  name: string
  email: string
  role: string
}

interface LoginResponse {
  user: User
  token: string
}

// 模拟登录API
const mockLogin = (email: string, password: string): Promise<LoginResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'admin@example.com' && password === '123456') {
        resolve({
          user: {
            id: 1,
            name: '管理员',
            email: 'admin@example.com',
            role: 'admin'
          },
          token: 'mock-jwt-token-123'
        })
      } else if (email === 'user@example.com' && password === '123456') {
        resolve({
          user: {
            id: 2,
            name: '普通用户',
            email: 'user@example.com', 
            role: 'user'
          },
          token: 'mock-jwt-token-456'
        })
      } else {
        reject(new Error('邮箱或密码错误'))
      }
    }, 1000)
  })
}

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as User | null,
    token: '',
    isLoading: false
  }),
  
  getters: {
    isLoggedIn: (state) => !!state.token,
    userName: (state) => state.user?.name || '',
    userEmail: (state) => state.user?.email || '',
    isAdmin: (state) => state.user?.role === 'admin'
  },
  
  actions: {
    async login(email: string, password: string) {
      this.isLoading = true
      const notificationStore = useNotificationStore()
      
      try {
        const response = await mockLogin(email, password)
        this.user = response.user
        this.token = response.token
        
        notificationStore.addNotification(`欢迎回来, ${response.user.name}!`, 'success')
      } catch (error) {
        const message = error instanceof Error ? error.message : '登录失败'
        notificationStore.addNotification(message, 'error')
        throw error
      } finally {
        this.isLoading = false
      }
    },
    
    logout() {
      const notificationStore = useNotificationStore()
      const userName = this.user?.name || ''
      
      this.user = null
      this.token = ''
      
      notificationStore.addNotification(`${userName} 已退出登录`, 'info')
    },
    
    updateProfile(updates: Partial<User>) {
      if (this.user) {
        this.user = { ...this.user, ...updates }
        const notificationStore = useNotificationStore()
        notificationStore.addNotification('个人资料已更新', 'success')
      }
    }
  }
})