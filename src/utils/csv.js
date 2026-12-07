// src/utils/csv.js
// Pemisah titik koma (;) agar langsung terbaca kolom demi kolom di Excel
// dengan pengaturan regional Indonesia.
export function buatCsv(baris, pemisah = ';') {
  const esc = (nilai) => {
    const teks = String(nilai ?? '')
    return /["\n\r;,]/.test(teks) ? `"${teks.replace(/"/g, '""')}"` : teks
  }
  return baris.map((b) => b.map(esc).join(pemisah)).join('\r\n')
}

export function unduhCsv(namaFile, isi) {
  // BOM (\uFEFF) agar Excel membaca encoding UTF-8 dengan benar
  const blob = new Blob(['\uFEFF' + isi], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = namaFile
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
