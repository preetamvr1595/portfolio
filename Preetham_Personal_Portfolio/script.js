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
      const padY = 58;
      const availableW = Math.max(120, nW - padX * 2);
      const availableH = Math.max(160, nH - padY * 2 - 20);

      layers.forEach((layer, lIdx) => {
        const x = padX + (lIdx / (layers.length - 1)) * availableW;
        const stepY = availableH / (layer.count - 1 || 1);
        for (let i = 0; i < layer.count; i++) {
          nodes.push({
            layer: lIdx,
            index: i,
            x,
            y: padY + 14 + i * stepY,
            radius: 5.5,
            glow: 0,
            color: layer.color
          });
        }
      });

      for (let l = 0; l < layers.length - 1; l++) {
        const curr = nodes.filter(n => n.layer === l);
        const next = nodes.filter(n => n.layer === l + 1);
        curr.forEach(src => {
          next.forEach(dst => {
            const distRank = Math.abs(src.index - dst.index);
            const prob = distRank <= 2 ? 0.92 : (distRank <= 4 ? 0.5 : 0.2);
            if (Math.random() < prob || src.index === dst.index) {
              connections.push({ source: src, target: dst, weight: 0.25 + Math.random() * 0.75, active: false });
            }
          });
        });
      }

      for (let p = 0; p < 34; p++) {
        pulses.push({
          conn: connections[Math.floor(Math.random() * connections.length)],
          progress: Math.random(),
          speed: 0.008 + Math.random() * 0.011,
          tone: p % 3
        });
      }
    }

    initNetwork();
    window.addEventListener('resize', initNetwork);

    neuralCanvas.addEventListener('mousemove', (e) => {
      const rect = neuralCanvas.getBoundingClientRect();
      nMouseX = e.clientX - rect.left;
      nMouseY = e.clientY - rect.top;
    });
    neuralCanvas.addEventListener('mouseleave', () => {
      nMouseX = -1000; nMouseY = -1000;
    });
    neuralCanvas.addEventListener('click', () => {
      nBurstTime = 1.0;
      playSyntheticClick();
    });

    let nTime = 0;
    function renderCleanNeural() {
      if (!nCtx) return;
      nCtx.clearRect(0, 0, nW, nH);
      nTime += 0.022;
      if (nBurstTime > 0) nBurstTime = Math.max(0, nBurstTime - 0.016);

      let nearestNode = null;
      let minDist = 42;
      nodes.forEach(n => {
        const d = Math.hypot(n.x - nMouseX, n.y - nMouseY);
        if (d < minDist) { minDist = d; nearestNode = n; }
      });

      connections.forEach(c => { c.active = false; });
      nodes.forEach(n => {
        if (nearestNode && n === nearestNode) {
          n.glow = Math.min(1, n.glow + 0.16);
        } else if (nearestNode && n.layer === nearestNode.layer + 1 && connections.some(c => c.source === nearestNode && c.target === n)) {
          n.glow = Math.max(n.glow, 0.72);
        } else {
          n.glow *= 0.92;
        }
        if (nBurstTime > 0) n.glow = Math.max(n.glow, nBurstTime * 0.9);
      });

      if (nearestNode) {
        connections.forEach(c => {
          if (c.source === nearestNode || c.target === nearestNode) c.active = true;
        });
      }

      connections.forEach(conn => {
        const { source: src, target: dst } = conn;
        nCtx.beginPath();
        nCtx.moveTo(src.x, src.y);
        const cpX1 = src.x + (dst.x - src.x) * 0.45;
        const cpX2 = src.x + (dst.x - src.x) * 0.55;
        nCtx.bezierCurveTo(cpX1, src.y, cpX2, dst.y, dst.x, dst.y);

        if (conn.active || nBurstTime > 0.12) {
          nCtx.strokeStyle = 'rgba(52, 211, 153, 0.78)';
          nCtx.lineWidth = 1.9;
        } else {
          nCtx.strokeStyle = `rgba(240, 215, 255, ${0.1 + conn.weight * 0.16})`;
          nCtx.lineWidth = 0.9 + conn.weight * 0.65;
        }
        nCtx.stroke();
      });

      pulses.forEach(p => {
        if (!p.conn) return;
        p.progress += p.speed * (1 + nBurstTime * 2.4);
        if (p.progress >= 1) {
          p.progress = 0;
          p.conn = connections[Math.floor(Math.random() * connections.length)];
        }
        const { source: src, target: dst } = p.conn;
        const t = p.progress;
        const cpX1 = src.x + (dst.x - src.x) * 0.45;
        const cpX2 = src.x + (dst.x - src.x) * 0.55;
        const cx = Math.pow(1 - t, 3) * src.x + 3 * Math.pow(1 - t, 2) * t * cpX1 + 3 * (1 - t) * t * t * cpX2 + t * t * t * dst.x;
        const cy = Math.pow(1 - t, 3) * src.y + 3 * Math.pow(1 - t, 2) * t * src.y + 3 * (1 - t) * t * t * dst.y + t * t * t * dst.y;
        const col = p.tone === 0 ? '#34d399' : (p.tone === 1 ? '#f0d7ff' : '#ffa946');
        nCtx.fillStyle = col;
        nCtx.shadowColor = col;
        nCtx.shadowBlur = 9;
        nCtx.beginPath();
        nCtx.arc(cx, cy, 2.5 * (1 + nBurstTime * 0.45), 0, Math.PI * 2);
        nCtx.fill();
        nCtx.shadowBlur = 0;
      });

      nodes.forEach(n => {
        const r = n.radius + Math.sin(nTime * 2.4 + n.index * 0.7) * 0.55 + n.glow * 2.6;
        if (n.glow > 0.08) {
          const halo = r + 10 + n.glow * 10;
          const g = nCtx.createRadialGradient(n.x, n.y, r, n.x, n.y, halo);
          g.addColorStop(0, n.glow > 0.45 ? 'rgba(52, 211, 153, 0.5)' : 'rgba(240, 215, 255, 0.45)');
          g.addColorStop(1, 'transparent');
          nCtx.fillStyle = g;
          nCtx.beginPath();
          nCtx.arc(n.x, n.y, halo, 0, Math.PI * 2);
          nCtx.fill();
        }
        nCtx.fillStyle = '#121211';
        nCtx.beginPath();
        nCtx.arc(n.x, n.y, r, 0, Math.PI * 2);
        nCtx.fill();
        nCtx.strokeStyle = n.glow > 0.35 ? '#34d399' : n.color;
        nCtx.lineWidth = 2;
        nCtx.stroke();
        nCtx.fillStyle = n.glow > 0.35 ? '#34d399' : '#ffffeb';
        nCtx.beginPath();
        nCtx.arc(n.x, n.y, 2.2, 0, Math.PI * 2);
        nCtx.fill();
      });

      layers.forEach((layer, idx) => {
        const first = nodes.find(n => n.layer === idx);
        if (!first) return;
        nCtx.fillStyle = idx === 2 ? '#34d399' : 'rgba(255, 255, 235, 0.66)';
        nCtx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        nCtx.textAlign = 'center';
        nCtx.fillText(layer.name, first.x, 34);
      });

      requestAnimationFrame(renderCleanNeural);
    }
    requestAnimationFrame(renderCleanNeural);
  }

  // 5. THREE GENERATIVE PILLAR CANVASES (Recolored for Cream/Charcoal/Pastel Theme)
  const rayCanvas = document.getElementById('radialRayCanvas');
  if (rayCanvas) {
    let { w: rW, h: rH, ctx: rCtx } = fitCanvas(rayCanvas);
    let rAngle = 0;
    window.addEventListener('resize', () => {
      const res = fitCanvas(rayCanvas);
      rW = res.w; rH = res.h; rCtx = res.ctx;
    });

    function renderRays() {
      if (!rCtx) return;
      rCtx.clearRect(0, 0, rW, rH);
      const cx = rW / 2, cy = rH / 2;
      rAngle += 0.003;
      const numRays = 160;
      for (let i = 0; i < numRays; i++) {
        const theta = (i / numRays) * Math.PI * 2 + rAngle;
        const len = Math.max(rW, rH) * 0.65 + Math.sin(theta * 8 + rAngle * 5) * 18;
        const alpha = 0.1 + Math.abs(Math.sin(theta * 4)) * 0.55;
        rCtx.strokeStyle = i % 5 === 0
          ? `rgba(52, 211, 153, ${alpha * 0.9})`
          : `rgba(240, 215, 255, ${alpha * 0.85})`;
        rCtx.lineWidth = 1.05;
        rCtx.beginPath();
        rCtx.moveTo(cx + Math.cos(theta) * 26, cy + Math.sin(theta) * 26);
        rCtx.lineTo(cx + Math.cos(theta) * len, cy + Math.sin(theta) * len);
        rCtx.stroke();
      }
      rCtx.strokeStyle = '#ffa946';
      rCtx.shadowColor = '#ffa946';
      rCtx.shadowBlur = 12;
      rCtx.lineWidth = 2.6;
      rCtx.beginPath();
      rCtx.arc(cx, cy, 24, 0, Math.PI * 2);
      rCtx.stroke();
      rCtx.shadowBlur = 0;
      requestAnimationFrame(renderRays);
    }
    requestAnimationFrame(renderRays);
  }

  const waveCanvas = document.getElementById('topoWaveCanvas');
  if (waveCanvas) {
    let { w: wW, h: wH, ctx: wCtx } = fitCanvas(waveCanvas);
    let wTime = 0;
    window.addEventListener('resize', () => {
      const res = fitCanvas(waveCanvas);
      wW = res.w; wH = res.h; wCtx = res.ctx;
    });

    function renderWave() {
      if (!wCtx) return;
      wCtx.clearRect(0, 0, wW, wH);
      wTime += 0.022;
      const lines = 18;
      const stepY = (wH - 60) / lines;
      wCtx.lineWidth = 1.35;
      for (let j = 0; j < lines; j++) {
        const baseY = 44 + j * stepY;
        wCtx.beginPath();
        const alpha = 0.28 + (j / lines) * 0.72;
        wCtx.strokeStyle = j % 3 === 0
          ? `rgba(255, 188, 242, ${alpha})`
          : `rgba(240, 215, 255, ${alpha * 0.9})`;
        for (let x = 0; x <= wW; x += 10) {
          const normX = (x - wW / 2) / (wW * 0.34);
          const bell = Math.exp(-normX * normX * 2);
          const y = baseY - Math.sin(normX * 6 + wTime + j * 0.4) * 26 * bell;
          if (x === 0) wCtx.moveTo(x, y);
          else wCtx.lineTo(x, y);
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
    let sMouseX = -1000, sMouseY = -1000;
    window.addEventListener('resize', () => {
      const res = fitCanvas(mapCanvas);
      sW = res.w; sH = res.h; sCtx = res.ctx;
    });
    mapCanvas.addEventListener('mousemove', (e) => {
      const rect = mapCanvas.getBoundingClientRect();
      sMouseX = e.clientX - rect.left;
      sMouseY = e.clientY - rect.top;
    });
    mapCanvas.addEventListener('mouseleave', () => {
      sMouseX = -1000; sMouseY = -1000;
    });

    let sTime = 0;
    function renderSpectrogram() {
      if (!sCtx) return;
      sCtx.clearRect(0, 0, sW, sH);
      sTime += 0.022;
      const numBands = 14;
      const stepY = (sH - 56) / numBands;

      for (let b = 0; b < numBands; b++) {
        const baseY = 30 + b * stepY;
        const normBand = (b - numBands / 2) / (numBands / 2);
        const bandAlpha = 0.24 + (1 - Math.abs(normBand)) * 0.72;
        const isAccent = b === Math.floor(numBands / 2) || b === Math.floor(numBands / 2) - 1;
        sCtx.beginPath();
        sCtx.strokeStyle = isAccent
          ? `rgba(52, 211, 153, ${bandAlpha})`
          : (b % 2 === 0 ? `rgba(240, 215, 255, ${bandAlpha * 0.85})` : `rgba(255, 169, 70, ${bandAlpha * 0.52})`);
        sCtx.lineWidth = isAccent ? 1.8 : 1.05;

        for (let x = 0; x <= sW; x += 8) {
          const normX = (x - sW / 2) / (sW * 0.42);
          const bell = Math.exp(-normX * normX * 1.5);
          let waveAmp = (Math.sin(normX * 5 + sTime * 1.8 + b * 0.45) + Math.cos(normX * 9 - sTime * 1.2 + b * 0.3) * 0.4) * 20 * bell;
          if (sMouseX > 0) {
            const distM = Math.hypot(x - sMouseX, baseY - sMouseY);
            if (distM < 110) {
              waveAmp += Math.sin(distM * 0.08 - sTime * 4) * (1 - distM / 110) * 26;
            }
          }
          const y = baseY + waveAmp;
          if (x === 0) sCtx.moveTo(x, y);
          else sCtx.lineTo(x, y);
        }
        sCtx.stroke();

        if (isAccent) {
          for (let k = 0; k < 6; k++) {
            const tokenX = sW * (0.18 + k * 0.13);
            const normX = (tokenX - sW / 2) / (sW * 0.42);
            const bell = Math.exp(-normX * normX * 1.5);
            const tokenY = baseY + Math.sin(normX * 5 + sTime * 1.8 + b * 0.45) * 20 * bell;
            sCtx.fillStyle = '#34d399';
            sCtx.shadowColor = '#34d399';
            sCtx.shadowBlur = 8;
            sCtx.beginPath();
            sCtx.arc(tokenX, tokenY, 2.7, 0, Math.PI * 2);
            sCtx.fill();
            sCtx.shadowBlur = 0;
          }
        }
      }

      if (sMouseX > 10 && sMouseX < sW - 10) {
        sCtx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
        sCtx.lineWidth = 1;
        sCtx.setLineDash([4, 4]);
        sCtx.beginPath();
        sCtx.moveTo(sMouseX, 12);
        sCtx.lineTo(sMouseX, sH - 12);
        sCtx.stroke();
        sCtx.setLineDash([]);

        const dotY = sMouseY > 0 && sMouseY < sH ? sMouseY : sH / 2;
        sCtx.fillStyle = '#ffa946';
        sCtx.beginPath();
        sCtx.arc(sMouseX, dotY, 4.5, 0, Math.PI * 2);
        sCtx.fill();

        sCtx.fillStyle = '#ffffeb';
        sCtx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        sCtx.textAlign = sMouseX > sW - 180 ? 'right' : 'left';
        const tx = sMouseX > sW - 180 ? sMouseX - 10 : sMouseX + 10;
        sCtx.fillText(`SIG ${Math.round((sMouseX * 10) / sW)}kHz · TF-IDF 0.${Math.round(Math.abs(Math.sin(sTime + sMouseX * 0.01)) * 89 + 10)}`, tx, Math.min(sH - 14, Math.max(26, dotY)));
      }
      requestAnimationFrame(renderSpectrogram);
    }
    requestAnimationFrame(renderSpectrogram);
  }

  // 6. FOOTER TOPOGRAPHIC WAVE CANVAS (Lavender + Mint Glow)
  const footerWaveCanvas = document.getElementById('footerWaveCanvas');
  if (footerWaveCanvas) {
    let { w: fW, h: fH, ctx: fCtx } = fitCanvas(footerWaveCanvas);
    let fTime = 0;
    window.addEventListener('resize', () => {
      const res = fitCanvas(footerWaveCanvas);
      fW = res.w; fH = res.h; fCtx = res.ctx;
    });

    function renderFooterWave() {
      if (!fCtx) return;
      fCtx.clearRect(0, 0, fW, fH);
      fTime += 0.016;
      const lines = 12;
      const stepY = (fH - 20) / lines;
      fCtx.lineWidth = 1.15;
      for (let j = 0; j < lines; j++) {
        const baseY = 20 + j * stepY;
        fCtx.beginPath();
        const alpha = 0.22 + (j / lines) * 0.65;
        fCtx.strokeStyle = j % 3 === 0 ? `rgba(52, 211, 153, ${alpha})` : `rgba(240, 215, 255, ${alpha * 0.85})`;
        for (let x = 0; x <= fW; x += 12) {
          const normX = (x - fW / 2) / (fW * 0.38);
          const bell = Math.exp(-normX * normX * 1.8);
          const y = baseY - Math.sin(normX * 8 + fTime + j * 0.35) * 20 * bell;
          if (x === 0) fCtx.moveTo(x, y);
          else fCtx.lineTo(x, y);
        }
        fCtx.stroke();
      }
      requestAnimationFrame(renderFooterWave);
    }
    requestAnimationFrame(renderFooterWave);
  }

  // 7. 3D INTERACTIVE PLOPPY ROBOT AGENT (Mouse-tracking head + blinking eyes!)
  const robotCanvas = document.getElementById('ploppyRobotCanvas');
  const speechBubble = document.getElementById('ploppySpeechBubble');
  let ploppyBlink = false;
  let ploppyBounce = 0;
  let ploppySpeechIndex = 0;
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
    let rMouseX = 0, rMouseY = 0;
    let currentHeadRotY = 0, currentHeadRotX = 0;
    let eyeOffsetX = 0, eyeOffsetY = 0;

    window.addEventListener('resize', () => {
      const res = fitCanvas(robotCanvas);
      rW = res.w; rH = res.h; rCtx = res.ctx;
    });

    window.addEventListener('mousemove', (e) => {
      const rect = robotCanvas.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2);
      rMouseX = Math.max(-1, Math.min(1, dx));
      rMouseY = Math.max(-1, Math.min(1, dy));
    });

    setInterval(() => {
      ploppyBlink = true;
      setTimeout(() => { ploppyBlink = false; }, 160);
    }, 3600);

    robotCanvas.parentElement.addEventListener('click', () => {
      playSyntheticClick();
      ploppyBounce = 18;
      ploppySpeechIndex = (ploppySpeechIndex + 1) % ploppyPhrases.length;
      if (speechBubble) {
        speechBubble.innerHTML = `✦ <span class="highlight">Ploppy:</span> &ldquo;${ploppyPhrases[ploppySpeechIndex]}&rdquo;`;
        speechBubble.style.transform = 'scale(1.03)';
        setTimeout(() => { speechBubble.style.transform = 'scale(1)'; }, 200);
      }
    });

    let animTime = 0;
    function renderPloppy() {
      if (!rCtx) return;
      rCtx.clearRect(0, 0, rW, rH);
      animTime += 0.03;
      if (ploppyBounce > 0) ploppyBounce *= 0.88;

      currentHeadRotY += (rMouseX * 0.45 - currentHeadRotY) * 0.08;
      currentHeadRotX += (rMouseY * 0.35 - currentHeadRotX) * 0.08;
      eyeOffsetX += (rMouseX * 12 - eyeOffsetX) * 0.12;
      eyeOffsetY += (rMouseY * 9 - eyeOffsetY) * 0.12;

      const idleHover = Math.sin(animTime) * 6 - ploppyBounce;
      const centerX = rW / 2;
      const centerY = rH / 2 - 4 + idleHover;

      rCtx.save();
      rCtx.translate(centerX, centerY);
      const robotScale = Math.min(1.22, Math.max(0.88, rW / 410));
      rCtx.scale(robotScale, robotScale);
      rCtx.translate(-centerX, -centerY);

      // Floor Shadow Glow
      const shadowGrad = rCtx.createRadialGradient(centerX, centerY + 126, 10, centerX, centerY + 126, 86);
      shadowGrad.addColorStop(0, 'rgba(52, 211, 153, 0.28)');
      shadowGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.65)');
      shadowGrad.addColorStop(1, 'transparent');
      rCtx.fillStyle = shadowGrad;
      rCtx.beginPath();
      rCtx.ellipse(centerX, centerY + 126, 84, 18, 0, 0, Math.PI * 2);
      rCtx.fill();

      // Torso
      rCtx.save();
      rCtx.translate(centerX, centerY + 52);
      rCtx.rotate(currentHeadRotY * 0.22);
      rCtx.fillStyle = '#181a18';
      rCtx.strokeStyle = 'rgba(240, 215, 255, 0.55)';
      rCtx.lineWidth = 2;
      rCtx.beginPath();
      rCtx.roundRect(-42, -10, 84, 68, 16);
      rCtx.fill();
      rCtx.stroke();

      const chestPulse = (Math.sin(animTime * 3) + 1) * 0.5;
      rCtx.fillStyle = `rgba(52, 211, 153, ${0.45 + chestPulse * 0.55})`;
      rCtx.shadowColor = '#34d399';
      rCtx.shadowBlur = 12;
      rCtx.beginPath();
      rCtx.roundRect(-16, 12, 32, 6, 3);
      rCtx.fill();
      rCtx.shadowBlur = 0;

      // Arms
      rCtx.fillStyle = '#1f221f';
      rCtx.strokeStyle = 'rgba(240, 215, 255, 0.35)';
      rCtx.beginPath(); rCtx.roundRect(-54, -4, 12, 44, 6); rCtx.fill(); rCtx.stroke();
      rCtx.beginPath(); rCtx.roundRect(42, -4, 12, 44, 6); rCtx.fill(); rCtx.stroke();

      // Legs
      rCtx.fillStyle = '#121412';
      rCtx.beginPath(); rCtx.roundRect(-26, 58, 20, 34, 6); rCtx.fill(); rCtx.stroke();
      rCtx.beginPath(); rCtx.roundRect(6, 58, 20, 34, 6); rCtx.fill(); rCtx.stroke();
      rCtx.restore();

      // Head / Monitor Helmet
      rCtx.save();
      rCtx.translate(centerX + currentHeadRotY * 18, centerY - 36 + currentHeadRotX * 12);
      rCtx.rotate(currentHeadRotY * 0.38);

      // Ear Dials (Lavender glowing rings!)
      rCtx.fillStyle = '#191c19';
      rCtx.strokeStyle = '#f0d7ff';
      rCtx.lineWidth = 2.5;
      rCtx.shadowColor = '#f0d7ff';
      rCtx.shadowBlur = 10;
      rCtx.beginPath(); rCtx.arc(-82, 0, 14, 0, Math.PI * 2); rCtx.fill(); rCtx.stroke();
      rCtx.beginPath(); rCtx.arc(82, 0, 14, 0, Math.PI * 2); rCtx.fill(); rCtx.stroke();
      rCtx.shadowBlur = 0;

      // Antennas (Mint tips!)
      rCtx.strokeStyle = 'rgba(240, 215, 255, 0.65)';
      rCtx.lineWidth = 3;
      rCtx.beginPath();
      rCtx.moveTo(-74, -4); rCtx.lineTo(-84, -42);
      rCtx.moveTo(74, -4); rCtx.lineTo(84, -42);
      rCtx.stroke();
      rCtx.fillStyle = '#34d399';
      rCtx.shadowColor = '#34d399';
      rCtx.shadowBlur = 10;
      rCtx.beginPath();
      rCtx.arc(-84, -44, 4.5, 0, Math.PI * 2);
      rCtx.arc(84, -44, 4.5, 0, Math.PI * 2);
      rCtx.fill();
      rCtx.shadowBlur = 0;

      // Helmet Shell
      rCtx.fillStyle = '#181a19';
      rCtx.strokeStyle = 'rgba(240, 215, 255, 0.52)';
      rCtx.lineWidth = 2;
      rCtx.beginPath();
      rCtx.roundRect(-75, -60, 150, 120, 28);
      rCtx.fill();
      rCtx.stroke();

      // Screen Visor
      rCtx.fillStyle = '#090c0b';
      rCtx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
      rCtx.lineWidth = 1.6;
      rCtx.beginPath();
      rCtx.roundRect(-60, -46, 120, 92, 18);
      rCtx.fill();
      rCtx.stroke();

      // Scanlines
      rCtx.fillStyle = 'rgba(52, 211, 153, 0.04)';
      for (let sl = -44; sl < 44; sl += 6) rCtx.fillRect(-58, sl, 116, 2);

      // Diagonal Glass Glare
      rCtx.fillStyle = 'rgba(255, 255, 235, 0.06)';
      rCtx.beginPath();
      rCtx.moveTo(-50, -42); rCtx.lineTo(-20, -42); rCtx.lineTo(-45, 42); rCtx.lineTo(-55, 42);
      rCtx.closePath(); rCtx.fill();

      // Glowing Mint Pixelated Matrix Eyes
      if (!ploppyBlink) {
        const leftEyeX = -32 + eyeOffsetX;
        const rightEyeX = 14 + eyeOffsetX;
        const eyeY = -12 + eyeOffsetY;
        rCtx.shadowColor = '#34d399';
        rCtx.shadowBlur = 14;
        rCtx.fillStyle = '#34d399';
        const drawPixelEye = (sx, sy) => {
          const ps = 5.5, gap = 1.8;
          for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 3; col++) {
              rCtx.fillRect(sx + col * (ps + gap), sy + row * (ps + gap), ps, ps);
            }
          }
        };
        drawPixelEye(leftEyeX, eyeY);
        drawPixelEye(rightEyeX, eyeY);
        rCtx.shadowBlur = 0;
      } else {
        rCtx.strokeStyle = '#34d399';
        rCtx.lineWidth = 3;
        rCtx.beginPath();
        rCtx.moveTo(-32 + eyeOffsetX, -2 + eyeOffsetY); rCtx.lineTo(-12 + eyeOffsetX, -2 + eyeOffsetY);
        rCtx.moveTo(14 + eyeOffsetX, -2 + eyeOffsetY); rCtx.lineTo(34 + eyeOffsetX, -2 + eyeOffsetY);
        rCtx.stroke();
      }
      rCtx.restore();
      rCtx.restore();
      requestAnimationFrame(renderPloppy);
    }
    requestAnimationFrame(renderPloppy);
  }

  // 8. EXPANDING 5-TRACK PASTEL ACCORDION (.tg-c)
  const trackCards = document.querySelectorAll('#trackAccordion .tg-c');
  trackCards.forEach(card => {
    const activate = () => {
      trackCards.forEach(c => c.classList.remove('on'));
      card.classList.add('on');
    };
    card.addEventListener('click', activate);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
    });
  });

  // 9. DYNAMIC NAV THEME (Dark on Hero/Footer -> Cream on Light Sections)
  const nav = document.getElementById('nav');
  const heroSection = document.getElementById('hero');
  const navLinks = document.querySelectorAll('.chap .nav-link');
  const trackedSections = document.querySelectorAll('section[id]');

  function updateNav() {
    if (!nav || !heroSection) return;
    const darkSections = document.querySelectorAll('section[data-dark]');
    let isDark = false;
    darkSections.forEach(sec => {
      const r = sec.getBoundingClientRect();
      if (r.top <= 72 && r.bottom > 72) isDark = true;
    });
    if (isDark) {
      nav.classList.add('dark');
      nav.classList.remove('scrolled');
    } else {
      nav.classList.remove('dark');
      nav.classList.add('scrolled');
    }

    let current = '';
    const scrollPos = window.scrollY + 180;
    trackedSections.forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('on', link.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // 10. COLLECTIBLE 3 STARS EASTER EGG
  const starBtns = [
    document.getElementById('starBtn1'),
    document.getElementById('starBtn2'),
    document.getElementById('starBtn3')
  ];
  const starCounter = document.getElementById('starCounter');
  const starsFound = new Set();

  starBtns.forEach((btn, index) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      playSyntheticClick();
      if (starsFound.has(index)) {
        starsFound.delete(index);
        btn.textContent = '☆';
        btn.classList.remove('starred');
      } else {
        starsFound.add(index);
        btn.textContent = '★';
        btn.classList.add('starred');
        showToast(`Found star ${starsFound.size} of 3 ★`);
        if (starsFound.size === 3) {
          setTimeout(() => showToast('✦✦✦ All 3 stars collected!'), 500);
        }
      }
      if (starCounter) starCounter.textContent = starsFound.size;
    });
  });

  function showToast(msg) {
    const existing = document.querySelector('.custom-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'custom-toast';
    toast.style.cssText = `
      position: fixed; top: 84px; right: 24px; z-index: 1000;
      background: #1a1a1a; color: #ffffeb;
      border: 2px solid #f0d7ff; box-shadow: 4px 4px 0 #1a1a1a;
      padding: 9px 16px; border-radius: 12px;
      font-size: 12px; font-weight: 700; letter-spacing: 0.04em;
      animation: fadeIn 0.25s ease;
    `;
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s';
      setTimeout(() => toast.remove(), 300);
    }, 2400);
  }

  // 11. LANGUAGE SWITCHER
  const langFrBtn = document.getElementById('langFrBtn');
  const langEnBtn = document.getElementById('langEnBtn');
  if (langFrBtn && langEnBtn) {
    langFrBtn.addEventListener('click', () => {
      langFrBtn.classList.add('active'); langEnBtn.classList.remove('active');
      showToast('Version française sélectionnée');
    });
    langEnBtn.addEventListener('click', () => {
      langEnBtn.classList.add('active'); langFrBtn.classList.remove('active');
      showToast('English version selected');
    });
  }

  // 12. PROJECTS DATA & MODAL + CATEGORY FILTERS (Fixed nlp -> agents!)
  const projectsData = [
    {
      id: '01',
      title: 'F1 Race Predictor — Live API & Telemetry ML Pipeline',
      category: 'APPLIED MACHINE LEARNING · REAL-TIME DATA PIPELINES',
      year: '2026',
      github: 'https://github.com/preetamvr1595/F1-Race-Predictor-Live-API-Data-Pipeline',
      live: 'https://f1-race-predictor-live-api-data-pipeline.onrender.com',
      overview: 'An end-to-end real-time telemetry streaming and predictive machine learning pipeline for Formula 1 races. Ingests live telemetry APIs, cleans weather and tire degradation feeds, extracts delta pacing features, and predicts podium finishes using gradient-boosted ensembles.',
      features: [
        'Live API ingestion pipeline processing official lap times, driver sectors, and tire compound degradation.',
        'Feature engineering with rolling tire degradation slopes, circuit history, and safety car probability.',
        'Ensemble classification and regression models benchmarked with low inference latency (<18ms).',
        'Deployed live on Render with interactive dashboard and inference endpoints.'
      ],
      stack: ['Python', 'FastF1 API', 'Scikit-learn', 'XGBoost', 'Docker', 'Render']
    },
    {
      id: '02',
      title: 'NexusDesk — Multi-Agent AI IT Service Desk',
      category: 'AUTONOMOUS AI AGENTS · LLMS & LANGGRAPH',
      year: '2026',
      github: 'https://github.com/preetamvr1595/NexusDesk-AI-IT-Service-Desk',
      overview: 'Autonomous multi-agent enterprise IT Service Management system powered by LangGraph, LangChain, Flask, and local Ollama inference.',
      features: [
        'Multi-agent graph workflow: Router -> Triage -> Knowledge Retrieval -> Resolution Agent.',
        'Graph state memory maintaining session context, severity triage, and human-in-the-loop escalation.',
        'Offline local inference powered by Ollama for privacy-preserving deployment.',
        'Structured JSON API outputs for automated ticket lifecycle management.'
      ],
      stack: ['LangGraph', 'LangChain', 'Ollama', 'Flask', 'Python', 'Vector DB']
    },
    {
      id: '03',
      title: 'AI-Detection & Content Humanizer Platform',
      category: 'NATURAL LANGUAGE PROCESSING · ML & STYLISTICS',
      year: '2026',
      github: 'https://github.com/preetamvr1595/AI-Detection-Humanizer',
      overview: 'Machine learning pipeline computing linguistic entropy, perplexity, and burstiness distributions to flag AI-generated prose and rewrite robotic syntax naturally.',
      features: [
        'Cross-token perplexity, n-gram burstiness, and sentence length variance extraction.',
        'Supervised classifier distinguishing LLM outputs from genuine human writing.',
        'Style-transfer humanizer rewriting rhythm and removing repetitive patterns.',
        'Interactive side-by-side analysis dashboard with probability scoring.'
      ],
      stack: ['Python', 'NLP', 'Scikit-learn', 'Perplexity Scoring', 'FastAPI']
    },
    {
      id: '04',
      title: 'Mental Health AI Companion & Empathy Engine',
      category: 'CONVERSATIONAL AI · EMOTION & SENTIMENT',
      year: '2026',
      github: 'https://github.com/preetamvr1595/-Mental-Health-Chatbot',
      overview: 'Empathetic conversational agent classifying emotional distress and frustration in real time to provide supportive active listening and safety escalation.',
      features: [
        'Multi-label emotion detection across distress, anxiety, frustration, and burnout.',
        'Adaptive validation templates with non-judgmental active listening responses.',
        'Crisis trigger keyword detection with safety hotline escalation protocols.',
        'Interactive real-time chat interface with mood timeline tracking.'
      ],
      stack: ['TypeScript', 'Conversational AI', 'Sentiment Analysis', 'REST API']
    },
    {
      id: '05',
      title: 'Diabetic Retinopathy — Medical Computer Vision Screening',
      category: 'DEEP LEARNING & HEALTHCARE AI',
      year: '2026',
      github: 'https://github.com/preetamvr1595/Diabetic-Retinopathy-Novel-Filter',
      overview: 'Deep learning CNN grading 5 clinical severity stages of diabetic retinopathy from retinal fundus imagery using novel CLAHE filtering and spatial attention.',
      features: [
        'Novel CLAHE contrast normalization and circular optic disc masking.',
        'CNN architecture with transfer learning baselines and spatial attention.',
        'Grades 5 stages (No DR, Mild, Moderate, Severe, Proliferative).',
        'Evaluation reporting ROC-AUC of 0.94 and high Quadratic Weighted Kappa.'
      ],
      stack: ['PyTorch', 'Computer Vision', 'CNNs', 'OpenCV', 'CLAHE Filtering']
    },
    {
      id: '06',
      title: 'InsightAI — Enterprise Analytics & Automated EDA',
      category: 'DATA ANALYTICS & VISUALIZATION',
      year: '2026',
      github: 'https://github.com/preetamvr1595/InsightAI-Analytics',
      overview: 'Automated exploratory data analysis and visual intelligence platform uncovering correlations, skewness, and anomalies across tabular datasets.',
      features: [
        'Automated type inference, missing-value imputation, and correlation heatmaps.',
        'Statistical distribution analysis flagging skewness and multicollinearity.',
        'Executive summary dashboard translating features into clean visuals.',
        'Zero-configuration exportable analytical reports.'
      ],
      stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI']
    },
    {
      id: '07',
      title: 'Bengaluru Real Estate — Valuation & Outlier Engineering ML',
      category: 'MACHINE LEARNING & PIPELINES',
      year: '2026',
      github: 'https://github.com/preetamvr1595/bengaluru-real-estate-analytics-ml',
      overview: 'Statistical valuation pipeline on 13,000+ property records with unit normalization, location-based outlier removal, and one-hot encoding across 200+ areas.',
      features: [
        'Custom cleaning pipeline normalizing mixed area units and BHK configurations.',
        'Location-grouped std-dev outlier removal for price-per-sqft anomalies.',
        'Dimensionality reduction and encoding across 200+ micro-locations.',
        'Linear regression & ensemble benchmarking with validated RMSE and R2.'
      ],
      stack: ['Scikit-learn', 'Feature Engineering', 'Outlier Filtering', 'Python', 'FastAPI']
    },
    {
      id: '08',
      title: 'Luxury E-Commerce Jewellery Platform',
      category: 'FULL-STACK E-COMMERCE & WEB APPLICATION',
      year: '2026',
      github: 'https://github.com/preetamvr1595/jewellers',
      live: 'https://jewellers-q3kn.onrender.com',
      overview: 'Responsive luxury jewellery showcase deployed live on Render with filterable gold & diamond catalogs and dynamic metal weight calculations.',
      features: [
        'Live cloud deployment on Render with fast load times.',
        'Catalog filtering across Gold, Diamond, and Platinum collections.',
        'Dynamic metal rate and craftsmanship calculation.',
        'Mobile-first editorial showcase design.'
      ],
      stack: ['JavaScript', 'HTML5', 'CSS3', 'Responsive UI', 'Render']
    },
    {
      id: '09',
      title: 'WhatsApp CRM & Omnichannel Broadcast Engine',
      category: 'SAAS PLATFORM & API AUTOMATION',
      year: '2026',
      github: 'https://github.com/preetamvr1595/whatsapp-crm',
      overview: 'Self-hostable WhatsApp CRM built with Next.js 16, Supabase, and Meta Cloud API featuring a shared team inbox, CDP, pipelines, and automated chat flows.',
      features: [
        'Direct Meta Cloud API webhook integration for two-way messaging.',
        'Shared collaborative inbox with agent assignment and tagging.',
        'Customer data platform (CDP) tracking orders and pipeline stages.',
        'Opt-in compliant broadcast messaging scheduler.'
      ],
      stack: ['Next.js 16', 'TypeScript', 'Supabase', 'Meta Cloud API', 'Webhooks']
    },
    {
      id: '10',
      title: 'SANJEEVANI-X (UB-1104) — AI Emergency Response Grid',
      category: 'EMERGENCY AI & VISUAL ENHANCEMENT',
      year: '2026',
      github: 'https://github.com/preetamvr1595/UB-1104',
      overview: 'AI emergency grid for situational awareness, low-light/fog visual restoration, and rapid geo-spatial emergency dispatch triage.',
      features: [
        'Real-time contrast and luminance enhancement for degraded camera feeds.',
        'Spatial clustering of incident pings for prioritized dispatch.',
        'Interactive HUD situational awareness grid.',
        'Edge-ready modular architecture for emergency vehicles.'
      ],
      stack: ['Computer Vision', 'Deep Learning', 'Emergency AI', 'JavaScript']
    }
  ];

  const projectModal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  const modalGithub = document.getElementById('modalGithub');

  function openProjectModal(index) {
    const p = projectsData[index];
    if (!p || !projectModal) return;
    modalTag.textContent = `${p.id} / 10 · ${p.category} · ${p.year}`;
    modalTitle.textContent = p.title;
    modalContent.innerHTML = `
      <p style="margin-bottom:14px;color:var(--ink);font-weight:500;">${p.overview}</p>
      <h4>Key Technical Highlights</h4>
      <ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
      <h4>Technologies</h4>
      <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:8px;">
        ${p.stack.map(s => `<span class="chip-pill lav">${s}</span>`).join('')}
      </div>
      ${p.live ? `<div style="margin-top:20px;"><a class="btn btn-lav sm" href="${p.live}" target="_blank" rel="noreferrer">Launch Live App &nearr;</a></div>` : ''}
    `;
    modalGithub.href = p.github;
    projectModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (projectModal) projectModal.addEventListener('click', (e) => { if (e.target === projectModal) closeProjectModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeProjectModal(); });
  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => openProjectModal(parseInt(btn.getAttribute('data-project-index'), 10)));
  });

  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-slide');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.style.display = show ? 'flex' : 'none';
        if (show) card.style.animation = 'fadeIn 0.28s ease';
      });
    });
  });

  // 13. FAQ ACCORDION & CATEGORY FILTER TABS
  const faqItems = document.querySelectorAll('#fqList .fq-i');
  faqItems.forEach(item => {
    const q = item.querySelector('.fq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      faqItems.forEach(other => {
        other.classList.remove('open');
        const btn = other.querySelector('.fq-q');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const faqTabs = document.querySelectorAll('.fq-tab');
  faqTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      faqTabs.forEach(t => t.classList.remove('on'));
      tab.classList.add('on');
      const f = tab.getAttribute('data-f');
      faqItems.forEach(item => {
        const match = f === 'all' || item.getAttribute('data-cat') === f;
        item.style.display = match ? 'block' : 'none';
      });
    });
  });

  // 14. INTERACTIVE PLOPPY AI CHATBOT DRAWER (Fixed 'live' keyword support!)
  const assistantTrigger = document.getElementById('assistantTrigger');
  const chatDrawer = document.getElementById('chatDrawer');
  const chatClose = document.getElementById('chatClose');
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const chatSendBtn = document.getElementById('chatSendBtn');
  const tooltipClose = document.getElementById('tooltipClose');
  const assistantTooltip = document.getElementById('assistantTooltip');

  if (tooltipClose && assistantTooltip) {
    tooltipClose.addEventListener('click', (e) => {
      e.stopPropagation();
      assistantTooltip.style.display = 'none';
    });
  }

  const assistantKnowledge = {
    background: "Preetham V R is a final-year MCA student specializing in AI & Data Analytics at GM University, Davangere, Karnataka. He focuses on ML, deep learning, computer vision, and autonomous multi-agent systems.",
    projects: "Preetham has built 10 projects: 1) F1 Race Predictor (Live on Render), 2) NexusDesk (LangGraph Multi-Agent IT Desk), 3) AI Detection & Humanizer, 4) Mental Health AI Companion, 5) Diabetic Retinopathy CNN (AUC 0.94), 6) InsightAI Analytics, 7) Bengaluru Real Estate ML, 8) Luxury Jewellery E-Commerce (Live on Render), 9) WhatsApp CRM (Next.js 16), and 10) SANJEEVANI-X Emergency Grid.",
    skills: "Core stack: Python, PyTorch, Scikit-learn, XGBoost, LangGraph, LangChain, Ollama, OpenCV, FastF1, Pandas, NumPy, FastAPI, Next.js 16, TypeScript, Supabase, SQL, Docker, Power BI, and core Mathematics.",
    contact: "Reach Preetham at preetamvr962002@gmail.com, LinkedIn (linkedin.com/in/preetham-v-r-865770378), GitHub (github.com/preetamvr1595), or his live portfolio (portfolio-lime-eight-d4nwl00cu2.vercel.app).",
    live: "Two live cloud deployments are online on Render: 1) F1 Race Predictor (f1-race-predictor-live-api-data-pipeline.onrender.com) and 2) Luxury Jewellery Platform (jewellers-q3kn.onrender.com)."
  };

  function toggleChat() {
    if (!chatDrawer) return;
    chatDrawer.classList.toggle('open');
    if (chatDrawer.classList.contains('open')) {
      if (assistantTooltip) assistantTooltip.style.display = 'none';
      if (chatInput) chatInput.focus();
    }
  }

  if (assistantTrigger) {
    assistantTrigger.addEventListener('click', toggleChat);
    assistantTrigger.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleChat(); } });
  }
  if (chatClose) chatClose.addEventListener('click', toggleChat);
  const talkWithPloppyBtn = document.getElementById('talkWithPloppyBtn');
  if (talkWithPloppyBtn) talkWithPloppyBtn.addEventListener('click', toggleChat);
  const faqAskPloppyBtn = document.getElementById('faqAskPloppyBtn');
  if (faqAskPloppyBtn) faqAskPloppyBtn.addEventListener('click', toggleChat);

  function appendMessage(sender, text) {
    if (!chatMessages) return;
    const msg = document.createElement('div');
    msg.className = `msg ${sender}`;
    msg.textContent = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleUserQuery(query) {
    if (!query || !query.trim()) return;
    appendMessage('user', query);
    if (chatInput) chatInput.value = '';
    const lower = query.toLowerCase();
    let reply = "I'm Ploppy 🤖, Preetham's AI co-pilot! Ask about his 10 projects, live Render apps, skills, education, or how to hire him.";
    if (lower.includes('live') || lower.includes('deploy') || lower.includes('f1') || lower.includes('jewel')) {
      reply = assistantKnowledge.live;
    } else if (lower.includes('project') || lower.includes('work') || lower.includes('built')) {
      reply = assistantKnowledge.projects;
    } else if (lower.includes('skill') || lower.includes('stack') || lower.includes('python') || lower.includes('tech')) {
      reply = assistantKnowledge.skills;
    } else if (lower.includes('about') || lower.includes('who') || lower.includes('education') || lower.includes('college')) {
      reply = assistantKnowledge.background;
    } else if (lower.includes('contact') || lower.includes('email') || lower.includes('hire') || lower.includes('job') || lower.includes('opportunity')) {
      reply = assistantKnowledge.contact;
    }
    setTimeout(() => appendMessage('bot', reply), 350);
  }

  if (chatSendBtn && chatInput) {
    chatSendBtn.addEventListener('click', () => handleUserQuery(chatInput.value));
    chatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleUserQuery(chatInput.value); });
  }
  document.querySelectorAll('.prompt-btn').forEach(btn => {
    btn.addEventListener('click', () => handleUserQuery(btn.getAttribute('data-prompt')));
  });

  // 15. CONTACT FORM + LIVE 3D FLIP-ABLE LANYARD PASS CARD
  const senderNameInput = document.getElementById('senderName');
  const tkName = document.getElementById('tkName');
  const pwCard = document.getElementById('pwCard');
  const flipPassBtn = document.getElementById('flipPassBtn');
  const terminalForm = document.getElementById('terminalForm');

  if (senderNameInput && tkName) {
    senderNameInput.addEventListener('input', () => {
      const val = senderNameInput.value.trim();
      tkName.textContent = val || 'Your Name';
    });
  }
  const togglePassFlip = () => { if (pwCard) pwCard.classList.toggle('flip'); playSyntheticClick(); };
  if (pwCard) {
    pwCard.addEventListener('click', togglePassFlip);
    pwCard.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); togglePassFlip(); } });
  }
  if (flipPassBtn) flipPassBtn.addEventListener('click', togglePassFlip);

  if (terminalForm) {
    terminalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();
      if (!name || !email || !message) { showToast('Please fill out all fields.'); return; }
      if (pwCard) { pwCard.classList.remove('flip'); pwCard.classList.add('stamped'); }
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Preetham,\n\n${message}\n\nFrom: ${name} (${email})`);
      window.location.href = `mailto:preetamvr962002@gmail.com?subject=${subject}&body=${body}`;
      showToast('Pass stamped! Opening email client...');
    });
  }

  // 16. LAB EXPERIMENTS
  const negativeModeTrigger = document.getElementById('toggleNegativeMode');
  if (negativeModeTrigger) {
    negativeModeTrigger.addEventListener('click', () => {
      document.documentElement.classList.toggle('negative-mode');
      showToast(document.documentElement.classList.contains('negative-mode') ? 'Negative Mode: ACTIVE' : 'Negative Mode: OFF');
    });
  }
  const audioToggle = document.getElementById('toggleAudio');
  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      playSyntheticClick();
      showToast('Audio Synthesis: PING');
    });
  }
  const triggerGlobeSpin = document.getElementById('triggerGlobeSpin');
  if (triggerGlobeSpin) {
    triggerGlobeSpin.addEventListener('click', () => {
      heroSpinSpeed = 5.0;
      showToast('Sphere Angular Velocity Boosted ↗');
      setTimeout(() => { heroSpinSpeed = 1.0; }, 2600);
    });
  }

  function playSyntheticClick() {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(840, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(240, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.09, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } catch (_) {}
  }

  // 17. COOKIE BANNER
  const cookieBanner = document.getElementById('cookieBanner');
  const cookieAccept = document.getElementById('cookieAccept');
  const cookieDecline = document.getElementById('cookieDecline');
  if (localStorage.getItem('pv_consent') && cookieBanner) cookieBanner.classList.add('hidden');
  if (cookieAccept) cookieAccept.addEventListener('click', () => { localStorage.setItem('pv_consent', 'accepted'); cookieBanner.classList.add('hidden'); showToast('Preferences saved'); });
  if (cookieDecline) cookieDecline.addEventListener('click', () => { localStorage.setItem('pv_consent', 'declined'); cookieBanner.classList.add('hidden'); showToast('Non-essential cookies declined'); });

  // 18. CUSTOM CURSOR
  const cursor = document.getElementById('customCursor');
  if (cursor && window.innerWidth > 1024) {
    window.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    });
    document.querySelectorAll('a, button, input, textarea, .tg-c, .memo-card, .pw-card, .skill-box').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  // 19. MOBILE MENU DRAWER
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileDrawer.hasAttribute('hidden');
      if (open) mobileDrawer.removeAttribute('hidden');
      else mobileDrawer.setAttribute('hidden', '');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileDrawer.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
});
