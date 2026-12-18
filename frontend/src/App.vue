<template>
  <div class="layout">
    <SideMenu />
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
  import SideMenu from './components/SideMenu.vue';
</script>

<style>
  h1{ margin-bottom: 24px}

* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Arial, sans-serif; }

.layout {
  display: flex;
  min-height: 100vh;
}

.content {
  flex: 1;
  padding: 2rem;
  max-width: 900px;
}
</style>