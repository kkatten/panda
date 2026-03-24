<template>
    <div class="space-y-10">
        <section
            class="rounded-2xl border border-stone-200/90 bg-stone-50 px-6 py-10 shadow-sm sm:px-10 sm:py-12"
        >
            <p class="text-xs font-medium uppercase tracking-widest text-stone-500">
                Доставка десертов в Томске
            </p>
            <h1 class="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
                Сладости без суеты — как любит панда
            </h1>
            <p class="mt-4 max-w-lg text-base leading-relaxed text-stone-600">
                Бенто-торты, трайфлы и порционные лакомства: готовим аккуратно, упаковываем бережно и привозим в удобное
                время. Выбирайте в каталоге или напишите — подскажем по составу и срокам.
            </p>
            <RouterLink
                :to="{ name: 'catalog' }"
                class="mt-8 inline-flex rounded-lg bg-stone-800 px-4 py-2.5 text-sm font-medium text-stone-50 no-underline shadow-sm transition hover:bg-stone-700"
            >
                Перейти в каталог
            </RouterLink>
        </section>

        <section class="space-y-4">
            <h2 class="text-lg font-semibold text-stone-900">С чего начать</h2>
            <p class="max-w-2xl text-sm leading-relaxed text-stone-600">
                Торты на дату, наборы к чаю и десерты «на укус» — соберите заказ из того, что нравится именно вам.
            </p>
            <ul class="grid gap-4 sm:grid-cols-3">
                <li
                    v-for="item in teaser"
                    :key="item.title"
                    class="rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
                >
                    <div class="mb-3 h-24 rounded-lg bg-stone-200/70" aria-hidden="true" />
                    <h3 class="font-medium text-stone-900">{{ item.title }}</h3>
                    <p class="mt-1 text-sm text-stone-600">{{ item.blurb }}</p>
                </li>
            </ul>
        </section>
    </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';

const teaser = [
    {
        title: 'Торты и бенто',
        blurb: 'Компактные бенто и классика — на праздник или просто потому что хочется.',
    },
    {
        title: 'Трайфлы и стаканчики',
        blurb: 'Слоёные десерты в порции: удобно делиться или не делиться.',
    },
    {
        title: 'Сезонные вкусы',
        blurb: 'Ягоды, цитрус, карамель — что сейчас лучше всего заходит в кондитерской.',
    },
];
</script>
