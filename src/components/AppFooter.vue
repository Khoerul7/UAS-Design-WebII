<template>
  <footer class="footer">
    <div class="container footer__inner">
      <span>Meja Tulis — proyek UAS Vue 3</span>
      <span class="footer__meta">Data: JSONPlaceholder API</span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--rule);
  margin-top: 60px;
  padding: 20px 0 32px;
}

.footer__inner {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--ink-faint);
}
</style>
