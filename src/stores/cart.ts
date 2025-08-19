import { defineStore } from 'pinia'
import { useNotificationStore } from './notification'

export interface Product {
  id: number
  name: string
  price: number
  stock: number
}

export interface CartItem extends Product {
  quantity: number
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[]
  }),
  
  getters: {
    totalItems: (state) => state.items.reduce((total, item) => total + item.quantity, 0),
    
    totalPrice: (state) => state.items.reduce((total, item) => total + item.price * item.quantity, 0),
    
    isEmpty: (state) => state.items.length === 0,
    
    getItemQuantity: (state) => (productId: number) => {
      const item = state.items.find(item => item.id === productId)
      return item ? item.quantity : 0
    },
    
    cartSummary: (state) => ({
      itemCount: state.items.reduce((total, item) => total + item.quantity, 0),
      totalPrice: state.items.reduce((total, item) => total + item.price * item.quantity, 0),
      uniqueItems: state.items.length
    })
  },
  
  actions: {
    addItem(product: Product) {
      const notificationStore = useNotificationStore()
      
      if (product.stock <= 0) {
        notificationStore.addNotification('商品库存不足', 'warning')
        return
      }
      
      const existingItem = this.items.find(item => item.id === product.id)
      
      if (existingItem) {
        if (existingItem.quantity < product.stock) {
          existingItem.quantity++
          notificationStore.addNotification(`${product.name} 数量已增加`, 'success')
        } else {
          notificationStore.addNotification('超出库存限制', 'warning')
        }
      } else {
        this.items.push({
          ...product,
          quantity: 1
        })
        notificationStore.addNotification(`${product.name} 已添加到购物车`, 'success')
      }
    },
    
    removeItem(productId: number) {
      const itemIndex = this.items.findIndex(item => item.id === productId)
      
      if (itemIndex > -1) {
        const item = this.items[itemIndex]
        this.items.splice(itemIndex, 1)
        
        const notificationStore = useNotificationStore()
        notificationStore.addNotification(`${item.name} 已从购物车移除`, 'info')
      }
    },
    
    updateQuantity(productId: number, quantity: number) {
      const item = this.items.find(item => item.id === productId)
      
      if (item) {
        if (quantity <= 0) {
          this.removeItem(productId)
        } else if (quantity <= item.stock) {
          item.quantity = quantity
        } else {
          const notificationStore = useNotificationStore()
          notificationStore.addNotification('超出库存限制', 'warning')
        }
      }
    },
    
    incrementQuantity(productId: number) {
      const item = this.items.find(item => item.id === productId)
      
      if (item && item.quantity < item.stock) {
        item.quantity++
      } else {
        const notificationStore = useNotificationStore()
        notificationStore.addNotification('超出库存限制', 'warning')
      }
    },
    
    decrementQuantity(productId: number) {
      const item = this.items.find(item => item.id === productId)
      
      if (item) {
        if (item.quantity > 1) {
          item.quantity--
        } else {
          this.removeItem(productId)
        }
      }
    },
    
    clearCart() {
      this.items = []
      
      const notificationStore = useNotificationStore()
      notificationStore.addNotification('购物车已清空', 'info')
    },
    
    checkout() {
      if (this.isEmpty) {
        const notificationStore = useNotificationStore()
        notificationStore.addNotification('购物车为空，无法结账', 'warning')
        return false
      }
      
      // 模拟结账过程
      const totalAmount = this.totalPrice
      const itemCount = this.totalItems
      
      this.clearCart()
      
      const notificationStore = useNotificationStore()
      notificationStore.addNotification(
        `结账成功！共 ${itemCount} 件商品，总计 ¥${totalAmount}`, 
        'success'
      )
      
      return true
    }
  }
})