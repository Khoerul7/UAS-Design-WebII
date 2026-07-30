<script setup>
import { onMounted, computed } from 'vue'
import { usePostStore } from '@/stores/postStore'
import PostCard from '@/components/PostCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const props = defineProps({
  userId: {
    type: [String, Number],
    required: true,
  },
})

const store = usePostStore()

onMounted(() => {
  if (!store.posts.length) store.fetchPosts()
  if (!store.users.length) store.fetchUsers()
})

const author = computed(() => store.userById(props.userId))
const posts = computed(() => store.postsByAuthor(props.userId))
</script>

<template>
  <section class="container author-view">
    <RouterLink to="/" class="back-link">← Kembali ke beranda</RouterLink>

    <LoadingSpinner v-if="store.loading" label="Memuat…" />

    <template v-else>
      <p class="eyebrow">Arsip penulis</p>
      <h1 class="author-view__title">{{ author ? author.name : `Penulis #${userId}` }}</h1>
      <p v-if="author" class="author-view__meta">{{ author.email }} · @{{ author.username }}</p>

      <p v-if="!posts.length" class="state-message">Belum ada tulisan dari penulis ini.</p>

      <div v-else class="grid">
        <PostCard v-for="post in posts" :key="post.id" :post="post" :author-name="author?.name" />
      </div>
    </template>
  </section>
</template>

<style scoped>
.author-view {
  padding: 32px 24px 60px;
}

.back-link {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--ink-faint);
  margin-bottom: 18px;
}

.back-link:hover {
  color: var(--ink);
}

.author-view__title {
  font-family: var(--font-display);
  font-size: clamp(28px, 4vw, 36px);
  font-weight: 600;
  margin: 6px 0 6px;
}

.author-view__meta {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--ink-faint);
  margin-bottom: 28px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}
</style>
