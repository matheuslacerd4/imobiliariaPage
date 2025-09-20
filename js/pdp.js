document.addEventListener("DOMContentLoaded", () => {
  // Captura o id do imóvel da URL
  const params = new URLSearchParams(window.location.search);
  const propertyId = params.get("id");

  // Elementos do DOM
  const mainImage = document.getElementById("main-image");
  const title = document.getElementById("title");
  const price = document.getElementById("price");
  const details = document.getElementById("details");
  const description = document.getElementById("description");
  const thumbnails = document.getElementById("thumbnails");
  const related = document.querySelector(".properties");

  fetch("../data/imoveis.json")
    .then((res) => res.json())
    .then((imoveis) => {
      const imovel = imoveis.find((i) => i.id === propertyId);

      if (!imovel) {
        title.textContent = "Imóvel não encontrado";
        return;
      }

      // Preenche dados principais
      mainImage.src = imovel.imagens[0];
      mainImage.alt = imovel.titulo;
      title.textContent = `${imovel.titulo} - ${imovel.local}`;
      price.textContent = imovel.preco;

      details.innerHTML = `
        <p><strong>${imovel.quartos} Quartos</strong></p>
        <p><strong>${imovel.banheiros} Banheiros</strong></p>
        <p><strong>${imovel.vagas} Vagas</strong></p>
        <p><strong>${imovel.area} m²</strong></p>
      `;

      description.innerHTML = `<p>${imovel.descricao}</p>`;

      // Thumbnails
      thumbnails.innerHTML = "";
      imovel.imagens.forEach((img) => {
        const thumb = document.createElement("img");
        thumb.src = img;
        thumb.onclick = () => (mainImage.src = img);
        thumbnails.appendChild(thumb);
      });

      // Imóveis relacionados (todos exceto o atual)
      related.innerHTML = "";
      imoveis
        .filter((i) => i.id !== propertyId)
        .forEach((i) => {
          const card = document.createElement("div");
          card.classList.add("property-card");
          card.innerHTML = `
            <img src="${i.imagens[0]}" alt="${i.titulo}" />
            <h3>${i.titulo}</h3>
            <p>${i.local}</p>
            <span class="price">${i.preco}</span>
            <a href="pdp.html?id=${i.id}"><button>Veja Mais</button></a>
          `;
          related.appendChild(card);
        });
    })
    .catch((err) => console.error("Erro ao carregar imóveis:", err));
});
