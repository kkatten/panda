import { computed, ref, watch } from 'vue';

const STORAGE_KEY = 'lazy-panda-cart';

const items = ref(loadInitial());

function loadInitial() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

watch(
    items,
    (value) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    },
    { deep: true }
);

function addItem(dessert) {
    const existing = items.value.find((i) => i.id === dessert.id);
    if (existing) {
        existing.qty += 1;
        return;
    }

    items.value.push({
        id: dessert.id,
        name: dessert.name,
        price: Number(dessert.price),
        qty: 1,
    });
}

function removeItem(id) {
    items.value = items.value.filter((i) => i.id !== id);
}

function setQty(id, qty) {
    const item = items.value.find((i) => i.id === id);
    if (!item) return;

    const next = Number(qty);
    if (next <= 0) {
        removeItem(id);
        return;
    }

    item.qty = next;
}

function clearCart() {
    items.value = [];
}

const totalCount = computed(() => items.value.reduce((sum, i) => sum + i.qty, 0));
const totalPrice = computed(() => items.value.reduce((sum, i) => sum + i.price * i.qty, 0));

export function useCartStore() {
    return {
        items,
        addItem,
        removeItem,
        setQty,
        clearCart,
        totalCount,
        totalPrice,
    };
}