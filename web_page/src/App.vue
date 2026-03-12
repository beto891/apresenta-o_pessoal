<template>
  <div class="noise-overlay"></div>
  <div class="app-wrapper">
    <AppBackground v-if="currentView === 'hero'" /> 
    <div class="grain-overlay"></div>
    <CustomCursor />

    <NavBar 
      @nav-home="goToHome" 
      @nav-projects="goToProjects" 
      @nav-about="goToAbout" 
      @nav-contact="goToContact" 
    />

    <main>
      <div v-if="currentView === 'hero'" class="hero-container">
        <h1 class="hero-text">Design &amp; Code.</h1>
        <p class="lead">Inspirado pelo minimalismo orgânico.</p>
      </div>

      <ProjectGrid v-if="currentView === 'projects'" />
      <AboutView v-if="currentView === 'about'" />
      <ContatoView v-if="currentView === 'contact'" />
    </main>
  </div>
</template>

<script>
import { ref, onMounted, nextTick, watch } from 'vue';
import AppBackground from './components/AppBackground.vue';
import CustomCursor from './components/CustomCursor.vue';
import ProjectGrid from './components/ProjectGrid.vue';
import AboutView from './components/AboutView.vue'; 
import ContatoView from './components/ContatoView.vue';
import NavBar from './components/NavBar.vue';
import { revealText, fadeOutContent, fadeInContent, revealProjects } from './utils/animations.js';
import gsap from 'gsap';

export default {
  name: 'App',
  components: { AppBackground, CustomCursor, ProjectGrid, AboutView, ContatoView, NavBar },
  setup() {
    const currentView = ref('hero');

    // Gerencia o scroll dependendo da view
    watch(currentView, (newView) => {
      const isHero = newView === 'hero';
      document.documentElement.style.overflow = isHero ? 'hidden' : 'auto';
      document.body.style.overflow = isHero ? 'hidden' : 'auto';
    }, { immediate: true });

    onMounted(() => {
      fadeInContent();
      setTimeout(() => {
        revealText(".hero-text");
        revealText(".lead");
      }, 300); // Delay levemente maior para garantir o carregamento do DOM
    });

    const goToHome = () => {
      if (currentView.value === 'hero') return;
      fadeOutContent(async () => {
        currentView.value = 'hero';
        await nextTick();
        window.scrollTo(0, 0); // Reset de scroll
        
        setTimeout(() => {
          revealText(".hero-text");
          revealText(".lead");
        }, 100); // Delay para o Vue injetar as classes hero-text
      });
    };

    const goToAbout = () => {
      if (currentView.value === 'about') return;
      fadeOutContent(async () => {
        currentView.value = 'about';
        await nextTick();
        window.scrollTo(0, 0);
        
        gsap.set("main", { opacity: 1 }); 

        setTimeout(() => {
          revealText(".about-title");
          revealText(".bio-intro");
        }, 100);
      });
    };

    const goToProjects = () => {
      if (currentView.value === 'projects') return;
      fadeOutContent(async () => {
        currentView.value = 'projects';
        await nextTick();
        window.scrollTo(0, 0);

        setTimeout(() => {
          revealProjects();
        }, 100);
      });
    };

    const goToContact = () => {
      if (currentView.value === 'contact') return;
      fadeOutContent(async () => {
        currentView.value = 'contact';
        await nextTick();
        window.scrollTo(0, 0);

        setTimeout(() => {
          revealText(".contact-main-title");
          gsap.from(".big-email", { y: 50, opacity: 0, duration: 1, delay: 0.3 });
        }, 100);
      });
    };

    return {
      currentView,
      goToHome,
      goToAbout,
      goToProjects,
      goToContact
    };
  }
}
</script>

<style>
  @import './assets/css/StyleBase.css';
  @import './assets/css/customcursor.css';
  @import './assets/css/AppBackground.css';
  @import './assets/css/AppProjeto.css';
  @import './assets/css/AboutView.css';
  @import './assets/css/ContatoView.css';
  @import './assets/css/Bean.css';
  @import './assets/css/Navbar.css';

  /* Correção para o fundo não ficar branco e a Nav aparecer */
  body {
    background-color: #fdfaf7; /* Cor bege de segurança */
    margin: 0;
    overflow-x: hidden;
  }
</style>