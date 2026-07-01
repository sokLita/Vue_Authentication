<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const role = ref<'admin' | 'user'>('user')

const handleLogin = () => {
  authStore.login(role.value)
  router.push('/dashboard')
}
</script>

<template>
  <div class="login-page">
    <div class="card">
      <h1 class="title">Login</h1>

      <label class="label">Select Role</label>

      <select v-model="role" class="select">
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>

      <button class="btn" @click="handleLogin">
        Login
      </button>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;

  width: 100%;
  background: linear-gradient(135deg, #fef3c7, #e0f2fe);
  font-family: Arial, sans-serif;
  box-sizing: border-box;
  padding: 20px;
}

.card {
  background: white;
  padding: 30px;
  width: 300px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.title {
  margin-bottom: 20px;
  color: #111827;
}

.label {
  display: block;
  margin-bottom: 8px;
  color: #6b7280;
  font-size: 14px;
}

.select {
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  margin-bottom: 20px;
  outline: none;
  cursor: pointer;
}

.select:focus {
  border-color: #3b82f6;
}

.btn {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: #3b82f6;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.btn:hover {
  background: #2563eb;
}
</style>