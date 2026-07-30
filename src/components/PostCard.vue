<script setup>
import { computed } from 'vue'
import { useCommentStore } from '@/stores/commentStore'

// props: PostCard is a pure presentational component driven by parent data
const props = defineProps({
  post: {
    type: Object,
    required: true,
  },
  authorName: {
    type: String,
    default: '',
  },
})

// A short, deterministic "postmark" rotation per card so the grid doesn't
// look mechanically uniform — derived from the post id, not random per render.
const stampRotation = computed(() => {
  const seed = Number(props.post.id) % 7
  return `${seed - 3}deg`
})

const excerpt = computed(() => {
  const text = props.post.body || ''
  return text.length > 120 ? text.slice(0, 120).trim() + '…' : text
})
</script>

<template>
  <RouterLink :to="{ name: 'post-detail', params: { id: post.id } }" class="card">
    <div class="card__stamp" :style="{ transform: `rotate(${stampRotation})` }">
      No. {{ post.id }}
    </div>
    <h3 class="card__title">{{ post.title }}</h3>
    <p class="card__excerpt">{{ excerpt }}</p>
    <div class="card__meta">
      <span v-if="authorName" class="card__author">{{ authorName }}</span>
      <span v-else class="card__author">Penulis #{{ post.userId }}</span>
    </div>
  </RouterLink>
</template>

<style scoped>
.card {
  position: relative;
  display: block;
  background: var(--paper-card);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  padding: 22px 22px 18px;
  box-shadow: var(--shadow-card);
  transition: box-shadow 0.15s ease, transform 0.15s ease, border-color 0.15s ease;
}

.card:hover {
  box-shadow: var(--shadow-lift);
  transform: translateY(-2px);
  border-color: var(--rule-strong);
}

.card__stamp {
  position: absolute;
  top: -10px;
  right: 16px;
  background: var(--paper);
  border: 1.5px solid var(--accent-2);
  color: var(--accent-2);
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.05em;
  padding: 2px 8px;
  border-radius: 999px;
}

.card__title {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: 8px;
  padding-right: 40px;
}

.card__excerpt {
  color: var(--ink-soft);
  font-size: 14.5px;
  line-height: 1.6;
  margin-bottom: 14px;
}

.card__meta {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--ink-faint);
  border-top: 1px dashed var(--rule);
  padding-top: 10px;
}
</style>
