/**
 * CODECRATZ '27 — PREMIUM CYBER AMBIENT BACKGROUND
 * Immersive cyber-grid + constellation engine:
 * - Dynamic perspective grid that breathes and shifts
 * - Multi-color neon spectrum particles (Cyan, Purple, Green, Pink, Gold)
 * - Smooth cosmic nebula blobs with animated breathing
 * - Delicate connective filaments & cursor magnetism
 * - Occasional scan-line pulse for futuristic feel
 * - 60 FPS optimized, zero horizontal overflow
 */
(function () {
  'use strict';

  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = 1;
  let time = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    initNodes();
  }

  const mouse = {
    x: -9999, y: -9999,
    targetX: -9999, targetY: -9999,
    radius: 140, isActive: false
  };

  window.addEventListener('mousemove', (e) => {
    mouse.targetX = e.clientX;
    mouse.targetY = e.clientY;
    mouse.isActive = true;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.isActive = false;
    mouse.targetX = -9999; mouse.targetY = -9999;
  });

  window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      mouse.targetX = e.touches[0].clientX;
      mouse.targetY = e.touches[0].clientY;
      mouse.isActive = true;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => { mouse.isActive = false; });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 100);
  }, { passive: true });

  /* ── NEBULA BLOBS ── */
  const nebulas = [
    { x: 0.15, y: 0.22, radius: 500, color: '0, 240, 255',  baseAlpha: 0.12, vx: 0.0003, vy: 0.0002, phase: 0 },
    { x: 0.85, y: 0.38, radius: 540, color: '191, 0, 255',  baseAlpha: 0.10, vx: -0.0002, vy: 0.00025, phase: 2.1 },
    { x: 0.50, y: 0.80, radius: 560, color: '0, 90, 255',   baseAlpha: 0.09, vx: 0.00025, vy: -0.0002, phase: 4.2 },
    { x: 0.10, y: 0.72, radius: 400, color: '0, 255, 102',  baseAlpha: 0.07, vx: 0.0004, vy: -0.0003, phase: 1.5 },
    { x: 0.78, y: 0.85, radius: 380, color: '255, 51, 102', baseAlpha: 0.06, vx: -0.0003, vy: 0.0002, phase: 3.0 }
  ];

  function drawNebulas() {
    for (let i = 0; i < nebulas.length; i++) {
      const neb = nebulas[i];
      neb.phase += 0.004;
      const cx = (neb.x + Math.sin(neb.phase) * 0.06) * width;
      const cy = (neb.y + Math.cos(neb.phase * 0.75) * 0.06) * height;
      const alpha = neb.baseAlpha + Math.sin(neb.phase * 1.2) * 0.03;

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, neb.radius);
      grad.addColorStop(0, `rgba(${neb.color}, ${alpha})`);
      grad.addColorStop(0.45, `rgba(${neb.color}, ${alpha * 0.3})`);
      grad.addColorStop(1, 'rgba(8, 9, 12, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }
  }

  /* ── PERSPECTIVE GRID ── */
  function drawGrid() {
    const isMobile = width < 768;
    if (isMobile) return; // skip grid on mobile for performance

    const gridAlpha = 0.032 + Math.sin(time * 0.4) * 0.008;
    const horizonY = height * 0.52;
    const vanishX = width * 0.5;
    const numV = 18;  // vertical lines
    const numH = 10;  // horizontal lines

    ctx.save();
    ctx.strokeStyle = `rgba(0, 240, 255, ${gridAlpha})`;
    ctx.lineWidth = 0.6;

    // Vertical perspective lines
    for (let i = 0; i <= numV; i++) {
      const t = i / numV;
      const groundX = t * width;
      ctx.beginPath();
      ctx.moveTo(vanishX + (groundX - vanishX) * 0.01, horizonY);
      ctx.lineTo(groundX, height);
      ctx.stroke();
    }

    // Horizontal perspective lines (receding)
    for (let j = 1; j <= numH; j++) {
      const t = j / numH;
      const eased = t * t;
      const y = horizonY + eased * (height - horizonY);
      const spread = eased * width * 0.5;
      ctx.beginPath();
      ctx.moveTo(vanishX - spread, y);
      ctx.lineTo(vanishX + spread, y);
      ctx.stroke();
    }

    ctx.restore();
  }

  /* ── PARTICLES ── */
  let nodes = [];

  class CyberNode {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -10;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = Math.random() * 0.28 + 0.12;
      this.size = Math.random() * 2.2 + 1.0;
      this.baseAlpha = Math.random() * 0.45 + 0.28;
      this.pulseSpeed = 0.018 + Math.random() * 0.022;
      this.pulse = Math.random() * Math.PI * 2;

      const roll = Math.random();
      if (roll < 0.42)      this.color = '0, 240, 255';     // Cyan
      else if (roll < 0.68) this.color = '191, 0, 255';     // Purple
      else if (roll < 0.84) this.color = '0, 255, 102';     // Green
      else if (roll < 0.93) this.color = '255, 215, 0';     // Gold
      else                  this.color = '255, 51, 102';    // Pink
    }

    update() {
      this.pulse += this.pulseSpeed;
      this.x += this.vx;
      this.y += this.vy;

      if (mouse.isActive) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius && dist > 0) {
          const force = (1 - dist / mouse.radius) * 1.8;
          this.x -= (dx / dist) * force;
          this.y -= (dy / dist) * force;
        }
      }

      if (this.x < -20) this.x = width + 20;
      if (this.x > width + 20) this.x = -20;
      if (this.y > height + 20) this.reset(false);
    }

    draw() {
      const alpha = this.baseAlpha + Math.sin(this.pulse) * 0.18;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${Math.max(0.1, alpha)})`;
      ctx.shadowColor = `rgba(${this.color}, 0.85)`;
      ctx.shadowBlur = 9;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function initNodes() {
    nodes = [];
    const count = width < 768
      ? Math.max(35, Math.floor((width * height) / 20000))
      : Math.min(120, Math.max(75, Math.floor((width * height) / 14000)));
    for (let i = 0; i < count; i++) nodes.push(new CyberNode());
  }

  /* ── FILAMENTS ── */
  function drawFilaments() {
    const maxDist = width < 768 ? 80 : 115;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.13;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
          ctx.lineWidth = 0.65;
          ctx.stroke();
        }
      }
    }
  }

  /* ── SCAN LINE ── */
  let scanY = -100;
  let scanActive = false;
  let scanTimer = 0;

  function drawScanLine() {
    if (!scanActive) {
      scanTimer += 0.016;
      if (scanTimer > 7) { // fire every ~7 seconds
        scanActive = true;
        scanY = -20;
        scanTimer = 0;
      }
      return;
    }

    scanY += 3.5;
    if (scanY > height + 20) {
      scanActive = false;
      return;
    }

    const grad = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30);
    grad.addColorStop(0, 'rgba(0, 240, 255, 0)');
    grad.addColorStop(0.5, 'rgba(0, 240, 255, 0.035)');
    grad.addColorStop(1, 'rgba(0, 240, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, scanY - 30, width, 60);
  }

  /* ── RENDER LOOP ── */
  let isRunning = true;
  document.addEventListener('visibilitychange', () => {
    isRunning = !document.hidden;
    if (isRunning) requestAnimationFrame(loop);
  });

  function loop() {
    if (!isRunning) return;
    time += 0.016;

    if (mouse.isActive) {
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;
    }

    ctx.clearRect(0, 0, width, height);

    drawNebulas();
    drawGrid();
    drawFilaments();

    for (let i = 0; i < nodes.length; i++) {
      nodes[i].update();
      nodes[i].draw();
    }

    drawScanLine();

    requestAnimationFrame(loop);
  }

  resize();
  requestAnimationFrame(loop);
})();
