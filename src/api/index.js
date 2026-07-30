import axios from 'axios'

// Central axios instance — base config for the whole app.
// JSONPlaceholder is a free fake REST API: GET returns real data,
// POST/PUT/DELETE return a valid response but don't persist server-side.
// We use the response as confirmation, then reconcile local (Pinia) state.
const http = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

export const postsApi = {
  getAll() {
    return http.get('/posts')
  },
  getById(id) {
    return http.get(`/posts/${id}`)
  },
  getByUser(userId) {
    return http.get('/posts', { params: { userId } })
  },
  create(payload) {
    return http.post('/posts', payload)
  },
  update(id, payload) {
    return http.put(`/posts/${id}`, payload)
  },
  remove(id) {
    return http.delete(`/posts/${id}`)
  },
}

export const commentsApi = {
  getByPost(postId) {
    return http.get(`/posts/${postId}/comments`)
  },
  create(postId, payload) {
    return http.post('/comments', { postId, ...payload })
  },
  remove(id) {
    return http.delete(`/comments/${id}`)
  },
}

export const usersApi = {
  getAll() {
    return http.get('/users')
  },
  getById(id) {
    return http.get(`/users/${id}`)
  },
}

export default http
