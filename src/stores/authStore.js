import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
    const savedRole = localStorage.getItem('userRole') || 'Admin'
    const currentRole = ref(savedRole)

    const user = ref({
        name: 'John Dan',
        email: 'john.dan@infinity.com',
        avatar: null
    })

    const isAdmin = computed(() => currentRole.value === 'Admin')

    function switchRole(role) {
        currentRole.value = role
        localStorage.setItem('userRole', role)
    }

    function toggleRole() {
        switchRole(currentRole.value === 'Admin' ? 'Staff' : 'Admin')
    }

    return { currentRole, user, isAdmin, switchRole, toggleRole }
})
