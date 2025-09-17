const panels = document.querySelectorAll(".panel"); // ESCOLAS PAINELS 
const menuIcon = document.querySelector(".menu-icon"); // Menu Flutuante
const menuDropdown = document.querySelector(".menu-dropdown");

function removeActiveClasses() {
  panels.forEach(panel => panel.classList.remove("active"));
}

panels.forEach((panel) => {
  panel.addEventListener("click", () => {
    removeActiveClasses(); // Função que remove o .active das classes
    panel.classList.add("active");
  });
});

menuIcon.addEventListener("click", () => {
  menuDropdown.classList.toggle("show");
});

window.addEventListener("click", (event) => {
  if (!event.target.matches(".menu-icon")) {
    if (menuDropdown.classList.contains("show")) {
      menuDropdown.classList.remove("show");
    }
  }
});

// Traduzir as páginas (versão simples em JS puro)
document.addEventListener('DOMContentLoaded', () => {
  const ptBtn = document.querySelector('.pt');
  if (!ptBtn) return;
  ptBtn.addEventListener('click', () => {
    const langSelected = document.querySelector('.language-selected');
    if (langSelected) {
      langSelected.textContent = 'pt-PT';
    }
  });
});