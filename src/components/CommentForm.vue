<script setup>
import { reactive, ref } from 'vue'

const emit = defineEmits(['submit'])

const form = reactive({
  name: '',
  email: '',
  body: '',
})

const errors = reactive({ name: '', email: '', body: '' })
const submitting = ref(false)

function validate() {
  errors.name = form.name.trim() ? '' : 'Nama wajib diisi.'
  errors.email = /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Email tidak valid.'
  errors.body = form.body.trim().length >= 5 ? '' : 'Komentar minimal 5 karakter.'
  return !errors.name && !errors.email && !errors.body
}

async function handleSubmit() {
  if (!validate()) return
  submitting.value = true
  try {
    await emit('submit', { ...form })
    form.name = ''
    form.email = ''
    form.body = ''
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="comment-form" @submit.prevent="handleSubmit">
    <div class="comment-form__row">
      <div class="field">
        <label for="c-name">Nama</label>
        <input id="c-name" v-model="form.name" type="text" placeholder="Nama kamu" />
        <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
      </div>
      <div class="field">
        <label for="c-email">Email</label>
        <input id="c-email" v-model="form.email" type="email" placeholder="kamu@email.com" />
        <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
      </div>
    </div>
    <div class="field">
      <label for="c-body">Komentar</label>
      <textarea
        id="c-body"
        v-model="form.body"
        rows="3"
        placeholder="Tulis tanggapan kamu…"
      ></textarea>
      <span v-if="errors.body" class="field-error">{{ errors.body }}</span>
    </div>
    <button type="submit" class="btn" :disabled="submitting">
      {{ submitting ? 'Mengirim…' : 'Kirim komentar' }}
    </button>
  </form>
</template>

<style scoped>
.comment-form {
  background: var(--paper-card);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  padding: 20px;
  margin-bottom: 28px;
}

.comment-form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

@media (max-width: 560px) {
  .comment-form__row {
    grid-template-columns: 1fr;
  }
}
</style>
