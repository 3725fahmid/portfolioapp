<template>
    <figure class="relative w-[250px] h-[250px] lg:w-[450px] lg:h-[450px] md:w-[400px] md:h-[400px] flex justify-center
     items-center rounded-full mt-20 lg:mt-0" ref="imageContainer">
        <div class="absolute w-full h-full rounded-2xl bg-[var(--primary-color)] blur-2xl scale-[0.95] z-[-10]"
            ref="glowBackground">
        </div>
        <img src="/profileImage.jpg" alt="Hero image"
            class="rounded w-full h-full object-cover relative z-20 border border-[var(--primary-color)]"
            ref="heroImage">
    </figure>
</template>
<script setup>
import gsap from 'gsap';
import { ref, onMounted } from 'vue';


const imageContainer = ref(null);
const glowBackground = ref(null);
const heroImage = ref(null);

onMounted(() => { 
    gsap.fromTo(
        imageContainer.value,
        { opacity: 0, scale: 0.8, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 2, ease: 'power2.out', delay: 1 },
    );

    gsap.to(heroImage.value,
        {
            boxShadow: '0 0 20px 10px #17bbab', repeat: -1, yoyo: true, duration: 2, delay: 4,
            onRepeat: () => {
                gsap.to(heroImage.value, { boxShadow: '0 0 20px 10px #ffe600', repeat: 1, yoyo: true, duration: 1 })
            }
        }
    )

    

    // Hover IN effect
    heroImage.value.addEventListener("mouseenter", () => {
        gsap.to(heroImage.value, {
            scale: 1.08,
            y: -10,
            boxShadow: "0 0 30px 15px #00fff7",
            duration: 0.7,
            ease: "power2.out"
        });
    });
    
    // Hover OUT effect
    heroImage.value.addEventListener("mouseleave", () => {
        gsap.to(heroImage.value, {
            scale: 1,
            y: 0,
            boxShadow: "0 0 20px 10px #17bbab",
            duration: 0.7,
            ease: "power2.out"
        });
    });
});



</script>
