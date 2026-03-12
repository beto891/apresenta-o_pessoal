<template>
  <nav class="navbar-container">
    <button class="menu-trigger" @click="toggleMenu" :class="{ 'is-active': isMenuOpen }">
      <span class="line"></span>
      <span class="line"></span>
    </button>

    <transition :css="false" @enter="onEnter" @leave="onLeave">
      <div v-if="isMenuOpen" class="menu-overlay">
        <div class="menu-nav">
          <div v-for="link in links" :key="link.id" class="menu-item">
            <a href="#" class="menu-link" @click.prevent="handleNavigation(link.id)">
            {{ link.text }}
            </a>
          </div>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue';
import gsap from 'gsap';

// 
const emit = defineEmits(['nav-home', 'nav-projects', 'nav-about', 'nav-contact']);

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : '';
};

// 2. Função para disparar a navegação e fechar o menu ao mesmo tempo
const handleNavigation = (id) => {
  toggleMenu(); // Fecha o menu
  
  setTimeout(() => {
    if (id === 'home') emit('nav-home');
    if (id === 'work') emit('nav-projects'); // Certifique-se que o App.vue ouve @nav-projects
    if (id === 'about') emit('nav-about');
    if (id === 'contact') emit('nav-contact');
  }, 100);
};

const links = [
  { id: 'home', text: 'Home' },
  { id: 'work', text: 'Trabalhos' },
  { id: 'about', text: 'Sobre' },
  { id: 'contact', text: 'Contato' }
];

const onEnter = (el, done) => {
  const tl = gsap.timeline({ 
    onComplete: done 
  });

  // Anima o fundo do menu
  tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.4 });

  // Anima os links - Usamos fromTo para garantir o ponto de partida e chegada
  tl.fromTo(".menu-link", 
    { 
      y: 50, 
      opacity: 0 
    }, 
    {
      y: 0,
      opacity: 1, 
      duration: 0.6,
      stagger: 0.1,
      ease: "power4.out",
      // O segredo: garante que o GSAP não deixe o texto invisível por 'erro'
      clearProps: "all" 
    }, 
    "-=0.2"
  );
};

const onLeave = (el, done) => {
  gsap.to(el, { 
    opacity: 0, 
    duration: 0.4, 
    onComplete: () => {
      // Remove estilos inline para não bloquear cliques no site quando fechado
      gsap.set(".menu-link", { clearProps: "all" });
      done();
    } 
  });
};
</script>

