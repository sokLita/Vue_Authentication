<template>
  <div class="user-container">
    <div class="user-card">
      <h1>User Page</h1>
      <p>Welcome to the User Page</p>
      <p>Only User can access this page.</p>

      <router-link
        to="/dashboard"
        class="back-btn"
      >
        Back Dashboard
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.user-container {
  display: flex;
  justify-content: center;
  align-items: center;
  /* width: 100%; */
  background: #f4f7fb;
  padding: 20px;
  box-sizing: border-box;
}

.user-card {
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 450px;
  width: 100%;
}

.user-card h1 {
  color: #2563eb;
  margin-bottom: 8px;
}

.user-card p {
  color: #555;
  margin-bottom: 12px;
  line-height: 1.6;
}

.back-btn {
  display: inline-block;
  margin-top: 20px;
  padding: 12px 24px;
  background: #2563eb;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: 0.3s;
}

.back-btn:hover {
  background: #1d4ed8;
}
</style>