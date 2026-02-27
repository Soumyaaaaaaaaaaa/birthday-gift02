/* ===== milestones.js ===== */

/* ---- DAYS TOGETHER COUNTER ---- */
// Start date: 4 November 2024
const startDate = new Date('2024-11-04T00:00:00');

function updateTogetherCount() {
  const now    = new Date();
  const diffMs = now - startDate;
  const days   = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const el     = document.getElementById('togetherCount');
  if (el) el.textContent = days + (days === 1 ? ' day' : ' days');
}
updateTogetherCount();
setInterval(updateTogetherCount, 60000);

/* ---- FLIP CARDS ---- */
document.querySelectorAll('.flip-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
});

/* ---- AMBIENT BG PARTICLES ---- */
const canvas = document.getElementById('bg');
const ctx    = canvas.getContext('2d');

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const dots = Array.from({ length: 40 }, () => ({
  x:     Math.random() * window.innerWidth,
  y:     Math.random() * window.innerHeight,
  r:     Math.random() * 1.2 + 0.2,
  dx:    (Math.random() - 0.5) * 0.25,
  dy:    (Math.random() - 0.5) * 0.25,
  alpha: Math.random() * 0.3 + 0.08,
}));

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach(d => {
    d.x += d.dx; d.y += d.dy;
    if (d.x < 0)             d.x = canvas.width;
    if (d.x > canvas.width)  d.x = 0;
    if (d.y < 0)             d.y = canvas.height;
    if (d.y > canvas.height) d.y = 0;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(201,168,76,${d.alpha})`;
    ctx.fill();
  });
  requestAnimationFrame(draw);
}
draw();
