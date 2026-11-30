<!-- src/views/DashboardView.vue -->
<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Dasbor</h1>
        <p>Ringkasan kondisi laboratorium hari ini.</p>
      </div>
    </div>
    <div class="card">
      <p class="text-muted">Isi halaman ini dibuat pada Modul 7.</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { getMe } from '@/services/authService'
onMounted(() => getMe())
</script>
