import { defineStore } from 'pinia'

export type NotificationType = 'info' | 'success' | 'warning' | 'error'

export interface Notification {
  id: string
  message: string
  type: NotificationType
  timestamp: Date
  duration?: number
  persistent?: boolean
}

export const useNotificationStore = defineStore('notification', {
  state: () => ({
    notifications: [] as Notification[],
    maxNotifications: 5,
    defaultDuration: 5000
  }),
  
  getters: {
    unreadCount: (state) => state.notifications.length,
    
    hasNotifications: (state) => state.notifications.length > 0,
    
    notificationsByType: (state) => (type: NotificationType) => 
      state.notifications.filter(n => n.type === type),
    
    latestNotification: (state) => 
      state.notifications[state.notifications.length - 1] || null,
    
    oldestNotification: (state) => 
      state.notifications[0] || null
  },
  
  actions: {
    addNotification(
      message: string, 
      type: NotificationType = 'info',
      options: { duration?: number, persistent?: boolean } = {}
    ) {
      const notification: Notification = {
        id: `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        message,
        type,
        timestamp: new Date(),
        duration: options.duration || this.defaultDuration,
        persistent: options.persistent || false
      }
      
      this.notifications.push(notification)
      
      // 限制通知数量
      if (this.notifications.length > this.maxNotifications) {
        this.notifications.shift()
      }
      
      // 自动移除非持久化通知
      if (!notification.persistent && notification.duration > 0) {
        setTimeout(() => {
          this.removeNotification(notification.id)
        }, notification.duration)
      }
      
      return notification.id
    },
    
    removeNotification(id: string) {
      const index = this.notifications.findIndex(n => n.id === id)
      if (index > -1) {
        this.notifications.splice(index, 1)
      }
    },
    
    clearAll() {
      this.notifications = []
    },
    
    clearByType(type: NotificationType) {
      this.notifications = this.notifications.filter(n => n.type !== type)
    },
    
    markAsRead(id: string) {
      // 在实际应用中，这里可能会标记通知为已读
      // 这里简单地移除通知
      this.removeNotification(id)
    },
    
    // 快捷方法
    success(message: string, options?: { duration?: number, persistent?: boolean }) {
      return this.addNotification(message, 'success', options)
    },
    
    error(message: string, options?: { duration?: number, persistent?: boolean }) {
      return this.addNotification(message, 'error', { 
        duration: 0, // 错误消息默认不自动消失
        persistent: true,
        ...options 
      })
    },
    
    warning(message: string, options?: { duration?: number, persistent?: boolean }) {
      return this.addNotification(message, 'warning', options)
    },
    
    info(message: string, options?: { duration?: number, persistent?: boolean }) {
      return this.addNotification(message, 'info', options)
    },
    
    // 批量添加
    addMultiple(notifications: Array<{ message: string, type: NotificationType }>) {
      const ids: string[] = []
      notifications.forEach(({ message, type }) => {
        const id = this.addNotification(message, type)
        ids.push(id)
      })
      return ids
    },
    
    // 更新设置
    updateSettings(settings: { 
      maxNotifications?: number, 
      defaultDuration?: number 
    }) {
      if (settings.maxNotifications !== undefined) {
        this.maxNotifications = Math.max(1, settings.maxNotifications)
        
        // 如果当前通知数量超过新限制，移除多余的
        while (this.notifications.length > this.maxNotifications) {
          this.notifications.shift()
        }
      }
      
      if (settings.defaultDuration !== undefined) {
        this.defaultDuration = Math.max(0, settings.defaultDuration)
      }
    },
    
    // 获取统计信息
    getStats() {
      const stats = {
        total: this.notifications.length,
        info: 0,
        success: 0,
        warning: 0,
        error: 0
      }
      
      this.notifications.forEach(n => {
        stats[n.type]++
      })
      
      return stats
    }
  }
})