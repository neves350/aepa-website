const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const suggestionList = document.getElementById("suggestion-list");

const searchData = [
  /** Main Page */
  { title: "Aepa", url: "index.html" },
  { title: "Página Principal", url: "index.html" },
  { title: "Inicio", url: "index.html" },

  /** Agrupamento */
  { title: "Orgãos do Agrupamento", url: "/public/pages/OrgaosAgrupamento.html" },
  { title: "Associações de Pais", url: "/public/pages/AssociacaoPais.html" },
  { title: "Spo", url: "/public/pages/spo.html" },
  { title: "Serviço de Psicologia e Orientação", url: "/public/pages/spo.html" },
  { title: "Oferta Educativa", url: "/public/pages/OfertaEducativa.html" },

  /** Documents */
  { title: "Documentos Referencia", url: "/public/pages/DocumentosReferencia.html" },
  { title: "Documentos Fundamentais", url: "/public/pages/DocumentosFundamentais.html" },
  { title: "Autoavaliação do Agrupamento", url: "/public/pages/Autoavaliacao.html" },

  /** Useful Links */
  { title: "Consultas", url: "/public/pages/LigacoesUteis.html" },
  { title: "Escolariedade", url: "/public/pages/LigacoesUteis.html" },
  { title: "Aprendizagem", url: "/public/pages/LigacoesUteis.html" },
  { title: "Projetos", url: "/public/pages/LigacoesUteis.html" },

  /** Schools */
  { title: "ES Pedro Alexandrino", url: "/public/pages/PedroAlexandrino.html" },
  { title: "Pedro Alexandrino", url: "/public/pages/PedroAlexandrino.html" },
  { title: "EB Carlos Paredes", url: "/public/pages/CarlosParedes.html" },
  { title: "Carlos Paredes", url: "/public/pages/CarlosParedes.html" },
  { title: "EB Barbosa du Bocage", url: "/public/pages/BarbosaBocage.html" },
  { title: "Barbosa du Bocage", url: "/public/pages/BarbosaBocage.html" },
  { title: "EB Olival Basto", url: "/public/pages/OlivalBasto.html" },
  { title: "Olival Basto", url: "/public/pages/OlivalBasto.html" },
  { title: "EB Quinta S.Jose", url: "/public/pages/QuintaJose.html" },
  { title: "Quinta S.Jose", url: "/public/pages/QuintaJose.html" },
  { title: "JI Alzia Beatriz Pacheco", url: "/public/pages/AlziaBeatrizPacheco.html" },
  { title: "PRE Alzia Beatriz Pacheco", url: "/public/pages/AlziaBeatrizPacheco.html" },
  { title: "Alzia Beatriz Pacheco", url: "/public/pages/AlziaBeatrizPacheco.html" }
];

// função para fazer a pesquisa dentro do site
function searchSite(searchTerm) {
  const result = searchData.find(data => data.title.toLowerCase() === searchTerm.toLowerCase());
  
  if (result) {
    window.location.href = result.url;
  } else {
    alert("Nenhum resultado encontrado: " + searchTerm);
  }
}

// função para sugerir resultados enquanto o usuário digita
function suggestSearchTerms(searchTerm) {
  suggestionList.innerHTML = "";

  // fazer a busca por termos que correspondem ao que o usuário digitou
  const searchResults = searchData.filter(data =>
    data.title.toLowerCase().startsWith(searchTerm.toLowerCase())
  );

  // adiciona os termos correspondentes como sugestões
  searchResults.forEach(result => {
    const listItem = document.createElement("li");
    const linkItem = document.createElement("a");

    linkItem.href = result.url;
    linkItem.textContent = result.title;
    listItem.appendChild(linkItem);
    suggestionList.appendChild(listItem);
  });

  if (suggestionList.children.length > 0) {
    suggestionList.parentElement.classList.add("visible");
  } else {
    suggestionList.parentElement.classList.remove("visible");
  }
}

// adiciona ouvintes para pesquisar enquanto o usuário digita e enviar o formulário
searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value;

  if (searchTerm) {
    suggestSearchTerms(searchTerm);
  } else {
    suggestionList.innerHTML = "";
    suggestionList.parentElement.classList.remove("visible");
  }
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const searchTerm = searchInput.value;

  if (searchTerm) {
    searchSite(searchTerm);
  }
});