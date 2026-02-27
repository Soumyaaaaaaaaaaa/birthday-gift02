/* ===== final.js ===== */

/* ---- SPARKLES CANVAS (ambient) ---- */
const canvas = document.getElementById('sparkles');
const ctx    = canvas.getContext('2d');

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const dots = Array.from({ length: 50 }, () => ({
  x:     Math.random() * window.innerWidth,
  y:     Math.random() * window.innerHeight,
  r:     Math.random() * 1.5 + 0.3,
  dx:    (Math.random() - 0.5) * 0.2,
  dy:    (Math.random() - 0.5) * 0.2,
  alpha: Math.random() * 0.35 + 0.05,
  pulse: Math.random() * Math.PI * 2,
  pulseSpeed: 0.01 + Math.random() * 0.02,
}));

function drawBg() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach(d => {
    d.x += d.dx; d.y += d.dy;
    d.pulse += d.pulseSpeed;
    const a = d.alpha + Math.sin(d.pulse) * 0.1;
    if (d.x < 0) d.x = canvas.width;
    if (d.x > canvas.width)  d.x = 0;
    if (d.y < 0) d.y = canvas.height;
    if (d.y > canvas.height) d.y = 0;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(201,168,76,${Math.max(0,a)})`;
    ctx.fill();
  });
  requestAnimationFrame(drawBg);
}
drawBg();

/* ---- SPARKLE DOTS ON CARD ---- */
function initCardSparkles() {
  const overlay = document.getElementById('sparkleOverlay');
  if (!overlay) return;
  for (let i = 0; i < 22; i++) {
    const dot = document.createElement('span');
    dot.className = 'sparkle-dot';
    dot.style.left  = Math.random() * 100 + '%';
    dot.style.top   = Math.random() * 100 + '%';
    dot.style.setProperty('--dur',   (2 + Math.random() * 2.5) + 's');
    dot.style.setProperty('--delay', (Math.random() * 3) + 's');
    overlay.appendChild(dot);
  }
}

/* ---- ENVELOPE OPEN ---- */
function openCard() {
  const env  = document.getElementById('envelope');
  const card = document.getElementById('card');

  // Animate envelope away
  env.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  env.style.opacity    = '0';
  env.style.transform  = 'scale(0.85) translateY(20px)';

  setTimeout(() => {
    env.style.display = 'none';
    card.style.display = 'block';
    initCardSparkles();
  }, 600);
}

/* ---- CARD FLIP ---- */
document.addEventListener('click', (e) => {
  const card3d = document.getElementById('card3d');
  if (!card3d) return;
  const cardEl = card3d.closest('.bday-card');
  if (cardEl && cardEl.style.display !== 'none') {
    card3d.classList.toggle('flipped');
  }
});
