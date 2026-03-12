import gsap from 'gsap';

// Helper para evitar erros de "Target not found"
const getEl = (selector) => document.querySelector(selector);

export const revealText = (selector) => {
  const el = document.querySelector(selector);
  if (!el) return;

  gsap.fromTo(el, 
    { 
      y: 100, 
      opacity: 0 
    }, 
    { 
      y: 0, 
      opacity: 1, 
      duration: 1.2, 
      ease: "power4.out",
      // O SEGREDO: Remove os estilos do GSAP ao terminar
      clearProps: "transform, opacity" 
    }
  );
};

export const fadeOutContent = (callback) => {
  // Se não encontrar os elementos da Home, executa o callback direto para não travar o site
  const targets = document.querySelectorAll(".hero-text, .lead, .navbar-minimal, main");
  
  if (targets.length === 0) {
    if (callback) callback();
    return;
  }

  gsap.to(targets, {
    y: -20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1,
    ease: "power2.in",
    onComplete: () => {
      if (callback) callback();
      // Resetamos a opacidade do main para que a PRÓXIMA seção possa aparecer
      gsap.set("main", { opacity: 1, y: 0 });
    }
  });
};

export const revealProjects = () => {
  const items = document.querySelectorAll(".project-item");
  if (items.length === 0) return;

  // Forçamos a visibilidade do container pai antes de animar os itens
  gsap.set(items, { opacity: 0 }); 
  
  gsap.to(items, {
    y: 0,
    opacity: 1,
    duration: 1.2,
    stagger: 0.2,
    ease: "power4.out",
    startAt: { y: 60 } // Define o ponto de partida na hora da execução
  });
};
// Adicione isso ao final do animations.js
export const fadeInContent = () => {
  gsap.from(".app-wrapper", {
    opacity: 0,
    duration: 1.2,
    ease: "power2.out"
  });
};