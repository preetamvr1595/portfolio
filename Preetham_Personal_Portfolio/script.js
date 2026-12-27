/* ==========================================================================
   PREETHAM V R — "ATELIER NEURAL" INTERACTIVE ENGINE
   Original Palette Canvases (Vermilion / Teal-Jade / Saffron / Iris)
   + 3D Ploppy Robot + 🤖 Chatbot + Holographic 3D Tilt Business Card + Lab
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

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

  // 1. PRELOADER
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
      }, 200);
    } else {
      if (shellCount) shellCount.textContent = ('00' + count).slice(-3);
      if (shellBar) shellBar.style.transform = `scaleX(${count / 100})`;
    }
  }, 40);

  // 2. LIVE IST CLOCK
  const clockEl = document.getElementById('localClock');
  function updateClock() {
    if (!clockEl) return;
    clockEl.textContent = new Date().toLocaleTimeString('en-US', {
      timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false
    }).replace(':', ' ');
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 3. HERO 3D PARTICLE SPHERE (Vermilion + Teal-Jade + Saffron + Iris)
  let heroSpinSpeed = 1.0;
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas) {
    let { w: width, h: height, ctx } = fitCanvas(heroCanvas);
    let cx = width / 2, cy = height / 2, radius = Math.min(width, height) * 0.37;
    let targetRotX = 0.25, targetRotY = 0, rotX = 0.25, rotY = 0;

    const numPoints = 850;
    const points = [];
    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(-1 + (2 * i) / numPoints);
      const theta = Math.sqrt(numPoints * Math.PI) * phi;
      points.push({ nx: Math.cos(theta) * Math.sin(phi), ny: Math.sin(theta) * Math.sin(phi), nz: Math.cos(phi) });
    }

    window.addEventListener('resize', () => {
      const res = fitCanvas(heroCanvas);
      width = res.w; height = res.h; ctx = res.ctx;
      cx = width / 2; cy = height / 2; radius = Math.min(width, height) * 0.37;
    });

    window.addEventListener('mousemove', (e) => {
      const rect = heroCanvas.getBoundingClientRect();
      targetRotY = Math.max(-1.4, Math.min(1.4, ((e.clientX - rect.left - cx) / Math.max(width, 200)) * 1.1));
      targetRotX = Math.max(-1.2, Math.min(1.2, -((e.clientY - rect.top - cy) / Math.max(height, 200)) * 1.1));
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
        const x0 = pt.nx * radius, y0 = pt.ny * radius, z0 = pt.nz * radius;
        const x1 = x0 * cosY + z0 * sinY;
        const z1 = -x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;
        const fov = 440, scale = fov / (fov + z2);
        const px = cx + x1 * scale, py = cy + y2 * scale;
        if (z2 > -fov) {
          const depth = Math.max(0.14, (z2 + radius) / (2 * radius));
          const size = Math.max(1.0, scale * 2.05);
          if (z2 > radius * 0.32) ctx.fillStyle = `rgba(255, 138, 101, ${depth * 0.96})`;      // Warm Vermilion
          else if (pt.nx > 0.15 && pt.ny < 0.15) ctx.fillStyle = `rgba(45, 212, 191, ${depth * 0.94})`; // Teal-Jade
          else if (pt.nx < -0.25 && pt.ny > 0.15) ctx.fillStyle = `rgba(244, 169, 56, ${depth * 0.9})`; // Saffron
          else ctx.fillStyle = `rgba(167, 139, 250, ${depth * 0.72})`;                           // Soft Iris
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(renderHero);
    }
    requestAnimationFrame(renderHero);
  }

  // 4. 5-LAYER NEURAL NETWORK CANVAS (Vermilion / Saffron / Teal / Iris)
  const neuralCanvas = document.getElementById('neuralNetworkCanvas');
  if (neuralCanvas) {
    let { w: nW, h: nH, ctx: nCtx } = fitCanvas(neuralCanvas);
    let nMouseX = -1000, nMouseY = -1000, nBurstTime = 0;

    const layers = [
      { name: 'INPUT', count: 5, color: '#FF9478' },
      { name: 'DENSE L1', count: 7, color: '#F4A938' },
      { name: 'ATTN L2', count: 7, color: '#2DD4BF' },
      { name: 'LATENT', count: 5, color: '#A78BFA' },
      { name: 'OUTPUT', count: 3, color: '#2DD4BF' }
    ];
    const nodes = [], connections = [], pulses = [];

    function initNetwork() {
      const res = fitCanvas(neuralCanvas);
      nW = res.w; nH = res.h; nCtx = res.ctx;
      nodes.length = 0; connections.length = 0; pulses.length = 0;
      const padX = nW < 460 ? 36 : 62, padY = 58;
      const availW = Math.max(120, nW - padX * 2), availH = Math.max(160, nH - padY * 2 - 20);

      layers.forEach((layer, lIdx) => {
        const x = padX + (lIdx / (layers.length - 1)) * availW;
        const stepY = availH / (layer.count - 1 || 1);
        for (let i = 0; i < layer.count; i++) {
          nodes.push({ layer: lIdx, index: i, x, y: padY + 14 + i * stepY, radius: 5.5, glow: 0, color: layer.color });
        }
      });

      for (let l = 0; l < layers.length - 1; l++) {
        const curr = nodes.filter(n => n.layer === l), next = nodes.filter(n => n.layer === l + 1);
        curr.forEach(src => next.forEach(dst => {
          const dist = Math.abs(src.index - dst.index);
          if (Math.random() < (dist <= 2 ? 0.92 : dist <= 4 ? 0.5 : 0.2) || src.index === dst.index) {
            connections.push({ source: src, target: dst, weight: 0.25 + Math.random() * 0.75, active: false });
          }
        }));
      }

      for (let p = 0; p < 34; p++) {
        pulses.push({ conn: connections[Math.floor(Math.random() * connections.length)], progress: Math.random(), speed: 0.008 + Math.random() * 0.011, tone: p % 3 });
      }
    }
    initNetwork();
    window.addEventListener('resize', initNetwork);
    neuralCanvas.addEventListener('mousemove', (e) => { const r = neuralCanvas.getBoundingClientRect(); nMouseX = e.clientX - r.left; nMouseY = e.clientY - r.top; });
    neuralCanvas.addEventListener('mouseleave', () => { nMouseX = -1000; nMouseY = -1000; });
    neuralCanvas.addEventListener('click', () => { nBurstTime = 1.0; playSyntheticClick(); });

    let nTime = 0;
    function renderCleanNeural() {
      if (!nCtx) return;
      nCtx.clearRect(0, 0, nW, nH);
      nTime += 0.022;
      if (nBurstTime > 0) nBurstTime = Math.max(0, nBurstTime - 0.016);

      let nearest = null, minDist = 42;
      nodes.forEach(n => { const d = Math.hypot(n.x - nMouseX, n.y - nMouseY); if (d < minDist) { minDist = d; nearest = n; } });
      connections.forEach(c => { c.active = false; });
      nodes.forEach(n => {
        if (nearest && n === nearest) n.glow = Math.min(1, n.glow + 0.16);
        else if (nearest && n.layer === nearest.layer + 1 && connections.some(c => c.source === nearest && c.target === n)) n.glow = Math.max(n.glow, 0.72);
        else n.glow *= 0.92;
        if (nBurstTime > 0) n.glow = Math.max(n.glow, nBurstTime * 0.9);
      });
      if (nearest) connections.forEach(c => { if (c.source === nearest || c.target === nearest) c.active = true; });

      connections.forEach(c => {
        const { source: src, target: dst } = c;
        nCtx.beginPath();
        nCtx.moveTo(src.x, src.y);
        nCtx.bezierCurveTo(src.x + (dst.x - src.x) * 0.45, src.y, src.x + (dst.x - src.x) * 0.55, dst.y, dst.x, dst.y);
        if (c.active || nBurstTime > 0.12) { nCtx.strokeStyle = 'rgba(45, 212, 191, 0.8)'; nCtx.lineWidth = 1.9; }
        else { nCtx.strokeStyle = `rgba(255, 148, 120, ${0.11 + c.weight * 0.16})`; nCtx.lineWidth = 0.9 + c.weight * 0.6; }
        nCtx.stroke();
      });

      pulses.forEach(p => {
        if (!p.conn) return;
        p.progress += p.speed * (1 + nBurstTime * 2.4);
        if (p.progress >= 1) { p.progress = 0; p.conn = connections[Math.floor(Math.random() * connections.length)]; }
        const { source: src, target: dst } = p.conn, t = p.progress;
        const cp1 = src.x + (dst.x - src.x) * 0.45, cp2 = src.x + (dst.x - src.x) * 0.55;
        const cx = Math.pow(1 - t, 3) * src.x + 3 * Math.pow(1 - t, 2) * t * cp1 + 3 * (1 - t) * t * t * cp2 + t * t * t * dst.x;
        const cy = Math.pow(1 - t, 3) * src.y + 3 * Math.pow(1 - t, 2) * t * src.y + 3 * (1 - t) * t * t * dst.y + t * t * t * dst.y;
        const col = p.tone === 0 ? '#2DD4BF' : p.tone === 1 ? '#FF8A65' : '#F4A938';
        nCtx.fillStyle = col; nCtx.shadowColor = col; nCtx.shadowBlur = 9;
        nCtx.beginPath(); nCtx.arc(cx, cy, 2.5 * (1 + nBurstTime * 0.45), 0, Math.PI * 2); nCtx.fill(); nCtx.shadowBlur = 0;
      });

      nodes.forEach(n => {
        const r = n.radius + Math.sin(nTime * 2.4 + n.index * 0.7) * 0.55 + n.glow * 2.6;
        if (n.glow > 0.08) {
          const halo = r + 10 + n.glow * 10;
          const g = nCtx.createRadialGradient(n.x, n.y, r, n.x, n.y, halo);
          g.addColorStop(0, n.glow > 0.45 ? 'rgba(45, 212, 191, 0.5)' : 'rgba(232, 93, 58, 0.45)');
          g.addColorStop(1, 'transparent');
          nCtx.fillStyle = g; nCtx.beginPath(); nCtx.arc(n.x, n.y, halo, 0, Math.PI * 2); nCtx.fill();
        }
        nCtx.fillStyle = '#13111E'; nCtx.beginPath(); nCtx.arc(n.x, n.y, r, 0, Math.PI * 2); nCtx.fill();
        nCtx.strokeStyle = n.glow > 0.35 ? '#2DD4BF' : n.color; nCtx.lineWidth = 2; nCtx.stroke();
        nCtx.fillStyle = n.glow > 0.35 ? '#2DD4BF' : '#FFFFFF'; nCtx.beginPath(); nCtx.arc(n.x, n.y, 2.2, 0, Math.PI * 2); nCtx.fill();
      });

      layers.forEach((layer, idx) => {
        const first = nodes.find(n => n.layer === idx);
        if (!first) return;
        nCtx.fillStyle = idx === 2 ? '#2DD4BF' : 'rgba(255, 255, 255, 0.65)';
        nCtx.font = '700 10px "JetBrains Mono", monospace'; nCtx.textAlign = 'center';
        nCtx.fillText(layer.name, first.x, 34);
      });
      requestAnimationFrame(renderCleanNeural);
    }
    requestAnimationFrame(renderCleanNeural);
  }

  // 5. THREE PILLAR CANVASES (Vermilion, Saffron, Iris, Teal-Jade)
  const rayCanvas = document.getElementById('radialRayCanvas');
  if (rayCanvas) {
    let { w: rW, h: rH, ctx: rCtx } = fitCanvas(rayCanvas);
    let rAngle = 0;
