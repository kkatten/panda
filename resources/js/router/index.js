import { createRouter, createWebHistory } from 'vue-router';
import CatalogPage from '../pages/CatalogPage.vue';
import HomePage from '../pages/HomePage.vue';
import ContactsPage from '../pages/ContactsPage.vue';
import CartPage from '../pages/CartPage.vue';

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
    {
        path: '/cart',
        name: 'cart',
        component: CartPage,
    },
];

const router = createRouter({
    history: createWebHistory('/'),
    routes,
});

export default router;
