import { createRouter, createWebHistory } from 'vue-router';
import CatalogPage from '../pages/CatalogPage.vue';
import HomePage from '../pages/HomePage.vue';
import ContactsPage from '../pages/ContactsPage.vue';

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomePage,
    },
    {
        path: '/catalog',
        name: 'catalog',
        component: CatalogPage,
    },
    {
        path: '/contacts',
        name: 'contacts',
        component: ContactsPage,
    },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL ?? '/'),
    routes,
});

export default router;
