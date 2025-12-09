<template>
    <article class="max-w-[660px] mx-auto lg:mx-0">
        <header class="text-white capitalize font-bold leading-[100px] mb-[10px] 
            text-4xl md:text-5px lg:mb-[10px] lg:leading-[75px] md:leading-[45px] text-center lg:text-start"
            ref="textTitle">
            <span class="block text-[var(--primary-color)]">Hello,</span>
            <span class="matrix-text" data-text="I am Yohoya">I am Yohoya</span>

            <h2 class="text-[var(--secondary-color)] text-[32px] capitalize font-semibold
            leading-[39px] mb-[20px] lg:text-[28px] md:text-[22px] md:mb-[10px] text-center lg:text-start"
                ref="subTitle">
                FullStack Developer
            </h2>

            <p class="text-white text-[19px] capitalize font-normal leading-[33px] mb-[30px]" ref="textDescription">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sunt dolore, quae nostrum esse ex
                necessitatibus quam illo laborum rerum reprehenderit .
            </p>
        </header>
        <footer class="flex justify-center lg:justify-start" ref="buttonContainer">
            <Button label="HIRE ME" />
            <button
                class="ml-4 rounded-full cursor-pointer border-2 border-[var(--primary-color)] font-semibold py-3 px-6 transition-all
                duration-300 hover:scale-105 flex item-center gap-2 text-[var(--primary-color)]"
                @click="openCV"
                >
                <font-awesome-icon :icon="['fas', 'download']" />
                <span class="cursor-pointer">Download</span>
            </button>
        </footer>
    </article>
</template>
<script setup>
    import { ref, onMounted } from 'vue';
    import { animateWavyText } from '@utils/animations';
    import  Button  from '@components/reusable/Button.vue';
    import '@assets/style.css';
    import gsap from 'gsap';

    const textTitle = ref(null);
    const subTitle = ref(null);
    const textDescription = ref(null);
    const buttonContainer = ref(null);


    onMounted(() => {
        animateWavyText(textTitle.value,0.3);
        animateWavyText(subTitle.value,0.6);
        animateWavyText(textDescription.value,5);
        gsap.from(buttonContainer.value,{
            duration:1,
            opacity:0,
            y:50,
            ease:'power2.out',
            delay:1.5
        })
    });

    const openCV = () => {
        window.open('/cv/Fahmid_hasan.pdf', '_blank');
    }

</script>
