// LINK DE AGENDAMENTO EXTERNO (SUBSTITUA PELO SEU LINK REAL)
const AGENDA_LINK_PADRAO = "https://calendly.com/seu-terapeuta/consulta-online";

// Função que redireciona para a agenda
function redirecionarParaAgenda(terapeutaNome = null) {
  let link = AGENDA_LINK_PADRAO;
  if (terapeutaNome) {
    // Você pode personalizar o link com base no terapeuta, se desejar
    console.log(`Agendamento solicitado para terapeuta: ${terapeutaNome}`);
    // Exemplo: link = `https://calendly.com/seu-terapeuta/${terapeutaNome.toLowerCase().replace(/ /g, '-')}`;
  }
  window.open(link, "_blank");
  alert("Você será redirecionado para nossa plataforma de agendamento. Escolha a data e o profissional desejado.");
}

// Aguarda o DOM carregar
document.addEventListener("DOMContentLoaded", function() {

  // Botão Hero
  const heroBtn = document.getElementById("heroAgendarBtn");
  if (heroBtn) heroBtn.addEventListener("click", () => redirecionarParaAgenda());

  // Botão do menu de navegação
  const navBtn = document.getElementById("agendarNavBtn");
  if (navBtn) navBtn.addEventListener("click", (e) => {
    e.preventDefault();
    redirecionarParaAgenda();
  });

  // Botão flutuante
  const floatBtn = document.getElementById("floatAgendarBtn");
  if (floatBtn) floatBtn.addEventListener("click", (e) => {
    e.preventDefault();
    redirecionarParaAgenda();
  });

  // Botões dos cards de terapeutas
  const cardButtons = document.querySelectorAll(".btn-agendar-card");
  cardButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const terapeuta = btn.getAttribute("data-terapeuta") || "terapeuta";
      redirecionarParaAgenda(terapeuta);
    });
  });

  // Formulário de contato (apenas simulação)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Mensagem enviada! Em breve retornamos seu contato. 💚");
      contactForm.reset();
    });
  }

  // Scroll suave para links internos que começam com #
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});