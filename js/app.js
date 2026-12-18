// Panel de contexto principal de la portada
const toggleBtn = document.getElementById('toggle-depth');
const depthPanel = document.getElementById('depth-note');

if (toggleBtn && depthPanel) {
  toggleBtn.addEventListener('click', () => {
    const isOpen = depthPanel.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.textContent = isOpen ? 'Cerrar capa de contexto' : 'Abrir capa de contexto';
  });
}

// Lógica reutilizable para los nodos de profundidad a demanda
const nodeToggles = document.querySelectorAll('.node-toggle');

nodeToggles.forEach((button) => {
  button.addEventListener('click', () => {
    const targetId = button.getAttribute('aria-controls');
    const targetPanel = document.getElementById(targetId);
    if (!targetPanel) return;

    const isOpen = targetPanel.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(isOpen));
    button.textContent = isOpen ? 'Contraer capa avanzada' : 'Explorar capa avanzada';
  });
});

// Visor modal (Nivel 3) para leer la TOEFD completa
const openToefdBtn = document.getElementById('open-toefd-modal');
const toefdModal = document.getElementById('toefd-modal');

if (openToefdBtn && toefdModal) {
  const closeTargets = toefdModal.querySelectorAll('[data-close-modal]');

  const openModal = () => {
    toefdModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    toefdModal.hidden = true;
    document.body.style.overflow = '';
    openToefdBtn.focus();
  };

  openToefdBtn.addEventListener('click', openModal);
  closeTargets.forEach((el) => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !toefdModal.hidden) closeModal();
  });
}
