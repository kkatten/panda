<template>
    <div class="space-y-6">
        <header class="space-y-2">
            <h1 class="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">Корзина</h1>
            <p class="text-sm text-stone-600">Проверь состав заказа и количество позиций перед оформлением.</p>
        </header>

        <p v-if="cartItems.length === 0" class="rounded-lg border border-dashed border-stone-300 bg-white p-6 text-stone-600">
            Корзина пока пустая. Добавь десерты из каталога.
        </p>

        <div v-else class="space-y-4">
            <article
                v-for="item in cartItems"
                :key="item.id"
                class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
            >
                <div class="min-w-56 space-y-1">
                    <h2 class="font-medium text-stone-900">{{ item.name }}</h2>
                    <p class="text-sm text-stone-600">{{ formatPrice(item.price) }} ₽ / шт.</p>
                </div>

                <div class="flex items-center gap-2">
                    <button
                        type="button"
                        class="rounded-md border border-stone-300 px-3 py-1 text-sm hover:bg-stone-100"
                        @click="cart.setQty(item.id, item.qty - 1)"
                    >
                        -
                    </button>
                    <span class="min-w-8 text-center text-sm font-medium">{{ item.qty }}</span>
                    <button
                        type="button"
                        class="rounded-md border border-stone-300 px-3 py-1 text-sm hover:bg-stone-100"
                        @click="cart.setQty(item.id, item.qty + 1)"
                    >
                        +
                    </button>
                    <button
                        type="button"
                        class="ml-2 rounded-md border border-red-200 px-3 py-1 text-sm text-red-600 hover:bg-red-50"
                        @click="cart.removeItem(item.id)"
                    >
                        Удалить
                    </button>
                </div>

                <p class="text-sm font-medium text-stone-800">
                    {{ formatPrice(item.price * item.qty) }} ₽
                </p>
            </article>

            <section class="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
                <div class="flex items-center justify-between text-sm text-stone-600">
                    <span>Товаров в корзине:</span>
                    <span>{{ cart.totalCount.value }}</span>
                </div>
                <div class="mt-2 flex items-center justify-between text-lg font-semibold text-stone-900">
                    <span>Итого:</span>
                    <span>{{ formatPrice(cart.totalPrice.value) }} ₽</span>
                </div>
                <button
                    type="button"
                    class="mt-4 rounded-md bg-stone-900 px-4 py-2 text-sm text-white transition hover:bg-stone-700"
                    @click="placeOrder"
                >
                    Оформить заказ
                </button>
            </section>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useCartStore } from '../stores/cartStore';

const cart = useCartStore();
const cartItems = computed(() => cart.items.value);

const formatPrice = (value) => Number(value).toLocaleString('ru-RU');

function placeOrder() {
    alert('Оформление заказа в работе');
}
</script>
