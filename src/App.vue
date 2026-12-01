<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="layout">
    <header class="navbar">
      <div class="identitas">Mustafida • F1D02410126</div>
      <nav class="menu">
        <RouterLink to="/" exact class="item-menu">Beranda</RouterLink>
        <RouterLink to="/buku" class="item-menu">Daftar Buku</RouterLink>
        <RouterLink to="/tentang" class="item-menu">Tentang</RouterLink>
      </nav>
    </header>

    <main class="konten">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  background: #fdf8fa;
  color: #1f2937;
  font-family: system-ui, -apple-system, sans-serif;
}

.navbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 2rem;
  background: #ffffff;
  border-bottom: 1px solid #f3d5e2;
}

.identitas {
  font-weight: 700;
  color: #be185d;
}

.menu {
  display: flex;
  gap: 0.75rem;
}

.item-menu {
  text-decoration: none;
  color: #374151;
  padding: 0.45rem 0.9rem;
  border-radius: 8px;
  font-weight: 500;
}

.item-menu:hover {
  background: #fce7f3;
  color: #be185d;
}

.router-link-active {
  background: #db2777;
  color: #ffffff !important;
}

.konten {
  max-width: 960px;
  margin: 2rem auto;
  padding: 0 1.5rem;
}
</style>