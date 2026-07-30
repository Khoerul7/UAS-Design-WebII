<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  initialValues: {
    type: Object,
    default: () => ({ title: '', body: '', userId: 1 }),
  },
  submitLabel: {
    type: String,
    default: 'Simpan',
  },
  submitting: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['submit'])

const form = reactive({ ...props.initialValues })
const errors = reactive({ title: '', body: '' })

// Keep the form in sync if the parent later resolves the post to edit
// (e.g. fetched asynchronously after this component mounts).
watch(
  () => props.initialValues,
  (values) => Object.assign(form, values),
)

function validate() {
  errors.title = form.title.trim().length >= 4 ? '' : 'Judul minimal 4 karakter.'
  errors.body = form.body.trim().length >= 10 ? '' : 'Isi tulisan minimal 10 karakter.'
  return !errors.title && !errors.body
}

function handleSubmit() {
  if (!validate()) return
  emit('submit', { ...form })
}
</script>

<template>
  <form class="post-form" @submit.prevent="handleSubmit">
    <div class="field">
      <label for="p-title">Judul</label>
      <input id="p-title" v-model="form.title" type="text" placeholder="Judul tulisan" />
      <span v-if="errors.title" class="field-error">{{ errors.title }}</span>
    </div>

    <div class="field">
      <label for="p-body">Isi tulisan</label>
      <textarea
        id="p-body"
        v-model="form.body"
        rows="8"
        placeholder="Tulis isi post di sini…"
      ></textarea>
      <span v-if="errors.body" class="field-error">{{ errors.body }}</span>
    </div>

    <div class="field field--narrow">
      <label for="p-user">ID Penulis</label>
      <input id="p-user" v-model.number="form.userId" type="number" min="1" max="10" />
    </div>

    <div class="post-form__actions">
      <button type="submit" class="btn" :disabled="submitting">
        {{ submitting ? 'Menyimpan…' : submitLabel }}
      </button>
      <RouterLink to="/" class="btn btn-outline">Batal</RouterLink>
    </div>
  </form>
</template>

<style scoped>
.post-form {
  max-width: 620px;
}

.field--narrow input {
  max-width: 120px;
}

.post-form__actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}
</style>
