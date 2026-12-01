<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="kotak">
    <h2>404 — Halaman Tidak Ditemukan</h2>
    <p>Alamat URL yang kamu buka tidak tersedia.</p>
    <RouterLink to="/" class="link-kembali">← Kembali ke Beranda</RouterLink>
  </section>
</template>

<style scoped>
.kotak {
  background: #ffffff;
  border: 1px solid #f3d5e2;
  border-radius: 12px;
  padding: 2rem;
}

.link-kembali {
  display: inline-block;
  margin-top: 1rem;
  color: #db2777;
  font-weight: 600;
  text-decoration: none;
}
</style>