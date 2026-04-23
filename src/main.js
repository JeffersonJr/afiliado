// Configuração do Afiliado
// Isso pode ser expandido para ler de uma API ou URL Parameters
const affiliateConfig = {
  name: "Sarah Valente",
  title: "Diretora da Aurora Realty Group",
  logo: "/assets/affiliate-logo.png",
  photo: "/assets/affiliate-photo.png",
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Vídeo do afiliado
  testimonial: "O Albert mudou completamente a forma como gerencio meus leads. Antes, eu perdia 60% das oportunidades por demora no atendimento. Hoje, minha conversão subiu 300%."
};

// Aplicar Configuração ao DOM
function applyAffiliateConfig() {
  const urlParams = new URLSearchParams(window.location.search);
  
  // Priorizar URL params se existirem
  const name = urlParams.get('name') || affiliateConfig.name;
  const logo = urlParams.get('logo') || affiliateConfig.logo;
  const photo = urlParams.get('photo') || affiliateConfig.photo;
  const video = urlParams.get('video') || affiliateConfig.videoUrl;

  if (document.getElementById('affiliate-name')) document.getElementById('affiliate-name').textContent = name;
  if (document.getElementById('affiliate-footer-name')) document.getElementById('affiliate-footer-name').textContent = name;
  if (document.getElementById('affiliate-partnership-name')) document.getElementById('affiliate-partnership-name').textContent = name;
  if (document.getElementById('affiliate-logo')) document.getElementById('affiliate-logo').src = logo;
  if (document.getElementById('affiliate-photo')) document.getElementById('affiliate-photo').src = photo;
  if (document.getElementById('affiliate-video')) document.getElementById('affiliate-video').src = video;
}

// Animações de Scroll
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Handling de Formulário
function initForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Simular envio
      const submitBtn = form.querySelector('button');
      
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;

      setTimeout(() => {
        form.style.display = 'none';
        feedback.style.display = 'block';
        
        // Log para debug (em produção enviaria para API)
        const formData = new FormData(form);
        console.log('Lead Capturado:', Object.fromEntries(formData));
      }, 1500);
    });
  }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  applyAffiliateConfig();
  initScrollAnimations();
  initForm();
});
