import { defineStore } from 'pinia'
import { postsApi, usersApi } from '@/api'

export const usePostStore = defineStore('post', {
  state: () => ({
    posts: [],
    users: [],
    loading: false,
    error: null,
    searchQuery: '',
    // JSONPlaceholder only ships 100 posts / 10 users. New posts we create
    // get a fake id from the API (always 101) — we assign our own local id
    // so multiple "created" posts don't collide in the UI.
    nextLocalId: 5000,
  }),

  getters: {
    // Search filters by title, case-insensitive
    filteredPosts(state) {
      if (!state.searchQuery.trim()) return state.posts
      const q = state.searchQuery.toLowerCase()
      return state.posts.filter((p) => p.title.toLowerCase().includes(q))
    },
    postById: (state) => (id) => state.posts.find((p) => String(p.id) === String(id)),
    postsByAuthor: (state) => (userId) =>
      state.posts.filter((p) => String(p.userId) === String(userId)),
    userById: (state) => (id) => state.users.find((u) => String(u.id) === String(id)),
    totalPosts: (state) => state.posts.length,
  },

  actions: {
    async fetchPosts() {
      this.loading = true
      this.error = null
      try {
        const { data } = await postsApi.getAll()
        this.posts = data
      } catch (err) {
        this.error = 'Gagal memuat daftar tulisan. Coba muat ulang halaman.'
        console.error(err)
      } finally {
        this.loading = false
      }
    },

    async fetchUsers() {
      try {
        const { data } = await usersApi.getAll()
        this.users = data
      } catch (err) {
        console.error(err)
      }
    },

    async createPost({ title, body, userId }) {
      const { data } = await postsApi.create({ title, body, userId })
      // API always echoes id:101 — override with a local unique id
      // so the new post has a stable, distinct identity in the UI.
      const newPost = { ...data, id: this.nextLocalId++ }
      this.posts.unshift(newPost)
      return newPost
    },

    async updatePost(id, { title, body, userId }) {
      const { data } = await postsApi.update(id, { id, title, body, userId })
      const index = this.posts.findIndex((p) => String(p.id) === String(id))
      if (index !== -1) {
        this.posts[index] = { ...this.posts[index], ...data, id }
      }
      return data
    },

    async deletePost(id) {
      await postsApi.remove(id)
      this.posts = this.posts.filter((p) => String(p.id) !== String(id))
    },

    setSearchQuery(query) {
      this.searchQuery = query
    },
  },
})
