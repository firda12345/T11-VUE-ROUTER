import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BukuListView from '../views/BukuListView.vue'
import BukuDetailView from '../views/BukuDetailView.vue'
import TentangView from '../views/TentangView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'beranda', component: HomeView },
    { path: '/buku', name: 'daftar-buku', component: BukuListView },
    { path: '/buku/:id', name: 'detail-buku', component: BukuDetailView },
    { path: '/tentang', name: 'tentang', component: TentangView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
  ]
})

export default router