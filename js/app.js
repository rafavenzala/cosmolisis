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

// Visores modales (Nivel 3) para leer cada teoría completa por separado
const modalConfigs = [
  { buttonId: 'open-toefd-1-modal', modalId: 'toefd-1-modal' },
  { buttonId: 'open-toefd-2-modal', modalId: 'toefd-2-modal' }
];

let activeModalState = null;

modalConfigs.forEach(({ buttonId, modalId }) => {
  const triggerBtn = document.getElementById(buttonId);
  const modalEl = document.getElementById(modalId);
  if (!triggerBtn || !modalEl) return;

  const closeTargets = modalEl.querySelectorAll('[data-close-modal]');

  const openModal = () => {
    if (activeModalState && activeModalState.modalEl !== modalEl) {
      activeModalState.closeModal(false);
    }
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    activeModalState = { modalEl, triggerBtn, closeModal };
  };

  const closeModal = (restoreFocus = true) => {
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (activeModalState && activeModalState.modalEl === modalEl) {
      activeModalState = null;
    }
    if (restoreFocus) {
      triggerBtn.focus();
    }
  };

  triggerBtn.addEventListener('click', openModal);
  closeTargets.forEach((el) => el.addEventListener('click', () => closeModal(true)));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeModalState && !activeModalState.modalEl.hidden) {
    activeModalState.closeModal(true);
  }
});
