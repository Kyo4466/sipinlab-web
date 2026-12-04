<!-- src/components/base/ConfirmDialog.vue -->
<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { useConfirmStore } from '@/stores/confirm'
import BaseButton from './BaseButton.vue'

const konfirmasi = useConfirmStore()

// Tombol Esc sama dengan Batal
function tekanTombol(event) {
  if (event.key === 'Escape' && konfirmasi.terbuka) konfirmasi.jawab(false)
}
onMounted(() => window.addEventListener('keydown', tekanTombol))
onBeforeUnmount(() => window.removeEventListener('keydown', tekanTombol))
</script>

<template>
  <Transition name="dialog">
    <div v-if="konfirmasi.terbuka" class="overlay" @click.self="konfirmasi.jawab(false)">
      <div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-judul">
        <h3 id="dialog-judul">{{ konfirmasi.opsi.judul }}</h3>
        <p>{{ konfirmasi.opsi.pesan }}</p>
        <div class="aksi">
          <BaseButton variant="secondary" @click="konfirmasi.jawab(false)">
            {{ konfirmasi.opsi.labelTidak }}
          </BaseButton>
          <BaseButton :variant="konfirmasi.opsi.variant" @click="konfirmasi.jawab(true)">
            {{ konfirmasi.opsi.labelYa }}
          </BaseButton>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgb(15 23 42 / 45%);
  display: grid;
  place-items: center;
  padding: var(--space-4);
  z-index: 60;
}
.dialog {
  width: 100%;
  max-width: 420px;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  box-shadow: 0 16px 48px rgb(15 23 42 / 30%);
}
.dialog h3 {
  font-size: var(--font-size-lg);
  margin-bottom: var(--space-2);
}
.dialog p {
  margin: 0 0 var(--space-5);
  color: var(--color-text-muted);
}
.aksi {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
}
.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}
.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.15s;
}
</style>
