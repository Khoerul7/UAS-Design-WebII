# Meja Tulis — Blog CMS (UAS Vue 3)

Blog CRUD sederhana yang mengonsumsi [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)
untuk data post, comment, dan user.

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Build production:

```bash
npm run build
```

## Struktur proyek

```
src/
  api/            axios instance + fungsi request (postsApi, commentsApi, usersApi)
  stores/         Pinia store (postStore, commentStore) — state, getters, actions
  router/         Vue Router — routing statis & dinamis
  components/     komponen presentational (NavBar, PostCard, PostForm, CommentForm, dst)
  views/          halaman yang dipetakan ke route
  assets/         design tokens (base.css) & utility class (main.css)
```

## Routing

| Path             | Halaman                                  |
|------------------|-------------------------------------------|
| `/`              | Daftar semua post (dengan search)         |
| `/post/:id`      | Detail post + komentar                    |
| `/create`        | Form buat post baru                       |
| `/edit/:id`      | Form edit post (component sama, mode beda)|
| `/author/:userId`| Daftar post milik satu penulis            |

## Catatan tentang API

JSONPlaceholder adalah fake REST API: `GET` mengembalikan data asli, tapi
`POST` / `PUT` / `DELETE` hanya mengembalikan response sukses tanpa benar-benar
menyimpan perubahan di server. Untuk mensimulasikan CRUD yang terasa nyata,
aplikasi ini tetap memanggil endpoint tersebut (jadi request/response HTTP-nya
valid dan bisa dicek di Network tab), lalu merekonsiliasi hasilnya ke state
lokal di Pinia sehingga UI langsung ter-update.

## Konsep Vue 3 yang dipakai

- **Lifecycle hooks** — `onMounted()` untuk fetch data di setiap view
- **Reactivity** — `ref`, `reactive`, `computed`, `watch`
- **Props & Emits** — komponen presentational (PostCard, CommentList, dll)
- **Directive** — `v-for`, `v-if`/`v-else`, `v-model`, `v-bind`, `v-on`
- **Form handling** — validasi manual pada PostForm & CommentForm
- **Component composition** — pemisahan tanggung jawab tiap komponen
- **Vue Router** — dynamic route params, lazy-loaded route components, named routes
- **Pinia** — state management terpusat untuk posts & comments
- **Web service** — axios sebagai HTTP client ke REST API eksternal
