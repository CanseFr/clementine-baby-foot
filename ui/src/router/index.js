import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import TournamentView from '../views/TournamentView.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/tournament',
    name: 'tournament',
    component: TournamentView,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
