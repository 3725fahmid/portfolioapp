<template>
    <button
        v-if="showButton"
        @click="scrollToTop"
        class="fixed bottom-8 right-8 w-12 h-12 rounded-full cursor-pointer
               bg-gradient-to-r from-[var(--secondary-color)] to-[var(--primary-color)]
               text-white shadow-lg flex items-center justify-center
               hover:opacity-90 transition"
    >
        <font-awesome-icon :icon="['fas', 'angle-up']" class="text-lg" />
    </button>
</template>




<script setup>
import { ref,onMounted,onUnmounted } from 'vue';

const showButton = ref(false);

const scrollToTop = () => {
    window.scrollTo({
        top:0,
        behavior: 'smooth'
    });
};

const checkScrollPosition =()=> {
    showButton.value = window.scrollY > 300;
};

onMounted(() => {
    window.addEventListener('scroll', checkScrollPosition);
});

onUnmounted(() => {
    window.addEventListener('scroll', checkScrollPosition);
});


</script>
