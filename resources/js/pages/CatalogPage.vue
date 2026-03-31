<template>
    <div class="space-y-8">
        <header class="max-w-2xl space-y-2">
            <h1 class="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">Каталог</h1>
            <p class="text-sm leading-relaxed text-stone-600">
                Собрали хиты кондитерской: можно заказать как на сайте, так и уточнить детали по телефону или в форме на
                странице контактов.
            </p>
        </header>

        <p v-if="loading" class="text-sm text-stone-500">Загружаем десерты...</p>
        <p v-else-if="error" class="text-sm text-red-600">{{ error }}</p>

        <ul v-else class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <li
                v-for="item in items"
                :key="item.id"
                class="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:border-stone-300 hover:shadow"
            >
                <div class="aspect-[4/3] bg-stone-200/80" aria-hidden="true" />
                <div class="space-y-2 p-4">
                    <h2 class="font-medium text-stone-900">{{ item.name }}</h2>
                    <p class="text-sm text-stone-600">{{ item.description || 'Описание скоро добавим' }}</p>
                    <p class="text-sm font-medium text-stone-800">от {{ formatPrice(item.price) }} ₽</p>
                    <button
                        type="button"
                        class="mt-2 rounded-md bg-stone-900 px-3 py-1.5 text-sm text-white transition hover:bg-stone-700"
                        @click="addToCart(item)"
                    >
                        В корзину
                    </button>
                </div>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useCartStore } from '../stores/cartStore';

const cart = useCartStore();
const items = ref([]);
const loading = ref(true);
const error = ref('');

const formatPrice = (value) => Number(value).toLocaleString('ru-RU');

function addToCart(item) {
    cart.addItem(item);
}
onMounted(async () => {
    try {
        const res = await fetch('/api/desserts');
        if (!res.ok) throw new Error('Не удалось загрузить каталог');
        const json = await res.json();
        items.value = json.data ?? [];
    } catch (e) {
        error.value = e.message || 'Ошибка загрузки';
    } finally {
        loading.value = false;
    }
});
</script>