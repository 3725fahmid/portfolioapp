<template>
  <div class="relative z-30 p-5">

    <!-- Open Menu Button -->
    <button 
      ref="openButton"
      @click="toggleMenu"
      class="bg-gradient-to-r from-[var(--secondary-color)] to-[var(--primary-color)] 
             w-12 h-12 rounded-full p-2 cursor-pointer text-white flex items-center justify-center"
    >
      <font-awesome-icon :icon="['fas', 'bars']" class="text-xl" />
    </button>

    <!-- Navigation Menu -->
    <nav 
      ref="nav"
      class="fixed top-0 right-[-200vw] w-full bg-[#060b18] flex justify-center items-center
             h-screen transition-all duration-700 ease-in-out"
    >

      <!-- Close Button -->
      <button 
        ref="closeButton"
        @click="closeMenu"
        class="bg-gradient-to-r from-[var(--secondary-color)] to-[var(--primary-color)] w-12 h-12 
               rounded-full p-2 cursor-pointer text-white absolute top-5 left-5 
               opacity-0 pointer-events-none"
      >
        <font-awesome-icon :icon="['fas', 'xmark']" class="text-xl" />
      </button>

      <!-- Menu Links -->
      <ul class="list-none text-center">
        <li v-for="(item, index) in menuItems" :key="index" class="my-8">
          <a 
            ref="menuLinks"
            :href="'#' + item.toLowerCase()"
            class="text-white text-3xl font-medium opacity-0 translate-y-4 block"
            @click="closeMenu"
          >
            {{ item }}
          </a>
        </li>
      </ul>

    </nav>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";

const menuItems = ["Home", "Services", "Skills", "About", "Projects", "Contact"];

const nav = ref(null);
const openButton = ref(null);
const closeButton = ref(null);

// MUST BE ARRAY (multiple links)
const menuLinks = ref([]);

let t1;

onMounted(() => {

  t1 = gsap.timeline({ paused: true });

  // Slide Menu In
  t1.to(nav.value, {
    left: 0,
    duration: 0.5,
    ease: "power3.out",
  })

  // Fade + slide in menu links
  .to(menuLinks.value, {
    opacity: 1,
    y: 0,
    duration: 0.5,
    stagger: 0.1,
    ease: "power3.out",
    pointerEvents: "all",
  }, "-=0.3")

  // Show close button
  .to(closeButton.value, {
    opacity: 1,
    pointerEvents: "all",
    duration: 0.3,
    ease: "power3.out",
  }, "-=0.4");

});

// Toggle Menu
const toggleMenu = () => {
  if (t1.reversed()) t1.play();
  else t1.reverse();
};

// Close Menu
const closeMenu = () => {
  t1.reverse();
};
</script>

<style scoped>
/* Optional smoother link animation baseline */
a {
  transition: transform 0.3s ease, opacity 0.3s ease;
}
</style>
