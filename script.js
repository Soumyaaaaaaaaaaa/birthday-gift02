/* ===================================================
   BIRTHDAY COUNTDOWN — script.js
   Edit targetDate below to set the birthday.
   =================================================== */

const targetDate = new Date(2025, 11, 28, 0, 0, 0); // Dec 28, 2025

/* ===== STATE ===== */
let phase = 'countdown'; // 'countdown' | 'ring' | 'birthday'
let ringInterval = null;
let confettiParticles = [];
let particleAnimFrame = null;

/* ===== ELEMENTS ===== */
const mainView    = document.getElementById('mainView');
const finalView   = document.getElementById('finalView');
const birthdayView = document.getElementById('birthdayView');
const daysEl      = document.getElementById('days');
const hoursEl     = document.getElementById('hours');
const minsEl      = document.getElementById('minutes');
const secsEl      = document.getElementById('seconds');
const ringNum     = document.getElementById('ringNumber');
const ringProg    = document.getElementById('ringProgress');
const canvas      = document.getElementById('particles');
const ctx         = canvas.getContext('2d');

/* ===== AMBIENT PARTICLES ===== */
function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const dots = Array.from({ length: 55 }, () => ({
  x:    Math.random() * window.innerWidth,
  y:    Math.random() * window.innerHeight,
  r:    Math.random() * 1.4 + 0.3,
  dx:   (Math.random() - 0.5) * 0.3,
  dy:   (Math.random() - 0.5) * 0.3,
  alpha: Math.random() * 0.4 + 0.1,
}));

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach(d => {
    d.x += d.dx; d.y += d.dy;
    if (d.x < 0) d.x = canvas.width;
    if (d.x > canvas.width)  d.x = 0;
    if (d.y < 0) d.y = canvas.height;
    if (d.y > canvas.height) d.y = 0;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(201,168,76,${d.alpha})`;
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

/* ===== HELPERS ===== */
function pad(n) { return String(n).padStart(2, '0'); }

function tick(el, val) {
  const v = pad(val);
  if (el.textContent !== v) {
    el.textContent = v;
    el.classList.remove('tick');
    void el.offsetWidth;
    el.classList.add('tick');
  }
}

function showView(id) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

/* ===== MAIN COUNTDOWN ===== */
function updateCountdown() {
  const now  = Date.now();
  const diff = targetDate.getTime() - now;

  if (diff <= 0) {
    triggerBirthday();
    return;
  }

  if (diff <= 10000 && phase === 'countdown') {
    phase = 'ring';
    showView('finalView');
    startRing(Math.ceil(diff / 1000));
    return;
  }

  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000)  / 60000);
  const s = Math.floor((diff % 60000)    / 1000);

  tick(daysEl,  d);
  tick(hoursEl, h);
  tick(minsEl,  m);
  tick(secsEl,  s);
}

const countdownInterval = setInterval(updateCountdown, 250);
updateCountdown();

/* ===== 10-SECOND RING ===== */
const CIRCUMFERENCE = 2 * Math.PI * 88; // 552.9

function startRing(startSec) {
  let sec = Math.min(startSec, 10);
  const total = sec;
  ringNum.textContent = sec;

  function setRing(remaining) {
    const frac = remaining / total;
    ringProg.style.strokeDashoffset = CIRCUMFERENCE * (1 - frac);
  }
  setRing(sec);

  ringInterval = setInterval(() => {
    sec--;
    if (sec <= 0) {
      clearInterval(ringInterval);
      ringNum.textContent = '0';
      ringProg.style.strokeDashoffset = CIRCUMFERENCE;
      setTimeout(triggerBirthday, 400);
      return;
    }
    // Animate number change
    ringNum.style.animation = 'none';
    void ringNum.offsetWidth;
    ringNum.style.animation = 'ringNumReveal 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both';
    ringNum.textContent = sec;
    setRing(sec);
  }, 1000);
}

/* ===== BIRTHDAY REVEAL ===== */
function triggerBirthday() {
  clearInterval(countdownInterval);
  if (ringInterval) clearInterval(ringInterval);

  // Flash the screen briefly
  const flash = document.createElement('div');
  flash.style.cssText = `
    position:fixed;inset:0;background:rgba(201,168,76,0.15);
    z-index:999;pointer-events:none;
    animation:flashFade 0.8s ease forwards;
  `;
  const style = document.createElement('style');
  style.textContent = '@keyframes flashFade{from{opacity:1}to{opacity:0}}';
  document.head.appendChild(style);
  document.body.appendChild(flash);

  showView('birthdayView');
  startConfetti();
}

/* ===== CONFETTI ===== */
function startConfetti() {
  const cCanvas = document.getElementById('confetti');
  const cCtx    = cCanvas.getContext('2d');
  cCanvas.width  = window.innerWidth;
  cCanvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    cCanvas.width  = window.innerWidth;
    cCanvas.height = window.innerHeight;
  });

  const COLORS = [
    'rgba(201,168,76,0.9)',
    'rgba(232,204,128,0.8)',
    'rgba(245,240,232,0.7)',
    'rgba(30,77,53,0.8)',
    'rgba(255,255,255,0.6)',
  ];

  confettiParticles = Array.from({ length: 140 }, () => ({
    x:    Math.random() * cCanvas.width,
    y:    -20 - Math.random() * 200,
    w:    Math.random() * 10 + 4,
    h:    Math.random() * 5 + 3,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    rot:  Math.random() * 360,
    rotV: (Math.random() - 0.5) * 3,
    dx:   (Math.random() - 0.5) * 2,
    dy:   Math.random() * 2.5 + 1.2,
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.05 + Math.random() * 0.05,
  }));

  function drawConfetti() {
    cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
    confettiParticles.forEach(p => {
      p.y   += p.dy;
      p.x   += p.dx + Math.sin(p.wobble) * 0.5;
      p.rot += p.rotV;
      p.wobble += p.wobbleSpeed;
      if (p.y > cCanvas.height + 20) {
        p.y = -20; p.x = Math.random() * cCanvas.width;
      }
      cCtx.save();
      cCtx.translate(p.x, p.y);
      cCtx.rotate((p.rot * Math.PI) / 180);
      cCtx.fillStyle = p.color;
      cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cCtx.restore();
    });
    particleAnimFrame = requestAnimationFrame(drawConfetti);
  }
  drawConfetti();
}

/* ===== NAVIGATE ===== */
function goToMilestones() {
  if (particleAnimFrame) cancelAnimationFrame(particleAnimFrame);
  window.location.href = 'milestones.html';
}
