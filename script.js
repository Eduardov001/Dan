// ==============================
// Elementos usados em várias partes
// ==============================
const body = document.body;

// ==============================
// Menu mobile
// ==============================
// Se ".menu" for um container, usamos o <button> que está dentro dele.
// Se ".menu" já for o botão, usamos ele mesmo.
const menuElement = document.querySelector(".menu");
const menu = menuElement
  ? (menuElement.matches("button") ? menuElement : menuElement.querySelector("button") || menuElement)
  : null;

function closeMenu() {
  body.classList.remove("menu-open");
  if (menu) {
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Abrir menu");
  }
}

if (menu) {
  menu.addEventListener("click", () => {
    const open = body.classList.toggle("menu-open");
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
}

// Fecha o menu ao clicar em um link
document.querySelectorAll(".navlinks a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Fecha o menu ao apertar Esc
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// ==============================
// Animação de entrada das seções
// ==============================
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // anima só uma vez
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  // Navegadores antigos: mostra tudo direto
  revealElements.forEach((element) => element.classList.add("visible"));
}

// ==============================
// Perguntas frequentes (FAQ)
// ==============================
document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    if (!item) return;

    const open = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));

    // Procura o símbolo pela classe ".faq-icon".
    // Se ela não existir no HTML, usa o último elemento do botão (como antes).
    const icon = button.querySelector(".faq-icon") || button.lastElementChild;
    if (icon) icon.textContent = open ? "−" : "+";
  });
});

// ==============================
// Depoimentos
// EXEMPLO: trocar por depoimentos reais dos alunos do Dan (com autorização)
// ==============================
const testimonials = [
  {
    quote:
      "Eu já tinha tentado treinar sozinha várias vezes e desistia. Com acompanhamento, finalmente criei uma rotina que se sustenta.",
    name: "Mariana Costa",
    role: "Aluna há 8 meses",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
  },
  {
    quote:
      "Comecei sem saber quase nada. Hoje tenho mais força, mais disposição e gosto de treinar. O acompanhamento faz toda a diferença.",
    name: "Lucas Almeida",
    role: "Aluno há 1 ano",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
  },
  {
    quote:
      "O treino foi montado para a minha rotina corrida. Consigo manter a frequência e já vejo resultado.",
    name: "Camila Rocha",
    role: "Aluna há 5 meses",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80"
  }
];

let currentQuote = 0;

// Elementos do depoimento (podem não existir em todas as páginas)
const quoteText = document.getElementById("quote");
const personName = document.getElementById("person-name");
const personRole = document.getElementById("person-role");
const personImg = document.getElementById("person-img");
const previousQuote = document.getElementById("prev");
const nextQuote = document.getElementById("next");

// Só ativa o carrossel se todos os elementos existirem no HTML
const hasTestimonialElements = quoteText && personName && personRole && personImg;

function showQuote(index) {
  if (!hasTestimonialElements) return;

  // O "%" faz a lista voltar ao início/fim
  currentQuote = (index + testimonials.length) % testimonials.length;
  const testimonial = testimonials[currentQuote];

  quoteText.textContent = testimonial.quote;
  personName.textContent = testimonial.name;
  personRole.textContent = testimonial.role;
  personImg.src = testimonial.img;
  personImg.alt = "Foto de " + testimonial.name;
}

if (hasTestimonialElements) {
  // Pré-carrega as imagens para não "piscar" ao trocar de depoimento
  testimonials.forEach((testimonial) => {
    const preload = new Image();
    preload.src = testimonial.img;
  });

  if (previousQuote) {
    previousQuote.addEventListener("click", () => showQuote(currentQuote - 1));
  }

  if (nextQuote) {
    nextQuote.addEventListener("click", () => showQuote(currentQuote + 1));
  }
}

// ==============================
// Loader da página
// ==============================
const pageLoader = document.querySelector(".page-loader");

if (pageLoader) {
  let loaderHidden = false;

  const hidePageLoader = () => {
    if (loaderHidden) return; // evita rodar duas vezes
    loaderHidden = true;
    pageLoader.classList.add("is-hidden");
    body.removeAttribute("aria-busy");
  };

  if (document.readyState === "complete") {
    hidePageLoader();
  } else {
    window.addEventListener("load", hidePageLoader, { once: true });

    // Segurança: se alguma imagem externa demorar, esconde o loader em até 4 segundos
    setTimeout(hidePageLoader, 4000);
  }
}

// ==============================
// Imagem reserva (se a foto principal falhar)
// ==============================
document.querySelectorAll("img[data-fallback]").forEach((img) => {
  img.addEventListener("error", () => {
    img.src = img.dataset.fallback;
    img.removeAttribute("data-fallback"); // evita repetir se a reserva também falhar
  }, { once: true });
});
