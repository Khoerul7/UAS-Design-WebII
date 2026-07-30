<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  resultCount: {
    type: Number,
    default: null,
  },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="search">
    <input
      type="text"
      class="search__input"
      placeholder="Cari judul tulisan…"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <span v-if="resultCount !== null" class="search__count">{{ resultCount }} tulisan</span>
  </div>
</template>

<style scoped>
.search {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
}

.search__input {
  flex: 1;
  border: 1px solid var(--rule-strong);
  background: var(--paper-card);
  border-radius: var(--radius);
  padding: 11px 14px;
  font-size: 14.5px;
  color: var(--ink);
}

.search__input:focus {
  border-color: var(--accent);
}

.search__count {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--ink-faint);
  white-space: nowrap;
}
</style>
