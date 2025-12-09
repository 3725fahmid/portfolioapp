<template>
    <section 
        id="contact" 
        class="min-h-screen flex items-center justify-center relative overflow-hidden px-4"
    >
        <!-- Contact Form (Gradient Glass) -->
        <div 
            class="relative z-10 
                   bg-gradient-to-br from-white/10 to-white/5
                   backdrop-blur-2xl
                   border border-white/20
                   shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]
                   rounded-2xl p-10
                   w-full md:w-1/2"
        >
            <Title text="Contact me" class="text-center mb-6" />

            <form class="space-y-8">
                <!-- Name Field -->
                <div class="relative">
                    <input 
                        type="text" 
                        name="name" 
                        id="name"
                        required
                        class="w-full px-4 py-3 bg-transparent border-b-2 border-white/30
                               focus:border-[var(--primary-color)] focus:outline-none text-white
                               placeholder-transparent"
                    >
                    <label 
                        for="name" 
                        class="absolute left-0 top-3 text-gray-300 transition-all duration-300 pointer-events-none"
                    >
                        Name
                    </label>
                </div>

                <!-- Email Field -->
                <div class="relative">
                    <input 
                        type="email" 
                        name="email" 
                        id="email"
                        required
                        class="w-full px-4 py-3 bg-transparent border-b-2 border-white/30
                               focus:border-[var(--primary-color)] focus:outline-none text-white
                               placeholder-transparent"
                    >
                    <label 
                        for="email" 
                        class="absolute left-0 top-3 text-gray-300 transition-all duration-300 pointer-events-none"
                    >
                        Email
                    </label>
                </div>

                <!-- Message Field -->
                <div class="relative">
                    <textarea 
                        name="message" 
                        id="message"
                        rows="4"
                        required
                        class="w-full px-4 py-3 bg-transparent border-b-2 border-white/30
                               focus:border-[var(--primary-color)] focus:outline-none text-white
                               placeholder-transparent"
                    ></textarea>

                    <label 
                        for="message" 
                        class="absolute left-0 top-3 text-gray-300 transition-all duration-300 pointer-events-none"
                    >
                        Message
                    </label>
                </div>

                <!-- Submit Button -->
                <Button label="Send Message"/>
            </form>
        </div>
    </section>
</template>




<script setup>
import Title from '@components/reusable/Title.vue';
import Button from '@components/reusable/Button.vue';
import { onMounted } from 'vue';
import gsap from "gsap";

onMounted(() => {
    const inputs = document.querySelectorAll("input, textarea");

    inputs.forEach((input) => {
        input.addEventListener("focus", () => {
            const label = input.nextElementSibling;
            gsap.to(label, {
                top: "-12px",
                fontSize: "12px",
                color: "#a78bfa",
                duration: 0.03,
            });
        });

        input.addEventListener("blur", () => {
            const label = input.nextElementSibling;
            if (!input.value) {
                gsap.to(label, {
                    top: "8px",
                    fontSize: "16px",
                    color: "#9ca3af",
                    duration: 0.03,
                });
            }
        });
    });
});
</script>
