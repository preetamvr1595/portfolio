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
    window.addEventListener('resize', () => { const res = fitCanvas(rayCanvas); rW = res.w; rH = res.h; rCtx = res.ctx; });
    function renderRays() {
      if (!rCtx) return;
      rCtx.clearRect(0, 0, rW, rH);
      const cx = rW / 2, cy = rH / 2; rAngle += 0.003;
      for (let i = 0; i < 160; i++) {
        const theta = (i / 160) * Math.PI * 2 + rAngle;
        const len = Math.max(rW, rH) * 0.65 + Math.sin(theta * 8 + rAngle * 5) * 18;
        const a = 0.12 + Math.abs(Math.sin(theta * 4)) * 0.55;
        rCtx.strokeStyle = i % 4 === 0 ? `rgba(244, 169, 56, ${a})` : `rgba(232, 93, 58, ${a * 0.85})`;
        rCtx.lineWidth = 1.05;
        rCtx.beginPath(); rCtx.moveTo(cx + Math.cos(theta) * 26, cy + Math.sin(theta) * 26); rCtx.lineTo(cx + Math.cos(theta) * len, cy + Math.sin(theta) * len); rCtx.stroke();
      }
      rCtx.strokeStyle = '#2DD4BF'; rCtx.shadowColor = '#2DD4BF'; rCtx.shadowBlur = 14; rCtx.lineWidth = 2.6;
      rCtx.beginPath(); rCtx.arc(cx, cy, 24, 0, Math.PI * 2); rCtx.stroke(); rCtx.shadowBlur = 0;
      requestAnimationFrame(renderRays);
    }
    requestAnimationFrame(renderRays);
  }

  const waveCanvas = document.getElementById('topoWaveCanvas');
  if (waveCanvas) {
    let { w: wW, h: wH, ctx: wCtx } = fitCanvas(waveCanvas);
    let wTime = 0;
    window.addEventListener('resize', () => { const res = fitCanvas(waveCanvas); wW = res.w; wH = res.h; wCtx = res.ctx; });
    function renderWave() {
      if (!wCtx) return;
      wCtx.clearRect(0, 0, wW, wH); wTime += 0.022;
      const lines = 18, stepY = (wH - 56) / lines;
      wCtx.lineWidth = 1.35;
      for (let j = 0; j < lines; j++) {
        const baseY = 40 + j * stepY, a = 0.28 + (j / lines) * 0.72;
        wCtx.beginPath();
        wCtx.strokeStyle = j % 3 === 0 ? `rgba(255, 138, 101, ${a * 0.9})` : `rgba(167, 139, 250, ${a})`;
        for (let x = 0; x <= wW; x += 10) {
          const nx = (x - wW / 2) / (wW * 0.34), bell = Math.exp(-nx * nx * 2);
          const y = baseY - Math.sin(nx * 6 + wTime + j * 0.4) * 26 * bell;
          if (x === 0) wCtx.moveTo(x, y); else wCtx.lineTo(x, y);
        }
        wCtx.stroke();
      }
      requestAnimationFrame(renderWave);
    }
    requestAnimationFrame(renderWave);
  }

  const mapCanvas = document.getElementById('matrixMapCanvas');
  if (mapCanvas) {
    let { w: sW, h: sH, ctx: sCtx } = fitCanvas(mapCanvas);
    let sMouseX = -1000, sMouseY = -1000, sTime = 0;
    window.addEventListener('resize', () => { const res = fitCanvas(mapCanvas); sW = res.w; sH = res.h; sCtx = res.ctx; });
    mapCanvas.addEventListener('mousemove', (e) => { const r = mapCanvas.getBoundingClientRect(); sMouseX = e.clientX - r.left; sMouseY = e.clientY - r.top; });
    mapCanvas.addEventListener('mouseleave', () => { sMouseX = -1000; sMouseY = -1000; });

    function renderSpectrogram() {
      if (!sCtx) return;
      sCtx.clearRect(0, 0, sW, sH); sTime += 0.022;
      const numBands = 14, stepY = (sH - 56) / numBands;
      for (let b = 0; b < numBands; b++) {
        const baseY = 30 + b * stepY, nb = (b - numBands / 2) / (numBands / 2), a = 0.25 + (1 - Math.abs(nb)) * 0.72;
        const accent = b === 6 || b === 7;
        sCtx.beginPath();
        sCtx.strokeStyle = accent ? `rgba(45, 212, 191, ${a})` : (b % 2 === 0 ? `rgba(244, 169, 56, ${a * 0.65})` : `rgba(232, 93, 58, ${a * 0.55})`);
        sCtx.lineWidth = accent ? 1.85 : 1.05;
        for (let x = 0; x <= sW; x += 8) {
          const nx = (x - sW / 2) / (sW * 0.42), bell = Math.exp(-nx * nx * 1.5);
          let amp = (Math.sin(nx * 5 + sTime * 1.8 + b * 0.45) + Math.cos(nx * 9 - sTime * 1.2 + b * 0.3) * 0.4) * 20 * bell;
          if (sMouseX > 0) { const d = Math.hypot(x - sMouseX, baseY - sMouseY); if (d < 110) amp += Math.sin(d * 0.08 - sTime * 4) * (1 - d / 110) * 26; }
          if (x === 0) sCtx.moveTo(x, baseY + amp); else sCtx.lineTo(x, baseY + amp);
        }
        sCtx.stroke();
        if (accent) {
          for (let k = 0; k < 6; k++) {
            const tx = sW * (0.18 + k * 0.13), nx = (tx - sW / 2) / (sW * 0.42), bell = Math.exp(-nx * nx * 1.5);
            const ty = baseY + Math.sin(nx * 5 + sTime * 1.8 + b * 0.45) * 20 * bell;
            sCtx.fillStyle = '#2DD4BF'; sCtx.shadowColor = '#2DD4BF'; sCtx.shadowBlur = 8;
            sCtx.beginPath(); sCtx.arc(tx, ty, 2.7, 0, Math.PI * 2); sCtx.fill(); sCtx.shadowBlur = 0;
          }
        }
      }
      if (sMouseX > 10 && sMouseX < sW - 10) {
        sCtx.strokeStyle = 'rgba(244, 169, 56, 0.58)'; sCtx.lineWidth = 1; sCtx.setLineDash([4, 4]);
        sCtx.beginPath(); sCtx.moveTo(sMouseX, 12); sCtx.lineTo(sMouseX, sH - 12); sCtx.stroke(); sCtx.setLineDash([]);
        const dy = sMouseY > 0 && sMouseY < sH ? sMouseY : sH / 2;
        sCtx.fillStyle = '#E85D3A'; sCtx.beginPath(); sCtx.arc(sMouseX, dy, 4.5, 0, Math.PI * 2); sCtx.fill();
        sCtx.fillStyle = '#FFFFFF'; sCtx.font = '600 10px "JetBrains Mono", monospace';
        sCtx.textAlign = sMouseX > sW - 180 ? 'right' : 'left';
        sCtx.fillText(`SIG ${Math.round((sMouseX * 10) / sW)}kHz · 0.${Math.round(Math.abs(Math.sin(sTime + sMouseX * 0.01)) * 89 + 10)}`, sMouseX > sW - 180 ? sMouseX - 10 : sMouseX + 10, Math.min(sH - 14, Math.max(26, dy)));
      }
      requestAnimationFrame(renderSpectrogram);
    }
    requestAnimationFrame(renderSpectrogram);
  }

  // 6. FOOTER WAVE CANVAS
  const footerWaveCanvas = document.getElementById('footerWaveCanvas');
  if (footerWaveCanvas) {
    let { w: fW, h: fH, ctx: fCtx } = fitCanvas(footerWaveCanvas);
    let fTime = 0;
    window.addEventListener('resize', () => { const res = fitCanvas(footerWaveCanvas); fW = res.w; fH = res.h; fCtx = res.ctx; });
    function renderFooterWave() {
      if (!fCtx) return;
      fCtx.clearRect(0, 0, fW, fH); fTime += 0.016;
      const lines = 12, stepY = (fH - 20) / lines; fCtx.lineWidth = 1.15;
      for (let j = 0; j < lines; j++) {
        const baseY = 20 + j * stepY, a = 0.2 + (j / lines) * 0.62;
        fCtx.beginPath();
        fCtx.strokeStyle = j % 3 === 0 ? `rgba(45, 212, 191, ${a})` : (j % 3 === 1 ? `rgba(232, 93, 58, ${a * 0.85})` : `rgba(244, 169, 56, ${a * 0.7})`);
        for (let x = 0; x <= fW; x += 12) {
          const nx = (x - fW / 2) / (fW * 0.38), bell = Math.exp(-nx * nx * 1.8);
          const y = baseY - Math.sin(nx * 8 + fTime + j * 0.35) * 20 * bell;
          if (x === 0) fCtx.moveTo(x, y); else fCtx.lineTo(x, y);
        }
        fCtx.stroke();
      }
      requestAnimationFrame(renderFooterWave);
    }
    requestAnimationFrame(renderFooterWave);
  }

  // 7. 3D PLOPPY ROBOT AGENT (Warm Vermilion Ear Dials + Teal-Jade Visor Eyes)
  const robotCanvas = document.getElementById('ploppyRobotCanvas');
  const speechBubble = document.getElementById('ploppySpeechBubble');
  let ploppyBlink = false, ploppyBounce = 0, ploppySpeechIndex = 0;
  const ploppyPhrases = [
    "Tracking cursor coordinates... Neural pipelines running at 100%!",
    "F1 Race Predictor API is streaming live telemetry. Inference: 14ms.",
    "NexusDesk multi-agent graph loaded: LangGraph & LangChain active.",
    "Retinal fundus computer vision model ready. ROC-AUC: 0.94.",
    "Preetham's AI engineering stack verified. Ready to collaborate!",
    "Click me again to run another neural diagnostics test!"
  ];

  if (robotCanvas) {
    let { w: rW, h: rH, ctx: rCtx } = fitCanvas(robotCanvas);
    let rMouseX = 0, rMouseY = 0, rotY = 0, rotX = 0, eyeX = 0, eyeY = 0, animTime = 0;
    window.addEventListener('resize', () => { const res = fitCanvas(robotCanvas); rW = res.w; rH = res.h; rCtx = res.ctx; });
    window.addEventListener('mousemove', (e) => {
      const r = robotCanvas.getBoundingClientRect();
      rMouseX = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
      rMouseY = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
    });
    setInterval(() => { ploppyBlink = true; setTimeout(() => { ploppyBlink = false; }, 160); }, 3600);
    robotCanvas.parentElement.addEventListener('click', () => {
      playSyntheticClick(); ploppyBounce = 18;
      ploppySpeechIndex = (ploppySpeechIndex + 1) % ploppyPhrases.length;
      if (speechBubble) {
        speechBubble.innerHTML = `✦ <span class="b-hl">Ploppy:</span> &ldquo;${ploppyPhrases[ploppySpeechIndex]}&rdquo;`;
        speechBubble.style.transform = 'scale(1.03)';
        setTimeout(() => { speechBubble.style.transform = 'scale(1)'; }, 200);
      }
    });

    function renderPloppy() {
      if (!rCtx) return;
      rCtx.clearRect(0, 0, rW, rH); animTime += 0.03;
      if (ploppyBounce > 0) ploppyBounce *= 0.88;
      rotY += (rMouseX * 0.45 - rotY) * 0.08;
      rotX += (rMouseY * 0.35 - rotX) * 0.08;
      eyeX += (rMouseX * 12 - eyeX) * 0.12;
      eyeY += (rMouseY * 9 - eyeY) * 0.12;

      const cx = rW / 2, cy = rH / 2 - 4 + Math.sin(animTime) * 6 - ploppyBounce;
      rCtx.save();
      rCtx.translate(cx, cy);
      const sc = Math.min(1.22, Math.max(0.88, rW / 410));
      rCtx.scale(sc, sc);
      rCtx.translate(-cx, -cy);

      const sg = rCtx.createRadialGradient(cx, cy + 126, 10, cx, cy + 126, 86);
      sg.addColorStop(0, 'rgba(45, 212, 191, 0.28)'); sg.addColorStop(0.55, 'rgba(0,0,0,0.65)'); sg.addColorStop(1, 'transparent');
      rCtx.fillStyle = sg; rCtx.beginPath(); rCtx.ellipse(cx, cy + 126, 84, 18, 0, 0, Math.PI * 2); rCtx.fill();

      rCtx.save();
      rCtx.translate(cx, cy + 52); rCtx.rotate(rotY * 0.22);
      rCtx.fillStyle = '#1E1A2E'; rCtx.strokeStyle = 'rgba(232, 93, 58, 0.65)'; rCtx.lineWidth = 2;
      rCtx.beginPath(); rCtx.roundRect(-42, -10, 84, 68, 16); rCtx.fill(); rCtx.stroke();
      const pulse = (Math.sin(animTime * 3) + 1) * 0.5;
      rCtx.fillStyle = `rgba(244, 169, 56, ${0.45 + pulse * 0.55})`; rCtx.shadowColor = '#F4A938'; rCtx.shadowBlur = 12;
      rCtx.beginPath(); rCtx.roundRect(-16, 12, 32, 6, 3); rCtx.fill(); rCtx.shadowBlur = 0;
      rCtx.fillStyle = '#241F36'; rCtx.strokeStyle = 'rgba(255, 148, 120, 0.4)';
      rCtx.beginPath(); rCtx.roundRect(-54, -4, 12, 44, 6); rCtx.fill(); rCtx.stroke();
      rCtx.beginPath(); rCtx.roundRect(42, -4, 12, 44, 6); rCtx.fill(); rCtx.stroke();
      rCtx.fillStyle = '#151221';
      rCtx.beginPath(); rCtx.roundRect(-26, 58, 20, 34, 6); rCtx.fill(); rCtx.stroke();
      rCtx.beginPath(); rCtx.roundRect(6, 58, 20, 34, 6); rCtx.fill(); rCtx.stroke();
      rCtx.restore();

      rCtx.save();
      rCtx.translate(cx + rotY * 18, cy - 36 + rotX * 12); rCtx.rotate(rotY * 0.38);
      rCtx.fillStyle = '#1E1A2E'; rCtx.strokeStyle = '#E85D3A'; rCtx.lineWidth = 2.5;
      rCtx.shadowColor = '#E85D3A'; rCtx.shadowBlur = 12;
      rCtx.beginPath(); rCtx.arc(-82, 0, 14, 0, Math.PI * 2); rCtx.fill(); rCtx.stroke();
      rCtx.beginPath(); rCtx.arc(82, 0, 14, 0, Math.PI * 2); rCtx.fill(); rCtx.stroke();
      rCtx.shadowBlur = 0;

      rCtx.strokeStyle = 'rgba(244, 169, 56, 0.72)'; rCtx.lineWidth = 3;
      rCtx.beginPath(); rCtx.moveTo(-74, -4); rCtx.lineTo(-84, -42); rCtx.moveTo(74, -4); rCtx.lineTo(84, -42); rCtx.stroke();
      rCtx.fillStyle = '#2DD4BF'; rCtx.shadowColor = '#2DD4BF'; rCtx.shadowBlur = 10;
      rCtx.beginPath(); rCtx.arc(-84, -44, 4.5, 0, Math.PI * 2); rCtx.arc(84, -44, 4.5, 0, Math.PI * 2); rCtx.fill(); rCtx.shadowBlur = 0;

      rCtx.fillStyle = '#1B1728'; rCtx.strokeStyle = 'rgba(232, 93, 58, 0.55)'; rCtx.lineWidth = 2;
      rCtx.beginPath(); rCtx.roundRect(-75, -60, 150, 120, 28); rCtx.fill(); rCtx.stroke();
      rCtx.fillStyle = '#0D0B14'; rCtx.strokeStyle = 'rgba(45, 212, 191, 0.58)'; rCtx.lineWidth = 1.6;
      rCtx.beginPath(); rCtx.roundRect(-60, -46, 120, 92, 18); rCtx.fill(); rCtx.stroke();
      rCtx.fillStyle = 'rgba(45, 212, 191, 0.04)';
      for (let sl = -44; sl < 44; sl += 6) rCtx.fillRect(-58, sl, 116, 2);

      if (!ploppyBlink) {
        rCtx.shadowColor = '#2DD4BF'; rCtx.shadowBlur = 14; rCtx.fillStyle = '#2DD4BF';
        const drawEye = (sx, sy) => { for (let row = 0; row < 4; row++) for (let col = 0; col < 3; col++) rCtx.fillRect(sx + col * 7.3, sy + row * 7.3, 5.5, 5.5); };
        drawEye(-32 + eyeX, -12 + eyeY); drawEye(14 + eyeX, -12 + eyeY);
        rCtx.shadowBlur = 0;
      } else {
        rCtx.strokeStyle = '#2DD4BF'; rCtx.lineWidth = 3;
        rCtx.beginPath(); rCtx.moveTo(-32 + eyeX, -2 + eyeY); rCtx.lineTo(-12 + eyeX, -2 + eyeY); rCtx.moveTo(14 + eyeX, -2 + eyeY); rCtx.lineTo(34 + eyeX, -2 + eyeY); rCtx.stroke();
      }
      rCtx.restore(); rCtx.restore();
      requestAnimationFrame(renderPloppy);
    }
    requestAnimationFrame(renderPloppy);
  }

  // 8. CAPABILITY BENTO DECK SELECTION
  const capTiles = document.querySelectorAll('#capabilityDeck .bento-tile');
  capTiles.forEach(t => t.addEventListener('click', () => {
    capTiles.forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    playSyntheticClick();
  }));

  // 9. ADAPTIVE FLOATING GLASS DOCK (dark over [data-dark] sections, frosted light elsewhere)
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.dock-links .nav-link');
  const trackedSections = document.querySelectorAll('section[id]');

  function updateNav() {
    if (!nav) return;
    let isDark = false;
    document.querySelectorAll('section[data-dark]').forEach(sec => {
      const r = sec.getBoundingClientRect();
      if (r.top <= 96 && r.bottom > 48) isDark = true;
    });
    nav.classList.toggle('dark', isDark);
    nav.classList.toggle('light', !isDark);

    let current = '';
    const sp = window.scrollY + 180;
    trackedSections.forEach(sec => {
      if (sp >= sec.offsetTop && sp < sec.offsetTop + sec.offsetHeight) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => link.classList.toggle('on', link.getAttribute('href') === `#${current}`));
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // 10. 3 COLLECTIBLE STARS
  const starBtns = [document.getElementById('starBtn1'), document.getElementById('starBtn2'), document.getElementById('starBtn3')];
  const starCounter = document.getElementById('starCounter');
  const starsFound = new Set();
  starBtns.forEach((btn, idx) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      playSyntheticClick();
      if (starsFound.has(idx)) { starsFound.delete(idx); btn.textContent = '☆'; btn.classList.remove('starred'); }
      else {
        starsFound.add(idx); btn.textContent = '★'; btn.classList.add('starred');
        showToast(`Found star ${starsFound.size} of 3 ★`);
        if (starsFound.size === 3) setTimeout(() => showToast('✦✦✦ All 3 stars collected!'), 450);
      }
      if (starCounter) starCounter.textContent = starsFound.size;
    });
  });

  function showToast(msg) {
    document.querySelector('.custom-toast')?.remove();
    const t = document.createElement('div');
    t.className = 'custom-toast';
    t.style.cssText = 'position:fixed;top:84px;right:24px;z-index:1000;background:#13111E;color:#fff;border:1px solid #E85D3A;box-shadow:0 16px 36px rgba(0,0,0,0.35);padding:9px 16px;border-radius:999px;font-size:12px;font-weight:600;animation:fadeIn 0.25s ease;';
    t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.3s'; setTimeout(() => t.remove(), 300); }, 2400);
  }

  // 11. PROJECTS MODAL & FILTERS
  const projectsData = [
    { id: '01', title: 'F1 Race Predictor — Live API & Telemetry ML Pipeline', category: 'APPLIED ML · TELEMETRY', year: '2026', github: 'https://github.com/preetamvr1595/F1-Race-Predictor-Live-API-Data-Pipeline', live: 'https://f1-race-predictor-live-api-data-pipeline.onrender.com', overview: 'Real-time telemetry streaming and predictive ML pipeline for Formula 1 races outputting live podium probabilities.', features: ['Live FastF1 lap time, sector, and tire compound ingestion.', 'Rolling degradation slopes & circuit history feature engineering.', 'Gradient-boosted ensembles with <18ms inference latency.', 'Deployed live on Render.'], stack: ['Python', 'FastF1', 'Scikit-learn', 'XGBoost', 'Docker', 'Render'] },
    { id: '02', title: 'NexusDesk — Multi-Agent AI IT Service Desk', category: 'MULTI-AGENT AI · LANGGRAPH', year: '2026', github: 'https://github.com/preetamvr1595/NexusDesk-AI-IT-Service-Desk', overview: 'Autonomous multi-agent ITSM system powered by LangGraph, LangChain, Flask, and local Ollama inference.', features: ['Router -> Triage -> Knowledge Retrieval -> Resolution Agent graph.', 'Session state memory with human-in-the-loop escalation.', 'Privacy-preserving offline local LLM via Ollama.', 'Structured JSON ticket lifecycle APIs.'], stack: ['LangGraph', 'LangChain', 'Ollama', 'Flask', 'Python', 'Vector DB'] },
    { id: '03', title: 'AI-Detection & Content Humanizer Platform', category: 'NLP · STYLOMETRY', year: '2026', github: 'https://github.com/preetamvr1595/AI-Detection-Humanizer', overview: 'ML system computing linguistic entropy, perplexity, and burstiness to flag AI prose and rewrite syntax naturally.', features: ['Cross-token perplexity and sentence variance extraction.', 'Supervised LLM vs. human text classifier.', 'Style-transfer humanizer removing repetitive rhythms.', 'Side-by-side probability scoring dashboard.'], stack: ['Python', 'NLP', 'Scikit-learn', 'FastAPI'] },
    { id: '04', title: 'Mental Health AI Companion & Empathy Engine', category: 'CONVERSATIONAL AI', year: '2026', github: 'https://github.com/preetamvr1595/-Mental-Health-Chatbot', overview: 'Empathetic conversational AI classifying distress signals in real time for supportive listening and crisis triage.', features: ['Multi-label emotion classification.', 'Adaptive active-listening validation templates.', 'Crisis keyword safety hotline escalation.', 'Mood timeline chat interface.'], stack: ['TypeScript', 'Sentiment AI', 'REST API'] },
    { id: '05', title: 'Diabetic Retinopathy — Medical Vision Screening', category: 'COMPUTER VISION · HEALTHCARE AI', year: '2026', github: 'https://github.com/preetamvr1595/Diabetic-Retinopathy-Novel-Filter', overview: 'Deep learning CNN grading 5 severity stages of diabetic retinopathy using novel CLAHE filtering and spatial attention.', features: ['Novel CLAHE normalization and circular optic masking.', 'Transfer learning CNN with spatial attention.', '5 clinical severity stage predictions.', 'ROC-AUC of 0.94 validation score.'], stack: ['PyTorch', 'OpenCV', 'CNNs', 'CLAHE'] },
    { id: '06', title: 'InsightAI — Automated EDA & Analytics', category: 'DATA ANALYTICS', year: '2026', github: 'https://github.com/preetamvr1595/InsightAI-Analytics', overview: 'Automated exploratory data analysis platform uncovering correlations, skewness, and anomalies with zero boilerplate.', features: ['Automated type inference and imputation.', 'Skewness and multicollinearity diagnostics.', 'Executive visual summary dashboard.', 'Exportable analytical reports.'], stack: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Power BI'] },
    { id: '07', title: 'Bengaluru Real Estate — Valuation ML', category: 'ML PIPELINES', year: '2026', github: 'https://github.com/preetamvr1595/bengaluru-real-estate-analytics-ml', overview: 'Valuation pipeline on 13,000+ property records with unit normalization, std-dev outlier removal, and 200+ area encodings.', features: ['Mixed area unit & BHK cleaning.', 'Location-grouped std-dev outlier elimination.', 'One-hot encoding across 200+ micro-locations.', 'Validated regression RMSE and R2 benchmarks.'], stack: ['Scikit-learn', 'Python', 'FastAPI'] },
    { id: '08', title: 'Luxury E-Commerce Jewellery Platform', category: 'FULL-STACK WEB', year: '2026', github: 'https://github.com/preetamvr1595/jewellers', live: 'https://jewellers-q3kn.onrender.com', overview: 'Responsive luxury jewellery showcase deployed live on Render with filterable gold & diamond catalogs.', features: ['Live cloud store on Render.', 'Material, purity & collection filtering.', 'Dynamic weight & rate calculations.', 'Editorial mobile-first UX.'], stack: ['JavaScript', 'HTML5', 'CSS3', 'Render'] },
    { id: '09', title: 'WhatsApp CRM & Broadcast Engine', category: 'SAAS & API AUTOMATION', year: '2026', github: 'https://github.com/preetamvr1595/whatsapp-crm', overview: 'Self-hostable WhatsApp CRM built with Next.js 16, Supabase, and Meta Cloud API.', features: ['Direct Meta Cloud API webhook integration.', 'Shared team inbox with agent tagging.', 'Customer CDP & pipeline tracking.', 'Opt-in compliant broadcast scheduler.'], stack: ['Next.js 16', 'TypeScript', 'Supabase', 'Meta API'] },
    { id: '10', title: 'SANJEEVANI-X (UB-1104) Emergency Grid', category: 'EMERGENCY AI · VISION', year: '2026', github: 'https://github.com/preetamvr1595/UB-1104', overview: 'AI emergency response grid for low-light/fog visual enhancement and rapid geo-spatial dispatch triage.', features: ['Real-time degraded feed luminance restoration.', 'Spatial incident clustering for dispatch triage.', 'Situational awareness HUD grid.', 'Edge-ready modular design.'], stack: ['Computer Vision', 'Deep Learning', 'Emergency AI'] }
  ];

  const modal = document.getElementById('projectModal');
  const openModal = (idx) => {
    const p = projectsData[idx]; if (!p || !modal) return;
    document.getElementById('modalTag').textContent = `${p.id} / 10 · ${p.category} · ${p.year}`;
    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalContent').innerHTML = `
      <p style="margin-bottom:14px;color:var(--ink);font-weight:500;">${p.overview}</p>
      <h4>Technical Highlights</h4>
      <ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
      <h4>Stack</h4>
      <div class="chip-row" style="margin-top:8px;">${p.stack.map(s => `<span class="soft-chip sage">${s}</span>`).join('')}</div>
      ${p.live ? `<div style="margin-top:18px;"><a class="btn-outline sm" href="${p.live}" target="_blank" rel="noreferrer">Launch Live App &nearr;</a></div>` : ''}
    `;
    document.getElementById('modalGithub').href = p.github;
    modal.classList.add('open'); document.body.style.overflow = 'hidden';
  };
  const closeModal = () => { if (modal) { modal.classList.remove('open'); document.body.style.overflow = ''; } };
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  document.querySelectorAll('.open-modal-btn').forEach(b => b.addEventListener('click', () => openModal(parseInt(b.dataset.projectIndex, 10))));

  const filterBtns = document.querySelectorAll('.filter-btn');
  const pCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active');
    const f = btn.dataset.filter;
    pCards.forEach(c => {
      const ok = f === 'all' || c.dataset.category === f;
      c.style.display = ok ? 'flex' : 'none';
      if (ok) c.style.animation = 'fadeIn 0.25s ease';
    });
  }));

  // 13. FAQ ACCORDION & TABS
  const fqItems = document.querySelectorAll('#fqList .fq-i');
  fqItems.forEach(item => {
    const q = item.querySelector('.fq-q');
    q?.addEventListener('click', () => {
      const was = item.classList.contains('open');
      fqItems.forEach(o => { o.classList.remove('open'); o.querySelector('.fq-q')?.setAttribute('aria-expanded', 'false'); });
      if (!was) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); }
    });
  });
  const fqTabs = document.querySelectorAll('.faq-tab');
  fqTabs.forEach(tab => tab.addEventListener('click', () => {
    fqTabs.forEach(t => t.classList.remove('on')); tab.classList.add('on');
    const f = tab.dataset.f;
    fqItems.forEach(i => { i.style.display = (f === 'all' || i.dataset.cat === f) ? 'block' : 'none'; });
  }));

  // 14. PLOPPY AI CHATBOT DRAWER (Preserves 🤖!)
  const drawer = document.getElementById('chatDrawer');
  const tip = document.getElementById('assistantTooltip');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');
  document.getElementById('tooltipClose')?.addEventListener('click', (e) => { e.stopPropagation(); if (tip) tip.style.display = 'none'; });

  const toggleChat = () => {
    if (!drawer) return;
    drawer.classList.toggle('open');
    if (drawer.classList.contains('open')) { if (tip) tip.style.display = 'none'; chatInput?.focus(); }
  };
  document.getElementById('assistantTrigger')?.addEventListener('click', toggleChat);
  document.getElementById('assistantTrigger')?.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleChat(); } });
  document.getElementById('chatClose')?.addEventListener('click', toggleChat);
  document.getElementById('talkWithPloppyBtn')?.addEventListener('click', toggleChat);
  document.getElementById('faqAskPloppyBtn')?.addEventListener('click', toggleChat);

  const kb = {
    live: "Two live cloud deployments are online on Render: 1) F1 Race Predictor (f1-race-predictor-live-api-data-pipeline.onrender.com) and 2) Luxury Jewellery Platform (jewellers-q3kn.onrender.com).",
    projects: "Preetham built 10 projects: F1 Race Predictor (Live), NexusDesk (LangGraph Multi-Agent), AI Detection & Humanizer, Mental Health Companion, Diabetic Retinopathy CNN (AUC 0.94), InsightAI Analytics, Bengaluru Real Estate ML, Luxury Jewellery Store (Live), WhatsApp CRM (Next.js 16), and SANJEEVANI-X Emergency Grid.",
    skills: "Core stack: Python, PyTorch, Scikit-learn, XGBoost, LangGraph, LangChain, Ollama, OpenCV, Pandas, NumPy, FastAPI, Next.js 16, TypeScript, Supabase, SQL, Docker, Power BI, and core Mathematics.",
    about: "Preetham V R is a final-year MCA student in AI & Data Analytics at GM University, Davangere, Karnataka.",
    contact: "Email: preetamvr962002@gmail.com | LinkedIn: linkedin.com/in/preetham-v-r-865770378 | GitHub: github.com/preetamvr1595 | Live: portfolio-lime-eight-d4nwl00cu2.vercel.app"
  };

  function handleQuery(q) {
    if (!q || !q.trim() || !chatMessages) return;
    const u = document.createElement('div'); u.className = 'msg user'; u.textContent = q; chatMessages.appendChild(u);
    if (chatInput) chatInput.value = '';
    const l = q.toLowerCase();
    let r = "I'm Ploppy 🤖! Ask about Preetham's 10 projects, live Render apps, skills, education, or how to hire him.";
    if (l.includes('live') || l.includes('deploy') || l.includes('f1') || l.includes('jewel')) r = kb.live;
    else if (l.includes('project') || l.includes('work') || l.includes('built')) r = kb.projects;
    else if (l.includes('skill') || l.includes('stack') || l.includes('python') || l.includes('tech')) r = kb.skills;
    else if (l.includes('about') || l.includes('who') || l.includes('college')) r = kb.about;
    else if (l.includes('contact') || l.includes('email') || l.includes('hire')) r = kb.contact;
    chatMessages.scrollTop = chatMessages.scrollHeight;
    setTimeout(() => { const b = document.createElement('div'); b.className = 'msg bot'; b.textContent = r; chatMessages.appendChild(b); chatMessages.scrollTop = chatMessages.scrollHeight; }, 320);
  }
  document.getElementById('chatSendBtn')?.addEventListener('click', () => handleQuery(chatInput?.value));
  chatInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleQuery(chatInput.value); });
  document.querySelectorAll('.prompt-btn').forEach(b => b.addEventListener('click', () => handleQuery(b.dataset.prompt)));

  // 15. ORIGINAL 3D TILT HOLOGRAPHIC BUSINESS CARD + FORM
  const holoWrap = document.getElementById('holoWrap');
  const pwCard = document.getElementById('pwCard');
  const sheen = document.getElementById('holoSheen');
  const tkName = document.getElementById('tkName');
  const senderName = document.getElementById('senderName');

  senderName?.addEventListener('input', () => { if (tkName) tkName.textContent = senderName.value.trim() || 'Your Name'; });

  if (holoWrap && pwCard) {
    holoWrap.addEventListener('mousemove', (e) => {
      const r = holoWrap.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 14, ry = (px - 0.5) * 16;
      const flip = pwCard.classList.contains('flip') ? 180 : 0;
      pwCard.style.transform = `rotateX(${rx}deg) rotateY(${flip + ry}deg)`;
      if (sheen) sheen.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.22), transparent 55%)`;
    });
    holoWrap.addEventListener('mouseleave', () => {
      pwCard.style.transform = pwCard.classList.contains('flip') ? 'rotateY(180deg)' : '';
    });
  }
  const flipCard = () => {
    if (!pwCard) return;
    pwCard.classList.toggle('flip');
    pwCard.style.transform = pwCard.classList.contains('flip') ? 'rotateY(180deg)' : '';
    playSyntheticClick();
  };
  pwCard?.addEventListener('click', flipCard);
  pwCard?.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipCard(); } });
  document.getElementById('flipPassBtn')?.addEventListener('click', flipCard);

  document.getElementById('terminalForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = document.getElementById('senderName').value.trim();
    const em = document.getElementById('senderEmail').value.trim();
    const msg = document.getElementById('senderMessage').value.trim();
    if (!n || !em || !msg) return showToast('Please fill out all fields.');
    pwCard?.classList.remove('flip');
    pwCard?.classList.add('stamped');
    if (pwCard) pwCard.style.transform = '';
    window.location.href = `mailto:preetamvr962002@gmail.com?subject=${encodeURIComponent(`Portfolio Inquiry from ${n}`)}&body=${encodeURIComponent(`Hi Preetham,\n\n${msg}\n\nFrom: ${n} (${em})`)}`;
    showToast('Card stamped! Opening email client...');
  });

  // 16. LAB CONTROLS
  document.getElementById('toggleNegativeMode')?.addEventListener('click', () => {
    document.documentElement.classList.toggle('negative-mode');
    showToast(document.documentElement.classList.contains('negative-mode') ? 'Negative Mode: ON' : 'Negative Mode: OFF');
  });
  document.getElementById('toggleAudio')?.addEventListener('click', () => { playSyntheticClick(); showToast('Synth Ping ♪'); });
  document.getElementById('triggerGlobeSpin')?.addEventListener('click', () => {
    heroSpinSpeed = 5.2; showToast('Orb Velocity Boosted ↗');
    setTimeout(() => { heroSpinSpeed = 1.0; }, 2600);
  });

  function playSyntheticClick() {
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(760, ac.currentTime); o.frequency.exponentialRampToValueAtTime(220, ac.currentTime + 0.08);
      g.gain.setValueAtTime(0.08, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.08);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.08);
    } catch (_) {}
  }

  // 17. COOKIE PILL, CURSOR & MOBILE MENU
  const cb = document.getElementById('cookieBanner');
  if (localStorage.getItem('pv_consent')) cb?.classList.add('hidden');
  document.getElementById('cookieAccept')?.addEventListener('click', () => { localStorage.setItem('pv_consent', 'ok'); cb?.classList.add('hidden'); });
  document.getElementById('cookieDecline')?.addEventListener('click', () => { localStorage.setItem('pv_consent', 'hide'); cb?.classList.add('hidden'); });

  const cursor = document.getElementById('customCursor');
  if (cursor && window.innerWidth > 1024) {
    window.addEventListener('mousemove', (e) => { cursor.style.left = `${e.clientX}px`; cursor.style.top = `${e.clientY}px`; });
    document.querySelectorAll('a, button, input, textarea, .project-card, .holo-card, .bento-tile').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  const burger = document.getElementById('mobileMenuBtn'), mDrawer = document.getElementById('mobileDrawer');
  if (burger && mDrawer) {
    burger.addEventListener('click', () => {
      const open = mDrawer.hasAttribute('hidden');
      if (open) mDrawer.removeAttribute('hidden'); else mDrawer.setAttribute('hidden', '');
      burger.setAttribute('aria-expanded', String(open));
    });
    mDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { mDrawer.setAttribute('hidden', ''); burger.setAttribute('aria-expanded', 'false'); }));
  }
});
