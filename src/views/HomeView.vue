<script setup>
import { onMounted, computed } from 'vue'
import { usePostStore } from '@/stores/postStore'
import PostCard from '@/components/PostCard.vue'
import SearchFilter from '@/components/SearchFilter.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const store = usePostStore()

// Lifecycle: fetch data once when the view is mounted
onMounted(() => {
  if (!store.posts.length) store.fetchPosts()
  if (!store.users.length) store.fetchUsers()
})

const displayedPosts = computed(() => store.filteredPosts.slice(0, 30))

function authorName(userId) {
  const user = store.userById(userId)
  return user ? user.name : ''
}
</script>

<template>
  <section class="container hero">
    <p class="eyebrow">Edisi hari ini</p>
    <h1 class="hero__title">Tulisan dari meja redaksi</h1>
    <p class="hero__lede">
      Kumpulan catatan pendek — dibaca, ditanggapi, dan diarsipkan langsung dari sini.
    </p>
  </section>

  <section class="container">
    <SearchFilter
      :model-value="store.searchQuery"
      :result-count="displayedPosts.length"
      @update:model-value="store.setSearchQuery"
    />

    <LoadingSpinner v-if="store.loading" label="Memuat tulisan…" />

    <p v-else-if="store.error" class="state-message error">{{ store.error }}</p>

    <p v-else-if="!displayedPosts.length" class="state-message">
      Tidak ada tulisan yang cocok dengan pencarian.
    </p>

    <div v-else class="grid">
      <PostCard
        v-for="post in displayedPosts"
        :key="post.id"
        :post="post"
        :author-name="authorName(post.userId)"
      />
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 36px 24px 12px;
}

.hero__title {
  font-family: var(--font-display);
  font-size: clamp(30px, 4vw, 42px);
  font-weight: 600;
  margin: 8px 0 10px;
  max-width: 520px;
}

.hero__lede {
  color: var(--ink-soft);
  max-width: 480px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
  padding-bottom: 40px;
}
</style>
