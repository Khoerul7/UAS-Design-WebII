<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePostStore } from '@/stores/postStore'
import PostForm from '@/components/PostForm.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const props = defineProps({
  id: {
    type: [String, Number],
    default: null,
  },
})

const router = useRouter()
const store = usePostStore()
const submitting = ref(false)

const isEditing = computed(() => props.id !== null && props.id !== undefined)
const existingPost = computed(() => (isEditing.value ? store.postById(props.id) : null))

const initialValues = computed(() =>
  existingPost.value
    ? {
        title: existingPost.value.title,
        body: existingPost.value.body,
        userId: existingPost.value.userId,
      }
    : { title: '', body: '', userId: 1 },
)

onMounted(() => {
  if (isEditing.value && !store.posts.length) store.fetchPosts()
})

async function handleSubmit(payload) {
  submitting.value = true
  try {
    if (isEditing.value) {
      await store.updatePost(props.id, payload)
      router.push({ name: 'post-detail', params: { id: props.id } })
    } else {
      const created = await store.createPost(payload)
      router.push({ name: 'post-detail', params: { id: created.id } })
    }
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="container form-view">
    <RouterLink to="/" class="back-link">← Kembali ke beranda</RouterLink>
    <p class="eyebrow">{{ isEditing ? 'Ubah tulisan' : 'Tulisan baru' }}</p>
    <h1 class="form-view__title">
      {{ isEditing ? 'Sunting tulisan' : 'Tulis sesuatu yang baru' }}
    </h1>

    <LoadingSpinner v-if="isEditing && store.loading && !existingPost" label="Memuat data…" />

    <p v-else-if="isEditing && !existingPost" class="state-message">Tulisan tidak ditemukan.</p>

    <PostForm
      v-else
      :initial-values="initialValues"
      :submitting="submitting"
      :submit-label="isEditing ? 'Simpan perubahan' : 'Terbitkan'"
      @submit="handleSubmit"
    />
  </section>
</template>

<style scoped>
.form-view {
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

.form-view__title {
  font-family: var(--font-display);
  font-size: clamp(26px, 4vw, 34px);
  font-weight: 600;
  margin: 6px 0 24px;
}
</style>
