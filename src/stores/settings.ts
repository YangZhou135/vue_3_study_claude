import { defineStore } from 'pinia'

export type Theme = 'light' | 'dark' | 'auto'
export type Language = 'zh-CN' | 'en-US' | 'ja-JP'

export interface Settings {
  theme: Theme
  language: Language
  notifications: boolean
  autoSave: boolean
  fontSize: number
  sidebarCollapsed: boolean
  showLineNumbers: boolean
  wordWrap: boolean
}

const DEFAULT_SETTINGS: Settings = {
  theme: 'light',
  language: 'zh-CN',
  notifications: true,
  autoSave: true,
  fontSize: 14,
  sidebarCollapsed: false,
  showLineNumbers: true,
  wordWrap: false
}

// 持久化辅助函数
const STORAGE_KEY = 'vue3-study-settings'

const loadFromStorage = (): Partial<Settings> => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch (error) {
    console.warn('Failed to load settings from localStorage:', error)
    return {}
  }
}

const saveToStorage = (settings: Settings) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch (error) {
    console.warn('Failed to save settings to localStorage:', error)
  }
}

export const useSettingsStore = defineStore('settings', {
  state: (): Settings => {
    // 从localStorage恢复设置，如果失败则使用默认值
    const stored = loadFromStorage()
    return { ...DEFAULT_SETTINGS, ...stored }
  },
  
  getters: {
    isDarkMode: (state) => 
      state.theme === 'dark' || 
      (state.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches),
    
    currentLanguageName: (state) => {
      const languageNames = {
        'zh-CN': '中文',
        'en-US': 'English',
        'ja-JP': '日本語'
      }
      return languageNames[state.language]
    },
    
    currentThemeName: (state) => {
      const themeNames = {
        light: '浅色',
        dark: '深色',
        auto: '自动'
      }
      return themeNames[state.theme]
    },
    
    isDefaultSettings: (state) => {
      return Object.keys(DEFAULT_SETTINGS).every(
        key => state[key as keyof Settings] === DEFAULT_SETTINGS[key as keyof Settings]
      )
    },
    
    exportableSettings: (state) => {
      // 返回可导出的设置对象（排除敏感信息）
      return { ...state }
    }
  },
  
  actions: {
    updateTheme(theme: Theme) {
      this.theme = theme
      this.persistSettings()
      
      // 应用主题到DOM
      this.applyTheme()
    },
    
    updateLanguage(language: Language) {
      this.language = language
      this.persistSettings()
      
      // 这里可以触发语言切换逻辑
      this.applyLanguage()
    },
    
    toggleNotifications() {
      this.notifications = !this.notifications
      this.persistSettings()
    },
    
    toggleAutoSave() {
      this.autoSave = !this.autoSave
      this.persistSettings()
    },
    
    updateFontSize(size: number) {
      this.fontSize = Math.max(8, Math.min(32, size)) // 限制范围
      this.persistSettings()
      this.applyFontSize()
    },
    
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
      this.persistSettings()
    },
    
    toggleLineNumbers() {
      this.showLineNumbers = !this.showLineNumbers
      this.persistSettings()
    },
    
    toggleWordWrap() {
      this.wordWrap = !this.wordWrap
      this.persistSettings()
    },
    
    // 批量更新设置
    updateSettings(updates: Partial<Settings>) {
      Object.assign(this, updates)
      this.persistSettings()
      this.applySettings()
    },
    
    // 重置到默认设置
    resetToDefaults() {
      Object.assign(this, DEFAULT_SETTINGS)
      this.persistSettings()
      this.applySettings()
    },
    
    // 导入设置
    importSettings(settings: Partial<Settings>) {
      // 验证设置的有效性
      const validatedSettings = this.validateSettings(settings)
      this.updateSettings(validatedSettings)
    },
    
    // 导出设置
    exportSettings(): string {
      return JSON.stringify(this.exportableSettings, null, 2)
    },
    
    // 私有方法
    validateSettings(settings: Partial<Settings>): Partial<Settings> {
      const validated: Partial<Settings> = {}
      
      if (settings.theme && ['light', 'dark', 'auto'].includes(settings.theme)) {
        validated.theme = settings.theme
      }
      
      if (settings.language && ['zh-CN', 'en-US', 'ja-JP'].includes(settings.language)) {
        validated.language = settings.language
      }
      
      if (typeof settings.notifications === 'boolean') {
        validated.notifications = settings.notifications
      }
      
      if (typeof settings.autoSave === 'boolean') {
        validated.autoSave = settings.autoSave
      }
      
      if (typeof settings.fontSize === 'number' && settings.fontSize >= 8 && settings.fontSize <= 32) {
        validated.fontSize = settings.fontSize
      }
      
      if (typeof settings.sidebarCollapsed === 'boolean') {
        validated.sidebarCollapsed = settings.sidebarCollapsed
      }
      
      if (typeof settings.showLineNumbers === 'boolean') {
        validated.showLineNumbers = settings.showLineNumbers
      }
      
      if (typeof settings.wordWrap === 'boolean') {
        validated.wordWrap = settings.wordWrap
      }
      
      return validated
    },
    
    persistSettings() {
      saveToStorage(this.$state)
    },
    
    applySettings() {
      this.applyTheme()
      this.applyLanguage()
      this.applyFontSize()
    },
    
    applyTheme() {
      const isDark = this.isDarkMode
      document.documentElement.classList.toggle('dark', isDark)
      document.documentElement.setAttribute('data-theme', this.theme)
    },
    
    applyLanguage() {
      document.documentElement.setAttribute('lang', this.language)
      // 这里可以添加更多语言切换逻辑
    },
    
    applyFontSize() {
      document.documentElement.style.setProperty('--base-font-size', `${this.fontSize}px`)
    }
  }
})