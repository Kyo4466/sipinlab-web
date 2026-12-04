<!-- src/views/alat/AlatDetailView.vue -->
<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getAlatById } from '@/services/alatService'
import { getPeminjaman } from '@/services/peminjamanService'
import { pesanGalat } from '@/utils/errors'
import { formatTanggal } from '@/utils/format'
import AppIcon from '@/components/base/AppIcon.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import EmptyState from '@/components/base/EmptyState.vue'
import AlertMessage from '@/components/base/AlertMessage.vue'

// "id" dikirim oleh router (props: true)
const props = defineProps({ id: { type: String, required: true } })

const router = useRouter()
const alat = ref(null)
const riwayat = ref([])
const loading = ref(true)
const galat = ref('')

onMounted(async () => {
  try {
    alat.value = await getAlatById(props.id)
    // Cari berdasarkan kode alat, lalu saring agar hanya milik alat ini
    const hasil = await getPeminjaman({ search: alat.value.kode, per_page: 50 })
    riwayat.value = hasil.data.filter((p) => p.alat?.id === alat.value.id)
  } catch (error) {
    galat.value = pesanGalat(error)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>{{ alat?.nama ?? 'Detail Alat' }}</h1>
        <p v-if="alat">
          <code>{{ alat.kode }}</code>
        </p>
      </div>
      <div class="aksi">
        <BaseButton variant="secondary" @click="router.push('/alat')">Kembali</BaseButton>
        <BaseButton v-if="alat" @click="router.push(`/alat/${alat.id}/ubah`)">
          <AppIcon name="edit" :size="18" /> Ubah
        </BaseButton>
      </div>
    </div>

    <AlertMessage :message="galat" />
    <p v-if="loading" class="text-muted">Memuat data…</p>

    <template v-if="alat">
      <section class="card info">
        <h3 class="card-title">Informasi alat</h3>
        <dl class="detail">
          <div>
            <dt>Kategori</dt>
            <dd>{{ alat.kategori?.nama }}</dd>
          </div>
          <div>
            <dt>Merek</dt>
            <dd>{{ alat.merek || '–' }}</dd>
          </div>
          <div>
            <dt>Lokasi penyimpanan</dt>
            <dd>{{ alat.lokasi || '–' }}</dd>
          </div>
          <div>
            <dt>Kondisi</dt>
            <dd><StatusBadge :value="alat.kondisi" /></dd>
          </div>
          <div>
            <dt>Unit tersedia</dt>
            <dd>
              <strong :class="{ habis: alat.jumlah_tersedia === 0 }">{{
                alat.jumlah_tersedia
              }}</strong>
              <span class="text-muted"> dari {{ alat.jumlah_total }} unit</span>
            </dd>
          </div>
          <div class="penuh">
            <dt>Keterangan</dt>
            <dd>{{ alat.keterangan || '–' }}</dd>
          </div>
        </dl>
      </section>

      <section class="card">
        <h3 class="card-title">Riwayat peminjaman</h3>
        <div v-if="riwayat.length" class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>Kode</th>
                <th>Peminjam</th>
                <th class="text-right">Jumlah</th>
                <th>Tgl pinjam</th>
                <th>Rencana kembali</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in riwayat" :key="p.id">
                <td>
                  <code>{{ p.kode }}</code>
                </td>
                <td>
                  <strong>{{ p.nama_peminjam }}</strong>
                  <div class="text-muted">{{ p.nim }}</div>
                </td>
                <td class="text-right">{{ p.jumlah }}</td>
                <td class="nowrap">{{ formatTanggal(p.tanggal_pinjam) }}</td>
                <td class="nowrap">
                  {{ formatTanggal(p.tanggal_kembali_rencana) }}
                  <div v-if="p.tanggal_kembali" class="text-muted">
                    Kembali {{ formatTanggal(p.tanggal_kembali) }}
                  </div>
                </td>
                <td><StatusBadge :value="p.terlambat ? 'terlambat' : p.status" /></td>
              </tr>
            </tbody>
          </table>
        </div>
        <EmptyState
          v-else-if="!loading && !galat"
          title="Belum ada riwayat"
          message="Alat ini belum pernah dipinjam."
        />
      </section>
    </template>
  </div>
</template>

<style scoped>
.aksi {
  display: flex;
  gap: var(--space-3);
}
.info {
  margin-bottom: var(--space-4);
}
.detail {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}
.detail .penuh {
  grid-column: 1 / -1;
}
dt {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  margin-bottom: 2px;
}
dd {
  margin: 0;
  font-weight: 600;
}
.habis {
  color: var(--color-danger);
}
code {
  font-size: var(--font-size-xs);
  background: var(--color-bg);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
}
@media (max-width: 720px) {
  .detail {
    grid-template-columns: 1fr;
  }
}
</style>
