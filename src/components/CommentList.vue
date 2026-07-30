<script setup>
defineProps({
  comments: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['delete'])
</script>

<template>
  <ul v-if="comments.length" class="comments">
    <li v-for="comment in comments" :key="comment.id" class="comment">
      <div class="comment__head">
        <span class="comment__name">{{ comment.name }}</span>
        <span class="comment__email">{{ comment.email }}</span>
      </div>
      <p class="comment__body">{{ comment.body }}</p>
      <button class="comment__delete" @click="$emit('delete', comment.id)">Hapus</button>
    </li>
  </ul>
  <p v-else class="state-message">Belum ada komentar. Jadilah yang pertama menanggapi.</p>
</template>

<style scoped>
.comments {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.comment {
  position: relative;
  border-left: 2px solid var(--accent-2);
  background: var(--paper-card);
  padding: 14px 40px 14px 16px;
  border-radius: 0 var(--radius) var(--radius) 0;
}

.comment__head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 6px;
  flex-wrap: wrap;
}

.comment__name {
  font-weight: 600;
  font-size: 14px;
}

.comment__email {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--ink-faint);
}

.comment__body {
  font-size: 14px;
  color: var(--ink-soft);
  line-height: 1.55;
}

.comment__delete {
  position: absolute;
  top: 12px;
  right: 12px;
  background: none;
  border: none;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-faint);
}

.comment__delete:hover {
  color: var(--danger);
}
</style>
