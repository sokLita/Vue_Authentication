<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="dashboard">
    <div class="card">
      <h1 class="title">Dashboard</h1>

      <p class="role">
        Role: <span>{{ authStore.role }}</span>
      </p>

      <div class="links">
        <router-link to="/admin" class="link admin">
          Admin Page
        </router-link>

        <router-link to="/user" class="link user">
          User Page
        </router-link>
      </div>

      <button class="logout-btn" @click="handleLogout">
        Logout
      </button>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  display: flex;
  justify-content: center;
  align-items: center;

  width: 100%;
  background: linear-gradient(135deg, #dbeafe, #f0f9ff);
  font-family: Arial, sans-serif;
  box-sizing: border-box;
 
}

.card {
  background: white;
  padding: 30px;
  border-radius: 12px;
  width: 320px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  
}

.title {
  margin-bottom: 20px;
  color: #1f2937;
}

.role {
  margin-bottom: 20px;
  color: #4b5563;
}

.role span {
  font-weight: bold;
  color: #2563eb;
}

.links {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

.link {
  padding: 10px;
  border-radius: 8px;
  text-decoration: none;
  color: white;
  font-weight: bold;
  transition: 0.3s;
}

.admin {
  background: #ef4444;
}

.admin:hover {
  background: #dc2626;
}

.user {
  background: #3b82f6;
}

.user:hover {
  background: #2563eb;
}

.logout-btn {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: #111827;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.logout-btn:hover {
  background: #000;
}
</style>