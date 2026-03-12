<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';

const dot = ref(null);
const outline = ref(null);
const isHovered = ref(false);

onMounted(() => {
  // 1. Movimento Suave
  window.addEventListener('mousemove', (e) => {
    // Move o Ponto (Rápido)
    gsap.to(dot.value, {
      x: e.clientX,
      y: e.clientY,
      xPercent: -50,
      yPercent: -50,
      duration: 0.1
    });

    // Move o Outline (Com atraso/delay suave)
    gsap.to(outline.value, {
      x: e.clientX,
      y: e.clientY,
      xPercent: -50,
      yPercent: -50,
      duration: 0.4,
      ease: "power2.out"
    });
  });

  // 2. Lógica de Hover Universal
  const handleMouseEnter = () => isHovered.value = true;
  const handleMouseLeave = () => isHovered.value = false;

  // Seleciona todos os links e botões
  const targets = document.querySelectorAll('a, button, .clickable');
  targets.forEach(el => {
    el.addEventListener('mouseenter', handleMouseEnter);
    el.addEventListener('mouseleave', handleMouseLeave);
  });
});
</script>

<template>
  <div ref="dot" class="cursor-dot" :class="{ 'dot-active': isHovered }"></div>
  <div ref="outline" class="cursor-outline" :class="{ 'outline-active': isHovered }"></div>
</template>