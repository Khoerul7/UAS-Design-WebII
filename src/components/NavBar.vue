<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <header class="masthead">
    <div class="container masthead__inner">
      <RouterLink to="/" class="masthead__brand">
        <span class="masthead__mark">MT</span>
        <span class="masthead__title">
          Meja Tulis
          <span class="masthead__tagline">catatan &amp; komentar</span>
        </span>
      </RouterLink>

      <nav class="masthead__nav" aria-label="Navigasi utama">
        <RouterLink to="/" :class="{ 'is-active': route.name === 'home' }">Beranda</RouterLink>
        <RouterLink to="/create" class="masthead__cta">+ Tulisan baru</RouterLink>
      </nav>
    </div>
    <div class="masthead__rule" aria-hidden="true"></div>
  </header>
</template>

<style scoped>
.masthead {
  background: var(--paper);
  position: sticky;
  top: 0;
  z-index: 20;
}

.masthead__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px 16px;
}

.masthead__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.masthead__mark {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1.5px solid var(--ink);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  transform: rotate(-6deg);
}

.masthead__title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 22px;
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.masthead__tagline {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-faint);
}

.masthead__nav {
  display: flex;
  align-items: center;
  gap: 22px;
  font-size: 14.5px;
}

.masthead__nav a {
  color: var(--ink-soft);
  padding-bottom: 3px;
  border-bottom: 2px solid transparent;
}

.masthead__nav a.is-active,
.masthead__nav a:hover {
  color: var(--ink);
  border-bottom-color: var(--accent-2);
}

.masthead__cta {
  background: var(--accent);
  color: #fbf9f3 !important;
  padding: 8px 14px;
  border-radius: var(--radius);
  border-bottom: none !important;
  font-weight: 600;
  transition: background 0.12s ease;
}

.masthead__cta:hover {
  background: var(--accent-dark);
}

.masthead__rule {
  height: 1px;
  background: repeating-linear-gradient(
    to right,
    var(--rule-strong) 0,
    var(--rule-strong) 6px,
    transparent 6px,
    transparent 10px
  );
}

@media (max-width: 560px) {
  .masthead__tagline {
    display: none;
  }
}
</style>
