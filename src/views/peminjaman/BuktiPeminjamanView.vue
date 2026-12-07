<!-- src/views/peminjaman/BuktiPeminjamanView.vue -->
<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getPeminjamanById } from '@/services/peminjamanService'
import { pesanGalat } from '@/utils/errors'
import { formatTanggal } from '@/utils/format'
import BaseButton from '@/components/base/BaseButton.vue'
import AlertMessage from '@/components/base/AlertMessage.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import logo from '@/assets/logo.svg'

const props = defineProps({ id: { type: String, required: true } })
const router = useRouter()

const p = ref(null)
const galat = ref('')
const loading = ref(true)

onMounted(async () => {
  try {
    p.value = await getPeminjamanById(props.id)
  } catch (error) {
    galat.value = pesanGalat(error)
  } finally {
    loading.value = false
  }
})

// "window" tidak dapat dipanggil langsung di template, jadi dibungkus fungsi
function cetak() {
  window.print()
}
</script>

<template>
  <div class="halaman">
    <div class="aksi no-print">
      <BaseButton variant="secondary" @click="router.back()">Kembali</BaseButton>
      <BaseButton :disabled="!p" @click="cetak">Cetak</BaseButton>
    </div>

    <AlertMessage :message="galat" />
    <p v-if="loading" class="text-muted no-print">Memuat data…</p>

    <article v-if="p" class="bukti">
      <header class="kop">
        <img :src="logo" alt="" width="48" height="48" />
        <div>
          <h1>BUKTI PEMINJAMAN ALAT</h1>
          <p>SIPINLAB · Sistem Informasi Peminjaman Alat Laboratorium</p>
        </div>
      </header>

      <table class="rincian">
        <tbody>
          <tr>
            <th>Kode transaksi</th>
            <td>
              <strong>{{ p.kode }}</strong>
            </td>
          </tr>
          <tr>
            <th>Nama peminjam</th>
            <td>{{ p.nama_peminjam }}</td>
          </tr>
          <tr>
            <th>NIM</th>
            <td>{{ p.nim }}</td>
          </tr>
          <tr>
            <th>Alat</th>
            <td>{{ p.alat?.kode }} – {{ p.alat?.nama }}</td>
          </tr>
          <tr>
            <th>Jumlah</th>
            <td>{{ p.jumlah }} unit</td>
          </tr>
          <tr>
            <th>Tanggal pinjam</th>
            <td>{{ formatTanggal(p.tanggal_pinjam) }}</td>
          </tr>
          <tr>
            <th>Rencana kembali</th>
            <td>{{ formatTanggal(p.tanggal_kembali_rencana) }}</td>
          </tr>
          <tr v-if="p.tanggal_kembali">
            <th>Tanggal kembali</th>
            <td>{{ formatTanggal(p.tanggal_kembali) }}</td>
          </tr>
          <tr>
            <th>Status</th>
            <td><StatusBadge :value="p.terlambat ? 'terlambat' : p.status" /></td>
          </tr>
          <tr>
            <th>Catatan</th>
            <td>{{ p.catatan || '–' }}</td>
          </tr>
          <tr>
            <th>Petugas</th>
            <td>{{ p.petugas?.name }}</td>
          </tr>
        </tbody>
      </table>

      <div class="ttd">
        <div>
          <p>Peminjam</p>
          <div class="garis"></div>
          <p>{{ p.nama_peminjam }}</p>
        </div>
        <div>
          <p>Petugas Laboratorium</p>
          <div class="garis"></div>
          <p>{{ p.petugas?.name }}</p>
        </div>
      </div>

      <p class="catatan-kaki">
        Dicetak pada {{ new Date().toLocaleString('id-ID') }}. Harap kembalikan alat sesuai tanggal
        rencana kembali.
      </p>
    </article>
  </div>
</template>

<style scoped>
.halaman {
  max-width: 720px;
  margin: var(--space-5) auto;
  padding: 0 var(--space-4);
}
.aksi {
  display: flex;
  gap: var(--space-2);
  justify-content: flex-end;
  margin-bottom: var(--space-4);
}
.bukti {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
}
.kop {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  border-bottom: 2px solid var(--color-text);
  padding-bottom: var(--space-4);
  margin-bottom: var(--space-5);
}
.kop h1 {
  font-size: var(--font-size-lg);
  letter-spacing: 0.04em;
}
.kop p {
  margin: 2px 0 0;
  color: var(--color-text-muted);
}
.rincian {
  width: 100%;
  border-collapse: collapse;
}
.rincian th,
.rincian td {
  text-align: left;
  padding: var(--space-2) var(--space-3);
  border-bottom: 1px solid var(--color-border);
  vertical-align: top;
}
.rincian th {
  width: 180px;
  color: var(--color-text-muted);
  font-weight: 600;
}
.ttd {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-6);
  margin-top: var(--space-6);
  text-align: center;
}
.ttd p {
  margin: 0;
}
.garis {
  height: 72px;
  border-bottom: 1px solid var(--color-text);
  margin: var(--space-2) 0;
}
.catatan-kaki {
  margin-top: var(--space-5);
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}
</style>

<!-- Tanpa "scoped": gaya cetak ini harus berlaku global agar dapat menyembunyikan elemen di luar halaman -->
<style>
@media print {
  body {
    background: #fff;
  }
  .no-print,
  .toasts,
  .offline,
  .pwa-card,
  .install-btn {
    display: none !important;
  }
  .halaman {
    margin: 0;
    max-width: none;
    padding: 0;
  }
  .bukti {
    border: 0;
    padding: 0;
    box-shadow: none;
  }
  @page {
    margin: 16mm;
  }
}
</style>
