/* ==========================================================================
   PREETHAM V R — INTERACTIVE LOGIC & MOTION GRAPHICS
   Preserves ALL interactive canvases + Ploppy 3D Robot + 🤖 Chatbot + Lab
   Adds Wispr × Scaler interactions: dynamic dark/cream nav, expanding track
   accordion, filterable FAQ, and 3D flip-able collaborator lanyard pass.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // Helper: HiDPI canvas resize using setTransform (prevents resize double-scaling)
  function fitCanvas(canvas) {
    const parent = canvas.parentElement;
    if (!parent) return { w: 0, h: 0, ctx: null };
    const rect = parent.getBoundingClientRect();
    const w = Math.max(10, Math.round(rect.width));
    const h = Math.max(10, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h, ctx };
  }

  // 1. PRELOADER / SHELL COUNTER (000 -> 100)
  const shell = document.getElementById('shell');
  const shellCount = document.getElementById('shell-count');
  const shellBar = document.getElementById('shell-bar');
  let count = 0;

  const countInterval = setInterval(() => {
    count += Math.floor(Math.random() * 14) + 9;
    if (count >= 100) {
      count = 100;
      clearInterval(countInterval);
      if (shellCount) shellCount.textContent = '100';
      if (shellBar) shellBar.style.transform = 'scaleX(1)';
      setTimeout(() => {
        if (shell) {
          shell.classList.add('done');
          setTimeout(() => { shell.style.display = 'none'; }, 550);
        }
      }, 220);
    } else {
      if (shellCount) shellCount.textContent = ('00' + count).slice(-3);
      if (shellBar) shellBar.style.transform = `scaleX(${count / 100})`;
    }
  }, 40);

  // 2. LIVE LOCAL TIME CLOCK (IST / Davangere)
  const clockEl = document.getElementById('localClock');
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).replace(':', ' ');
    clockEl.textContent = timeStr;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 3. INTERACTIVE 3D DITHERED HERO SPHERE CANVAS (Lavender + Mint + Orange Palette)
  let heroSpinSpeed = 1.0;
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas) {
    let { w: width, h: height, ctx } = fitCanvas(heroCanvas);
    let cx = width / 2;
    let cy = height / 2;
    let radius = Math.min(width, height) * 0.37;
    let targetRotX = 0.25, targetRotY = 0;
    let rotX = 0.25, rotY = 0;

    const numPoints = 850;
    const points = [];
    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(-1 + (2 * i) / numPoints);
      const theta = Math.sqrt(numPoints * Math.PI) * phi;
      points.push({
        nx: Math.cos(theta) * Math.sin(phi),
        ny: Math.sin(theta) * Math.sin(phi),
        nz: Math.cos(phi)
      });
    }

    function resizeHero() {
