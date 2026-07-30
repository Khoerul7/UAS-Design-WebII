<script setup>
defineProps({
  label: {
    type: String,
    default: 'Memuat…',
  },
})
</script>

<template>
  <div class="spinner-wrap">
    <span class="spinner" aria-hidden="true"></span>
    <span class="spinner-label">{{ label }}</span>
  </div>
</template>

<style scoped>
.spinner-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 48px 0;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--ink-faint);
}

.spinner {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid var(--rule-strong);
  border-top-color: var(--accent);
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
