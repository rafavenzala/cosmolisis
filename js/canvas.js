const canvas = document.getElementById('cosmos-canvas');
const ctx = canvas.getContext('2d');

let width = 0;
let height = 0;
let time = 0;
const pointer = { x: 0.5, y: 0.5 };

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener('resize', resize);
window.addEventListener('pointermove', (e) => {
  pointer.x = e.clientX / Math.max(width, 1);
  pointer.y = e.clientY / Math.max(height, 1);
});

// Capas superpuestas: cuerdas resonantes (base), nodos cuánticos (~60%) y trazo macro (~20%)
function drawLayers() {
  ctx.clearRect(0, 0, width, height);

  // 1. Cuerdas resonantes base
  const stringCount = 4;
  for (let s = 0; s < stringCount; s++) {
    ctx.beginPath();
    const baseY = height * (0.28 + s * 0.15);
    const amp = 12 + s * 4 + (pointer.y - 0.5) * 18;
    const freq = 0.0045 + s * 0.0012;
    const speed = time * (0.008 + s * 0.002);

    for (let x = 0; x <= width; x += 12) {
      const wave =
        Math.sin(x * freq + speed + s) * amp +
        Math.cos(x * freq * 0.5 - speed * 0.7) * (amp * 0.45);
      const y = baseY + wave;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.strokeStyle = `rgba(94, 140, 174, ${0.14 + s * 0.03})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // 2. Capa intermedia (~60% de intensidad relativa): estructura orbital / nodos
  const centerX = width * (0.5 + (pointer.x - 0.5) * 0.06);
  const centerY = height * (0.5 + (pointer.y - 0.5) * 0.06);
  const radius = Math.min(width, height) * 0.24;

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(time * 0.0015);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(230, 232, 237, 0.12)';
  ctx.lineWidth = 1;
  ctx.stroke();

  const nodes = 6;
  for (let i = 0; i < nodes; i++) {
    const angle = ((Math.PI * 2) / nodes) * i + time * 0.003;
    const nx = Math.cos(angle) * radius;
    const ny = Math.sin(angle) * radius;

    ctx.beginPath();
    ctx.arc(nx, ny, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(94, 140, 174, 0.6)';
    ctx.fill();
  }
  ctx.restore();

  // 3. Capa macro sutil (~20%): retícula diagonal tenue
  ctx.beginPath();
  ctx.moveTo(0, height * 0.82);
  ctx.lineTo(width, height * 0.18);
  ctx.strokeStyle = 'rgba(230, 232, 237, 0.04)';
  ctx.lineWidth = 1;
  ctx.stroke();

  time += 1;
  requestAnimationFrame(drawLayers);
}

resize();
drawLayers();
