<!-- src/components/layout/AppBreadcrumb.vue -->
<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

// Susun jejak dari route.matched (rute induk + anak) dan meta.title
const crumbs = computed(() => {
  const daftar = []
  // "Dasbor" selalu menjadi awal jejak, kecuali kita sedang di dasbor
  if (route.name !== 'dashboard') daftar.push({ label: 'Dasbor', to: '/' })

  for (const rute of route.matched) {
    if (!rute.meta.title) continue // AppLayout tidak punya title, lewati
    if (rute.meta.parent) {
      daftar.push({ label: rute.meta.parent.title, to: rute.meta.parent.to })
    }
    daftar.push({ label: rute.meta.title, to: route.path })
  }
  return daftar
})
</script>

<template>
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <template v-for="(item, i) in crumbs" :key="item.to + i">
      <span v-if="i > 0" class="sep" aria-hidden="true">›</span>
      <span v-if="i === crumbs.length - 1" class="current" aria-current="page">{{
        item.label
      }}</span>
      <RouterLink v-else :to="item.to">{{ item.label }}</RouterLink>
    </template>
  </nav>
</template>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}
.breadcrumb a:hover {
  text-decoration: underline;
}
.current {
  font-weight: 600;
  color: var(--color-text);
}
</style>
