<template>
    <section class="py-16 text-white relative overflow-hidden" id="skill">
        <div class="max-w-screen-xl mx-auto px-6 text-center">
            <Title text="My Skills" />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

            <div
                v-for="(skill, index) in skills"
                :key="index"
                class="flex flex-col items-center justify-center skill-item"
                :ref="(el) => (skillItems[index] = el)"
            >
                <div class="relative w-36 h-36">
                    <svg viewBox="0 0 100 100" class="w-full h-full transform -rotate-90">

                        <circle cx="50" cy="50" r="40"
                                stroke="rgba(255,255,255,0.2)"
                                stroke-width="8" fill="none" />

                        <circle cx="50" cy="50" r="40" 
                                stroke-width="8"
                                fill="none"
                                stroke-linecap="round"
                                stroke-dasharray="251.2"
                                stroke-dashoffset="251.2"
                                :stroke="'url(#gradient-' + index + ')'"
                                :ref="(el) => (skillsCircles[index] = el)"
                        />

                        <defs>
                            <linearGradient :id="'gradient-' + index" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stop-color="#ffe600" />
                                <stop offset="100%" stop-color="#17bbab" />
                            </linearGradient>
                        </defs>
                    </svg>

                    <span class="absolute inset-0 flex items-center justify-center text-2xl font-bold">
                        {{ skill.percentage }}%
                    </span>
                </div>

                <h3 class="text-xl font-bold mt-4">{{ skill.name }}</h3>
            </div>

        </div>
    </section>
</template>

<script setup>
import Title from '@components/reusable/Title.vue';
import { ref, onMounted, nextTick } from 'vue';
import gsap from 'gsap';

const skills = ref([
    { name: 'Vue.js', percentage: 90 },
    { name: 'React.js', percentage: 85 },
    { name: 'JavaScript', percentage: 95 },
    { name: 'Tailwind CSS', percentage: 80 },
    { name: 'Node.js', percentage: 70 },
    { name: 'PHP', percentage: 80 },
]);

const skillsCircles = ref([]);
const skillItems = ref([]);

const observerCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {

            const index = skillItems.value.indexOf(entry.target);
            const circle = skillsCircles.value[index];

            gsap.to(circle, {
                strokeDashoffset: (1 - skills.value[index].percentage / 100) * 251.2,
                duration: 2,
                ease: 'power3.out'
            });

            observer.unobserve(entry.target);
        }
    });
};

onMounted(async () => {
    await nextTick();

    const observer = new IntersectionObserver(observerCallback, {
        root: null,
        threshold: 0.3
    });

    skillItems.value.forEach(item => {
        if (item) observer.observe(item);
    });
});
</script>

