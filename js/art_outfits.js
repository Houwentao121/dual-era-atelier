/* ==========================================================================
   双时华裳 · Artisanal Couture Outfits Engine (5 Ancient + 5 Modern)
   Multi-layer silk drapery, shadowed inner linings, woven brocade, Chantilly
   lace, curved anatomical sleeves, and full colorway dyeing support.
   ========================================================================== */

window.ART_OUTFITS = (() => {
  const CX = 415;

  // Helper: fetch exact live anatomical joints from ART_CHARACTER
  function J() {
    return window.ART_CHARACTER.LANDMARKS;
  }

  // ==================== ARTISANAL TEXTILE HELPERS ====================

  // Painterly curved silk drapery folds (asymmetric 45° upper-left studio lighting!)
  function drawSculptedFolds(ctx, waistX, waistY, topHW, hemX, hemY, botHW, sway, shadowC, sheenC, count = 6) {
    ctx.save();
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const offsetNorm = t * 2 - 1; // -1 .. +1
      const x1 = waistX + offsetNorm * topHW;
      const x2 = hemX + offsetNorm * botHW + sway * 0.7;
      const midX = (x1 + x2) * 0.5 + Math.sin(offsetNorm * 2.1) * 14;
      const midY = (waistY + hemY) * 0.52;
      const wBot = 14 + (i % 3) * 9;

      // Tapered curved shadow wedge (wider toward hem)
      ctx.fillStyle = shadowC;
      ctx.beginPath();
      ctx.moveTo(x1 - 2, waistY);
      ctx.quadraticCurveTo(midX - wBot * 0.35, midY, x2 - wBot * 0.6, hemY);
      ctx.lineTo(x2 + wBot * 0.45, hemY);
      ctx.quadraticCurveTo(midX + wBot * 0.2, midY, x1 + 2, waistY);
      ctx.closePath();
      ctx.fill();

      // Luminous silk highlight ribbon on the left (lit) side of each fold crest
      if (offsetNorm < 0.72) {
        ctx.strokeStyle = sheenC;
        ctx.lineWidth = 3.5 + (1 - Math.abs(offsetNorm)) * 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1 - 4, waistY + 12);
        ctx.quadraticCurveTo(midX - wBot * 0.42, midY, x2 - wBot * 0.72, hemY - 12);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Delicate scalloped Chantilly lace & micro-pearl border along a curved hem
  function drawLaceHem(ctx, xLeft, xRight, yMid, archDepth, arches, color, pearlColor = '#fff8ec') {
    ctx.save();
    const dx = (xRight - xLeft) / arches;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    for (let i = 0; i < arches; i++) {
      const x0 = xLeft + i * dx;
      const x1 = x0 + dx;
      const mx = (x0 + x1) * 0.5;
      const t = (i + 0.5) / arches - 0.5;
      const yBase = yMid + (1 - 4 * t * t) * archDepth;
      ctx.beginPath();
      ctx.moveTo(x0, yBase - 4);
      ctx.quadraticCurveTo(mx, yBase + 13, x1, yBase - 4);
      ctx.stroke();

      // Tiny inner lace eyelet & pearl bead
      ctx.fillStyle = pearlColor;
      ctx.beginPath();
      ctx.arc(mx, yBase + 5, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Clipped woven gold auspicious clouds & peony brocade texture
  function drawGoldCloudBrocade(ctx, x0, y0, w, h, color = 'rgba(255, 228, 150, 0.34)') {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        const cx = x0 + (col + (row % 2) * 0.5) * (w / 4.2);
        const cy = y0 + row * (h / 4.5) + 18;
        ctx.beginPath();
        ctx.arc(cx - 8, cy, 7, Math.PI * 0.8, Math.PI * 2.1);
        ctx.arc(cx + 2, cy - 3, 8, Math.PI * 1.0, Math.PI * 2.1);
        ctx.arc(cx + 12, cy + 1, 6, Math.PI * 1.1, Math.PI * 2.3);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Painterly layered rose / peony floral motif
  function drawPaintedFlower(ctx, x, y, r, cOuter, cInner, cCore = '#ffe99c') {
    ctx.save();
    ctx.translate(x, y);
    for (let ring = 0; ring < 2; ring++) {
      const petals = ring === 0 ? 6 : 5;
      const rr = ring === 0 ? r : r * 0.58;
      ctx.fillStyle = ring === 0 ? cOuter : cInner;
      for (let i = 0; i < petals; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / petals + ring * 0.4);
        ctx.beginPath();
        ctx.ellipse(0, -rr * 0.52, rr * 0.44, rr * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.fillStyle = cCore;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawGoldEmbroideryBand(ctx, x1, y1, x2, y2, color = '#f6d88a') {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const steps = 11;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const px = x1 + (x2 - x1) * t;
      const py = y1 + (y2 - y1) * t;
      ctx.fillStyle = '#fff7d6';
      ctx.beginPath();
      ctx.arc(px, py, i % 2 === 0 ? 2.4 : 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Contrapposto-matched Haute Couture Heels & Embroidered Ancient Silk Shoes
  function drawCoutureShoes(ctx, mainColor, accentColor, isAncient) {
    const { lAnkle, rAnkle } = J();
    ctx.save();
    const feet = [
      { ax: lAnkle.x, ay: lAnkle.y, tilt: -0.10 },
      { ax: rAnkle.x, ay: rAnkle.y, tilt: 0.05 },
    ];
    feet.forEach(({ ax, ay, tilt }) => {
      ctx.save();
      ctx.translate(ax, ay + 24);
      ctx.rotate(tilt);

      const g = ctx.createLinearGradient(-12, -16, 14, 40);
      g.addColorStop(0, mainColor);
      g.addColorStop(1, '#261822');
      ctx.fillStyle = mainColor;
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.moveTo(-11, -6);
      ctx.quadraticCurveTo(0, 6, 12, -6);
      ctx.quadraticCurveTo(16, 20, 10, 36);
      ctx.quadraticCurveTo(0, 44, -11, 36);
      ctx.quadraticCurveTo(-16, 20, -11, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Specular satin toe highlight
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      ctx.beginPath();
      ctx.ellipse(-3, 24, 4.5, 8, -0.2, 0, Math.PI * 2);
      ctx.fill();

      if (isAncient) {
        drawPaintedFlower(ctx, 0, 24, 5.5, accentColor, '#fff6dc');
      } else {
        // Delicate pearl ankle strap + dainty crystal bow
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-11, -18);
        ctx.quadraticCurveTo(0, -13, 11, -18);
        ctx.stroke();
        ctx.fillStyle = '#fff8e6';
        ctx.beginPath();
        ctx.arc(0, 12, 3.0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
    ctx.restore();
  }

  // Filled Tapered Billowing Ancient Silk Pibo Ribbon (No Pipe-Like Uniform Strokes!)
  function drawPiboRibbon(ctx, colorMain, colorEdge, time) {
    const { lElbow, rElbow } = J();
    const w = Math.sin(time * 1.75) * 16;
    const w2 = Math.cos(time * 1.35) * 14;
    ctx.save();

    // Soft Back-Shoulder Halo Arch (tapered ribbon polygon!)
    const archG = ctx.createLinearGradient(CX - 150, 350, CX + 150, 480);
    archG.addColorStop(0, colorMain);
    archG.addColorStop(0.5, 'rgba(255, 255, 255, 0.58)');
    archG.addColorStop(1, colorMain);
    ctx.fillStyle = archG;
    ctx.strokeStyle = colorEdge;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(lElbow.x - 10, lElbow.y - 4);
    ctx.bezierCurveTo(CX - 160 + w * 0.3, 410, CX - 95, 360, CX, 372);
    ctx.bezierCurveTo(CX + 95, 360, CX + 160 - w * 0.3, 410, rElbow.x + 12, rElbow.y - 6);
    ctx.bezierCurveTo(CX + 146 - w * 0.3, 424, CX + 85, 378, CX, 384);
    ctx.bezierCurveTo(CX - 85, 378, CX - 146 + w * 0.3, 424, lElbow.x - 2, lElbow.y + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Left Tapered Fluttering Silk Tail
    const leftG = ctx.createLinearGradient(lElbow.x - 60, 520, lElbow.x - 20, 1020);
    leftG.addColorStop(0, colorMain);
    leftG.addColorStop(0.55, 'rgba(255, 255, 255, 0.45)');
    leftG.addColorStop(1, colorMain);
    ctx.fillStyle = leftG;
    ctx.beginPath();
    ctx.moveTo(lElbow.x - 12, lElbow.y - 6);
    ctx.bezierCurveTo(lElbow.x - 68 + w, 650, lElbow.x - 86 + w2, 835, lElbow.x - 36 + w * 1.4, 1035);
    ctx.quadraticCurveTo(lElbow.x - 16 + w * 1.2, 1008, lElbow.x - 18 + w * 1.1, 985);
    ctx.bezierCurveTo(lElbow.x - 54 + w2, 825, lElbow.x - 42 + w, 650, lElbow.x + 2, lElbow.y + 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right Tapered Fluttering Silk Tail
    ctx.beginPath();
    ctx.moveTo(rElbow.x + 12, rElbow.y - 8);
    ctx.bezierCurveTo(rElbow.x + 74 - w, 645, rElbow.x + 88 - w2, 825, rElbow.x + 40 - w * 1.3, 1020);
    ctx.quadraticCurveTo(rElbow.x + 18 - w * 1.1, 995, rElbow.x + 20 - w, 970);
    ctx.bezierCurveTo(rElbow.x + 56 - w2, 818, rElbow.x + 48 - w, 645, rElbow.x - 2, rElbow.y + 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  // Curved Tailored Sleeve Helper (hugs bent arm anatomy cleanly!)
  function drawCurvedArmSleeve(ctx, isRight, fillStyle, strokeStyle, cuffColor, widthFactor = 1.0) {
    const { lShoulder, lElbow, lWrist, rShoulder, rElbow, rWrist } = J();
    const s = isRight ? rShoulder : lShoulder;
    const e = isRight ? rElbow : lElbow;
    const w = isRight ? rWrist : lWrist;
    const dir = isRight ? 1 : -1;

    ctx.save();
    ctx.fillStyle = fillStyle;
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(s.x - dir * 6, s.y - 4);
    ctx.bezierCurveTo(s.x + dir * 24 * widthFactor, s.y + 8, e.x + dir * 22 * widthFactor, e.y - 42, e.x + dir * 18 * widthFactor, e.y + 4);
    ctx.bezierCurveTo(e.x + dir * 15 * widthFactor, e.y + 38, w.x + dir * 18 * widthFactor, w.y - 24, w.x + dir * 11 * widthFactor, w.y - 8);
    ctx.lineTo(w.x - dir * 10 * widthFactor, w.y - 12);
    ctx.bezierCurveTo(w.x - dir * 5, w.y - 34, e.x - dir * 14, e.y + 22, e.x - dir * 15, e.y - 8);
    ctx.bezierCurveTo(e.x - dir * 18, e.y - 42, s.x - dir * 8, s.y + 42, s.x - dir * 16, s.y + 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (cuffColor) {
      ctx.strokeStyle = cuffColor;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(w.x - dir * 10 * widthFactor, w.y - 12);
      ctx.lineTo(w.x + dir * 11 * widthFactor, w.y - 8);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draped Wide Ancient Gossamer Hanfu Sleeve (flows organically from curved arm!)
  function drawWideHanfuSleeve(ctx, isRight, gradColors, trimColor, dropLen, sway) {
    const { lShoulder, lElbow, lWrist, rShoulder, rElbow, rWrist } = J();
    const s = isRight ? rShoulder : lShoulder;
    const e = isRight ? rElbow : lElbow;
    const w = isRight ? rWrist : lWrist;
    const dir = isRight ? 1 : -1;

    ctx.save();
    const g = ctx.createLinearGradient(s.x, s.y, e.x + dir * 45, e.y + dropLen);
    g.addColorStop(0, gradColors[0]);
    g.addColorStop(0.52, gradColors[1]);
    g.addColorStop(1, gradColors[2]);
    ctx.fillStyle = g;
    ctx.strokeStyle = trimColor;
    ctx.lineWidth = 1.6;

    ctx.beginPath();
    ctx.moveTo(s.x - dir * 8, s.y - 4);
    ctx.bezierCurveTo(s.x + dir * 32, s.y + 18, e.x + dir * 38, e.y - 25, w.x + dir * 18, w.y - 14);
    ctx.lineTo(w.x - dir * 4, w.y - 2);
    // Flowing billowing drop cuff draping down gracefully from wrist & elbow!
    ctx.bezierCurveTo(w.x + dir * 18 + sway * 0.5, w.y + dropLen * 0.65, e.x + dir * 48 + sway, e.y + dropLen, e.x - dir * 6 + sway * 0.6, e.y + dropLen * 0.88);
    ctx.bezierCurveTo(e.x - dir * 24, e.y + dropLen * 0.42, s.x - dir * 12, s.y + 85, s.x - dir * 18, s.y + 38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner curved silk drape highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.44)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(e.x + dir * 14, e.y + 8);
    ctx.quadraticCurveTo(e.x + dir * 26 + sway * 0.5, e.y + dropLen * 0.55, e.x + dir * 16 + sway * 0.8, e.y + dropLen * 0.84);
    ctx.stroke();
    ctx.restore();
  }

  // ==================== 10 REBUILT COUTURE OUTFITS ====================
  function renderOutfitArt(ctx, outfitId, time) {
    const sway = Math.sin(time * 1.55) * 5;
    const { lShoulder, rShoulder, waistCenter, lElbow, lWrist, rElbow, rWrist } = J();
    const wx = waistCenter.x;

    if (outfitId === 'tang_ruqun') {
      // 1. 盛唐霓裳 · 齐胸襦裙 (Multi-layer Gossamer Tang Silk + Woven Gold Peonies!)
      drawPiboRibbon(ctx, 'rgba(104, 206, 198, 0.82)', '#f8dc8c', time);
      drawCoutureShoes(ctx, '#df7c88', '#fae094', true);

      // Deep shadowed inner skirt lining behind hem waves
      ctx.fillStyle = '#9e3e4d';
      ctx.beginPath();
      ctx.ellipse(CX + sway * 0.6, 1212, 162, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Main Flowing Coral-Peach & Lotus-Blush High-Waist Skirt
      const skG = ctx.createLinearGradient(CX - 165, 488, CX + 175, 1220);
      skG.addColorStop(0, '#fac2c4');
      skG.addColorStop(0.28, '#f196a0');
      skG.addColorStop(0.68, '#dc6c7e');
      skG.addColorStop(1, '#ffece6');
      ctx.fillStyle = skG;
      ctx.strokeStyle = 'rgba(174, 72, 86, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(CX - 52, 488);
      ctx.lineTo(CX + 52, 488);
      ctx.bezierCurveTo(CX + 96, 680, CX + 156 + sway * 0.7, 960, CX + 174 + sway, 1208);
      ctx.quadraticCurveTo(CX + 92 + sway * 0.5, 1236, CX + sway * 0.3, 1214);
      ctx.quadraticCurveTo(CX - 92 + sway * 0.5, 1236, CX - 174 + sway, 1208);
      ctx.bezierCurveTo(CX - 156 + sway * 0.7, 960, CX - 96, 680, CX - 52, 488);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      drawSculptedFolds(ctx, CX, 502, 50, CX, 1222, 166, sway, 'rgba(148, 42, 62, 0.22)', 'rgba(255, 246, 238, 0.42)', 7);
      // Woven Gold Cloud Brocade near Hem
      drawGoldCloudBrocade(ctx, CX - 180, 965, 360, 245, 'rgba(255, 236, 174, 0.36)');
      // Translucent Pearlescent Gossamer Over-Hem
      const hemG = ctx.createLinearGradient(CX, 990, CX, 1230);
      hemG.addColorStop(0, 'rgba(255, 246, 238, 0)');
      hemG.addColorStop(0.6, 'rgba(255, 224, 172, 0.28)');
      hemG.addColorStop(1, 'rgba(255, 244, 212, 0.56)');
      ctx.fillStyle = hemG;
      ctx.fillRect(CX - 200, 990, 400, 250);
      ctx.restore();

      // Painted Gold Peonies along Lower Skirt Hem
      drawPaintedFlower(ctx, CX - 98 + sway * 0.6, 1142, 18, 'rgba(255,232,162,0.85)', 'rgba(255,250,235,0.9)');
      drawPaintedFlower(ctx, CX + 92 + sway * 0.6, 1136, 17, 'rgba(255,232,162,0.85)', 'rgba(255,250,235,0.9)');
      drawPaintedFlower(ctx, CX + 6 + sway * 0.5, 1168, 20, 'rgba(255,232,162,0.85)', 'rgba(255,250,235,0.9)');

      // Delicate Lotus-White Sheer Upper Blouse (襦)
      const topG = ctx.createLinearGradient(CX - 64, 404, CX + 64, 505);
      topG.addColorStop(0, '#fffcf9');
      topG.addColorStop(0.65, '#fce4e2');
      topG.addColorStop(1, '#f4c5c4');
      ctx.fillStyle = topG;
      ctx.beginPath();
      ctx.moveTo(lShoulder.x - 4, lShoulder.y - 2);
      ctx.quadraticCurveTo(CX, 444, rShoulder.x + 4, rShoulder.y - 2);
      ctx.lineTo(CX + 54, 496);
      ctx.lineTo(CX - 54, 496);
      ctx.closePath();
      ctx.fill();

      // Graceful Draped Wide Translucent Tang Sleeves (hugging bent arms!)
      drawWideHanfuSleeve(ctx, false, ['rgba(255,250,246,0.92)', 'rgba(250,196,204,0.74)', 'rgba(242,148,162,0.34)'], 'rgba(244,206,128,0.78)', 225, sway);
      drawWideHanfuSleeve(ctx, true, ['rgba(255,250,246,0.92)', 'rgba(250,196,204,0.74)', 'rgba(242,148,162,0.34)'], 'rgba(244,206,128,0.78)', 215, sway);

      // Ornate Gold-Brocade Chest Band (裙头) + Turquoise Silk Bow & Swaying Ribbons
      const bandG = ctx.createLinearGradient(CX - 56, 480, CX + 56, 514);
      bandG.addColorStop(0, '#be802c');
      bandG.addColorStop(0.45, '#ffe7a6');
      bandG.addColorStop(1, '#be802c');
      ctx.fillStyle = bandG;
      ctx.strokeStyle = '#996018';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(CX - 54, 482, 108, 30, 5);
      ctx.fill();
      ctx.stroke();
      drawGoldEmbroideryBand(ctx, CX - 50, 490, CX + 50, 490, '#fff6d4');
      drawGoldEmbroideryBand(ctx, CX - 50, 505, CX + 50, 505, '#fff6d4');
      drawPaintedFlower(ctx, CX, 497, 8, '#e24c5c', '#ffd6de');

      // Sculpted Turquoise-Jade Silk Tie Bow & Fluttering Tails
      ctx.fillStyle = '#4fb5ae';
      ctx.strokeStyle = '#fae096';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(CX - 16, 514, 15, 8, -0.25, 0, Math.PI * 2);
      ctx.ellipse(CX + 16, 514, 15, 8, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Fluttering S-curved Ribbons
      ctx.beginPath();
      ctx.moveTo(CX - 6, 518);
      ctx.bezierCurveTo(CX - 28, 660, CX - 10 + sway * 0.6, 790, CX - 32 + sway, 915);
      ctx.lineTo(CX - 14 + sway, 902);
      ctx.bezierCurveTo(CX + 4 + sway * 0.5, 780, CX - 8, 655, CX + 2, 518);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(CX + 6, 518);
      ctx.bezierCurveTo(CX + 26, 680, CX + 14 + sway * 0.7, 815, CX + 38 + sway * 1.1, 945);
      ctx.lineTo(CX + 18 + sway * 1.1, 932);
      ctx.bezierCurveTo(CX - 2 + sway * 0.5, 805, CX + 10, 675, CX - 2, 518);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (outfitId === 'xianxia_robe') {
      // 2. 昆仑月华 · 广袖流仙裙 (Multi-Tiered Ethereal Gossamer Fairy Dress!)
      drawPiboRibbon(ctx, 'rgba(176, 222, 255, 0.76)', '#f4fbff', time);
      drawCoutureShoes(ctx, '#d4e8fb', '#8eb6e0', true);

      // Shadowed Mist-Blue Inner Underskirt Lining
      ctx.fillStyle = '#5e88be';
      ctx.beginPath();
      ctx.ellipse(CX + sway * 0.5, 1216, 180, 24, 0, 0, Math.PI * 2);
      ctx.fill();

      // Main Glacial-Blue & Moonlight-Silver Draped Fairy Skirt
      const skG = ctx.createLinearGradient(CX - 170, 550, CX + 170, 1230);
      skG.addColorStop(0, '#f8fbff');
      skG.addColorStop(0.32, '#d6ebfc');
      skG.addColorStop(0.68, '#95bfeb');
      skG.addColorStop(1, '#eaf6ff');
      ctx.fillStyle = skG;
      ctx.strokeStyle = 'rgba(116, 162, 214, 0.5)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(wx - 44, 560);
      ctx.lineTo(wx + 44, 560);
      ctx.bezierCurveTo(CX + 102, 740, CX + 168 + sway * 0.8, 1005, CX + 190 + sway, 1214);
      ctx.quadraticCurveTo(CX + 115 + sway * 0.6, 1244, CX + 45 + sway * 0.3, 1216);
      ctx.quadraticCurveTo(CX, 1242, CX - 45 + sway * 0.3, 1216);
      ctx.quadraticCurveTo(CX - 115 + sway * 0.6, 1244, CX - 190 + sway, 1214);
      ctx.bezierCurveTo(CX - 168 + sway * 0.8, 1005, CX - 102, 740, wx - 44, 560);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      drawSculptedFolds(ctx, wx, 566, 42, CX, 1225, 178, sway, 'rgba(72, 118, 176, 0.24)', 'rgba(255, 255, 255, 0.72)', 8);
      drawGoldCloudBrocade(ctx, CX - 185, 860, 370, 340, 'rgba(255, 255, 255, 0.45)');
      ctx.restore();

      // Translucent Layered Petal-Cut Sheer Organza Overskirt (仙气外纱)
      const overG = ctx.createLinearGradient(CX, 566, CX, 995);
      overG.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
      overG.addColorStop(0.55, 'rgba(196, 228, 255, 0.42)');
      overG.addColorStop(1, 'rgba(240, 250, 255, 0.12)');
      ctx.fillStyle = overG;
      ctx.strokeStyle = 'rgba(232, 244, 255, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(wx - 44, 566);
      ctx.lineTo(wx + 44, 566);
      ctx.bezierCurveTo(CX + 125, 680, CX + 158 + sway * 0.6, 845, CX + 148 + sway, 972);
      ctx.quadraticCurveTo(CX + 56, 922, CX, 988);
      ctx.quadraticCurveTo(CX - 56, 922, CX - 148 + sway, 972);
      ctx.bezierCurveTo(CX - 158 + sway * 0.6, 845, CX - 125, 680, wx - 44, 566);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cross-Collar Xianxia Silk Bodice
      const topG = ctx.createLinearGradient(CX - 62, 396, CX + 62, 566);
      topG.addColorStop(0, '#ffffff');
      topG.addColorStop(1, '#cbe2fa');
      ctx.fillStyle = topG;
      ctx.beginPath();
      ctx.moveTo(lShoulder.x, lShoulder.y - 4);
      ctx.lineTo(CX - 16, 392);
      ctx.lineTo(CX + 16, 392);
      ctx.lineTo(rShoulder.x, rShoulder.y - 4);
      ctx.lineTo(wx + 46, 566);
      ctx.lineTo(wx - 46, 566);
      ctx.closePath();
      ctx.fill();

      // Layered Silver-Blue & Pearl Crossed Lapels
      ctx.strokeStyle = '#79a8de';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(CX - 20, 394);
      ctx.lineTo(wx + 38, 548);
      ctx.moveTo(CX + 20, 394);
      ctx.lineTo(CX - 16, 476);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Dramatic Wing-Like Translucent Cloud Sleeves (following curved arms!)
      drawWideHanfuSleeve(ctx, false, ['rgba(255,255,255,0.94)', 'rgba(186,222,252,0.74)', 'rgba(130,180,235,0.28)'], 'rgba(232,246,255,0.9)', 280, sway);
      drawWideHanfuSleeve(ctx, true, ['rgba(255,255,255,0.94)', 'rgba(186,222,252,0.74)', 'rgba(130,180,235,0.28)'], 'rgba(232,246,255,0.9)', 265, sway);

      // Sculpted Silver-Jade Waist Girdle & Double-Tassel Yupei Pendant
      const beltG = ctx.createLinearGradient(wx - 48, 554, wx + 48, 582);
      beltG.addColorStop(0, '#78aadf');
      beltG.addColorStop(0.5, '#f2f9ff');
      beltG.addColorStop(1, '#78aadf');
      ctx.fillStyle = beltG;
      ctx.strokeStyle = '#b4d6fa';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(wx - 46, 552, 92, 25, 6);
      ctx.fill();
      ctx.stroke();
      drawGoldEmbroideryBand(ctx, wx - 42, 565, wx + 42, 565, '#ffffff');

      // Glowing Carved White-Jade Ring Yupei + Twin Swaying Tassels
      ctx.fillStyle = '#e8fffb';
      ctx.strokeStyle = '#8ec5e8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(wx, 590, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#7cb0e4';
      ctx.beginPath();
      ctx.arc(wx, 590, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#a8d2fa';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(wx - 4, 603);
      ctx.quadraticCurveTo(wx - 12 + sway * 0.4, 675, wx - 8 + sway * 0.7, 742);
      ctx.moveTo(wx + 4, 603);
      ctx.quadraticCurveTo(wx + 14 + sway * 0.4, 685, wx + 12 + sway * 0.8, 765);
      ctx.stroke();
    } else if (outfitId === 'ming_mamian') {
      // 3. 凤华织金 · 明制织金马面裙 + 琵琶袖立领袄 + 12瓣点翠东珠云肩
      drawCoutureShoes(ctx, '#9c1c26', '#f2d384', true);

      // Deep shadowed inner skirt hem
      ctx.fillStyle = '#48070d';
      ctx.beginPath();
      ctx.ellipse(CX, 1208, 158, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Crimson-Gold Brocade Pleated Mamianqun
      const skG = ctx.createLinearGradient(CX - 150, 560, CX + 155, 1215);
      skG.addColorStop(0, '#ce303c');
      skG.addColorStop(0.45, '#9d1824');
      skG.addColorStop(1, '#640a12');
      ctx.fillStyle = skG;
      ctx.strokeStyle = '#ecc56e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(wx - 50, 562);
      ctx.lineTo(wx + 50, 562);
      ctx.bezierCurveTo(CX + 96, 750, CX + 146, 995, CX + 162, 1204);
      ctx.quadraticCurveTo(CX, 1226, CX - 162, 1204);
      ctx.bezierCurveTo(CX - 146, 995, CX - 96, 750, wx - 50, 562);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      // Crisp Dimensional Side Knife-Pleats (马面侧褶)
      for (const side of [-1, 1]) {
        for (let p = 0; p < 5; p++) {
          const xTop = wx + side * (32 + p * 7);
          const xBot = CX + side * (56 + p * 22);
          ctx.fillStyle = p % 2 === 0 ? 'rgba(55, 4, 10, 0.36)' : 'rgba(248, 186, 98, 0.16)';
          ctx.beginPath();
          ctx.moveTo(xTop, 562);
          ctx.lineTo(xTop + side * 6, 562);
          ctx.lineTo(xBot + side * 18, 1215);
          ctx.lineTo(xBot, 1215);
          ctx.closePath();
          ctx.fill();
        }
      }
      // Iconic Flat Embroidered Center Panel (马面裙门)
      const panelG = ctx.createLinearGradient(CX, 562, CX, 1215);
      panelG.addColorStop(0, '#de3946');
      panelG.addColorStop(0.65, '#b21e2b');
      panelG.addColorStop(1, '#85101a');
      ctx.fillStyle = panelG;
      ctx.beginPath();
      ctx.moveTo(wx - 30, 562);
      ctx.lineTo(wx + 30, 562);
      ctx.lineTo(CX + 56, 1218);
      ctx.lineTo(CX - 56, 1218);
      ctx.closePath();
      ctx.fill();

      // Gold Woven Hem Brocade Band (织金妆花底襕)
      const goldBand = ctx.createLinearGradient(CX - 160, 1045, CX + 160, 1190);
      goldBand.addColorStop(0, 'rgba(218, 166, 62, 0.44)');
      goldBand.addColorStop(0.5, 'rgba(255, 232, 152, 0.68)');
      goldBand.addColorStop(1, 'rgba(218, 166, 62, 0.44)');
      ctx.fillStyle = goldBand;
      ctx.fillRect(CX - 170, 1055, 340, 134);
      drawGoldCloudBrocade(ctx, CX - 165, 1048, 330, 145, 'rgba(255, 245, 200, 0.58)');
      drawGoldEmbroideryBand(ctx, CX - 160, 1055, CX + 160, 1055, '#fae094');
      drawGoldEmbroideryBand(ctx, CX - 164, 1188, CX + 164, 1188, '#fae094');
      drawPaintedFlower(ctx, CX, 1122, 22, '#fce298', '#d42c38');
      drawPaintedFlower(ctx, CX - 92, 1125, 16, '#fce298', '#d42c38');
      drawPaintedFlower(ctx, CX + 92, 1125, 16, '#fce298', '#d42c38');
      ctx.restore();

      // Sculpted Ivory-Gold Ming Pipa Sleeves following bent arms!
      const pipaG = ctx.createLinearGradient(CX - 130, 405, CX + 130, 650);
      pipaG.addColorStop(0, '#fffefb');
      pipaG.addColorStop(0.55, '#f9eedc');
      pipaG.addColorStop(1, '#e4ceae');
      for (const isR of [false, true]) {
        const s = isR ? rShoulder : lShoulder;
        const e = isR ? rElbow : lElbow;
        const w = isR ? rWrist : lWrist;
        const dir = isR ? 1 : -1;
        ctx.fillStyle = pipaG;
        ctx.strokeStyle = '#d8ae60';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(s.x - dir * 6, s.y - 4);
        ctx.bezierCurveTo(s.x + dir * 32, s.y + 18, e.x + dir * 36, e.y - 16, w.x + dir * 12, w.y - 8);
        ctx.lineTo(w.x - dir * 8, w.y - 10);
        // Classic curved Pipa belly pouch hanging beneath forearm!
        ctx.bezierCurveTo(w.x + dir * 8, w.y + 52, e.x + dir * 24, e.y + 108, e.x - dir * 20, e.y + 62);
        ctx.bezierCurveTo(e.x - dir * 24, e.y + 15, s.x - dir * 10, s.y + 55, s.x - dir * 16, s.y + 34);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Embroidered Crimson-Gold Cuff Band
        ctx.strokeStyle = '#b92632';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w.x - dir * 8, w.y - 10);
        ctx.lineTo(w.x + dir * 12, w.y - 8);
        ctx.stroke();
      }

      // Ivory Satin Stand-Collar Ming Ao Body
      ctx.fillStyle = pipaG;
      ctx.strokeStyle = '#d8ae60';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(CX - 18, 382);
      ctx.lineTo(CX + 18, 382);
      ctx.lineTo(rShoulder.x + 2, rShoulder.y - 2);
      ctx.lineTo(wx + 66, 650);
      ctx.quadraticCurveTo(wx, 676, wx - 66, 650);
      ctx.lineTo(lShoulder.x - 2, lShoulder.y - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Subtle Woven Gold Peonies on Ivory Ao
      drawPaintedFlower(ctx, wx - 28, 595, 13, 'rgba(222,174,84,0.42)', 'rgba(218,86,94,0.32)');
      drawPaintedFlower(ctx, wx + 32, 588, 12, 'rgba(222,174,84,0.42)', 'rgba(218,86,94,0.32)');
      // Gold Frog Buttons down center
      for (const by of [394, 412, 530, 568, 606]) {
        ctx.fillStyle = '#f5d47d';
        ctx.beginPath();
        ctx.arc(CX, by, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Museum-Grade Turquoise & Gold Scalloped Cloud Collar (点翠东珠云肩)
      const yjG = ctx.createRadialGradient(CX, 424, 10, CX, 444, 92);
      yjG.addColorStop(0, '#4bb3a9');
      yjG.addColorStop(0.55, '#206b70');
      yjG.addColorStop(1, '#14444a');
      ctx.fillStyle = yjG;
      ctx.strokeStyle = '#fae08e';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(CX - 19, 392);
      ctx.quadraticCurveTo(CX, 405, CX + 19, 392);
      ctx.quadraticCurveTo(CX + 66, 400, CX + 88, 440);
      ctx.quadraticCurveTo(CX + 72, 472, CX + 50, 460);
      ctx.quadraticCurveTo(CX + 38, 498, CX + 14, 484);
      ctx.quadraticCurveTo(CX, 514, CX - 14, 484);
      ctx.quadraticCurveTo(CX - 38, 498, CX - 50, 460);
      ctx.quadraticCurveTo(CX - 72, 472, CX - 88, 440);
      ctx.quadraticCurveTo(CX - 66, 400, CX - 19, 392);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner Gold Filigree Petals + Dangling East Pearls & Crimson Silk Tassels
      for (const [px, py] of [[-70, 456], [-38, 482], [0, 504], [38, 482], [70, 456]]) {
        window.ART_ACCESSORIES.drawPearl(ctx, CX + px, py, 3.6);
        ctx.strokeStyle = '#e8bd62';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(CX + px, py + 4);
        ctx.lineTo(CX + px, py + 18);
        ctx.stroke();
        ctx.fillStyle = '#cf2a36';
        ctx.beginPath();
        ctx.ellipse(CX + px, py + 22, 2.5, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (outfitId === 'song_beizi') {
      // 4. 江南烟雨 · 宋制青黛长褙子 (Ink-Wash Bamboo Sheer Coat + Pearl Pleated Skirt)
      drawCoutureShoes(ctx, '#47767a', '#e8f0ed', true);

      // Pearl-White Layered Song Pleated Skirt
      const skG = ctx.createLinearGradient(CX, 540, CX, 1215);
      skG.addColorStop(0, '#fdfbf6');
      skG.addColorStop(0.55, '#ebefe9');
      skG.addColorStop(1, '#c8d6d4');
      ctx.fillStyle = skG;
      ctx.beginPath();
      ctx.moveTo(wx - 48, 540);
      ctx.lineTo(wx + 48, 540);
      ctx.bezierCurveTo(CX + 90, 760, CX + 122, 995, CX + 132, 1208);
      ctx.quadraticCurveTo(CX, 1228, CX - 132, 1208);
      ctx.bezierCurveTo(CX - 122, 995, CX - 90, 760, wx - 48, 540);
      ctx.closePath();
      ctx.fill();

      ctx.save();
      ctx.clip();
      drawSculptedFolds(ctx, wx, 548, 46, CX, 1215, 124, sway * 0.4, 'rgba(72, 108, 114, 0.22)', 'rgba(255, 255, 255, 0.72)', 8);
      ctx.restore();

      // Embroidered Pale-Jade Inner Song Moxiong (抹胸)
      const mxG = ctx.createLinearGradient(CX, 444, CX, 558);
      mxG.addColorStop(0, '#edf5f1');
      mxG.addColorStop(1, '#cfe2dc');
      ctx.fillStyle = mxG;
      ctx.fillRect(wx - 44, 448, 88, 108);
      drawGoldEmbroideryBand(ctx, wx - 42, 454, wx + 42, 454, '#6b9d97');
      drawPaintedFlower(ctx, wx, 488, 10, 'rgba(116,172,164,0.48)', 'rgba(255,252,246,0.85)');

      // Flowing Translucent Celadon-to-Ink Song Sleeves following curved arms!
      drawWideHanfuSleeve(ctx, false, ['rgba(128,186,178,0.88)', 'rgba(84,142,142,0.78)', 'rgba(54,96,104,0.52)'], '#d8ece6', 120, sway * 0.7);
      drawWideHanfuSleeve(ctx, true, ['rgba(128,186,178,0.88)', 'rgba(84,142,142,0.78)', 'rgba(54,96,104,0.52)'], '#d8ece6', 112, sway * 0.7);

      // Open Split Flowing Sheer Long Song Beizi Panels with Ink-Wash Bamboo!
      for (const s of [-1, 1]) {
        const bzG = ctx.createLinearGradient(CX + s * 22, 404, CX + s * 135, 1140);
        bzG.addColorStop(0, 'rgba(130, 188, 180, 0.88)');
        bzG.addColorStop(0.55, 'rgba(80, 138, 138, 0.78)');
        bzG.addColorStop(1, 'rgba(46, 86, 94, 0.76)');
        ctx.fillStyle = bzG;
        ctx.strokeStyle = '#d6ece6';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(CX + s * 19, 394);
        ctx.lineTo(s === -1 ? lShoulder.x : rShoulder.x, s === -1 ? lShoulder.y : rShoulder.y);
        ctx.bezierCurveTo(CX + s * 86, 650, CX + s * 128 + sway * 0.7, 920, CX + s * 144 + sway, 1138);
        ctx.quadraticCurveTo(CX + s * 85 + sway * 0.6, 1152, CX + s * 26 + sway * 0.3, 1128);
        ctx.lineTo(CX + s * 21, 518);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Clipped Ink-Wash Bamboo Silhouette on Lower Beizi Hem!
        ctx.save();
        ctx.clip();
        ctx.strokeStyle = 'rgba(26, 56, 62, 0.44)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(CX + s * 62, 1140);
        ctx.quadraticCurveTo(CX + s * 76, 1020, CX + s * 98, 910);
        ctx.stroke();
        ctx.fillStyle = 'rgba(26, 56, 62, 0.42)';
        for (let k = 0; k < 4; k++) {
          ctx.save();
          ctx.translate(CX + s * (70 + k * 7), 1075 - k * 38);
          ctx.rotate(s * (0.45 + k * 0.14));
          ctx.beginPath();
          ctx.ellipse(s * 14, 0, 16, 3.4, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();

        // Dark Ink-Teal Silk Lapel Piping
        ctx.strokeStyle = '#294c56';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(CX + s * 19, 396);
        ctx.lineTo(CX + s * 26 + sway * 0.3, 1126);
        ctx.stroke();
      }

      // Delicate Jade-Beaded Silk Waist Ribbon Tie
      ctx.strokeStyle = '#f8f5ec';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(wx - 20, 514);
      ctx.quadraticCurveTo(wx, 524, wx + 20, 514);
      ctx.moveTo(wx, 520);
      ctx.quadraticCurveTo(wx - 14, 625, wx - 22 + sway * 0.5, 735);
      ctx.moveTo(wx, 520);
      ctx.quadraticCurveTo(wx + 12, 635, wx + 18 + sway * 0.5, 760);
      ctx.stroke();
      window.ART_ACCESSORIES.drawPearl(ctx, wx, 520, 4.2);
    } else if (outfitId === 'dunhuang_fly') {
      // 5. 敦煌飞天 · 鎏金青金舞衣
      drawPiboRibbon(ctx, 'rgba(246, 182, 82, 0.88)', '#fff2bc', time);
      drawCoutureShoes(ctx, '#cf923a', '#3464a8', true);

      // Shadowed Lapis Underskirt
      ctx.fillStyle = '#1b3564';
      ctx.beginPath();
      ctx.ellipse(CX + sway * 0.5, 1196, 158, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Layered Lapis-Blue, Cinnabar & Burnished-Gold Dancer Skirt
      const skG = ctx.createLinearGradient(CX - 155, 560, CX + 165, 1215);
      skG.addColorStop(0, '#2c5da2');
      skG.addColorStop(0.38, '#df5f40');
      skG.addColorStop(0.75, '#f2b852');
      skG.addColorStop(1, '#224986');
      ctx.fillStyle = skG;
      ctx.strokeStyle = '#fae08c';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(wx - 44, 566);
      ctx.lineTo(wx + 44, 566);
      ctx.bezierCurveTo(CX + 98, 745, CX + 174 + sway * 0.8, 985, CX + 168 + sway, 1192);
      ctx.quadraticCurveTo(CX + 86, 1236, CX, 1184);
      ctx.quadraticCurveTo(CX - 86, 1236, CX - 168 + sway, 1192);
      ctx.bezierCurveTo(CX - 174 + sway * 0.8, 985, CX - 98, 745, wx - 44, 566);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      drawSculptedFolds(ctx, wx, 572, 42, CX, 1205, 154, sway, 'rgba(22, 28, 74, 0.30)', 'rgba(255, 234, 168, 0.44)', 7);
      drawGoldCloudBrocade(ctx, CX - 165, 920, 330, 260, 'rgba(255, 232, 158, 0.48)');
      ctx.restore();

      // Sculpted Gold & Lapis Bodice + Jeweled Armlets (臂钏) & Yingluo Festoons
      const bodG = ctx.createLinearGradient(CX - 54, 440, CX + 54, 568);
      bodG.addColorStop(0, '#3263ab');
      bodG.addColorStop(0.55, '#c94538');
      bodG.addColorStop(1, '#ebb54b');
      ctx.fillStyle = bodG;
      ctx.strokeStyle = '#fae08c';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(CX - 52, 446);
      ctx.quadraticCurveTo(CX, 466, CX + 52, 446);
      ctx.lineTo(wx + 43, 568);
      ctx.lineTo(wx - 43, 568);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Golden Armlets wrapping curved upper arms & wrists
      ctx.strokeStyle = '#fae08c';
      ctx.lineWidth = 4;
      for (const [ax, ay, rad] of [[328, 476, 12], [506, 472, 12], [lWrist.x, lWrist.y - 6, 9], [rWrist.x, rWrist.y - 6, 9]]) {
        ctx.beginPath();
        ctx.moveTo(ax - rad, ay);
        ctx.quadraticCurveTo(ax, ay + 5, ax + rad, ay);
        ctx.stroke();
      }

      // Layered Jeweled Gold Yingluo Neck & Hip Chains
      ctx.strokeStyle = '#fce292';
      ctx.lineWidth = 2.2;
      for (const [yOff, w] of [[414, 38], [432, 46], [574, 50], [608, 62]]) {
        ctx.beginPath();
        ctx.moveTo(CX - w, yOff);
        ctx.quadraticCurveTo(CX, yOff + 26, CX + w, yOff);
        ctx.stroke();
        window.ART_ACCESSORIES.drawFacetedGem(ctx, CX, yOff + 14, 5.5, 7.5, '#aefaf0', '#238c8a');
      }
    } else if (outfitId === 'starlight_gown') {
      // 6. 星辰夜曲 · 现代高定鱼尾星河礼服 (Tailored Curved Opera Gloves + Sculpted Bell-Mermaid Drapery!)
      drawCoutureShoes(ctx, '#1b2856', '#f7dd92', false);

      // Fitted Translucent Midnight-Velvet Opera Gloves following curved forearms!
      const gloveGrad = ctx.createLinearGradient(300, 480, 540, 630);
      gloveGrad.addColorStop(0, 'rgba(42, 58, 114, 0.84)');
      gloveGrad.addColorStop(1, 'rgba(20, 28, 64, 0.90)');
      // Left curved opera glove (mid-upper-arm down to delicate wrist leaving orchid fingers revealed or gloved nicely!)
      ctx.save();
      ctx.fillStyle = gloveGrad;
      ctx.strokeStyle = 'rgba(247, 221, 146, 0.65)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(lElbow.x - 12, lElbow.y - 44);
      ctx.quadraticCurveTo(lElbow.x + 2, lElbow.y - 36, lElbow.x + 15, lElbow.y - 42);
      ctx.bezierCurveTo(lElbow.x + 14, lElbow.y - 6, lWrist.x - 2, lWrist.y - 34, lWrist.x + 8, lWrist.y - 2);
      ctx.lineTo(lWrist.x - 7, lWrist.y);
      ctx.bezierCurveTo(lWrist.x - 18, lWrist.y - 26, lElbow.x - 7, lElbow.y + 34, lElbow.x - 11, lElbow.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Right curved opera glove
      ctx.beginPath();
      ctx.moveTo(rElbow.x - 14, rElbow.y - 42);
      ctx.quadraticCurveTo(rElbow.x, rElbow.y - 36, rElbow.x + 12, rElbow.y - 44);
      ctx.bezierCurveTo(rElbow.x + 12, rElbow.y, rWrist.x + 14, rWrist.y - 22, rWrist.x + 7, rWrist.y + 4);
      ctx.lineTo(rWrist.x - 8, rWrist.y - 2);
      ctx.bezierCurveTo(rWrist.x - 2, rWrist.y - 28, rElbow.x - 12, rElbow.y + 22, rElbow.x - 13, rElbow.y - 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Deep Shadowed Inner Hem Lining (3D Ballgown Volume!)
      ctx.fillStyle = '#0c1028';
      ctx.beginPath();
      ctx.ellipse(CX + sway * 0.5, 1218, 212, 24, 0, 0, Math.PI * 2);
      ctx.fill();

      // Sweeping Midnight-Sapphire Couture Bell-Mermaid Gown
      const skG = ctx.createLinearGradient(CX - 195, 550, CX + 205, 1230);
      skG.addColorStop(0, '#3e5aa8');
      skG.addColorStop(0.28, '#233572');
      skG.addColorStop(0.66, '#141d46');
      skG.addColorStop(1, '#31448c');
      ctx.fillStyle = skG;
      ctx.strokeStyle = 'rgba(247, 222, 150, 0.65)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(wx - 42, 560);
      ctx.lineTo(wx + 42, 560);
      ctx.bezierCurveTo(CX + 90, 650, CX + 98, 790, CX + 158 + sway * 0.7, 995);
      ctx.bezierCurveTo(CX + 188 + sway, 1095, CX + 216 + sway, 1170, CX + 224 + sway, 1212);
      ctx.quadraticCurveTo(CX + 150 + sway, 1238, CX + 78 + sway * 0.5, 1218);
      ctx.quadraticCurveTo(CX, 1244, CX - 78 + sway * 0.5, 1218);
      ctx.quadraticCurveTo(CX - 150 + sway, 1238, CX - 224 + sway, 1212);
      ctx.bezierCurveTo(CX - 216 + sway, 1170, CX - 188 + sway, 1095, CX - 158 + sway * 0.7, 995);
      ctx.bezierCurveTo(CX - 98, 790, CX - 90, 650, wx - 42, 560);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      drawSculptedFolds(ctx, wx, 566, 40, CX, 1230, 206, sway, 'rgba(8, 12, 34, 0.36)', 'rgba(148, 186, 255, 0.24)', 7);

      // Luminous Starry Organza Lower Glow
      const hemGlow = ctx.createLinearGradient(CX, 910, CX, 1238);
      hemGlow.addColorStop(0, 'rgba(255, 232, 168, 0)');
      hemGlow.addColorStop(0.58, 'rgba(154, 188, 255, 0.16)');
      hemGlow.addColorStop(1, 'rgba(255, 236, 178, 0.40)');
      ctx.fillStyle = hemGlow;
      ctx.fillRect(CX - 240, 910, 480, 330);

      // Connected Golden Constellation Embroidery Lines + Twinkling Stars
      const stars = [
        [-48, 690, 3.2], [36, 735, 3.6], [-82, 835, 2.8], [72, 885, 4.2],
        [-22, 915, 3.0], [110, 1015, 3.2], [-116, 1045, 3.8], [16, 1085, 4.2],
        [-64, 1145, 3.0], [84, 1152, 3.4], [-150, 1164, 2.8], [154, 1158, 3.2],
      ];
      ctx.strokeStyle = 'rgba(250, 224, 148, 0.28)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      [[0, 2], [2, 4], [4, 1], [1, 3], [3, 5], [4, 7], [7, 9], [6, 8], [8, 10]].forEach(([a, b]) => {
        ctx.moveTo(CX + stars[a][0] + sway * 0.4, stars[a][1]);
        ctx.lineTo(CX + stars[b][0] + sway * 0.4, stars[b][1]);
      });
      ctx.stroke();

      stars.forEach(([sx, sy, sr], idx) => {
        const tw = 0.65 + 0.35 * Math.sin(time * 3 + idx);
        ctx.globalAlpha = tw;
        window.ART_ACCESSORIES.drawSparkle(ctx, CX + sx + sway * 0.4, sy, sr * 1.5, idx % 2 === 0 ? '#fff5cc' : '#cce8ff');
      });
      ctx.globalAlpha = 1;
      ctx.restore();

      // Delicate Golden Chantilly Lace along Gown Hem
      drawLaceHem(ctx, CX - 216 + sway, CX + 216 + sway, 1210, 16, 16, 'rgba(250, 224, 152, 0.65)');

      // Translucent Sheer Draped Hip Peplum / Overskirt Wings
      const wingG = ctx.createLinearGradient(CX, 560, CX, 910);
      wingG.addColorStop(0, 'rgba(148, 182, 255, 0.44)');
      wingG.addColorStop(1, 'rgba(246, 224, 168, 0.06)');
      ctx.fillStyle = wingG;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(wx + s * 10, 562);
        ctx.lineTo(wx + s * 44, 562);
        ctx.bezierCurveTo(CX + s * 124, 650, CX + s * 164 + sway * 0.6, 800, CX + s * 145 + sway, 910);
        ctx.quadraticCurveTo(CX + s * 64, 780, wx + s * 10, 562);
        ctx.closePath();
        ctx.fill();
      }

      // Sculpted Sweetheart Crystal Corset Bodice with Boning Sheen
      const bodG = ctx.createLinearGradient(CX - 54, 444, CX + 54, 564);
      bodG.addColorStop(0, '#445cb0');
      bodG.addColorStop(0.45, '#24346c');
      bodG.addColorStop(1, '#162048');
      ctx.fillStyle = bodG;
      ctx.strokeStyle = '#f5d88c';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(CX - 54, 456);
      ctx.quadraticCurveTo(CX - 26, 434, CX, 466);
      ctx.quadraticCurveTo(CX + 26, 434, CX + 54, 456);
      ctx.lineTo(wx + 43, 562);
      ctx.lineTo(wx - 43, 562);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Delicate Corset Boning Sheen Lines
      ctx.strokeStyle = 'rgba(204, 224, 255, 0.25)';
      ctx.lineWidth = 1.2;
      for (const bx of [-22, 0, 22]) {
        ctx.beginPath();
        ctx.moveTo(CX + bx, 466);
        ctx.lineTo(wx + bx * 0.85, 558);
        ctx.stroke();
      }
      drawGoldEmbroideryBand(ctx, wx - 44, 558, wx + 44, 558, '#fae096');

      // Diamond & Sapphire Couture Necklace
      ctx.strokeStyle = '#fff5da';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(CX - 22, 396);
      ctx.quadraticCurveTo(CX, 419, CX + 22, 396);
      ctx.stroke();
      window.ART_ACCESSORIES.drawFacetedGem(ctx, CX, 420, 6.5, 9.5, '#d4f0ff', '#2b5cc4');
    } else if (outfitId === 'paris_tweed') {
      // 7. 香榭丽舍 · 法式名媛套装 (Crosshatch Chanel Tweed + Layered Tulle Chiffon Skirt!)
      drawCoutureShoes(ctx, '#f8ece0', '#d8aa5c', false);

      // Sheer Pearl-Trimmed Ankle Socks
      ctx.fillStyle = 'rgba(255, 250, 248, 0.72)';
      ctx.strokeStyle = 'rgba(232, 202, 168, 0.65)';
      ctx.lineWidth = 1.2;
      for (const [ax, ay] of [[J().lAnkle.x, J().lAnkle.y], [J().rAnkle.x, J().rAnkle.y]]) {
        ctx.beginPath();
        ctx.roundRect(ax - 11, ay - 46, 22, 58, 6);
        ctx.fill();
        ctx.stroke();
      }

      // Frothy White Lace Petticoat peeking beneath Midi Skirt
      ctx.fillStyle = 'rgba(255, 250, 252, 0.88)';
      ctx.beginPath();
      ctx.ellipse(CX + sway * 0.6, 908, 134, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Blush-Pink Pleated Silk Chiffon Midi Skirt
      const skG = ctx.createLinearGradient(CX - 130, 555, CX + 135, 912);
      skG.addColorStop(0, '#fbd2de');
      skG.addColorStop(0.5, '#eea1b8');
      skG.addColorStop(1, '#fce0ea');
      ctx.fillStyle = skG;
      ctx.strokeStyle = 'rgba(196, 114, 136, 0.42)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(wx - 44, 558);
      ctx.lineTo(wx + 44, 558);
      ctx.bezierCurveTo(CX + 98, 665, CX + 132 + sway * 0.7, 800, CX + 140 + sway, 898);
      ctx.quadraticCurveTo(CX + 70 + sway * 0.5, 922, CX, 904);
      ctx.quadraticCurveTo(CX - 70 + sway * 0.5, 922, CX - 140 + sway, 898);
      ctx.bezierCurveTo(CX - 132 + sway * 0.7, 800, CX - 98, 665, wx - 44, 558);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      drawSculptedFolds(ctx, wx, 566, 42, CX, 912, 132, sway, 'rgba(176, 82, 110, 0.22)', 'rgba(255, 250, 252, 0.62)', 9);
      ctx.restore();
      drawLaceHem(ctx, CX - 136 + sway, CX + 136 + sway, 902, 12, 14, 'rgba(255, 248, 250, 0.85)');

      // Tailored Curved Chanel Tweed Jacket Sleeves (hugging bent elbows cleanly!)
      const jkG = ctx.createLinearGradient(CX - 80, 400, CX + 80, 560);
      jkG.addColorStop(0, '#fffefb');
      jkG.addColorStop(0.55, '#f6ecdf');
      jkG.addColorStop(1, '#e3d0bc');
      drawCurvedArmSleeve(ctx, false, jkG, '#d8ac5e', '#f7dd94', 1.02);
      drawCurvedArmSleeve(ctx, true, jkG, '#d8ac5e', '#f7dd94', 1.02);

      // Jacket Torso with Woven Tweed Crosshatch Texture
      ctx.fillStyle = jkG;
      ctx.strokeStyle = '#d4a658';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(lShoulder.x, lShoulder.y - 4);
      ctx.quadraticCurveTo(CX - 22, 394, CX, 426);
      ctx.quadraticCurveTo(CX + 22, 394, rShoulder.x, rShoulder.y - 4);
      ctx.lineTo(wx + 50, 558);
      ctx.lineTo(wx - 50, 558);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Clipped Subtle Tweed Crosshatch Weave + Pockets
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = 'rgba(196, 162, 126, 0.24)';
      ctx.lineWidth = 1;
      for (let x = CX - 75; x <= CX + 75; x += 8) {
        ctx.beginPath(); ctx.moveTo(x, 395); ctx.lineTo(x, 565); ctx.stroke();
      }
      for (let y = 400; y <= 562; y += 8) {
        ctx.beginPath(); ctx.moveTo(CX - 75, y); ctx.lineTo(CX + 75, y); ctx.stroke();
      }
      ctx.restore();

      // Braided Gold Placket Trim, Pockets & 3D Camellia Brooch
      ctx.strokeStyle = '#d9ae62';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(CX, 426);
      ctx.lineTo(wx, 556);
      ctx.stroke();
      ctx.strokeRect(wx - 38, 514, 24, 20);
      ctx.strokeRect(wx + 14, 514, 24, 20);
      for (const by of [450, 484, 518, 546]) {
        window.ART_ACCESSORIES.drawPearl(ctx, CX, by, 3.8);
      }
      drawPaintedFlower(ctx, CX + 28, 444, 10, '#ffffff', '#fce2ea', '#f5d27a');

      // Sculpted Satin Pink Waist Bow & Flowing Ribbon Tails
      ctx.fillStyle = '#e586a2';
      ctx.strokeStyle = '#fff0f5';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(wx - 15, 560, 15, 8.5, -0.22, 0, Math.PI * 2);
      ctx.ellipse(wx + 15, 560, 15, 8.5, 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(wx - 4, 564); ctx.quadraticCurveTo(wx - 14, 610, wx - 18, 650);
      ctx.lineTo(wx - 8, 644); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(wx + 4, 564); ctx.quadraticCurveTo(wx + 14, 616, wx + 20, 658);
      ctx.lineTo(wx + 10, 652); ctx.closePath(); ctx.fill();
      window.ART_ACCESSORIES.drawPearl(ctx, wx, 560, 4.4);
    } else if (outfitId === 'crimson_velvet') {
      // 8. 绯红魅影 · 红毯丝绒高开叉拖尾礼服
      drawCoutureShoes(ctx, '#8c1226', '#f5d484', false);

      // Rich Shadowed Inner Train Lining behind High Slit + Graceful Leg Glimpse!
      const backTrain = ctx.createLinearGradient(CX, 740, CX, 1225);
      backTrain.addColorStop(0, '#3a040e');
      backTrain.addColorStop(1, '#5c0918');
      ctx.fillStyle = backTrain;
      ctx.beginPath();
      ctx.moveTo(wx - 46, 570);
      ctx.lineTo(wx + 46, 570);
      ctx.bezierCurveTo(CX + 135, 760, CX + 178 + sway, 1020, CX + 188 + sway, 1216);
      ctx.quadraticCurveTo(CX, 1238, CX - 178 + sway, 1212);
      ctx.bezierCurveTo(CX - 160 + sway, 995, CX - 110, 740, wx - 46, 570);
      ctx.closePath();
      ctx.fill();

      // Poised Left Leg revealed cleanly through the High Red-Carpet Slit!
      const slitLeg = ctx.createLinearGradient(365, 735, 412, 1220);
      slitLeg.addColorStop(0, '#fff4ec');
      slitLeg.addColorStop(0.55, '#f9dfd2');
      slitLeg.addColorStop(1, '#e8bfb0');
      ctx.fillStyle = slitLeg;
      ctx.beginPath();
      ctx.moveTo(372, 742);
      ctx.bezierCurveTo(375, 835, 381, 905, 383, 938);
      ctx.bezierCurveTo(372, 1010, 372, 1098, 378, 1172);
      ctx.lineTo(395, 1172);
      ctx.bezierCurveTo(411, 1070, 414, 990, 406, 932);
      ctx.bezierCurveTo(414, 855, 416, 785, 412, 742);
      ctx.closePath();
      ctx.fill();
      // Left Ruby Heel peeking gracefully beneath slit
      ctx.fillStyle = '#9e152c';
      ctx.strokeStyle = '#f5d484';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(375, 1188);
      ctx.quadraticCurveTo(386, 1198, 396, 1188);
      ctx.quadraticCurveTo(398, 1216, 391, 1228);
      ctx.quadraticCurveTo(381, 1234, 372, 1226);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Sculpted Crimson Velvet Gown with Dramatic High Leg Slit
      const vG = ctx.createLinearGradient(CX - 150, 425, CX + 160, 1225);
      vG.addColorStop(0, '#cc2540');
      vG.addColorStop(0.32, '#911328');
      vG.addColorStop(0.70, '#5a0716');
      vG.addColorStop(1, '#a61932');
      ctx.fillStyle = vG;
      ctx.strokeStyle = 'rgba(246, 208, 126, 0.56)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(lShoulder.x - 16, 434);
      ctx.quadraticCurveTo(CX, 464, rShoulder.x + 16, 430);
      ctx.lineTo(rShoulder.x + 8, 468);
      ctx.lineTo(wx + 44, 562);
      ctx.bezierCurveTo(CX + 94, 650, CX + 150 + sway * 0.7, 960, CX + 184 + sway, 1216);
      ctx.lineTo(CX + 56, 1220);
      // Graceful Draped Slit Curve framing poised left leg!
      ctx.bezierCurveTo(CX + 26, 995, CX + 2, 835, CX - 24, 738);
      ctx.bezierCurveTo(CX - 48, 865, CX - 60, 1025, CX - 64, 1216);
      ctx.lineTo(CX - 168 + sway, 1210);
      ctx.bezierCurveTo(CX - 138 + sway * 0.7, 940, CX - 86, 650, wx - 44, 562);
      ctx.lineTo(lShoulder.x - 8, 470);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      drawSculptedFolds(ctx, wx + 22, 575, 42, CX + 85, 1220, 105, sway, 'rgba(38, 2, 10, 0.42)', 'rgba(255, 152, 174, 0.28)', 6);
      ctx.restore();

      // Draped Off-Shoulder Velvet Wrap Fold + 3D Crimson Rose Corsage at Slit Apex
      ctx.fillStyle = '#b81d36';
      ctx.strokeStyle = '#f5d27e';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(lShoulder.x - 18, 434);
      ctx.quadraticCurveTo(CX, 476, rShoulder.x + 18, 430);
      ctx.quadraticCurveTo(rShoulder.x + 12, 462, CX, 488);
      ctx.quadraticCurveTo(lShoulder.x - 12, 462, lShoulder.x - 18, 434);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      drawPaintedFlower(ctx, CX - 24, 734, 18, '#b5142d', '#f24b66', '#ffe49e');

      // Multi-Strand Golden Waist Chains + Pigeon-Blood Ruby Choker
      ctx.strokeStyle = '#f8d886';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(wx - 44, 558); ctx.quadraticCurveTo(wx, 576, wx + 44, 558);
      ctx.moveTo(wx - 42, 564); ctx.quadraticCurveTo(wx - 8, 614, wx + 42, 566);
      ctx.stroke();

      ctx.strokeStyle = '#fae29e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(CX - 18, 390);
      ctx.quadraticCurveTo(CX, 404, CX + 18, 390);
      ctx.stroke();
      window.ART_ACCESSORIES.drawFacetedGem(ctx, CX, 408, 6.5, 9, '#ff6884', '#9e0c24');
    } else if (outfitId === 'neo_cheongsam') {
      // 9. 青瓷月影 · 摩登新中式旗袍 + 飘逸白玉轻纱拖尾 (古今跨界王牌!)
      drawCoutureShoes(ctx, '#e8f6f2', '#64b2a2', false);

      // Multi-Layered Asymmetric Billowing Translucent White-Jade Organza Train
      const trG = ctx.createLinearGradient(CX - 165, 580, CX + 185, 1218);
      trG.addColorStop(0, 'rgba(234, 252, 248, 0.78)');
      trG.addColorStop(0.52, 'rgba(130, 206, 192, 0.48)');
      trG.addColorStop(1, 'rgba(255, 255, 255, 0.24)');
      ctx.fillStyle = trG;
      ctx.strokeStyle = 'rgba(244, 214, 142, 0.68)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(wx - 48, 562);
      ctx.lineTo(wx + 48, 562);
      ctx.bezierCurveTo(CX + 138, 735, CX + 196 + sway * 0.8, 980, CX + 180 + sway, 1214);
      ctx.quadraticCurveTo(CX + 46 + sway * 0.5, 1188, CX - 140 + sway, 1142);
      ctx.bezierCurveTo(CX - 130, 905, CX - 84, 705, wx - 48, 562);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      drawSculptedFolds(ctx, wx, 570, 46, CX + 20, 1200, 165, sway, 'rgba(54, 124, 118, 0.16)', 'rgba(255, 255, 255, 0.65)', 6);
      ctx.restore();

      // Fitted Celadon-Jade Silk Jacquard Mini-Cheongsam (tailored to S-curve!)
      const qG = ctx.createLinearGradient(CX - 66, 388, CX + 66, 825);
      qG.addColorStop(0, '#ace2d6');
      qG.addColorStop(0.45, '#6cb8a9');
      qG.addColorStop(1, '#3e847c');
      ctx.fillStyle = qG;
      ctx.strokeStyle = '#f5d78e';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(CX - 17, 382);
      ctx.lineTo(CX + 17, 382);
      ctx.lineTo(rShoulder.x + 2, rShoulder.y + 4);
      ctx.quadraticCurveTo(CX + 56, 495, wx + 43, 566);
      ctx.quadraticCurveTo(CX + 72, 645, CX + 66, 808);
      ctx.quadraticCurveTo(CX + 38, 822, CX + 30, 778);
      ctx.quadraticCurveTo(CX, 828, CX - 66, 806);
      ctx.quadraticCurveTo(CX - 72, 645, wx - 43, 566);
      ctx.quadraticCurveTo(CX - 56, 495, lShoulder.x - 2, lShoulder.y + 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Clipped Subtle Silver Jacquard Cloud Motifs on Cheongsam
      ctx.save();
      ctx.clip();
      drawGoldCloudBrocade(ctx, CX - 75, 480, 150, 320, 'rgba(244, 255, 252, 0.34)');
      ctx.restore();

      // Diagonal Cheongsam Piping + Double-Knotted Pearl Frog Buttons
      ctx.strokeStyle = '#fae5ae';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(CX - 12, 394);
      ctx.quadraticCurveTo(CX + 18, 422, CX + 48, 466);
      ctx.stroke();
      for (const [bx, by] of [[0, 406], [22, 428], [40, 454]]) {
        window.ART_ACCESSORIES.drawPearl(ctx, CX + bx, by, 3.6);
      }
      // Sheer Organza Cap-Sleeve Frills
      ctx.fillStyle = 'rgba(232, 252, 248, 0.62)';
      ctx.beginPath();
      ctx.ellipse(lShoulder.x - 4, lShoulder.y + 10, 18, 12, -0.5, 0, Math.PI * 2);
      ctx.ellipse(rShoulder.x + 4, rShoulder.y + 10, 18, 12, 0.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // 10. 极光幻紫 · 星钻派对短裙 (4-Tier Frothy Tulle + Sheer Puff Sleeves + Starlight Chains)
      drawCoutureShoes(ctx, '#9a7ae6', '#fce0f5', false);

      // Sheer Iridescent Organza Puffed Princess Sleeves on curved upper arms
      for (const isR of [false, true]) {
        const s = isR ? rShoulder : lShoulder;
        const dir = isR ? 1 : -1;
        const pg = ctx.createRadialGradient(s.x + dir * 10, s.y + 28, 6, s.x + dir * 10, s.y + 30, 36);
        pg.addColorStop(0, 'rgba(255, 234, 250, 0.88)');
        pg.addColorStop(0.65, 'rgba(182, 146, 244, 0.62)');
        pg.addColorStop(1, 'rgba(146, 112, 224, 0.36)');
        ctx.fillStyle = pg;
        ctx.strokeStyle = 'rgba(244, 232, 255, 0.85)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(s.x + dir * 8, s.y + 32, 25, 32, dir * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Shadowed Under-Petticoat beneath Cake Tulle Skirt
      ctx.fillStyle = 'rgba(84, 52, 144, 0.42)';
      ctx.beginPath();
      ctx.ellipse(CX + sway * 0.5, 804, 154, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // 4-Tiered Iridescent Lilac-to-Rose-Quartz Tulle Ruffle Skirt
      const tiers = [
        { y: 762, w: 162, c1: '#7e5ed0', c2: '#e698ce' },
        { y: 706, w: 140, c1: '#9b7be6', c2: '#f4b2de' },
        { y: 652, w: 116, c1: '#b898f6', c2: '#ffd4ef' },
        { y: 604, w: 92, c1: '#d2b8ff', c2: '#ffe8f8' },
      ];
      tiers.forEach((tier) => {
        const tg = ctx.createLinearGradient(CX - tier.w, tier.y - 60, CX + tier.w, tier.y + 42);
        tg.addColorStop(0, tier.c1);
        tg.addColorStop(0.5, tier.c2);
        tg.addColorStop(1, tier.c1);
        ctx.fillStyle = tg;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(wx - 44, 560);
        ctx.lineTo(wx + 44, 560);
        ctx.quadraticCurveTo(CX + tier.w + sway * 0.6, tier.y - 8, CX + tier.w + sway, tier.y + 34);
        const scallops = 9;
        for (let i = scallops; i >= 0; i--) {
          const sx = CX - tier.w + (i / scallops) * tier.w * 2 + sway;
          const sy = tier.y + 34 + (i % 2 === 0 ? 12 : -3);
          ctx.lineTo(sx, sy);
        }
        ctx.quadraticCurveTo(CX - tier.w + sway * 0.6, tier.y - 8, wx - 44, 560);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // Crystal Sweetheart Corset Bodice + Draped Silver Starlight Chains
      const bg = ctx.createLinearGradient(CX - 52, 444, CX + 52, 564);
      bg.addColorStop(0, '#d0b5ff');
      bg.addColorStop(0.5, '#f6b4e0');
      bg.addColorStop(1, '#8c6bd6');
      ctx.fillStyle = bg;
      ctx.strokeStyle = '#f2ecff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(CX - 50, 452);
      ctx.quadraticCurveTo(CX - 22, 438, CX, 464);
      ctx.quadraticCurveTo(CX + 22, 438, CX + 50, 452);
      ctx.lineTo(wx + 43, 562);
      ctx.lineTo(wx - 43, 562);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      drawGoldEmbroideryBand(ctx, wx - 44, 558, wx + 44, 558, '#f0f5ff');
      // Silver Hip Star Chain + Center Crystal Bow
      ctx.strokeStyle = '#eef5ff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(wx - 40, 566);
      ctx.quadraticCurveTo(wx, 616, wx + 40, 566);
      ctx.stroke();
      window.ART_ACCESSORIES.drawSparkle(ctx, wx, 594, 8, '#ffffff');
    }
  }

  function drawOutfit(ctx, outfitId, outfitDyeObj, time) {
    ctx.save();
    if (outfitDyeObj && outfitDyeObj.id !== 'original') {
      ctx.filter = `hue-rotate(${outfitDyeObj.hue}deg) saturate(${outfitDyeObj.sat}) brightness(${outfitDyeObj.bri})`;
    }
    renderOutfitArt(ctx, outfitId, time);
    ctx.restore();
  }

  return { drawOutfit };
})();
