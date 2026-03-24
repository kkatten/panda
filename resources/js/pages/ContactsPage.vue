<template>
    <div class="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <section class="space-y-4 lg:col-span-5">
            <h1 class="text-2xl font-semibold tracking-tight text-stone-900">Контакты</h1>
            <p class="text-sm leading-relaxed text-stone-600">
                Заказ и вопросы — в рабочее время отвечаем в мессенджерах и на почте. Доставку по Томску согласуем после
                оформления.
            </p>
            <dl class="space-y-4 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
                <div>
                    <dt class="text-xs font-medium uppercase tracking-wide text-stone-500">Адрес</dt>
                    <dd class="mt-1 text-stone-800">г. Томск, ул. Киевская, 1</dd>
                </div>
                <div>
                    <dt class="text-xs font-medium uppercase tracking-wide text-stone-500">Телефон</dt>
                    <dd class="mt-1 text-stone-800">
                        <a href="tel:+73822555555" class="text-stone-900 no-underline hover:underline">555-555</a>
                    </dd>
                </div>
                <div>
                    <dt class="text-xs font-medium uppercase tracking-wide text-stone-500">Доставка</dt>
                    <dd class="mt-1 text-stone-800">По Томску — в удобный интервал, стоимость зависит от района.</dd>
                </div>
                <div>
                    <dt class="text-xs font-medium uppercase tracking-wide text-stone-500">Почта</dt>
                    <dd class="mt-1 text-stone-800">
                        <a href="mailto:zakaz@lenivaya-panda.ru" class="text-stone-900 no-underline hover:underline"
                            >zakaz@lenivaya-panda.ru</a
                        >
                    </dd>
                </div>
            </dl>
        </section>

        <section class="lg:col-span-7">
            <form class="space-y-4 rounded-xl border border-stone-200 bg-stone-50/80 p-6 shadow-sm" @submit.prevent>
                <h2 class="text-base font-semibold text-stone-900">Написать нам</h2>
                <p class="text-xs text-stone-500">
                    Оставьте сообщение — перезвоним или ответим на почте в течение дня.
                </p>
                <div class="space-y-1.5">
                    <label class="block text-xs font-medium text-stone-600" for="c-name">Имя</label>
                    <input
                        id="c-name"
                        type="text"
                        autocomplete="name"
                        class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 shadow-sm outline-none ring-stone-400/40 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2"
                        placeholder="Как к вам обращаться"
                    />
                </div>
                <div class="space-y-1.5">
                    <label class="block text-xs font-medium text-stone-600" for="c-email">Email</label>
                    <input
                        id="c-email"
                        type="email"
                        autocomplete="email"
                        class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 shadow-sm outline-none ring-stone-400/40 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2"
                        placeholder="Ваш email"
                    />
                </div>
                <div class="space-y-1.5">
                    <label class="block text-xs font-medium text-stone-600" for="c-msg">Сообщение</label>
                    <textarea
                        id="c-msg"
                        rows="4"
                        class="w-full resize-y rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 shadow-sm outline-none ring-stone-400/40 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2"
                        placeholder="Что хотите заказать, на какую дату и как с вами связаться"
                    />
                </div>
                <button
                    type="submit"
                    class="w-full rounded-lg bg-stone-800 px-4 py-2.5 text-sm font-medium text-stone-50 shadow-sm transition hover:bg-stone-700 sm:w-auto"
                >
                    Отправить
                </button>
            </form>
        </section>
    </div>
</template>
