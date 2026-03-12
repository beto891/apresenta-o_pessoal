<template>
  <section class="work-section">
    <div class="work-container">
      <div v-for="(project, index) in projects" 
           :key="index" 
           :class="['work-item', index % 2 === 0 ? 'align-left' : 'align-right']">
        
        <div class="work-box" @mousemove="handleParallax" @mouseleave="resetParallax">
          <div class="image-reveal-wrapper">
            <img :src="project.image" class="parallax-img" alt="" />
          </div>
          
          <div class="work-details">
            <div class="work-number">0{{ index + 1 }}</div>
            <h3 class="work-title">{{ project.title }}</h3>
            <p class="work-category">{{ project.category }}</p>
          </div>
        </div>
        
      </div>
    </div>
  </section>
</template>

<script setup>
const projects = [
  { title: "Minimal Arch", category: "Architecture", image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=1000" },
  { title: "Pure Object", category: "Product Design", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000" },
  { title: "Soft Textures", category: "Interior", image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=1000" },
  { title: "Organic Flow", category: "Branding", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000" }
];

// Paralaxe
import gsap from 'gsap';

const handleParallax = (e) => {
  const { currentTarget, clientX, clientY } = e;
  const { left, top, width, height } = currentTarget.getBoundingClientRect();
  
  const xPos = (clientX - left) / width - 0.5;
  const yPos = (clientY - top) / height - 0.5;

  gsap.to(currentTarget.querySelector('.parallax-img'), {
    x: xPos * 30, // Move 30px no eixo X
    y: yPos * 30, // Move 30px no eixo Y
    duration: 0.6,
    ease: "power2.out"
  });
};

const resetParallax = (e) => {
  gsap.to(e.currentTarget.querySelector('.parallax-img'), {
    x: 0, y: 0, duration: 0.8, ease: "power3.out"
  });
};
</script>