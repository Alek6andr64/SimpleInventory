import { createRouter, createWebHistory } from 'vue-router';
import ProductsView from './views/ProductsView.vue';
import AboutView from './views/AboutView.vue';
import LogsView from './views/LogsView.vue';
import SettingsView from './views/SettingsView.vue';

const routes = [
  { path: '/', redirect: '/products' },
  { path: '/products', component: ProductsView },
  { path: '/about',    component: AboutView },
  { path: '/logs',    component: LogsView },
  { path: '/settings', component: SettingsView },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});