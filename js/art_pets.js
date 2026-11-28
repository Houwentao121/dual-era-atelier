/* ==========================================================================
   双时华裳 · 5 Companion Pets (AI-painted Ragdoll + Fluffy Painterly Pets)
   Calibrated 4-Slot Pet Dress-Up: Headpiece, Collar, Outfit/Cape, Charm FX
   ========================================================================== */

window.ART_PETS = (() => {
  const PET_CX = 706;
  const PET_BASE_Y = 1222;
  const PET_BOX_W = 282;
  const PET_BOX_H = 348;

  const ragdollImg = new Image();
  ragdollImg.src = 'assets/pets/pet_ragdoll.png';

  // Precision-calibrated anchors inside pet box [0..1, 0..1]
  const PET_ANCHORS = {
    ragdoll: { head: { x: 0.375, y: 0.145, s: 0.96 }, neck: { x: 0.355, y: 0.37, s: 0.96 }, back: { x: 0.50, y: 0.44, s: 0.88 }, charm: { x: 0.82, y: 0.25 } },
    fox: { head: { x: 0.44, y: 0.22, s: 0.92 }, neck: { x: 0.44, y: 0.48, s: 0.94 }, back: { x: 0.51, y: 0.54, s: 0.88 }, charm: { x: 0.83, y: 0.24 } },
    rabbit: { head: { x: 0.48, y: 0.30, s: 0.86 }, neck: { x: 0.48, y: 0.55, s: 0.90 }, back: { x: 0.52, y: 0.61, s: 0.86 }, charm: { x: 0.83, y: 0.26 } },
    corgi: { head: { x: 0.43, y: 0.22, s: 0.94 }, neck: { x: 0.44, y: 0.48, s: 0.98 }, back: { x: 0.53, y: 0.54, s: 0.90 }, charm: { x: 0.83, y: 0.24 } },
    dragon: { head: { x: 0.45, y: 0.23, s: 0.88 }, neck: { x: 0.45, y: 0.46, s: 0.90 }, back: { x: 0.51, y: 0.54, s: 0.86 }, charm: { x: 0.83, y: 0.22 } },
  };

  function drawPetJewelEye(ctx, x, y, r, cTop, cBot) {
    // Soft dark upper lash rim
    ctx.fillStyle = '#332028';
    ctx.beginPath();
    ctx.ellipse(x, y - 0.8, r * 1.12, r * 1.06, 0, 0, Math.PI * 2);
    ctx.fill();

    const g = ctx.createLinearGradient(x, y - r, x, y + r);
    g.addColorStop(0, cTop);
    g.addColorStop(0.55, cBot);
    g.addColorStop(1, '#ffffff');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#18101c';
    ctx.beginPath();
    ctx.arc(x, y - r * 0.06, r * 0.46, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.34, y - r * 0.34, r * 0.30, r * 0.24, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + r * 0.30, y + r * 0.30, r * 0.15, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fluffy multi-tuft fur contour helper so procedural pets feel plush & painterly!
  function drawFluffyChestRuff(ctx, cx, cy, rx, ry, colorTop, colorBot) {
    const g = ctx.createLinearGradient(cx, cy - ry, cx, cy + ry);
    g.addColorStop(0, colorTop);
    g.addColorStop(1, colorBot);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx - rx, cy - ry * 0.4);
    ctx.quadraticCurveTo(cx - rx * 0.8, cy + ry * 0.4, cx - rx * 0.45, cy + ry * 0.65);
    ctx.lineTo(cx - rx * 0.35, cy + ry * 0.35);
    ctx.quadraticCurveTo(cx, cy + ry * 1.1, cx + rx * 0.25, cy + ry * 0.55);
    ctx.lineTo(cx + rx * 0.38, cy + ry * 0.72);
    ctx.quadraticCurveTo(cx + rx * 0.88, cy + ry * 0.32, cx + rx, cy - ry * 0.4);
    ctx.closePath();
    ctx.fill();
  }

  function drawProceduralPet(ctx, petId, x0, y0, w, h, time) {
    const cx = x0 + w * 0.5;
    const tailWag = Math.sin(time * 2.5) * 8;
    const softStroke = 'rgba(122, 86, 94, 0.44)';
    ctx.save();

    if (petId === 'fox') {
      // 青丘九尾小白狐 — Plush Painterly Multi-Tailed Spirit Fox!
      const tailAngles = [-1.05, -0.62, -0.18, 0.26, 0.66, 0.98];
      tailAngles.forEach((ang, idx) => {
        ctx.save();
        ctx.translate(x0 + w * 0.58, y0 + h * 0.84);
        ctx.rotate(ang + Math.sin(time * 2 + idx * 0.7) * 0.05);
        const len = 128 + (idx % 2) * 20;
        const tg = ctx.createLinearGradient(0, 0, 0, -len);
        tg.addColorStop(0, '#ebe0e8');
        tg.addColorStop(0.55, '#ffffff');
        tg.addColorStop(0.84, '#fbc5d4');
        tg.addColorStop(1, '#ef8ba8');
        ctx.fillStyle = tg;
        ctx.strokeStyle = 'rgba(176, 124, 140, 0.38)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-28, -len * 0.36, -24, -len * 0.78, 0, -len);
        ctx.bezierCurveTo(26, -len * 0.76, 28, -len * 0.36, 0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // Graceful Sitting Haunch & Body (resting squarely at bottom y0 + h * 0.96!)
      const bodyG = ctx.createRadialGradient(x0 + w * 0.42, y0 + h * 0.62, 10, x0 + w * 0.50, y0 + h * 0.75, 110);
      bodyG.addColorStop(0, '#ffffff');
      bodyG.addColorStop(0.62, '#faf1f6');
      bodyG.addColorStop(1, '#decad6');
      ctx.fillStyle = bodyG;
      ctx.strokeStyle = softStroke;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x0 + w * 0.30, y0 + h * 0.50);
      ctx.bezierCurveTo(x0 + w * 0.24, y0 + h * 0.72, x0 + w * 0.28, y0 + h * 0.92, x0 + w * 0.36, y0 + h * 0.96);
      ctx.lineTo(x0 + w * 0.66, y0 + h * 0.96);
      ctx.bezierCurveTo(x0 + w * 0.78, y0 + h * 0.88, x0 + w * 0.76, y0 + h * 0.62, x0 + w * 0.62, y0 + h * 0.50);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Plush Fluffy Fox Chest Mane
      drawFluffyChestRuff(ctx, x0 + w * 0.44, y0 + h * 0.58, 44, 48, '#ffffff', '#f5e7f0');

      // Delicate Front Legs & Paws planted right on floor plane
      for (const px of [0.36, 0.51]) {
        ctx.fillStyle = '#fffbfd';
        ctx.beginPath();
        ctx.roundRect(x0 + w * px - 12, y0 + h * 0.76, 24, 62, 12);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(x0 + w * px - 2, y0 + h * 0.955, 15, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Large Feathery Fox Ears
      const hx = x0 + w * 0.44;
      const hy = y0 + h * 0.37;
      for (const s of [-1, 1]) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(hx + s * 12, hy - 34);
        ctx.bezierCurveTo(hx + s * 42, hy - 94, hx + s * 62, hy - 68, hx + s * 54, hy - 14);
        ctx.quadraticCurveTo(hx + s * 38, hy - 4, hx + s * 18, hy - 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const earIn = ctx.createLinearGradient(hx + s * 30, hy - 74, hx + s * 30, hy - 18);
        earIn.addColorStop(0, '#f393b0');
        earIn.addColorStop(1, '#ffd9e5');
        ctx.fillStyle = earIn;
        ctx.beginPath();
        ctx.moveTo(hx + s * 18, hy - 32);
        ctx.quadraticCurveTo(hx + s * 42, hy - 74, hx + s * 46, hy - 22);
        ctx.closePath();
        ctx.fill();
      }

      // Fluffy Cheek-Tufted Fox Head
      const headG = ctx.createRadialGradient(hx - 12, hy - 14, 8, hx, hy, 56);
      headG.addColorStop(0, '#ffffff');
      headG.addColorStop(0.7, '#fcf3f8');
      headG.addColorStop(1, '#e4cfdc');
      ctx.fillStyle = headG;
      ctx.beginPath();
      ctx.moveTo(hx, hy - 42);
      ctx.bezierCurveTo(hx + 36, hy - 42, hx + 52, hy - 18, hx + 58, hy + 8);
      ctx.lineTo(hx + 46, hy + 16);
      ctx.quadraticCurveTo(hx + 44, hy + 38, hx, hy + 42);
      ctx.quadraticCurveTo(hx - 44, hy + 38, hx - 46, hy + 16);
      ctx.lineTo(hx - 58, hy + 8);
      ctx.bezierCurveTo(hx - 52, hy - 18, hx - 36, hy - 42, hx, hy - 42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Golden-Amber Spirit Fox Eyes & Delicate Crimson Eye-Corner Accent
      drawPetJewelEye(ctx, hx - 20, hy + 1, 10.5, '#7a2b10', '#f7be58');
      drawPetJewelEye(ctx, hx + 18, hy + 1, 10.5, '#7a2b10', '#f7be58');
      ctx.strokeStyle = 'rgba(218, 66, 86, 0.72)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(hx - 30, hy - 1); ctx.lineTo(hx - 35, hy - 5);
      ctx.moveTo(hx + 28, hy - 1); ctx.lineTo(hx + 33, hy - 5);
      ctx.stroke();

      // Soft Peach Cheeks, Snout & Smile
      ctx.fillStyle = 'rgba(248, 138, 166, 0.36)';
      ctx.beginPath();
      ctx.ellipse(hx - 29, hy + 14, 9, 5.5, 0, 0, Math.PI * 2);
      ctx.ellipse(hx + 27, hy + 14, 9, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e8768c';
      ctx.beginPath();
      ctx.ellipse(hx - 1, hy + 13, 4.0, 3.0, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#8f5866';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(hx - 6, hy + 18, 5, 0.1 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(hx + 4, hy + 18, 5, 0.15 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    } else if (petId === 'rabbit') {
      // 广寒白玉兔 — Plush Cloud-Fur Moon Rabbit
      const hx = x0 + w * 0.48;
      const hy = y0 + h * 0.45;

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = softStroke;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(x0 + w * 0.72, y0 + h * 0.84, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const bodyG = ctx.createRadialGradient(hx - 14, y0 + h * 0.68, 8, hx, y0 + h * 0.78, 92);
      bodyG.addColorStop(0, '#ffffff');
      bodyG.addColorStop(0.68, '#faf4fc');
      bodyG.addColorStop(1, '#ded4ea');
      ctx.fillStyle = bodyG;
      ctx.beginPath();
      ctx.ellipse(x0 + w * 0.51, y0 + h * 0.78, 64, 64, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawFluffyChestRuff(ctx, x0 + w * 0.48, y0 + h * 0.66, 38, 40, '#ffffff', '#f5eef9');

      for (const s of [-1, 1]) {
        ctx.save();
        ctx.translate(hx + s * 18, hy - 34);
        ctx.rotate(s * 0.20 + Math.sin(time * 2.2 + s) * 0.035);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(0, -44, 15, 52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f9c0d4';
        ctx.beginPath();
        ctx.ellipse(0, -40, 8, 36, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.fillStyle = bodyG;
      ctx.beginPath();
      ctx.ellipse(hx, hy, 54, 45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawPetJewelEye(ctx, hx - 20, hy + 2, 10, '#8f1e42', '#ff8eb0');
      drawPetJewelEye(ctx, hx + 18, hy + 2, 10, '#8f1e42', '#ff8eb0');
      ctx.fillStyle = 'rgba(255, 148, 178, 0.36)';
      ctx.beginPath();
      ctx.ellipse(hx - 31, hy + 14, 9.5, 5.5, 0, 0, Math.PI * 2);
      ctx.ellipse(hx + 29, hy + 14, 9.5, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f0829e';
      ctx.beginPath();
      ctx.arc(hx - 1, hy + 13, 3.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#996678';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(hx - 1, hy + 16);
      ctx.lineTo(hx - 1, hy + 21);
      ctx.moveTo(hx - 7, hy + 23);
      ctx.quadraticCurveTo(hx - 1, hy + 19, hx + 5, hy + 23);
      ctx.stroke();

      for (const px of [0.40, 0.56]) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(x0 + w * px, y0 + h * 0.955, 16, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else if (petId === 'corgi') {
      // 奶霜皇家柯基犬
      const hx = x0 + w * 0.43;
      const hy = y0 + h * 0.36;

      const bG = ctx.createRadialGradient(x0 + w * 0.50, y0 + h * 0.68, 12, x0 + w * 0.52, y0 + h * 0.76, 98);
      bG.addColorStop(0, '#f7cb88');
      bG.addColorStop(0.65, '#dfa056');
      bG.addColorStop(1, '#b57234');
      ctx.fillStyle = bG;
      ctx.strokeStyle = 'rgba(116, 68, 32, 0.46)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(x0 + w * 0.52, y0 + h * 0.76, 68, 68, -0.04, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawFluffyChestRuff(ctx, x0 + w * 0.43, y0 + h * 0.62, 42, 54, '#fffdf9', '#f5ebe0');

      for (const px of [0.36, 0.52]) {
        ctx.fillStyle = '#fffbf5';
        ctx.beginPath();
        ctx.ellipse(x0 + w * px, y0 + h * 0.955, 16, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      for (const s of [-1, 1]) {
        ctx.fillStyle = '#dfa056';
        ctx.beginPath();
        ctx.moveTo(hx + s * 16, hy - 34);
        ctx.quadraticCurveTo(hx + s * 52, hy - 90, hx + s * 60, hy - 22);
        ctx.quadraticCurveTo(hx + s * 46, hy - 4, hx + s * 22, hy - 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f7cfbe';
        ctx.beginPath();
        ctx.moveTo(hx + s * 22, hy - 30);
        ctx.quadraticCurveTo(hx + s * 44, hy - 70, hx + s * 50, hy - 24);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = bG;
      ctx.beginPath();
      ctx.ellipse(hx, hy, 56, 48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fffbf5';
      ctx.beginPath();
      ctx.ellipse(hx - 2, hy + 14, 34, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(hx - 8, hy - 22);
      ctx.lineTo(hx + 6, hy - 22);
      ctx.lineTo(hx + 12, hy + 8);
      ctx.lineTo(hx - 14, hy + 8);
      ctx.closePath();
      ctx.fill();

      drawPetJewelEye(ctx, hx - 21, hy - 2, 10, '#361a0e', '#9c5a2c');
      drawPetJewelEye(ctx, hx + 18, hy - 2, 10, '#361a0e', '#9c5a2c');
      ctx.fillStyle = '#3d241c';
      ctx.beginPath();
      ctx.ellipse(hx - 2, hy + 10, 6.2, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5c382a';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.arc(hx - 8, hy + 16, 6, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(hx + 4, hy + 16, 6, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
      ctx.fillStyle = '#f28ca2';
      ctx.beginPath();
      ctx.ellipse(hx - 2, hy + 24, 5.2, 6.2, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // 祥云小白龙
      const hx = x0 + w * 0.45;
      const hy = y0 + h * 0.36;

      const clG = ctx.createRadialGradient(cx, y0 + h * 0.88, 10, cx, y0 + h * 0.88, 96);
      clG.addColorStop(0, 'rgba(255, 252, 245, 0.96)');
      clG.addColorStop(0.65, 'rgba(182, 224, 248, 0.74)');
      clG.addColorStop(1, 'rgba(160, 210, 245, 0)');
      ctx.fillStyle = clG;
      ctx.beginPath();
      ctx.ellipse(cx, y0 + h * 0.88, 98, 34, 0, 0, Math.PI * 2);
      ctx.fill();

      const dG = ctx.createLinearGradient(x0 + 40, y0 + 120, x0 + w - 40, y0 + h - 30);
      dG.addColorStop(0, '#ffffff');
      dG.addColorStop(0.5, '#dff6f5');
      dG.addColorStop(1, '#98d6dc');
      ctx.strokeStyle = dG;
      ctx.lineWidth = 44;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(hx, hy + 28);
      ctx.bezierCurveTo(hx - 14, hy + 115, hx + 92, hy + 102, hx + 64, hy + 166);
      ctx.bezierCurveTo(hx + 34, hy + 202, hx - 48, hy + 174, hx + 82 + tailWag, hy + 126);
      ctx.stroke();

      ctx.fillStyle = '#c5f0f2';
      ctx.beginPath();
      ctx.arc(hx + 88 + tailWag, hy + 122, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#e8bd6a';
      ctx.lineWidth = 4.2;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(hx + s * 18, hy - 34);
        ctx.quadraticCurveTo(hx + s * 36, hy - 74, hx + s * 46, hy - 66);
        ctx.moveTo(hx + s * 30, hy - 54);
        ctx.lineTo(hx + s * 22, hy - 72);
        ctx.stroke();
      }

      ctx.fillStyle = dG;
      ctx.strokeStyle = 'rgba(104, 152, 166, 0.50)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(hx, hy, 50, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawPetJewelEye(ctx, hx - 20, hy + 2, 10.5, '#195a66', '#6cf0e2');
      drawPetJewelEye(ctx, hx + 18, hy + 2, 10.5, '#195a66', '#6cf0e2');

      ctx.strokeStyle = '#e7c572';
      ctx.lineWidth = 1.8;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(hx + s * 16, hy + 16);
        ctx.quadraticCurveTo(hx + s * 46, hy + 10, hx + s * 62, hy + 22 + tailWag * 0.2);
        ctx.stroke();
      }
      ctx.strokeStyle = '#5c7c88';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(hx - 1, hy + 14, 7, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    ctx.restore();
  }

  // ==================== 20 PET DRESS-UP ACCESSORIES ====================
  function drawPetOutfitLayer(ctx, id, bx, by, sc, time) {
    if (!id || id === 'none') return;
    const sway = Math.sin(time * 2.1) * 3;
    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(sc, sc);

    if (id === 'velvet_cape') {
      const g = ctx.createLinearGradient(-58, -16, 68, 86);
      g.addColorStop(0, '#b81d38');
      g.addColorStop(0.6, '#7a0d22');
      g.addColorStop(1, '#4f0614');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#f5d27d';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-42, -16);
      ctx.quadraticCurveTo(6, -24, 48, -6);
      ctx.bezierCurveTo(76, 22, 82 + sway, 64, 62 + sway, 84);
      ctx.quadraticCurveTo(16, 76, -24, 52);
      ctx.quadraticCurveTo(-48, 22, -42, -16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#fff9f2';
      ctx.lineWidth = 6.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-40, -14);
      ctx.quadraticCurveTo(6, -22, 46, -6);
      ctx.stroke();
    } else if (id === 'cloud_collar') {
      // 古风点翠织金小云肩 (Gracefully contoured around chest & shoulders)
      const g = ctx.createRadialGradient(0, 0, 6, 0, 12, 68);
      g.addColorStop(0, '#44aba2');
      g.addColorStop(0.65, '#1e666a');
      g.addColorStop(1, '#16454a');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#f5d580';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-50, -16);
      ctx.quadraticCurveTo(0, -24, 52, -8);
      ctx.quadraticCurveTo(66, 18, 44, 28);
      ctx.quadraticCurveTo(28, 48, 6, 36);
      ctx.quadraticCurveTo(-14, 50, -30, 28);
      ctx.quadraticCurveTo(-56, 20, -50, -16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (const [px, py] of [[-38, 16], [-14, 38], [12, 36], [40, 22]]) {
        window.ART_ACCESSORIES.drawPearl(ctx, px, py, 3.4);
      }
    } else if (id === 'sakura_tutu') {
      const g = ctx.createLinearGradient(-46, 10, 60, 76);
      g.addColorStop(0, 'rgba(255, 224, 238, 0.92)');
      g.addColorStop(0.6, 'rgba(244, 152, 186, 0.88)');
      g.addColorStop(1, 'rgba(255, 244, 248, 0.94)');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-38, 6);
      ctx.quadraticCurveTo(8, -4, 48, 10);
      ctx.quadraticCurveTo(76, 44, 64, 68);
      for (let i = 3; i >= -2; i--) {
        ctx.quadraticCurveTo(i * 18 + 9, 78, i * 18, 64);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (id === 'celestial_ribbon') {
      ctx.strokeStyle = 'rgba(188, 228, 255, 0.84)';
      ctx.lineWidth = 13;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-54, 12);
      ctx.bezierCurveTo(-8, -30, 38, -22, 70 + sway, 16);
      ctx.bezierCurveTo(88 + sway * 1.3, 52, 54 + sway, 92, 24 + sway, 98);
      ctx.stroke();
      ctx.strokeStyle = '#fff5d1';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else if (id === 'tweed_shawl') {
      const g = ctx.createLinearGradient(-46, -14, 58, 56);
      g.addColorStop(0, '#fff9f0');
      g.addColorStop(1, '#e4cfba');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#d4a65a';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-42, -14);
      ctx.quadraticCurveTo(6, -22, 50, -8);
      ctx.quadraticCurveTo(66, 30, 52, 54);
      ctx.quadraticCurveTo(4, 48, -32, 38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawPetCollarLayer(ctx, id, nx, ny, sc) {
    if (!id || id === 'none') return;
    ctx.save();
    ctx.translate(nx, ny);
    ctx.scale(sc, sc);

    if (id === 'pearl_bow') {
      ctx.strokeStyle = '#d86684';
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.arc(0, -14, 33, 0.18 * Math.PI, 0.82 * Math.PI);
      ctx.stroke();
      for (let i = -3; i <= 3; i++) {
        window.ART_ACCESSORIES.drawPearl(ctx, i * 9, 17 - Math.abs(i) * 1.6, 3.0);
      }
      ctx.fillStyle = '#e56f8e';
      ctx.beginPath();
      ctx.ellipse(-14, 21, 13, 8.5, -0.2, 0, Math.PI * 2);
      ctx.ellipse(14, 21, 13, 8.5, 0.2, 0, Math.PI * 2);
      ctx.fill();
      window.ART_ACCESSORIES.drawPearl(ctx, 0, 21, 5.0);
    } else if (id === 'gold_lock') {
      ctx.strokeStyle = '#cf2834';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.arc(0, -14, 33, 0.18 * Math.PI, 0.82 * Math.PI);
      ctx.stroke();
      const lg = ctx.createLinearGradient(-15, 15, 15, 40);
      lg.addColorStop(0, '#fff2b8');
      lg.addColorStop(0.5, '#e2b254');
      lg.addColorStop(1, '#a87420');
      ctx.fillStyle = lg;
      ctx.strokeStyle = '#825210';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-15, 15, 30, 20, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#cf2834';
      ctx.beginPath();
      ctx.arc(0, 25, 3.8, 0, Math.PI * 2);
      ctx.fill();
      for (const dx of [-9, 0, 9]) {
        ctx.fillStyle = '#fae096';
        ctx.beginPath();
        ctx.arc(dx, 39, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (id === 'jade_bell') {
      ctx.strokeStyle = '#d43038';
      ctx.lineWidth = 4.8;
      ctx.beginPath();
      ctx.arc(0, -14, 33, 0.18 * Math.PI, 0.82 * Math.PI);
      ctx.stroke();
      const bg = ctx.createRadialGradient(-3, 21, 2, 0, 25, 11);
      bg.addColorStop(0, '#d8fff4');
      bg.addColorStop(0.6, '#48b89e');
      bg.addColorStop(1, '#1e6e60');
      ctx.fillStyle = bg;
      ctx.strokeStyle = '#f5d47a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 25, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (id === 'diamond_lace') {
      ctx.strokeStyle = '#eef5ff';
      ctx.lineWidth = 6.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(0, -14, 33, 0.16 * Math.PI, 0.84 * Math.PI);
      ctx.stroke();
      ctx.setLineDash([]);
      window.ART_ACCESSORIES.drawFacetedGem(ctx, 0, 23, 8.5, 10.5, '#dff4ff', '#3b6cd9');
    } else if (id === 'jade_tassel') {
      ctx.strokeStyle = '#e5f5f2';
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.arc(0, -14, 32, 0.18 * Math.PI, 0.82 * Math.PI);
      ctx.stroke();
      ctx.strokeStyle = '#ccf5ec';
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.arc(0, 24, 9.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#8cc9c0';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(0, 34);
      ctx.lineTo(0, 52);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawPetHatLayer(ctx, id, hx, hy, sc) {
    if (!id || id === 'none') return;
    ctx.save();
    ctx.translate(hx, hy);
    ctx.scale(sc, sc);

    if (id === 'mini_crown') {
      const g = ctx.createLinearGradient(-22, -26, 22, 4);
      g.addColorStop(0, '#c89438');
      g.addColorStop(0.5, '#fff3bf');
      g.addColorStop(1, '#c89438');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#8c5e18';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-22, 4);
      ctx.lineTo(-26, -18);
      ctx.lineTo(-10, -8);
      ctx.lineTo(0, -26);
      ctx.lineTo(10, -8);
      ctx.lineTo(26, -18);
      ctx.lineTo(22, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      window.ART_ACCESSORIES.drawFacetedGem(ctx, 0, -8, 5, 7, '#d0edff', '#2b5cc4');
      window.ART_ACCESSORIES.drawPearl(ctx, 0, -27, 3.6);
      window.ART_ACCESSORIES.drawPearl(ctx, -26, -19, 2.8);
      window.ART_ACCESSORIES.drawPearl(ctx, 26, -19, 2.8);
    } else if (id === 'pearl_beret') {
      ctx.rotate(-0.18);
      const g = ctx.createRadialGradient(-8, -14, 4, 0, -6, 36);
      g.addColorStop(0, '#ffdbe8');
      g.addColorStop(0.6, '#e68fa8');
      g.addColorStop(1, '#b55674');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#fff0f5';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, -8, 34, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#c46482';
      ctx.fillRect(-3, -29, 6, 7);
      for (const px of [-16, -6, 6, 16]) {
        window.ART_ACCESSORIES.drawPearl(ctx, px, 2, 2.8);
      }
    } else if (id === 'tiger_hat') {
      const g = ctx.createRadialGradient(0, -14, 4, 0, -6, 34);
      g.addColorStop(0, '#f04e42');
      g.addColorStop(1, '#a31620');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#f8d778';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 2, 30, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (const s of [-1, 1]) {
        ctx.fillStyle = '#f5c258';
        ctx.beginPath();
        ctx.arc(s * 22, -22, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.strokeStyle = '#ffe99e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-7, -18); ctx.lineTo(7, -18);
      ctx.moveTo(-6, -12); ctx.lineTo(6, -12);
      ctx.moveTo(-7, -6); ctx.lineTo(7, -6);
      ctx.moveTo(0, -18); ctx.lineTo(0, -6);
      ctx.stroke();
    } else if (id === 'jade_pin') {
      ctx.strokeStyle = '#e8fff9';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-26, 2);
      ctx.lineTo(28, -18);
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.translate(10, -12);
        ctx.rotate((i * Math.PI * 2) / 5);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(0, -7, 4, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#f5cf72';
      ctx.beginPath();
      ctx.arc(10, -12, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'star_bow') {
      ctx.fillStyle = '#9e74e0';
      ctx.strokeStyle = '#f8e0a4';
      ctx.lineWidth = 1.6;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(s * 16, -8, 16, 10, s * 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      window.ART_ACCESSORIES.drawSparkle(ctx, 0, -8, 7.5, '#fff5cc');
    }
    ctx.restore();
  }

  function drawPetCharmLayer(ctx, id, cx, cy, time) {
    if (!id || id === 'none') return;
    const bob = Math.sin(time * 2.8) * 6;
    ctx.save();
    ctx.translate(cx, cy + bob);

    if (id === 'mini_wand') {
      ctx.rotate(0.28);
      ctx.strokeStyle = '#f4d482';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, 32);
      ctx.lineTo(0, -10);
      ctx.stroke();
      window.ART_ACCESSORIES.drawSparkle(ctx, 0, -14, 15, '#bfe2ff');
      window.ART_ACCESSORIES.drawSparkle(ctx, 16, -24, 6, '#fff3c4');
    } else if (id === 'mini_lantern') {
      // Exquisite Glowing Ornate Palace Mini-Lantern (with gold filigree caps & ribs!)
      const aura = ctx.createRadialGradient(0, 0, 3, 0, 0, 40);
      aura.addColorStop(0, 'rgba(255, 240, 180, 0.85)');
      aura.addColorStop(0.5, 'rgba(255, 160, 130, 0.35)');
      aura.addColorStop(1, 'rgba(255, 140, 120, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 40, 0, Math.PI * 2);
      ctx.fill();

      // Top gold ring
      ctx.strokeStyle = '#f7d882';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -24, 5, 0, Math.PI * 2);
      ctx.stroke();

      // Translucent Luminous Lantern Body
      const lg = ctx.createRadialGradient(0, 0, 3, 0, 0, 18);
      lg.addColorStop(0, '#fff9d6');
      lg.addColorStop(0.55, '#ff9fb6');
      lg.addColorStop(1, '#d64560');
      ctx.fillStyle = lg;
      ctx.strokeStyle = '#f7d882';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Gold curved lantern ribs
      ctx.beginPath();
      ctx.ellipse(0, 0, 7, 18, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Gold top & bottom finials
      ctx.fillStyle = '#e5b958';
      ctx.fillRect(-9, -20, 18, 5);
      ctx.fillRect(-8, 15, 16, 4.5);
      // Crimson silk tassel
      ctx.strokeStyle = '#d6333f';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 20);
      ctx.quadraticCurveTo(Math.sin(time * 3) * 4, 30, Math.sin(time * 3) * 6, 39);
      ctx.stroke();
    } else if (id === 'star_halo') {
      ctx.strokeStyle = 'rgba(255, 228, 148, 0.85)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(-74, -24, 46, 12, -0.08, 0, Math.PI * 2);
      ctx.stroke();
      window.ART_ACCESSORIES.drawSparkle(ctx, -32, -28, 8, '#fff6cc');
      window.ART_ACCESSORIES.drawSparkle(ctx, -114, -20, 6, '#ffe0f2');
    } else if (id === 'peach_aura') {
      for (let i = 0; i < 5; i++) {
        const a = time * 1.2 + (i * Math.PI * 2) / 5;
        const px = -60 + Math.cos(a) * 65;
        const py = 20 + Math.sin(a) * 32;
        ctx.fillStyle = 'rgba(255, 178, 202, 0.88)';
        ctx.beginPath();
        ctx.ellipse(px, py, 7, 4.5, a, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (id === 'heart_bubbles') {
      for (let i = 0; i < 3; i++) {
        const py = -i * 22 + Math.sin(time * 3 + i) * 5;
        const px = (i - 1) * 16;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 146, 184, 0.9)' : 'rgba(255, 220, 152, 0.9)';
        ctx.font = `${16 + i * 3}px serif`;
        ctx.fillText('♥', px, py);
      }
    }
    ctx.restore();
  }

  function drawPetAndAccessories(ctx, state, time, hopOffset = 0) {
    const petId = state.pet || 'ragdoll';
    const anchor = PET_ANCHORS[petId] || PET_ANCHORS.ragdoll;
    const breath = Math.sin(time * 2.4) * 3.0;

    const w = PET_BOX_W;
    const h = PET_BOX_H;
    const x0 = PET_CX - w * 0.5;
    const y0 = PET_BASE_Y - h + breath - hopOffset;

    ctx.save();

    // Soft Ground Contact Shadow directly beneath paws
    const shScale = Math.max(0.75, 1 - hopOffset / 120);
    const sh = ctx.createRadialGradient(PET_CX, PET_BASE_Y - 2, 10, PET_CX, PET_BASE_Y - 2, 106 * shScale);
    sh.addColorStop(0, 'rgba(18, 10, 26, 0.44)');
    sh.addColorStop(0.65, 'rgba(18, 10, 26, 0.14)');
    sh.addColorStop(1, 'rgba(18, 10, 26, 0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.ellipse(PET_CX, PET_BASE_Y - 2, 106 * shScale, 20 * shScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // 1. Pet Sprite
    if (petId === 'ragdoll' && ragdollImg.complete && ragdollImg.naturalWidth > 0) {
      const ir = ragdollImg.naturalWidth / ragdollImg.naturalHeight;
      const drawH = h;
      const drawW = drawH * ir;
      const dx = x0 + (w - drawW) * 0.5;
      ctx.drawImage(ragdollImg, dx, y0, drawW, drawH);
    } else {
      drawProceduralPet(ctx, petId, x0, y0, w, h, time);
    }

    // 2. Pet Back Outfit / Cape / Cloud Collar / Tutu
    drawPetOutfitLayer(ctx, state.petOutfit, x0 + w * anchor.back.x, y0 + h * anchor.back.y, anchor.back.s, time);

    // 3. Pet Collar / Longevity Lock / Pearl Bow
    drawPetCollarLayer(ctx, state.petCollar, x0 + w * anchor.neck.x, y0 + h * anchor.neck.y, anchor.neck.s);

    // 4. Pet Headpiece / Crown / Beret / Tiger Hat
    drawPetHatLayer(ctx, state.petHat, x0 + w * anchor.head.x, y0 + h * anchor.head.y, anchor.head.s);

    // 5. Pet Floating Charm / Aura FX
    drawPetCharmLayer(ctx, state.petCharm, x0 + w * anchor.charm.x, y0 + h * anchor.charm.y, time);

    ctx.restore();
  }

  function hitTestPet(canvasX, canvasY) {
    return (
      canvasX >= PET_CX - PET_BOX_W * 0.55 &&
      canvasX <= PET_CX + PET_BOX_W * 0.55 &&
      canvasY >= PET_BASE_Y - PET_BOX_H &&
      canvasY <= PET_BASE_Y + 20
    );
  }

  return {
    PET_CX,
    PET_BASE_Y,
    drawPetAndAccessories,
    hitTestPet,
  };
})();
