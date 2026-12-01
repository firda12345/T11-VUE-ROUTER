<script setup>
import { bukuAwal } from '../data/buku'
import KartuBuku from '../components/KartuBuku.vue'
</script>

<template>
  <section>
    <h2>Daftar Buku</h2>
    <p class="keterangan">Total tersedia: {{ bukuAwal.length }} buku</p>

    <div class="grid-buku">
      <KartuBuku
        v-for="item in bukuAwal"
        :key="item.id"
        :buku="item"
      />
    </div>
  </section>
</template>

<style scoped>
.keterangan {
  color: #6b7280;
  margin-bottom: 1.25rem;
}

.grid-buku {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.25rem;
}
</style>