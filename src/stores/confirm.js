// src/stores/confirm.js
import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'

// Pemakaian: const konfirmasi = useConfirmStore()
//            if (!(await konfirmasi.tanya({ judul: 'Hapus?', pesan: '...' }))) return
export const useConfirmStore = defineStore('confirm', () => {
  const terbuka = ref(false)
  const opsi = reactive({
    judul: '',
    pesan: '',
    labelYa: 'Ya',
    labelTidak: 'Batal',
    variant: 'danger',
  })
  let selesai = null

  function tanya(pilihan = {}) {
    Object.assign(opsi, {
      judul: 'Konfirmasi',
      pesan: '',
      labelYa: 'Ya',
      labelTidak: 'Batal',
      variant: 'danger',
      ...pilihan,
    })
    terbuka.value = true
    // Promise ini selesai ketika pengguna menekan salah satu tombol
    return new Promise((resolve) => {
      selesai = resolve
    })
  }

  function jawab(nilai) {
    terbuka.value = false
    selesai?.(nilai)
    selesai = null
  }

  return { terbuka, opsi, tanya, jawab }
})
