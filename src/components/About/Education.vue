<template>
    <div>
        <h3 class="text-2xl font-bold mb-4">Education</h3>
        <ul class="space-y-4">
            <li v-for="(item, index) in educations" :key="index" class="text-lg relative">
                <div
                    class="bg-ocean bg-opacity-20 backdrop-blur-md rounded-lg shadow-2xl p-8 hover:scale-105 transform
                            transition-all duration-300 border-2 border-transparent hover:border-[var(--primary-color)]">

                    <h3 class="text-xl font-bold text-[var(--primary-color)] relative z-10">{{ item.degree }} - {{ item.institution }}</h3>
                    <span class="block text-sm text-white">{{ item.year }}</span>
                </div>
            </li>
        </ul>
    </div>
</template>
<script setup>
import { ref } from 'vue';


const educations = ref([
    { degree: 'Bachelor in Computer Science', institution: 'university of Tech', year: '2018' },
    { degree: 'Master in Computer Science', institution: 'university of Tech', year: '2021' },
])

</script>
