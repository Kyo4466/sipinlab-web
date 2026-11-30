// src/stores/auth.js
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import * as authService from '@/services/authService'

// Token juga disimpan di localStorage agar tetap ada setelah halaman dimuat ulang.
export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('sipinlab_token') || '')
  const user = ref(JSON.parse(localStorage.getItem('sipinlab_user') || 'null'))

  const isLoggedIn = computed(() => Boolean(token.value))
  const isAdmin = computed(() => user.value?.role === 'admin')

  // Inisial untuk avatar: "Admin Laboratorium" -> "AL"; satu kata "Budi" -> "BU"
  const inisial = computed(() => {
    const kata = (user.value?.name ?? '').trim().split(/\s+/).filter(Boolean)
    if (kata.length === 0) return ''
    if (kata.length === 1) return kata[0].slice(0, 2).toUpperCase()
    return (kata[0][0] + kata[1][0]).toUpperCase()
  })

  async function login(email, password) {
    const hasil = await authService.login(email, password)
    token.value = hasil.token
    user.value = hasil.user
    localStorage.setItem('sipinlab_token', hasil.token)
    localStorage.setItem('sipinlab_user', JSON.stringify(hasil.user))
  }

  async function logout() {
    try {
      await authService.logout()
    } finally {
      // Sesi lokal tetap dihapus meskipun permintaan ke server gagal
      token.value = ''
      user.value = null
      localStorage.removeItem('sipinlab_token')
      localStorage.removeItem('sipinlab_user')
    }
  }

  return { token, user, isLoggedIn, isAdmin, inisial, login, logout }
})
