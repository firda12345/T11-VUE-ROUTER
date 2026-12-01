<script setup>
import { bukuAwal } from '../data/buku'

const jumlahBuku = bukuAwal.length
</script>

<template>
  <section class="kotak">
    <h2>Tentang</h2>
    <p><strong>Dosen Pengampu:</strong> Pahrul Irfan, S.Kom., M.Kom.</p>
    <p><strong>Nama:</strong> Mustafida</p>
    <p><strong>NIM:</strong> F1D02410126</p>
    <p><strong>Jumlah Data Buku:</strong> {{ jumlahBuku }}</p>
  </section>
</template>

<style scoped>
.kotak {
  background: #ffffff;
  border: 1px solid #f3d5e2;
  border-radius: 12px;
  padding: 2rem;
}
</style>