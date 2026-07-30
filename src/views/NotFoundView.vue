<template>
  <section class="container not-found">
    <p class="eyebrow">404</p>
    <h1 class="not-found__title">Halaman tidak ditemukan</h1>
    <p class="not-found__text">Tautan yang kamu buka tidak ada, atau sudah dipindahkan.</p>
    <RouterLink to="/" class="btn">Kembali ke beranda</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  padding: 80px 24px;
  text-align: center;
}

.not-found__title {
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 600;
  margin: 8px 0 10px;
}

.not-found__text {
  color: var(--ink-soft);
  margin-bottom: 24px;
}
</style>
