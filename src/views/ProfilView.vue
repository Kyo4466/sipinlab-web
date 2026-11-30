<!-- src/views/ProfilView.vue -->
<script setup>
import StatusBadge from '@/components/base/StatusBadge.vue'

// Sementara memakai data tetap. Pada Modul 6 diganti data dari store Pinia (auth.user).
const user = {
  name: 'Admin Laboratorium',
  email: 'admin@sipinlab.test',
  role: 'admin',
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Profil</h1>
        <p>Informasi akun yang sedang digunakan.</p>
      </div>
    </div>

    <section class="card profil">
      <div class="avatar" aria-hidden="true">{{ user.name.charAt(0) }}</div>
      <dl class="detail">
        <div>
          <dt>Nama</dt>
          <dd>{{ user.name }}</dd>
        </div>
        <div>
          <dt>Surel</dt>
          <dd>{{ user.email }}</dd>
        </div>
        <div>
          <dt>Peran</dt>
          <dd><StatusBadge :value="user.role" /></dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.profil {
  display: flex;
  gap: var(--space-5);
  align-items: center;
  max-width: 560px;
}
.avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  display: grid;
  place-items: center;
  font-size: var(--font-size-xl);
  font-weight: 700;
  flex-shrink: 0;
}
.detail {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
dt {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}
dd {
  margin: 0;
  font-weight: 600;
}
</style>
