<template>
  <div class="admin-container">
    <div class="admin-card">
      <h1>Admin Page</h1>

      <p>Welcome to the Admin Page</p>

      <p>Only Admin can access this page.</p>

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
.admin-container {
  display: flex;
  justify-content: center;
  align-items: center;
  /* min-height: 100vh; */
  width: 100%;
  background: #f4f7fb;
  padding: 20px;
  box-sizing: border-box;
}

.admin-card {
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 450px;
  width: 100%;
}

.admin-card h1 {
  color: #2563eb;
  margin-bottom: 8px;
}

.admin-card p {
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