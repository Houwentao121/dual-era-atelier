/* ==========================================================================
   双时华裳 · Painterly Scene Backdrops Renderer (900x1320)
   Blends real AI-painted scenes (scene_gala.jpg) with multi-pass atmospheric
   digital-painted offscreen backdrops + live animated background accents.
   ========================================================================== */

window.ART_SCENES = (() => {
  const cache = {};
  const loadedImages = {};

  function preloadImage(src) {
    if (loadedImages[src]) return loadedImages[src];
    const img = new Image();
    img.src = src;
    loadedImages[src] = img;
    return img;
  }

  // Deterministic pseudo-random for consistent painted foliage & stars
  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function drawBlossomCluster(ctx, x, y, r, colorMain, colorCore, rand) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rand() * Math.PI * 2);
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 5);
      const grad = ctx.createRadialGradient(0, -r * 0.55, r * 0.1, 0, -r * 0.6, r * 0.85);
      grad.addColorStop(0, '#fff9fb');
      grad.addColorStop(0.55, colorMain);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.55, r * 0.42, r * 0.64, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = colorCore;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBranch(ctx, x, y, angle, len, width, depth, blossomColor, coreColor, rand) {
    if (depth <= 0 || len < 10) return;
    const x2 = x + Math.cos(angle) * len;
    const y2 = y + Math.sin(angle) * len;
    const cx = (x + x2) / 2 + (rand() - 0.5) * len * 0.25;
    const cy = (y + y2) / 2 + (rand() - 0.5) * len * 0.2;

    ctx.strokeStyle = '#3b262a';
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();

    if (depth <= 3) {
      const count = 2 + Math.floor(rand() * 3);
      for (let i = 0; i < count; i++) {
        const t = 0.35 + rand() * 0.65;
        const bx = x + (x2 - x) * t + (rand() - 0.5) * 24;
        const by = y + (y2 - y) * t + (rand() - 0.5) * 24;
        drawBlossomCluster(ctx, bx, by, 10 + rand() * 11, blossomColor, coreColor, rand);
      }
    }
    drawBranch(ctx, x2, y2, angle - 0.25 - rand() * 0.35, len * (0.68 + rand() * 0.14), width * 0.68, depth - 1, blossomColor, coreColor, rand);
    drawBranch(ctx, x2, y2, angle + 0.22 + rand() * 0.35, len * (0.66 + rand() * 0.14), width * 0.68, depth - 1, blossomColor, coreColor, rand);
  }

  function renderOffscreenScene(sceneId, W, H) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const ctx = off.getContext('2d');
    const rand = mulberry32(sceneId.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7));

    if (sceneId === 'paris') {
      // Twilight Indigo-Lavender Parisian Starlit Rose Terrace
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#131636');
      sky.addColorStop(0.38, '#2c295c');
      sky.addColorStop(0.66, '#6e4e7c');
      sky.addColorStop(0.84, '#b87d8b');
      sky.addColorStop(1, '#261c2e');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Dreamy Twilight Glow behind character
      const halo = ctx.createRadialGradient(W * 0.48, H * 0.45, 30, W * 0.48, H * 0.45, 520);
      halo.addColorStop(0, 'rgba(255, 224, 192, 0.30)');
      halo.addColorStop(0.45, 'rgba(216, 152, 186, 0.14)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);

      // Stars
      for (let i = 0; i < 110; i++) {
        const sx = rand() * W;
        const sy = rand() * H * 0.52;
        const sr = 0.6 + rand() * 2.1;
        ctx.fillStyle = `rgba(255, 245, 224, ${0.3 + rand() * 0.7})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft Crescent Moon
      ctx.save();
      ctx.shadowColor = '#fff0c4';
      ctx.shadowBlur = 35;
      ctx.fillStyle = '#fff5d6';
      ctx.beginPath();
      ctx.arc(735, 190, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(755, 178, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Refill sky behind cutout
      const moonMask = ctx.createRadialGradient(735, 190, 20, 735, 190, 120);
      moonMask.addColorStop(0, 'rgba(255, 242, 206, 0.28)');
      moonMask.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = moonMask;
      ctx.fillRect(600, 70, 270, 240);

      // Distant Eiffel Tower Silhouette on left horizon
      ctx.save();
      ctx.fillStyle = 'rgba(34, 28, 62, 0.56)';
      ctx.beginPath();
      ctx.moveTo(185, 315);
      ctx.lineTo(192, 315);
      ctx.quadraticCurveTo(205, 580, 260, 790);
      ctx.lineTo(222, 790);
      ctx.quadraticCurveTo(188, 705, 155, 790);
      ctx.lineTo(116, 790);
      ctx.quadraticCurveTo(171, 580, 185, 315);
      ctx.closePath();
      ctx.fill();
      // Tower beacon sparkle
      const beacon = ctx.createRadialGradient(188, 325, 2, 188, 325, 55);
      beacon.addColorStop(0, 'rgba(255, 240, 186, 0.85)');
      beacon.addColorStop(1, 'rgba(255, 240, 186, 0)');
      ctx.fillStyle = beacon;
      ctx.fillRect(120, 260, 140, 140);
      ctx.restore();

      // City bokeh lights along horizon
      for (let i = 0; i < 65; i++) {
        const bx = rand() * W;
        const by = 710 + rand() * 140;
        const br = 4 + rand() * 14;
        const bGrad = ctx.createRadialGradient(bx, by, 1, bx, by, br);
        bGrad.addColorStop(0, rand() > 0.35 ? 'rgba(255, 224, 155, 0.45)' : 'rgba(255, 178, 206, 0.38)');
        bGrad.addColorStop(1, 'rgba(255, 220, 160, 0)');
        ctx.fillStyle = bGrad;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }

      // Stone Balcony Terrace Floor
      const floorGrad = ctx.createLinearGradient(0, 880, 0, H);
      floorGrad.addColorStop(0, '#3e304c');
      floorGrad.addColorStop(0.45, '#2b2038');
      floorGrad.addColorStop(1, '#181122');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, 885, W, H - 885);

      // Perspective marble floor grid
      ctx.strokeStyle = 'rgba(235, 204, 150, 0.14)';
      ctx.lineWidth = 1.5;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath();
        ctx.moveTo(W * 0.5 + i * 75, 885);
        ctx.lineTo(W * 0.5 + i * 240, H);
        ctx.stroke();
      }
      for (let y = 920; y < H; y += 68) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Ornate Parisian Wrought-Iron Railing
      ctx.strokeStyle = '#251a30';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(0, 770);
      ctx.lineTo(W, 770);
      ctx.moveTo(0, 885);
      ctx.lineTo(W, 885);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(218, 180, 118, 0.42)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 767);
      ctx.lineTo(W, 767);
      ctx.stroke();

      for (let x = 28; x < W; x += 64) {
        ctx.strokeStyle = '#241930';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x, 770);
        ctx.lineTo(x, 885);
        ctx.stroke();
        // Gold scroll ring
        ctx.strokeStyle = 'rgba(220, 182, 115, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x + 32, 828, 19, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Lush Rose Arches & Warm String Lights framing top corners
      for (let side of [-1, 1]) {
        const startX = side === -1 ? 0 : W;
        for (let i = 0; i < 16; i++) {
          const rx = startX - side * (20 + rand() * 210);
          const ry = 20 + rand() * 260;
          drawBlossomCluster(ctx, rx, ry, 18 + rand() * 14, 'rgba(244, 158, 178, 0.86)', '#ffe2a6', rand);
        }
      }
      // String fairy lights catenary
      ctx.strokeStyle = 'rgba(255, 224, 160, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, 120);
      ctx.quadraticCurveTo(W * 0.5, 255, W, 115);
      ctx.stroke();
      for (let t = 0.06; t <= 0.94; t += 0.075) {
        const lx = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * (W * 0.5) + t * t * W;
        const ly = (1 - t) * (1 - t) * 120 + 2 * (1 - t) * t * 255 + t * t * 115;
        const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, 22);
        lg.addColorStop(0, '#fff9db');
        lg.addColorStop(0.35, 'rgba(255, 214, 134, 0.65)');
        lg.addColorStop(1, 'rgba(255, 214, 134, 0)');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(lx, ly, 22, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (sceneId === 'teahouse') {
      // Sunlit Sakura Conservatory Afternoon Tea Salon
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#fff5f3');
      bg.addColorStop(0.42, '#fce3e4');
      bg.addColorStop(0.74, '#f2d9d4');
      bg.addColorStop(1, '#d8b7b2');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Warm Morning Sunbeams
      ctx.save();
      const sun = ctx.createRadialGradient(W * 0.25, H * 0.14, 20, W * 0.25, H * 0.14, 680);
      sun.addColorStop(0, 'rgba(255, 252, 230, 0.95)');
      sun.addColorStop(0.45, 'rgba(255, 226, 206, 0.35)');
      sun.addColorStop(1, 'rgba(255, 226, 206, 0)');
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // Conservatory Glasshouse Arches
      ctx.strokeStyle = 'rgba(204, 166, 126, 0.45)';
      ctx.lineWidth = 6;
      for (let ax of [150, 450, 750]) {
        ctx.beginPath();
        ctx.moveTo(ax - 140, 960);
        ctx.lineTo(ax - 140, 310);
        ctx.arc(ax, 310, 140, Math.PI, 0);
        ctx.lineTo(ax + 140, 960);
        ctx.stroke();

        ctx.lineWidth = 2;
        for (let gy = 320; gy <= 880; gy += 110) {
          ctx.beginPath();
          ctx.moveTo(ax - 140, gy);
          ctx.lineTo(ax + 140, gy);
          ctx.stroke();
        }
        ctx.lineWidth = 6;
      }

      // Blooming Sakura Branches outside glass
      drawBranch(ctx, -20, 260, -0.15, 210, 11, 4, 'rgba(250, 174, 196, 0.82)', '#ffe69a', rand);
      drawBranch(ctx, W + 20, 220, Math.PI + 0.18, 220, 11, 4, 'rgba(250, 174, 196, 0.82)', '#ffe69a', rand);

      // Sheer billowing silk curtains at left & right edges
      for (let side of [-1, 1]) {
        const sx = side === -1 ? 0 : W;
        const cGrad = ctx.createLinearGradient(sx, 0, sx - side * 165, 0);
        cGrad.addColorStop(0, 'rgba(255, 250, 248, 0.82)');
        cGrad.addColorStop(0.65, 'rgba(255, 240, 242, 0.45)');
        cGrad.addColorStop(1, 'rgba(255, 240, 242, 0)');
        ctx.fillStyle = cGrad;
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx - side * 160, 0);
        ctx.quadraticCurveTo(sx - side * 95, H * 0.48, sx - side * 145, H);
        ctx.lineTo(sx, H);
        ctx.closePath();
        ctx.fill();
      }

      // Cream Marble Parquet Floor
      const fGrad = ctx.createLinearGradient(0, 960, 0, H);
      fGrad.addColorStop(0, '#f4e8e1');
      fGrad.addColorStop(1, '#d8c2bc');
      ctx.fillStyle = fGrad;
      ctx.fillRect(0, 960, W, H - 960);

      // Soft Floor Spotlight
      const spot = ctx.createRadialGradient(W * 0.5, 1170, 30, W * 0.5, 1170, 360);
      spot.addColorStop(0, 'rgba(255, 252, 242, 0.7)');
      spot.addColorStop(1, 'rgba(255, 252, 242, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(0, 960, W, H - 960);
    } else if (sceneId === 'lantern') {
      // Ancient Chang'an Lantern Festival Night Lake
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.72);
      sky.addColorStop(0, '#0a1426');
      sky.addColorStop(0.42, '#142942');
      sky.addColorStop(0.78, '#283d54');
      sky.addColorStop(1, '#4b3a3e');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Warm Festival Horizon Glow
      const glow = ctx.createRadialGradient(W * 0.5, H * 0.52, 40, W * 0.5, H * 0.52, 540);
      glow.addColorStop(0, 'rgba(255, 194, 112, 0.34)');
      glow.addColorStop(0.5, 'rgba(218, 122, 82, 0.14)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Distant Tang Pavilion Silhouette
      ctx.fillStyle = 'rgba(18, 22, 36, 0.72)';
      // Multi-tiered pagoda roof on right
      const drawRoof = (cx, y, w, h) => {
        ctx.beginPath();
        ctx.moveTo(cx - w, y);
        ctx.quadraticCurveTo(cx - w * 0.45, y - h * 0.25, cx, y - h);
        ctx.quadraticCurveTo(cx + w * 0.45, y - h * 0.25, cx + w, y);
        ctx.lineTo(cx + w * 0.72, y + 6);
        ctx.lineTo(cx - w * 0.72, y + 6);
        ctx.closePath();
        ctx.fill();
      };
      ctx.fillRect(675, 580, 110, 155);
      drawRoof(730, 585, 105, 42);
      drawRoof(730, 520, 82, 36);
      drawRoof(730, 462, 58, 32);
      // Warm lit windows
      ctx.fillStyle = 'rgba(255, 206, 118, 0.65)';
      ctx.fillRect(712, 622, 36, 46);

      // Sky Lanterns drifting upwards
      for (let i = 0; i < 42; i++) {
        const lx = 40 + rand() * (W - 80);
        const ly = 50 + rand() * 580;
        const sc = 0.4 + rand() * 1.15;
        const lGlow = ctx.createRadialGradient(lx, ly, 1, lx, ly, 24 * sc);
        lGlow.addColorStop(0, 'rgba(255, 242, 195, 0.92)');
        lGlow.addColorStop(0.35, 'rgba(255, 168, 72, 0.48)');
        lGlow.addColorStop(1, 'rgba(255, 130, 50, 0)');
        ctx.fillStyle = lGlow;
        ctx.beginPath();
        ctx.arc(lx, ly, 24 * sc, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffcb74';
        ctx.beginPath();
        ctx.roundRect(lx - 5 * sc, ly - 7 * sc, 10 * sc, 13 * sc, 3 * sc);
        ctx.fill();
      }

      // Shimmering Lotus Lake
      const lake = ctx.createLinearGradient(0, 720, 0, 960);
      lake.addColorStop(0, '#182b3e');
      lake.addColorStop(0.5, '#222b3c');
      lake.addColorStop(1, '#121826');
      ctx.fillStyle = lake;
      ctx.fillRect(0, 720, W, 240);

      // Warm golden water ripples
      for (let i = 0; i < 55; i++) {
        const rx = rand() * W;
        const ry = 735 + rand() * 200;
        ctx.fillStyle = `rgba(255, 202, 118, ${0.08 + rand() * 0.24})`;
        ctx.fillRect(rx, ry, 24 + rand() * 68, 2.2);
      }

      // Foreground Carved Imperial Stone Terrace
      const stone = ctx.createLinearGradient(0, 955, 0, H);
      stone.addColorStop(0, '#3a2b2f');
      stone.addColorStop(0.45, '#281d22');
      stone.addColorStop(1, '#151015');
      ctx.fillStyle = stone;
      ctx.fillRect(0, 955, W, H - 955);

      // Crimson-Gold Carved Balustrade
      ctx.fillStyle = '#5e1f24';
      ctx.fillRect(0, 922, W, 38);
      ctx.strokeStyle = '#dfb263';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-4, 924, W + 8, 34);
      for (let x = 20; x < W; x += 90) {
        ctx.strokeStyle = 'rgba(223, 178, 99, 0.55)';
        ctx.strokeRect(x, 930, 62, 22);
      }

      // Hanging Silk Palace Lanterns in Upper Corners
      for (let [lx, ly] of [[105, 150], [795, 160]]) {
        const haloL = ctx.createRadialGradient(lx, ly + 45, 8, lx, ly + 45, 130);
        haloL.addColorStop(0, 'rgba(255, 214, 128, 0.7)');
        haloL.addColorStop(0.5, 'rgba(230, 92, 62, 0.25)');
        haloL.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = haloL;
        ctx.beginPath();
        ctx.arc(lx, ly + 45, 130, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#e5bc6a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(lx, 0);
        ctx.lineTo(lx, ly);
        ctx.stroke();

        const bodyG = ctx.createRadialGradient(lx, ly + 40, 8, lx, ly + 45, 48);
        bodyG.addColorStop(0, '#fff3bf');
        bodyG.addColorStop(0.5, '#e85b42');
        bodyG.addColorStop(1, '#961e22');
        ctx.fillStyle = bodyG;
        ctx.beginPath();
        ctx.ellipse(lx, ly + 45, 36, 46, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#d9ac59';
        ctx.fillRect(lx - 20, ly - 4, 40, 9);
        ctx.fillRect(lx - 18, ly + 88, 36, 8);
        // Crimson silk tassel
        ctx.strokeStyle = '#c83436';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(lx, ly + 96);
        ctx.lineTo(lx, ly + 158);
        ctx.stroke();
      }
      drawBranch(ctx, -10, 290, -0.25, 175, 9, 3, 'rgba(246, 152, 168, 0.85)', '#ffe599', rand);
    } else if (sceneId === 'bamboo') {
      // Jiangnan Moonlight Bamboo & Plum Courtyard
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#0f1f2c');
      sky.addColorStop(0.45, '#1e3c4c');
      sky.addColorStop(0.75, '#3b6470');
      sky.addColorStop(1, '#15232b');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Giant Luminous Full Moon
      const moonHalo = ctx.createRadialGradient(W * 0.52, 340, 70, W * 0.52, 340, 440);
      moonHalo.addColorStop(0, 'rgba(235, 248, 255, 0.52)');
      moonHalo.addColorStop(0.4, 'rgba(154, 212, 224, 0.20)');
      moonHalo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = moonHalo;
      ctx.fillRect(0, 0, W, 860);

      const moonGrad = ctx.createRadialGradient(W * 0.50, 325, 10, W * 0.52, 340, 145);
      moonGrad.addColorStop(0, '#ffffff');
      moonGrad.addColorStop(0.7, '#e4f2f8');
      moonGrad.addColorStop(1, '#b8d7e4');
      ctx.fillStyle = moonGrad;
      ctx.beginPath();
      ctx.arc(W * 0.52, 340, 142, 0, Math.PI * 2);
      ctx.fill();

      // Misty Ink Mountains
      const drawMountain = (yBase, color, amp, seedOffset) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, H);
        ctx.lineTo(0, yBase);
        for (let x = 0; x <= W; x += 24) {
          const y = yBase - Math.sin(x * 0.0055 + seedOffset) * amp - Math.cos(x * 0.013 + seedOffset) * (amp * 0.4);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();
      };
      drawMountain(760, 'rgba(26, 54, 68, 0.65)', 85, 1.2);
      drawMountain(845, 'rgba(18, 40, 50, 0.85)', 62, 3.1);

      // Elegant Bamboo Stalks framing left & right
      const drawBamboo = (bx, tilt, width, alpha) => {
        ctx.save();
        ctx.strokeStyle = `rgba(38, 86, 84, ${alpha})`;
        ctx.lineWidth = width;
        let x = bx;
        for (let y = H; y > 40; y -= 125) {
          const nx = x + tilt;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(nx, y - 122);
          ctx.stroke();
          // Node ring
          ctx.strokeStyle = `rgba(176, 224, 214, ${alpha * 0.6})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(nx - width * 0.7, y - 122);
          ctx.lineTo(nx + width * 0.7, y - 122);
          ctx.stroke();
          ctx.strokeStyle = `rgba(38, 86, 84, ${alpha})`;
          ctx.lineWidth = width;
          // Leaves
          if (y < 760) {
            for (let l = 0; l < 3; l++) {
              const ang = (bx < W / 2 ? 0.3 : Math.PI - 0.3) + (rand() - 0.5) * 0.9;
              ctx.fillStyle = `rgba(66, 128, 122, ${alpha * 0.85})`;
              ctx.save();
              ctx.translate(nx, y - 122);
              ctx.rotate(ang);
              ctx.beginPath();
              ctx.ellipse(34, 0, 36, 7, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }
          x = nx;
        }
        ctx.restore();
      };
      drawBamboo(62, 4, 14, 0.85);
      drawBamboo(128, -3, 10, 0.6);
      drawBamboo(835, -5, 15, 0.85);
      drawBamboo(772, 3, 9, 0.55);

      // Blossoming Crimson & White Plum Branch
      drawBranch(ctx, W + 15, 310, Math.PI + 0.22, 235, 10, 4, 'rgba(244, 118, 134, 0.88)', '#fff2bd', rand);

      // Misty Silver Courtyard Floor
      const floor = ctx.createLinearGradient(0, 955, 0, H);
      floor.addColorStop(0, '#2a4654');
      floor.addColorStop(0.4, '#1b303c');
      floor.addColorStop(1, '#101d24');
      ctx.fillStyle = floor;
      ctx.fillRect(0, 955, W, H - 955);

      // Moonlight mist veil
      const mist = ctx.createLinearGradient(0, 860, 0, 1050);
      mist.addColorStop(0, 'rgba(214, 240, 248, 0)');
      mist.addColorStop(0.5, 'rgba(214, 240, 248, 0.24)');
      mist.addColorStop(1, 'rgba(214, 240, 248, 0)');
      ctx.fillStyle = mist;
      ctx.fillRect(0, 860, W, 190);
    } else {
      // Celestial Kunlun Jade Cloud Palace
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#18244a');
      sky.addColorStop(0.32, '#41558c');
      sky.addColorStop(0.60, '#9692c8');
      sky.addColorStop(0.80, '#eac8c8');
      sky.addColorStop(1, '#4f5482');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Sacred Celestial Halo Ring behind character
      ctx.save();
      const aura = ctx.createRadialGradient(W * 0.48, 430, 30, W * 0.48, 430, 420);
      aura.addColorStop(0, 'rgba(255, 250, 235, 0.65)');
      aura.addColorStop(0.45, 'rgba(182, 224, 255, 0.25)');
      aura.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(255, 236, 186, 0.45)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(W * 0.47, 410, 225, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([8, 12]);
      ctx.strokeStyle = 'rgba(255, 246, 218, 0.35)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(W * 0.47, 410, 255, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Twinkling stars
      for (let i = 0; i < 85; i++) {
        const sx = rand() * W;
        const sy = rand() * 520;
        ctx.fillStyle = `rgba(255, 252, 238, ${0.35 + rand() * 0.65})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 0.8 + rand() * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Iridescent Sea of Clouds
      for (let i = 0; i < 28; i++) {
        const cx = rand() * W;
        const cy = 690 + rand() * 340;
        const rx = 110 + rand() * 165;
        const ry = 36 + rand() * 48;
        const cg = ctx.createRadialGradient(cx, cy - ry * 0.3, 10, cx, cy, rx);
        cg.addColorStop(0, 'rgba(255, 250, 246, 0.56)');
        cg.addColorStop(0.6, 'rgba(218, 226, 252, 0.24)');
        cg.addColorStop(1, 'rgba(218, 226, 252, 0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Mirror-like White Jade Platform
      const jadeFloor = ctx.createLinearGradient(0, 965, 0, H);
      jadeFloor.addColorStop(0, 'rgba(232, 242, 255, 0.82)');
      jadeFloor.addColorStop(0.5, 'rgba(176, 198, 235, 0.72)');
      jadeFloor.addColorStop(1, 'rgba(116, 134, 184, 0.88)');
      ctx.fillStyle = jadeFloor;
      ctx.beginPath();
      ctx.ellipse(W * 0.5, 1185, 560, 225, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 234, 184, 0.65)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    return off;
  }

  function drawScene(ctx, sceneObj, W, H, time) {
    if (sceneObj && sceneObj.image) {
      const img = preloadImage(sceneObj.image);
      if (img.complete && img.naturalWidth > 0) {
        // Cover-fit high-res AI painted scene seamlessly
        const ir = img.naturalWidth / img.naturalHeight;
        const cr = W / H;
        let dw = W, dh = H, dx = 0, dy = 0;
        if (ir > cr) {
          dw = H * ir;
          dx = (W - dw) / 2;
        } else {
          dh = W / ir;
          dy = (H - dh) / 2;
        }
        ctx.drawImage(img, dx, dy, dw, dh);
        // Subtle animated chandelier shimmer overlay
        const pulse = 0.08 + 0.05 * Math.sin(time * 2.0);
        const glow = ctx.createRadialGradient(W * 0.5, H * 0.24, 20, W * 0.5, H * 0.24, 340);
        glow.addColorStop(0, `rgba(255, 242, 200, ${pulse})`);
        glow.addColorStop(1, 'rgba(255, 242, 200, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H * 0.6);
        return;
      }
    }

    const id = sceneObj ? sceneObj.id : 'lantern';
    if (!cache[id]) {
      cache[id] = renderOffscreenScene(id, W, H);
    }
    ctx.drawImage(cache[id], 0, 0, W, H);

    // Subtle live ambient shimmer over painted backdrop
    const breathe = 0.05 + 0.04 * Math.sin(time * 1.6);
    const rim = ctx.createRadialGradient(W * 0.46, H * 0.46, 30, W * 0.46, H * 0.46, 420);
    rim.addColorStop(0, `rgba(255, 244, 224, ${breathe})`);
    rim.addColorStop(1, 'rgba(255, 244, 224, 0)');
    ctx.fillStyle = rim;
    ctx.fillRect(0, 0, W, H);
  }

  return { drawScene, preloadImage };
})();
