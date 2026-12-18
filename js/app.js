const toggleBtn = document.getElementById('toggle-depth');
const depthPanel = document.getElementById('depth-note');

toggleBtn.addEventListener('click', () => {
  const isOpen = depthPanel.classList.toggle('is-open');
  toggleBtn.setAttribute('aria-expanded', String(isOpen));
  toggleBtn.textContent = isOpen ? 'Cerrar capa de contexto' : 'Abrir capa de contexto';
});