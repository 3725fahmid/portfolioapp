<template>

    <div class="relative z-30 p-5">

        <!-- Open Menu Button  -->
        <button ref="openButton" 
                class="bg-gradient-to-r from-[var(--secondary-color)] to-[var(--primary-color)] w-12 h-12 rounded-full p-2 cursor-pointer text-white"
                @click="toggleMenu"
                >
                <font-awesome-icon :icon="['fas', 'bars']" class="font-bold text-xl" />
        </button>

        <!-- Navigation Menu -->
         <nav 
            ref="nav"
            class="fixed top-0 right-[-200vw] w-full bg-[#060b18] flex justify-center item-center
            h-screen transition-all duration-1000 ease-in-out"   
            @click="closeMenu"
            >
            <!-- Close Menu Button  -->
            <button ref="closeButton" class="bg-gradient-to-r from-[var(--secondary-color)] to-[var(--primary-color)] w-12 h-12 rounded-full p-2 cursor-pointer 
            text-white absolute top-5 left-5 opacity-0 pointer-events-none">
                <font-awesome-icon :icon="['fas', 'xmark']" class="font-bold text-xl" />
            </button>

            <!-- Links -->
             <ul class="list-none">
                <li class="my-12" v-for="(item,index) in menuItems" :key="index">
                    <a 
                    :href="`#${item.toLocaleLowerCase()}`"
                    class="text-white text-2xl font-medium opacity-0 pointer-event-none transition-opacity"
                    :style="{transitionDelay:`${index * 0.2}s`}"
                    ref="menuLinks"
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

import {ref,onMounted} from 'vue';
import gsap from 'gsap';

const menuItems = ['Home', 'Services', 'Skills', 'About', 'Projects','Contact'];

const nav = ref(null);
const openButton = ref(null);
const closeButton = ref(null);
const menuLinks = ref(null);

// GSAP timeline
let t1 = gsap.timeline({defaults:{duration:1, ease: 'expo.inOut'}}).pause();

onMounted(() => {
    t1.to(nav.value,{right:0}).to(nav.value,{height:'100vh'},'-=.1').to(menuLinks.value,{opacity:1,pointerEvents:'all',stagger:0.2},'-=.8').to(closeButton.value,{opacity:1,pointerEvents:'all'},'-=.8')
})

//Toggle menu function
const toggleMenu = () => {
    if (t1.reverse()) {
        t1.play();
    } else {
        t1.restart();
    }
}

// Close Menu function
const closeMenu = ()=> {
    t1.reverse();
}



</script>

<style lang="">
    
</style>