import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(
    localStorage.getItem('token')
  )

  const role = ref<'admin' | 'user' | null>(
    localStorage.getItem('role') as 'admin' | 'user' | null
  )

  const isLoggedIn = computed(() => !!token.value)

  const login = (selectedRole: 'admin' | 'user') => {
    token.value = 'fake-jwt-token'
    role.value = selectedRole

    localStorage.setItem('token', token.value)
    localStorage.setItem('role', selectedRole)
  }

  const logout = () => {
    token.value = null
    role.value = null

    localStorage.removeItem('token')
    localStorage.removeItem('role')
  }

  return {
    token,
    role,
    isLoggedIn,
    login,
    logout,
  }
})