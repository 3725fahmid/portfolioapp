<template>
    <section class="min-h-screen relative z-1 overflow-hidden" ref="section" id="home">
        <div class="px-16 flex justify-center">
            <article class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full py-20">
                <!-- Left column text content -->
                 <header class="flex flex-col justify-center md:text-left"> 
                        <HeroSection />
                </header>

                <!-- Left column text content -->
                 <figure 
                    class="relative flex item-center justify-center"
                 >
                    <HeroImage />
                 </figure>
            </article>
        </div>
    </section>
</template>
<script setup>

import HeroSection from '@components/HeroSection/HeroContent.vue';
import HeroImage from '@components/HeroSection/HeroImage.vue';

</script>
<style>
    
</style>