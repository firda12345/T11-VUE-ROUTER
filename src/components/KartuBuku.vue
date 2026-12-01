<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  buku: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="kartu-buku">
    <span class="tag">{{ buku.kategori }} • {{ buku.tahun }}</span>
    <h3>{{ buku.judul }}</h3>
    <p><strong>Penulis:</strong> {{ buku.penulis }}</p>
    <RouterLink :to="`/buku/${buku.id}`" class="link-detail">
      Lihat Detail →
    </RouterLink>
  </article>
</template>

<style scoped>
.kartu-buku {
  background: #ffffff;
  border: 1px solid #f3d5e2;
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tag {
  font-size: 0.8rem;
  background: #fce7f3;
  color: #be185d;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  align-self: flex-start;
}

h3 {
  margin: 0.25rem 0 0;
}

p {
  margin: 0;
  color: #4b5563;
}

.link-detail {
  margin-top: auto;
  padding-top: 0.75rem;
  color: #db2777;
  font-weight: 600;
  text-decoration: none;
}

.link-detail:hover {
  text-decoration: underline;
}
</style>