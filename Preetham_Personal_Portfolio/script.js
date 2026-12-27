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
      const res = fitCanvas(heroCanvas);
      width = res.w; height = res.h; ctx = res.ctx;
      cx = width / 2; cy = height / 2;
      radius = Math.min(width, height) * 0.37;
    }
    window.addEventListener('resize', resizeHero);

    window.addEventListener('mousemove', (e) => {
      const rect = heroCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left - cx;
      const y = e.clientY - rect.top - cy;
      targetRotY = Math.max(-1.4, Math.min(1.4, (x / Math.max(width, 200)) * 1.1));
      targetRotX = Math.max(-1.2, Math.min(1.2, -(y / Math.max(height, 200)) * 1.1));
    });

    function renderHero() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      rotX += (targetRotX - rotX) * 0.045 + 0.0012 * heroSpinSpeed;
      rotY += (targetRotY - rotY) * 0.045 + 0.0038 * heroSpinSpeed;

      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);

      for (let i = 0; i < points.length; i++) {
        const pt = points[i];
        const px0 = pt.nx * radius;
        const py0 = pt.ny * radius;
        const pz0 = pt.nz * radius;

        const x1 = px0 * cosY + pz0 * sinY;
        const z1 = -px0 * sinY + pz0 * cosY;
        const y2 = py0 * cosX - z1 * sinX;
        const z2 = py0 * sinX + z1 * cosX;

        const fov = 440;
        const scale = fov / (fov + z2);
        const px = cx + x1 * scale;
        const py = cy + y2 * scale;

        if (z2 > -fov) {
          const depth = Math.max(0.14, (z2 + radius) / (2 * radius));
          const size = Math.max(1.0, scale * 2.05);
          if (z2 > radius * 0.34) {
            ctx.fillStyle = `rgba(240, 215, 255, ${depth * 0.96})`; // Lavender
          } else if (pt.nx > 0.2 && pt.ny < 0.1) {
            ctx.fillStyle = `rgba(52, 211, 153, ${depth * 0.94})`; // Mint
          } else if (pt.nx < -0.35 && pt.ny > 0.25) {
            ctx.fillStyle = `rgba(255, 169, 70, ${depth * 0.9})`; // Orange
          } else {
            ctx.fillStyle = `rgba(147, 197, 253, ${depth * 0.72})`; // Soft Sky
          }
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(renderHero);
    }
    requestAnimationFrame(renderHero);
  }

  // 4. INTERACTIVE 5-LAYER NEURAL NETWORK CANVAS
  const neuralCanvas = document.getElementById('neuralNetworkCanvas');
  if (neuralCanvas) {
    let { w: nW, h: nH, ctx: nCtx } = fitCanvas(neuralCanvas);
    let nMouseX = -1000, nMouseY = -1000;
    let nBurstTime = 0;

    const layers = [
      { name: 'INPUT', count: 5, color: '#f0d7ff' },
      { name: 'DENSE L1', count: 7, color: '#93c5fd' },
      { name: 'ATTN L2', count: 7, color: '#34d399' },
      { name: 'LATENT', count: 5, color: '#ffa946' },
      { name: 'OUTPUT', count: 3, color: '#34d399' }
    ];

    const nodes = [];
    const connections = [];
    const pulses = [];

    function initNetwork() {
      const res = fitCanvas(neuralCanvas);
      nW = res.w; nH = res.h; nCtx = res.ctx;
      nodes.length = 0;
      connections.length = 0;
      pulses.length = 0;

      const padX = nW < 460 ? 36 : 62;
