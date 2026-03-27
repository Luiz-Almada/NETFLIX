// Script para alternar entre Dark e Light Mode

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Função para aplicar o tema salvo
function applySavedTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.textContent = '☀️'; // Ícone sol para light mode
  } else {
    body.classList.remove('light-mode');
    themeToggle.textContent = '🌙'; // Ícone lua para dark mode
  }
}

// Event listener para o botão
themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  const isLightMode = body.classList.contains('light-mode');
  localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
  themeToggle.textContent = isLightMode ? '☀️' : '🌙';
});

// Aplica o tema ao carregar a página
applySavedTheme();

// Perfil ativo: Armazena nome e imagem no localStorage ao selecionar um perfil
function setupProfileSelection() {
  const profileItems = document.querySelectorAll('.profile');

  profileItems.forEach(profile => {
    const img = profile.querySelector('img');
    const nameEl = profile.querySelector('p');

    if (!img || !nameEl) return;

    // Coloca valores padrão na dataset para facilitar leitura
    profile.dataset.perfilNome = nameEl.textContent.trim();
    profile.dataset.perfilImg = img.src;

    profile.addEventListener('click', () => {
      localStorage.setItem('perfilAtivoNome', profile.dataset.perfilNome);
      localStorage.setItem('perfilAtivoImagem', profile.dataset.perfilImg);
    });
  });
}

setupProfileSelection();