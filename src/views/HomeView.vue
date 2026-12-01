<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="kotak">
    <h1>Beranda Katalog Buku Firda</h1>
    <p>
      Selamat datang di aplikasi katalog buku Firda.<br>
      Klik tombol di bawah untuk melihat seluruh koleksi buku 📚.<br>
      Semoga suka dengan koleksi buku nya hihi~
    </p>
    <RouterLink to="/buku" class="tombol">Buka Daftar Buku</RouterLink>
  </section>
</template>

<style scoped>
.kotak {
  background: #ffffff;
  border: 1px solid #f3d5e2;
  border-radius: 12px;
  padding: 2rem;
}

.tombol {
  display: inline-block;
  margin-top: 1rem;
  background: #db2777;
  color: #ffffff;
  padding: 0.6rem 1.1rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
}
</style>