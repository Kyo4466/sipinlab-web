<!-- src/views/KomponenView.vue -->
<script setup>
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import StatCard from '@/components/base/StatCard.vue'
</script>

<template>
  <main class="wadah">
    <h1>Komponen SIPINLAB</h1>

    <section class="card blok">
      <h3 class="card-title">BaseButton</h3>
      <div class="baris">
        <BaseButton variant="primary">Primary</BaseButton>
        <BaseButton variant="secondary">Secondary</BaseButton>
        <BaseButton variant="danger">Danger</BaseButton>
        <BaseButton variant="ghost">Ghost</BaseButton>
        <BaseButton size="sm">Kecil</BaseButton>
        <BaseButton loading>Memuat</BaseButton>
        <BaseButton disabled>Nonaktif</BaseButton>
      </div>
    </section>

    <section class="card blok">
      <h3 class="card-title">BaseInput</h3>
      <div class="kolom">
        <BaseInput label="Normal" placeholder="Ketik di sini" hint="Teks bantuan" />
        <BaseInput label="Galat" model-value="abc" error="Kode sudah digunakan." />
      </div>
    </section>

    <section class="card blok">
      <h3 class="card-title">StatusBadge</h3>
      <div class="baris">
        <StatusBadge value="baik" />
        <StatusBadge value="rusak_ringan" />
        <StatusBadge value="rusak_berat" />
        <StatusBadge value="dipinjam" />
        <StatusBadge value="dikembalikan" />
        <StatusBadge value="terlambat" />
        <StatusBadge value="admin" />
        <StatusBadge value="petugas" />
      </div>
    </section>

    <section class="card blok">
      <h3 class="card-title">StatCard</h3>
      <div class="grid">
        <StatCard label="Jenis alat" :value="15" icon="box" />
        <StatCard
          label="Unit tersedia"
          :value="164"
          icon="check"
          tone="success"
          note="dari 169 unit"
        />
        <StatCard label="Sedang dipinjam" :value="2" icon="clipboard" tone="warning" />
        <StatCard label="Terlambat" :value="1" icon="alert" tone="danger" />
      </div>
    </section>
  </main>
</template>

<style scoped>
.wadah {
  max-width: 1000px;
  margin: 32px auto;
  padding: 0 var(--space-4);
}
.wadah h1 {
  margin-bottom: var(--space-5);
}
.blok {
  margin-bottom: var(--space-4);
}
.baris {
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
  align-items: center;
}
.kolom {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--space-4);
}
</style>
