// SLIDER
let currentSlide = 0;
const slides = document.querySelectorAll(".slider img");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) slide.classList.add("active");
  });
}

prevBtn.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

nextBtn.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});

// Auto slide
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 5000);

// MENU HAMBURGUER
const menuToggle = document.getElementById("menu-toggle");
const navUl = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
  navUl.classList.toggle("active");
});

// FETCH IMÓVEIS

document.addEventListener("DOMContentLoaded", () => {
  const listaImoveis = document.getElementById("lista-imoveis");

  fetch("./data/imoveis.json")
    .then((response) => response.json())
    .then((imoveis) => {
      imoveis.forEach((imovel) => {
        const card = document.createElement("div");
        card.classList.add("property-card");

        card.innerHTML = `
          <img src="${imovel.imagens[0]}" alt="${imovel.titulo}" />
          <h3>${imovel.titulo}</h3>
          <p>${imovel.local}</p>
          <p>${imovel.quartos} Quartos | ${imovel.vagas} Carros</p>
          <span class="price">${imovel.preco}</span>
          <a href="./html/pdp.html?id=${imovel.id}">
            <button>Veja Mais</button>
          </a>
        `;

        listaImoveis.appendChild(card);
      });
    })
    .catch((error) => console.error("Erro ao carregar imóveis:", error));
});
