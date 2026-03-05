import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useThemeStore = defineStore('theme', () => {
    const savedDarkMode = localStorage.getItem('darkMode')
    const darkMode = ref(savedDarkMode === 'true')

    const savedCollapsed = localStorage.getItem('sidebarCollapsed')
    const sidebarCollapsed = ref(savedCollapsed === 'true')

    function toggleDarkMode() {
        darkMode.value = !darkMode.value
    }

    function toggleSidebar() {
        sidebarCollapsed.value = !sidebarCollapsed.value
    }

    function setSidebarCollapsed(val) {
        sidebarCollapsed.value = val
    }

    watch(darkMode, (val) => {
        localStorage.setItem('darkMode', val)
        if (val) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }, { immediate: true })

    watch(sidebarCollapsed, (val) => {
        localStorage.setItem('sidebarCollapsed', val)
    })

    return { darkMode, sidebarCollapsed, toggleDarkMode, toggleSidebar, setSidebarCollapsed }
})
