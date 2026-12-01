<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { bukuAwal } from '../data/buku'

const route = useRoute()

const detailBuku = computed(() => {
  const idAngka = Number(route.params.id)
  return bukuAwal.find((item) => item.id === idAngka)
})
</script>

<template>
  <section class="kotak">
    <div v-if="detailBuku">
      <p class="kategori">{{ detailBuku.kategori }} ({{ detailBuku.tahun }})</p>
      <h2>{{ detailBuku.judul }}</h2>
      <p><strong>ID:</strong> {{ detailBuku.id }}</p>
      <p><strong>Penulis:</strong> {{ detailBuku.penulis }}</p>
      <p><strong>Penerbit:</strong> {{ detailBuku.penerbit }}</p>
      <p><strong>Sinopsis:</strong> {{ detailBuku.sinopsis }}</p>
    </div>

    <div v-else class="tidak-ditemukan">
      <h2>Buku tidak ditemukan</h2>
      <p>Data dengan ID <code>{{ route.params.id }}</code> tidak ada dalam daftar buku.</p>
    </div>

    <RouterLink to="/buku" class="link-kembali">← Kembali ke Daftar Buku</RouterLink>
  </section>
</template>

<style scoped>
.kotak {
  background: #ffffff;
  border: 1px solid #f3d5e2;
  border-radius: 12px;
  padding: 2rem;
}

.kategori {
  color: #be185d;
  font-weight: 600;
}

.tidak-ditemukan {
  color: #991b1b;
}

.link-kembali {
  display: inline-block;
  margin-top: 1.5rem;
  color: #db2777;
  font-weight: 600;
  text-decoration: none;
}

.link-kembali:hover {
  text-decoration: underline;
}
</style>