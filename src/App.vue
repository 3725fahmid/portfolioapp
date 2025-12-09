<template>
   <ThreeBackground/>
   <NavBars />
   <HeroSection />
   <Services />
   <Skills />
   <About />
   <Projects />
   <Contact />
   <Footer />
   <ToTop  />
</template>

<style scoped>
</style>

<script setup>

import { defineAsyncComponent } from 'vue';
// const ThreeBackground = defineAsyncComponent(()=>import('@components/ThreeBackground.vue'));
const NavBars = defineAsyncComponent(()=>import('@components/Navbar.vue'));
const HeroSection = defineAsyncComponent(()=>import('@components/HeroSection/HeroSection.vue'));
const ThreeBackground = defineAsyncComponent(()=>import('@components/extra/test.vue'));
const Services = defineAsyncComponent(()=>import('@components/Services.vue'));
const Skills = defineAsyncComponent(()=>import('@components/Skills.vue'));
const About = defineAsyncComponent(()=>import('@components/About/About.vue'));
const Projects = defineAsyncComponent(()=>import('@components/Projects/projects.vue'));
const Contact = defineAsyncComponent(()=>import('@components/Contact.vue'));
const Footer = defineAsyncComponent(()=>import('@components/Footer.vue'));
const ToTop = defineAsyncComponent(()=>import('@components/ToTop.vue'));

// const NavBars = defineAsyncComponent(()=>import('@components/NavBar2.vue'));

</script>

