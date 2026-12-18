<template>
  <aside class="sidebar">
    <h2 class="logo">SimpleInventory</h2>

    <nav class="nav">
      <router-link to="/products" class="nav-item">
        <img :src="cartIcon" alt="" width="18" height="18" class="icon" />Товары</router-link>
      <router-link to="/about"    class="nav-item">
        <img :src="accountsIcon" alt="" width="18" height="18" class="icon" />Пользователи</router-link>
      <router-link to="/logs"    class="nav-item">
        <img :src="logsIcon" alt="" width="18" height="18" class="icon" />Логи</router-link>
      <router-link to="/settings" class="nav-item">
        <img :src="settingsIcon" alt="" width="18" height="18" class="icon" />Настройки</router-link>
    </nav>

    <section class="panel">
      <img :src="profileIcon" alt="" width="18" height="18" class="icon" />
      <p>Guest123</p>
    </section>
  </aside>
</template>

<script setup>
  import accountsIcon from '../assets/accounts.svg'
  import cartIcon from '../assets/cart.svg'
  import logsIcon from '../assets/logs.svg'
  import settingsIcon from '../assets/settings.svg'
  import profileIcon from '../assets/profile.svg'
</script>

<style scoped>
.panel {
  width: 100%;
  background: #f3f4f6;
  color:hsl(0, 0%, 0%);
  font-weight: 550;
  margin-top: 22rem;
  border-radius: 8px;
  padding: 1rem 1rem;
  display: flex;
  gap: 0.5rem;
  flex-direction: row;
  box-sizing: border-box;
}
p {
  margin: 0;              
}

.sidebar {
  width: 220px;
  background: #1f2937;
  color: #fff;
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.logo {
  font-size: 1.2rem;
  font-weight: 600;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: .25rem;
}

.nav-item {
  display: flex;          
  align-items: center;
  gap: 0.6rem; 
  color: #cbd5e1;
  text-decoration: none;
  padding: .6rem .8rem;
  border-radius: 6px;
  transition: background .15s, color .15s;
}

.nav-item:hover {
  background: #374151;
  color: #fff;
}

.nav-item.router-link-active {
  background: #2563eb;
  color: #fff;
}
</style>