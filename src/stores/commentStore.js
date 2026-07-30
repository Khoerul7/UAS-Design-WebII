import { defineStore } from 'pinia'
import { commentsApi } from '@/api'

export const useCommentStore = defineStore('comment', {
  state: () => ({
    // comments grouped by postId so switching posts doesn't refetch needlessly
    byPost: {},
    loading: false,
    error: null,
    nextLocalId: 9000,
  }),

  getters: {
    commentsForPost: (state) => (postId) => state.byPost[postId] || [],
  },

  actions: {
    async fetchForPost(postId) {
      this.loading = true
      this.error = null
      try {
        const { data } = await commentsApi.getByPost(postId)
        this.byPost[postId] = data
      } catch (err) {
        this.error = 'Gagal memuat komentar.'
        console.error(err)
      } finally {
        this.loading = false
      }
    },

    async addComment(postId, { name, email, body }) {
      const { data } = await commentsApi.create(postId, { name, email, body })
      const newComment = { ...data, id: this.nextLocalId++ }
      if (!this.byPost[postId]) this.byPost[postId] = []
      this.byPost[postId].unshift(newComment)
      return newComment
    },

    async removeComment(postId, commentId) {
      await commentsApi.remove(commentId)
      this.byPost[postId] = (this.byPost[postId] || []).filter(
        (c) => String(c.id) !== String(commentId),
      )
    },
  },
})
