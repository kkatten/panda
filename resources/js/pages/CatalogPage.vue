<template>
    <div class="space-y-8">
        <header class="max-w-2xl space-y-2">
            <h1 class="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">Каталог</h1>
            <p class="text-sm leading-relaxed text-stone-600">
                Собрали хиты кондитерской: можно заказать как на сайте, так и уточнить детали по телефону или в форме на
                странице контактов.
            </p>
        </header>

        <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <li
                v-for="item in items"
                :key="item.title"
                class="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:border-stone-300 hover:shadow"
            >
                <div class="aspect-[4/3] bg-stone-200/80" aria-hidden="true" />
                <div class="space-y-2 p-4">
                    <h2 class="font-medium text-stone-900">{{ item.title }}</h2>
                    <p class="text-sm text-stone-600">{{ item.desc }}</p>
                    <p class="text-sm font-medium text-stone-800">{{ item.price }}</p>
                </div>
            </li>
        </ul>
    </div>
</template>

<script setup>
const items = [
    { title: 'Бенто «Лесная ягода»', desc: 'Бисквит, крем-чиз, свежая малина и шоколадная крошка.', price: 'от 1 200 ₽' },
    { title: 'Трайфл «Солёная карамель»', desc: 'Слоёный десерт в стакане: карамель, арахис, ванильный мусс.', price: 'от 320 ₽' },
    { title: 'Медовик мини', desc: 'Классика в небольшом формате — на двоих или на один вечер.', price: 'от 680 ₽' },
    { title: 'Набор макарун (6 шт.)', desc: 'Ассорти вкусов на неделю: фисташка, малина, ваниль.', price: 'от 890 ₽' },
    { title: 'Чизкейк «Нью-Йорк»', desc: 'Плотный сливочный слой и песочная основа.', price: 'от 150 ₽ / кусок' },
    { title: 'Эклеры (3 шт.)', desc: 'Заварное тесто, крем патисьер и глазурь на выбор.', price: 'от 450 ₽' },
];
</script>
