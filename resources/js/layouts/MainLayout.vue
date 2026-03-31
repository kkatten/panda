<template>
    <div class="min-h-screen flex flex-col bg-stone-100 text-stone-800 antialiased">
        <header class="shrink-0 border-b border-stone-200/90 bg-stone-50/90 backdrop-blur-sm">
            <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                <RouterLink
                    :to="{ name: 'home' }"
                    class="text-base font-semibold tracking-tight text-stone-900 no-underline transition hover:text-stone-700"
                >
                    {{ brand }}
                </RouterLink>
                <nav class="flex flex-wrap gap-1 sm:gap-4">
                    <RouterLink
                        :to="{ name: 'home' }"
                        class="rounded-md px-2.5 py-1.5 text-sm text-stone-600 no-underline transition hover:bg-stone-200/60 hover:text-stone-900"
                        active-class="bg-stone-200/70 font-medium text-stone-900"
                    >
                        Главная
                    </RouterLink>
                    <RouterLink
                        :to="{ name: 'catalog' }"
                        class="rounded-md px-2.5 py-1.5 text-sm text-stone-600 no-underline transition hover:bg-stone-200/60 hover:text-stone-900"
                        active-class="bg-stone-200/70 font-medium text-stone-900"
                    >
                        Каталог
                    </RouterLink>
                    <RouterLink
                        :to="{ name: 'contacts' }"
                        class="rounded-md px-2.5 py-1.5 text-sm text-stone-600 no-underline transition hover:bg-stone-200/60 hover:text-stone-900"
                        active-class="bg-stone-200/70 font-medium text-stone-900"
                    >
                        Контакты
                    </RouterLink>
                    <RouterLink
                        :to="{ name: 'cart' }"
                        class="rounded-md px-2.5 py-1.5 text-sm text-stone-600 no-underline transition hover:bg-stone-200/60 hover:text-stone-900"
                        active-class="bg-stone-200/70 font-medium text-stone-900"
                    >
                        Корзина ({{ cart.totalCount.value }})
                    </RouterLink>
                </nav>
            </div>
        </header>

        <main class="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-10">
            <slot />
        </main>

        <footer class="shrink-0 border-t border-stone-200 bg-stone-50 px-4 py-5 text-center text-sm text-stone-500">
            {{ footerNote }}
        </footer>
    </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import { useCartStore } from '../stores/cartStore';

const cart = useCartStore();

defineProps({
    brand: {
        type: String,
        default: 'Ленивая панда',
    },
    footerNote: {
        type: String,
        default: 'Ленивая панда · десерты с доставкой по Томску',
    },
});
</script>
