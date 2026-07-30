<script setup>
import { onMounted, computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePostStore } from '@/stores/postStore'
import { useCommentStore } from '@/stores/commentStore'
import CommentList from '@/components/CommentList.vue'
import CommentForm from '@/components/CommentForm.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const props = defineProps({
  id: {
    type: [String, Number],
    required: true,
  },
})

const router = useRouter()
const postStore = usePostStore()
const commentStore = useCommentStore()
const deleting = ref(false)

const post = computed(() => postStore.postById(props.id))
const author = computed(() => (post.value ? postStore.userById(post.value.userId) : null))
const comments = computed(() => commentStore.commentsForPost(props.id))

onMounted(async () => {
  // If the store hasn't been populated yet (e.g. deep link/direct refresh),
  // fetch posts first before resolving this one.
  if (!postStore.posts.length) await postStore.fetchPosts()
  if (!postStore.users.length) postStore.fetchUsers()
  commentStore.fetchForPost(props.id)
})

async function handleAddComment(payload) {
  await commentStore.addComment(props.id, payload)
}

async function handleDeleteComment(commentId) {
  await commentStore.removeComment(props.id, commentId)
}

async function handleDeletePost() {
  if (!confirm('Hapus tulisan ini? Tindakan ini tidak bisa dibatalkan.')) return
  deleting.value = true
  try {
    await postStore.deletePost(props.id)
    router.push({ name: 'home' })
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <article class="container detail" v-if="post">
    <RouterLink to="/" class="back-link">← Kembali ke beranda</RouterLink>

    <p class="eyebrow">No. {{ post.id }}</p>
    <h1 class="detail__title">{{ post.title }}</h1>

    <div class="detail__byline">
      <RouterLink
        v-if="author"
        :to="{ name: 'author-posts', params: { userId: author.id } }"
        class="detail__author"
      >
        {{ author.name }}
      </RouterLink>
      <span v-else class="detail__author">Penulis #{{ post.userId }}</span>
    </div>

    <p class="detail__body">{{ post.body }}</p>

    <div class="detail__actions">
      <RouterLink :to="{ name: 'post-edit', params: { id: post.id } }" class="btn btn-outline">
        Edit tulisan
      </RouterLink>
      <button class="btn btn-danger" :disabled="deleting" @click="handleDeletePost">
        {{ deleting ? 'Menghapus…' : 'Hapus tulisan' }}
      </button>
    </div>

    <section class="detail__comments">
      <h2 class="detail__comments-title">Komentar ({{ comments.length }})</h2>
      <CommentForm @submit="handleAddComment" />
      <LoadingSpinner v-if="commentStore.loading" label="Memuat komentar…" />
      <CommentList v-else :comments="comments" @delete="handleDeleteComment" />
    </section>
  </article>

  <LoadingSpinner v-else-if="postStore.loading" label="Memuat tulisan…" />

  <p v-else class="state-message container">Tulisan tidak ditemukan.</p>
</template>

<style scoped>
.detail {
  padding: 32px 24px 60px;
  max-width: 720px;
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

.detail__title {
  font-family: var(--font-display);
  font-size: clamp(28px, 4vw, 38px);
  font-weight: 600;
  line-height: 1.25;
  margin: 6px 0 14px;
}

.detail__byline {
  margin-bottom: 22px;
}

.detail__author {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--accent);
  border-bottom: 1px solid transparent;
}

.detail__author:hover {
  border-bottom-color: var(--accent);
}

.detail__body {
  font-size: 17px;
  line-height: 1.8;
  color: var(--ink-soft);
  white-space: pre-wrap;
  margin-bottom: 30px;
}

.detail__actions {
  display: flex;
  gap: 12px;
  padding-bottom: 32px;
  border-bottom: 1px solid var(--rule);
  margin-bottom: 32px;
}

.detail__comments-title {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 18px;
}
</style>
