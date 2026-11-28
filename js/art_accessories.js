/* ==========================================================================
   双时华裳 · 8 Luxury Headpieces & 8 Signature Scepters / Handhelds
   Precision-anchored to Character Crown (415, 205) & Right Hand (530, 620)
   ========================================================================== */

window.ART_ACCESSORIES = (() => {
  const CX = 415;
  const CROWN_Y = 211;
  const HAND_X = 504;
  const HAND_Y = 608;

  function drawSparkle(ctx, x, y, r, color = '#fff7d6') {
    ctx.save();
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
    ctx.restore();
  }

  function drawPearl(ctx, x, y, r) {
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.55, '#faf0e2');
    g.addColorStop(1, '#c8a982');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawFacetedGem(ctx, x, y, rx, ry, cTop, cBot) {
    const g = ctx.createLinearGradient(x, y - ry, x, y + ry);
    g.addColorStop(0, cTop);
    g.addColorStop(1, cBot);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, y - ry);
    ctx.lineTo(x + rx, y);
    ctx.lineTo(x, y + ry);
    ctx.lineTo(x - rx, y);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.ellipse(x - rx * 0.25, y - ry * 0.28, rx * 0.22, ry * 0.16, -0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // ==================== 8 LUXURY HEADPIECES ====================
  function drawHeadpiece(ctx, id, time) {
    if (!id || id === 'none') return;
    const sway = Math.sin(time * 2.2) * 4;
    ctx.save();

    if (id === 'phoenix_buyao') {
      // 1. 鎏金点翠凤凰步摇
      const y = CROWN_Y + 6;
      const goldG = ctx.createLinearGradient(CX - 65, y - 48, CX + 65, y + 10);
      goldG.addColorStop(0, '#c89235');
      goldG.addColorStop(0.5, '#fff0b0');
      goldG.addColorStop(1, '#c89235');

      // Sweeping golden phoenix wing filigree crest
      ctx.fillStyle = goldG;
      ctx.strokeStyle = '#8f5e19';
      ctx.lineWidth = 1.4;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(CX, y - 8);
        ctx.bezierCurveTo(CX + s * 28, y - 46, CX + s * 66, y - 34, CX + s * 78, y - 4);
        ctx.quadraticCurveTo(CX + s * 46, y - 10, CX + s * 20, y + 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Iridescent Kingfisher Turquoise Enamel Inlay (点翠)
        ctx.fillStyle = '#2da8a2';
        ctx.beginPath();
        ctx.ellipse(CX + s * 36, y - 16, 15, 6.5, s * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = goldG;

        // Swinging Pearl & Coral Buyao Tassels!
        const tx = CX + s * 64;
        const ty = y + 4;
        ctx.strokeStyle = '#f5d784';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.quadraticCurveTo(tx + sway * 0.6, ty + 35, tx + sway, ty + 68);
        ctx.stroke();
        for (let k = 1; k <= 4; k++) {
          drawPearl(ctx, tx + sway * (k / 4), ty + k * 14, k === 4 ? 4.2 : 2.8);
        }
        ctx.fillStyle = '#df3f48';
        ctx.beginPath();
        ctx.arc(tx + sway, ty + 68, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      // Center Phoenix Crest Jewel
      drawFacetedGem(ctx, CX, y - 14, 9, 13, '#ffe49e', '#d6303c');
      drawSparkle(ctx, CX, y - 28, 7, '#fff5cc');
    } else if (id === 'jade_magnolia') {
      // 2. 白玉兰花流苏发簪
      const gx = CX + 44;
      const gy = CROWN_Y + 14;
      // Diagonal White Jade Hairpin Shaft
      ctx.strokeStyle = '#e8faf4';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(CX - 56, gy + 26);
      ctx.lineTo(gx + 34, gy - 26);
      ctx.stroke();
      ctx.strokeStyle = '#9fd1c6';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Translucent White Jade Magnolia Blossoms
      const drawMagnolia = (mx, my, sc) => {
        ctx.save();
        ctx.translate(mx, my);
        for (let i = 0; i < 6; i++) {
          ctx.save();
          ctx.rotate((i * Math.PI * 2) / 6);
          const pg = ctx.createRadialGradient(0, -8 * sc, 1, 0, -10 * sc, 14 * sc);
          pg.addColorStop(0, '#ffffff');
          pg.addColorStop(0.7, '#e2f5f0');
          pg.addColorStop(1, '#a9d6cc');
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.ellipse(0, -10 * sc, 5.5 * sc, 11 * sc, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = '#f4d17a';
        ctx.beginPath();
        ctx.arc(0, 0, 3.6 * sc, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      drawMagnolia(gx, gy - 4, 1.15);
      drawMagnolia(gx - 22, gy + 12, 0.82);

      // Hanging Silky Moonlight Tassel
      ctx.strokeStyle = '#dbeeff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx + 10, gy + 6);
      ctx.quadraticCurveTo(gx + 14 + sway, gy + 48, gx + 12 + sway * 1.4, gy + 92);
      ctx.stroke();
      drawPearl(ctx, gx + 10, gy + 18, 4);
      drawPearl(ctx, gx + 12 + sway * 0.5, gy + 36, 3.2);
    } else if (id === 'nine_phoenix_crown') {
      // 3. 东珠九凤御金冠
      const y = CROWN_Y + 4;
      const crownG = ctx.createLinearGradient(CX - 70, y - 62, CX + 70, y + 10);
      crownG.addColorStop(0, '#b87c24');
      crownG.addColorStop(0.5, '#ffe89c');
      crownG.addColorStop(1, '#b87c24');
      ctx.fillStyle = crownG;
      ctx.strokeStyle = '#75480e';
      ctx.lineWidth = 1.6;

      // Tall Imperial Arch Silhouette
      ctx.beginPath();
      ctx.moveTo(CX - 56, y + 14);
      ctx.bezierCurveTo(CX - 72, y - 28, CX - 42, y - 58, CX, y - 66);
      ctx.bezierCurveTo(CX + 42, y - 58, CX + 72, y - 28, CX + 56, y + 14);
      ctx.quadraticCurveTo(CX, y + 2, CX - 56, y + 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Turquoise Enamel Cloud Bands + Crimson Ruby & East Pearls
      ctx.fillStyle = '#248f8e';
      ctx.beginPath();
      ctx.ellipse(CX, y - 22, 34, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      drawFacetedGem(ctx, CX, y - 22, 10, 14, '#ff7e88', '#a30f1e');

      for (let i = -3; i <= 3; i++) {
        const px = CX + i * 16;
        const py = y - 42 + Math.abs(i) * 9;
        drawPearl(ctx, px, py, i === 0 ? 5.2 : 3.8);
      }
      // Flanking Golden Imperial Tassels
      for (const s of [-1, 1]) {
        ctx.strokeStyle = '#e8b954';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(CX + s * 54, y + 12);
        ctx.lineTo(CX + s * 58 + sway * 0.8, y + 84);
        ctx.stroke();
        drawPearl(ctx, CX + s * 56 + sway * 0.4, y + 48, 3.5);
        ctx.fillStyle = '#cf2430';
        ctx.beginPath();
        ctx.ellipse(CX + s * 58 + sway * 0.8, y + 88, 5, 11, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (id === 'jade_forehead') {
      // 4. 青玉玲珑垂珠抹额
      const y = 240;
      ctx.strokeStyle = '#e7c677';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(CX - 54, y - 6);
      ctx.quadraticCurveTo(CX, y + 10, CX + 54, y - 6);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(CX - 52, y - 14);
      ctx.quadraticCurveTo(CX, y + 1, CX + 52, y - 14);
      ctx.stroke();

      // Central Celadon Jade Teardrop
      drawFacetedGem(ctx, CX, y + 8, 7.5, 11, '#d8fff4', '#4ba89b');
      for (const s of [-1, 1]) {
        drawPearl(ctx, CX + s * 16, y + 2, 3.2);
        drawPearl(ctx, CX + s * 32, y - 3, 2.8);
      }
    } else if (id === 'sapphire_tiara') {
      // 5. 星月蓝宝石皇冠
      const y = CROWN_Y + 12;
      const silG = ctx.createLinearGradient(CX - 55, y - 48, CX + 55, y);
      silG.addColorStop(0, '#c8d8f5');
      silG.addColorStop(0.5, '#ffffff');
      silG.addColorStop(1, '#d6b46c');
      ctx.strokeStyle = silG;
      ctx.lineWidth = 3.2;

      // Delicate Sculpted Tiara Arches
      ctx.beginPath();
      ctx.moveTo(CX - 52, y + 6);
      ctx.quadraticCurveTo(CX, y - 4, CX + 52, y + 6);
      ctx.stroke();

      const peaks = [[-36, 22], [-18, 36], [0, 50], [18, 36], [36, 22]];
      peaks.forEach(([px, ph]) => {
        ctx.beginPath();
        ctx.moveTo(CX + px - 12, y + 2);
        ctx.quadraticCurveTo(CX + px, y - ph, CX + px + 12, y + 2);
        ctx.stroke();
        drawPearl(ctx, CX + px, y - ph + 4, px === 0 ? 4.8 : 3.2);
      });
      // Center Crescent Sapphire
      drawFacetedGem(ctx, CX, y - 24, 9, 13, '#b8e4ff', '#1e4ea8');
      drawFacetedGem(ctx, CX - 24, y - 12, 5.5, 8, '#cdeaff', '#2c5ec0');
      drawFacetedGem(ctx, CX + 24, y - 12, 5.5, 8, '#cdeaff', '#2c5ec0');
      drawSparkle(ctx, CX, y - 46, 8.5, '#e8f5ff');
    } else if (id === 'paris_veil_hat') {
      // 6. 法式珍珠网纱礼帽
      const hx = CX - 26;
      const hy = CROWN_Y + 8;
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(-0.22);

      // Sculpted Ivory & Blush Silk Hat Base
      const hatG = ctx.createLinearGradient(-48, -28, 48, 22);
      hatG.addColorStop(0, '#fff9f5');
      hatG.addColorStop(0.6, '#f4dce2');
      hatG.addColorStop(1, '#d9aeb9');
      ctx.fillStyle = hatG;
      ctx.strokeStyle = '#c496a3';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 6, 56, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -4, 34, 22, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Satin Ribbon & Silk Rose on Brim
      ctx.fillStyle = '#e288a2';
      ctx.beginPath();
      ctx.arc(24, -4, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd9e6';
      ctx.beginPath();
      ctx.arc(24, -4, 6, 0, Math.PI * 2);
      ctx.fill();

      // Translucent Dotted French Birdcage Veil draping over forehead
      ctx.strokeStyle = 'rgba(255, 246, 250, 0.55)';
      ctx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 14, 10);
        ctx.quadraticCurveTo(i * 12 + 12, 34, i * 16 + 24, 54);
        ctx.stroke();
      }
      for (let p = -2; p <= 2; p++) {
        drawPearl(ctx, p * 16 + 10, 32 + Math.abs(p) * 3, 2.4);
      }
      ctx.restore();
    } else if (id === 'velvet_star_bow') {
      // 7. 丝绒星钻蝴蝶结发箍
      const y = CROWN_Y + 6;
      // Velvet Headband
      ctx.strokeStyle = '#9e1b34';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(CX, y + 66, 62, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();

      // Sculpted Crimson Velvet Bow on right-top
      ctx.save();
      ctx.translate(CX + 32, y + 6);
      ctx.rotate(0.28);
      const bowG = ctx.createLinearGradient(-34, -18, 34, 18);
      bowG.addColorStop(0, '#c92a46');
      bowG.addColorStop(0.5, '#8f1329');
      bowG.addColorStop(1, '#c92a46');
      ctx.fillStyle = bowG;
      ctx.strokeStyle = '#f7d98c';
      ctx.lineWidth = 1.6;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(s * 14, -22, s * 42, -18, s * 36, 4);
        ctx.bezierCurveTo(s * 32, 22, s * 10, 14, 0, 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      drawFacetedGem(ctx, 0, 2, 7, 7, '#fff7dc', '#e4b354');
      ctx.restore();
    } else if (id === 'crystal_halo') {
      // 8. 极光碎钻星辰发冠
      const y = CROWN_Y + 14;
      ctx.save();
      // Luminous Iridescent Halo Arc
      ctx.strokeStyle = 'rgba(232, 214, 255, 0.85)';
      ctx.lineWidth = 2.4;
      ctx.shadowColor = '#c9a6ff';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(CX, y + 52, 74, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();

      const rays = [-52, -32, -14, 0, 14, 32, 52];
      rays.forEach((deg, idx) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const len = idx === 3 ? 34 : idx % 2 === 0 ? 24 : 16;
        const x1 = CX + Math.cos(rad) * 70;
        const y1 = y + 52 + Math.sin(rad) * 70;
        const x2 = CX + Math.cos(rad) * (70 + len);
        const y2 = y + 52 + Math.sin(rad) * (70 + len);
        ctx.strokeStyle = '#fff5ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        drawSparkle(ctx, x2, y2, idx === 3 ? 9 : 5.5, idx % 2 === 0 ? '#ffe7f9' : '#d2e9ff');
      });
      ctx.restore();
    }

    ctx.restore();
  }

  // ==================== 8 SIGNATURE SCEPTERS / HANDHELDS ====================
  function drawScepter(ctx, id, time) {
    if (!id || id === 'none') return;
    const sway = Math.sin(time * 2.1) * 4.5;
    const pulse = 0.78 + 0.22 * Math.sin(time * 3.2);
    ctx.save();

    if (id === 'lotus_lantern') {
      // 1. 琉璃荷花宫灯手杖 (Carved Rosewood Curved Staff + Glowing Glass Lotus Lantern!)
      // Vertical carved dark-rosewood & gold shaft passing right through HAND_X, HAND_Y
      const shaftG = ctx.createLinearGradient(HAND_X - 8, 300, HAND_X + 8, 1140);
      shaftG.addColorStop(0, '#5a2b28');
      shaftG.addColorStop(0.5, '#8c4738');
      shaftG.addColorStop(1, '#3d1c1b');
      ctx.strokeStyle = shaftG;
      ctx.lineWidth = 8.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(HAND_X + 18, 1135);
      ctx.lineTo(HAND_X - 4, 385);
      ctx.bezierCurveTo(HAND_X - 8, 315, HAND_X + 52, 295, HAND_X + 68, 358);
      ctx.stroke();

      // Gold filigree bands on shaft
      ctx.strokeStyle = '#f2ce78';
      ctx.lineWidth = 2.6;
      for (const gy of [560, 680, 920]) {
        ctx.beginPath();
        ctx.moveTo(HAND_X - 4, gy);
        ctx.lineTo(HAND_X + 12, gy);
        ctx.stroke();
      }

      // Suspended Glowing Translucent Pink-Gold Lotus Palace Lantern
      const lx = HAND_X + 68 + sway;
      const ly = 415;
      ctx.strokeStyle = '#f2ce78';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(HAND_X + 68, 358);
      ctx.lineTo(lx, ly - 32);
      ctx.stroke();

      // Warm Inner Glow Aura
      const aura = ctx.createRadialGradient(lx, ly, 6, lx, ly, 78);
      aura.addColorStop(0, `rgba(255, 240, 185, ${0.72 * pulse})`);
      aura.addColorStop(0.45, `rgba(255, 160, 140, ${0.32 * pulse})`);
      aura.addColorStop(1, 'rgba(255, 140, 120, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(lx, ly, 78, 0, Math.PI * 2);
      ctx.fill();

      // Lotus Petals Cup around Lantern
      for (let i = -2; i <= 2; i++) {
        const lg = ctx.createLinearGradient(lx, ly - 26, lx, ly + 28);
        lg.addColorStop(0, '#fff7dc');
        lg.addColorStop(0.55, '#ff9fb4');
        lg.addColorStop(1, '#d9546c');
        ctx.fillStyle = lg;
        ctx.strokeStyle = '#f8da8c';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(lx + i * 10, ly, 12, 28 - Math.abs(i) * 3, i * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      // Gold Top & Bottom Cap + Jade Bead + Swaying Crimson Tassel
      ctx.fillStyle = '#e7bd62';
      ctx.fillRect(lx - 14, ly - 31, 28, 7);
      ctx.fillRect(lx - 12, ly + 26, 24, 6);
      ctx.fillStyle = '#48bfa8';
      ctx.beginPath();
      ctx.arc(lx, ly + 38, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d6333f';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(lx, ly + 43);
      ctx.quadraticCurveTo(lx + sway * 0.9, ly + 78, lx + sway * 1.4, ly + 105);
      ctx.stroke();
    } else if (id === 'jade_staff') {
      // 2. 昆仑白玉仙灵法杖
      const g = ctx.createLinearGradient(HAND_X - 10, 290, HAND_X + 18, 1160);
      g.addColorStop(0, '#f4fffd');
      g.addColorStop(0.4, '#b8e8e2');
      g.addColorStop(0.8, '#7ab8c4');
      g.addColorStop(1, '#e6f7ff');
      ctx.strokeStyle = g;
      ctx.lineWidth = 9.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(HAND_X + 20, 1148);
      ctx.lineTo(HAND_X - 8, 360);
      ctx.stroke();

      // Carved Cloud-Scroll Finial embracing Hovering Moonlight Orb
      const fx = HAND_X - 8;
      const fy = 330;
      const halo = ctx.createRadialGradient(fx, fy, 4, fx, fy, 68);
      halo.addColorStop(0, `rgba(218, 246, 255, ${0.85 * pulse})`);
      halo.addColorStop(0.5, `rgba(130, 198, 255, ${0.32 * pulse})`);
      halo.addColorStop(1, 'rgba(130, 198, 255, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(fx, fy, 68, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#e8faff';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(fx, fy, 34, 0.35 * Math.PI, 1.85 * Math.PI);
      ctx.stroke();
      ctx.strokeStyle = '#e7c677';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(fx, fy, 42, -0.3 * Math.PI, 1.1 * Math.PI);
      ctx.stroke();

      // Floating Glowing Spirit Pearl
      const orbY = fy + Math.sin(time * 2.5) * 4;
      const orbG = ctx.createRadialGradient(fx - 4, orbY - 4, 2, fx, orbY, 16);
      orbG.addColorStop(0, '#ffffff');
      orbG.addColorStop(0.55, '#bae6ff');
      orbG.addColorStop(1, '#6ba6e3');
      ctx.fillStyle = orbG;
      ctx.beginPath();
      ctx.arc(fx, orbY, 15, 0, Math.PI * 2);
      ctx.fill();
      drawSparkle(ctx, fx, orbY - 22, 8, '#ffffff');

      // Silky Celestial Ribbon Tied Beneath Finial
      ctx.strokeStyle = 'rgba(180, 224, 255, 0.85)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(fx, fy + 40);
      ctx.bezierCurveTo(fx + 35 + sway, fy + 90, fx - 12 + sway * 1.3, fy + 165, fx + 24 + sway * 1.5, fy + 225);
      ctx.stroke();
    } else if (id === 'gold_fan') {
      // 3. 鎏金牡丹玉骨折扇 (Held gracefully near chest/right hand!)
      ctx.save();
      ctx.translate(HAND_X - 4, HAND_Y + 4);
      ctx.rotate(-0.42 + Math.sin(time * 1.7) * 0.03);
      const R = 112;
      const spread = 1.95;
      const startA = -Math.PI / 2 - spread / 2;
      const endA = -Math.PI / 2 + spread / 2;

      // Painted Silk Fan Leaf
      const fanG = ctx.createRadialGradient(0, 0, 24, 0, 0, R);
      fanG.addColorStop(0, '#fff4dc');
      fanG.addColorStop(0.5, '#f8dca2');
      fanG.addColorStop(0.85, '#df9c6a');
      fanG.addColorStop(1, '#b8504c');
      ctx.fillStyle = fanG;
      ctx.beginPath();
      ctx.arc(0, 0, R, startA, endA);
      ctx.arc(0, 0, 44, endA, startA, true);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#f5d684';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Painted Crimson Peony Blossom on Fan
      ctx.fillStyle = 'rgba(208, 52, 68, 0.72)';
      ctx.beginPath();
      ctx.arc(-18, -74, 15, 0, Math.PI * 2);
      ctx.arc(-4, -82, 13, 0, Math.PI * 2);
      ctx.arc(10, -72, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe9a8';
      ctx.beginPath();
      ctx.arc(-4, -76, 5, 0, Math.PI * 2);
      ctx.fill();

      // Carved Ivory & Gold Fan Ribs
      ctx.strokeStyle = '#f2e4c8';
      ctx.lineWidth = 2;
      for (let i = 0; i <= 10; i++) {
        const a = startA + (i / 10) * spread;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R);
        ctx.stroke();
      }
      // Gold Rivet & Hanging Tassel
      ctx.fillStyle = '#e8bd62';
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d43a44';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.lineTo(sway * 0.8, 72);
      ctx.stroke();
      ctx.restore();
    } else if (id === 'plum_umbrella') {
      // 4. 江南绘梅油纸伞 (Held gracefully behind shoulder & hand!)
      const ux = HAND_X + 26;
      const uy = 305;
      // Bamboo Handle Shaft through hand
      ctx.strokeStyle = '#754e35';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(HAND_X - 18, 705);
      ctx.lineTo(ux, uy);
      ctx.stroke();

      // Painted Translucent Jiangnan Oil-Paper Canopy
      ctx.save();
      ctx.translate(ux, uy);
      ctx.rotate(0.24);
      const canG = ctx.createRadialGradient(0, -18, 12, 0, 20, 175);
      canG.addColorStop(0, '#fffbf4');
      canG.addColorStop(0.55, '#e8f2ee');
      canG.addColorStop(0.88, '#9ec4be');
      canG.addColorStop(1, '#5d8e8c');
      ctx.fillStyle = canG;
      ctx.strokeStyle = '#5c3c2a';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-165, 32);
      ctx.quadraticCurveTo(0, -108, 165, 32);
      ctx.quadraticCurveTo(0, 8, -165, 32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Umbrella ribs
      ctx.strokeStyle = 'rgba(116, 78, 52, 0.36)';
      ctx.lineWidth = 1.4;
      for (let i = -4; i <= 4; i++) {
        ctx.beginPath();
        ctx.moveTo(0, -38);
        ctx.lineTo(i * 38, 22);
        ctx.stroke();
      }
      // Ink Plum Blossom Accents on Canopy
      ctx.fillStyle = 'rgba(218, 68, 86, 0.82)';
      for (const [px, py] of [[-62, 2], [-42, -16], [48, -10], [72, 6], [18, -22]]) {
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (id === 'star_scepter') {
      // 5. 星辰星盘水晶权杖 (Modern Luxury Celestial Astrolabe Crystal Scepter!)
      const shaftG = ctx.createLinearGradient(HAND_X - 8, 300, HAND_X + 20, 1140);
      shaftG.addColorStop(0, '#fff2c4');
      shaftG.addColorStop(0.45, '#d6a856');
      shaftG.addColorStop(1, '#8c6122');
      ctx.strokeStyle = shaftG;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(HAND_X + 22, 1145);
      ctx.lineTo(HAND_X - 8, 375);
      ctx.stroke();

      // Finial Astrolabe Rings + Glowing Star Crystal
      const fx = HAND_X - 10;
      const fy = 330;
      const aura = ctx.createRadialGradient(fx, fy, 6, fx, fy, 74);
      aura.addColorStop(0, `rgba(182, 218, 255, ${0.82 * pulse})`);
      aura.addColorStop(0.5, `rgba(130, 134, 245, ${0.32 * pulse})`);
      aura.addColorStop(1, 'rgba(130, 134, 245, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(fx, fy, 74, 0, Math.PI * 2);
      ctx.fill();

      // Orbiting Tilted Champagne-Gold Rings
      ctx.save();
      ctx.translate(fx, fy);
      ctx.strokeStyle = '#fae09b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 0, 44, 18, time * 0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, 44, 18, -time * 0.35 + 1.1, 0, Math.PI * 2);
      ctx.stroke();
      // Outer Crescent Frame
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0.2 * Math.PI, 1.55 * Math.PI);
      ctx.stroke();
      ctx.restore();

      // Center Faceted Star Sapphire Crystal
      drawFacetedGem(ctx, fx, fy, 16, 22, '#e4f4ff', '#3a5ed6');
      drawSparkle(ctx, fx, fy - 34, 10, '#fff7d6');
      drawSparkle(ctx, fx + 34, fy + 10, 6, '#c7e3ff');

      // Dangling Pearl Chains
      for (const s of [-1, 1]) {
        drawPearl(ctx, fx + s * 22, fy + 44, 3.6);
        drawPearl(ctx, fx + s * 16, fy + 58, 3.0);
      }
    } else if (id === 'rosegold_cane') {
      // 6. 玫瑰金钻石名媛手杖
      const shaftG = ctx.createLinearGradient(HAND_X - 8, 420, HAND_X + 20, 1190);
      shaftG.addColorStop(0, '#ffe4d9');
      shaftG.addColorStop(0.45, '#e0a294');
      shaftG.addColorStop(1, '#8c534a');
      ctx.strokeStyle = shaftG;
      ctx.lineWidth = 7.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(HAND_X + 24, 1185);
      ctx.lineTo(HAND_X - 6, 475);
      ctx.stroke();

      // Sunburst Diamond Crown Handle right above hand
      const fx = HAND_X - 8;
      const fy = 452;
      ctx.strokeStyle = '#f8d2c6';
      ctx.lineWidth = 2.4;
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI * 2) / 12 + time * 0.2;
        ctx.beginPath();
        ctx.moveTo(fx + Math.cos(a) * 14, fy + Math.sin(a) * 14);
        ctx.lineTo(fx + Math.cos(a) * (i % 2 === 0 ? 32 : 23), fy + Math.sin(a) * (i % 2 === 0 ? 32 : 23));
        ctx.stroke();
      }
      drawFacetedGem(ctx, fx, fy, 15, 18, '#ffffff', '#e6a5b8');
      drawSparkle(ctx, fx - 14, fy - 18, 7.5, '#fff6e4');
    } else if (id === 'amethyst_wand') {
      // 7. 紫晶蔷薇魔法长杖
      const shaftG = ctx.createLinearGradient(HAND_X - 8, 320, HAND_X + 18, 1130);
      shaftG.addColorStop(0, '#f2e8ff');
      shaftG.addColorStop(0.5, '#a88cd9');
      shaftG.addColorStop(1, '#583d8a');
      ctx.strokeStyle = shaftG;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(HAND_X + 18, 1130);
      ctx.lineTo(HAND_X - 8, 365);
      ctx.stroke();

      // Crystal Rose & Winged Amethyst Finial
      const fx = HAND_X - 10;
      const fy = 338;
      const aura = ctx.createRadialGradient(fx, fy, 6, fx, fy, 68);
      aura.addColorStop(0, `rgba(235, 196, 255, ${0.8 * pulse})`);
      aura.addColorStop(1, 'rgba(180, 120, 255, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(fx, fy, 68, 0, Math.PI * 2);
      ctx.fill();

      // Silver Fairy Wings flanking rose
      ctx.fillStyle = 'rgba(244, 232, 255, 0.85)';
      ctx.strokeStyle = '#c4a6f2';
      ctx.lineWidth = 1.6;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.bezierCurveTo(fx + s * 28, fy - 42, fx + s * 62, fy - 24, fx + s * 46, fy + 8);
        ctx.quadraticCurveTo(fx + s * 24, fy + 12, fx, fy + 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Blooming Crystal Rose Center
      drawFacetedGem(ctx, fx, fy, 15, 18, '#ffd4f4', '#8643c9');
      drawSparkle(ctx, fx, fy - 26, 8, '#ffe9fa');
    } else if (id === 'lace_parasol') {
      // 8. 纯白珍珠蕾丝洋伞
      const ux = HAND_X + 24;
      const uy = 315;
      ctx.strokeStyle = '#f2d9b8';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(HAND_X - 18, 700);
      ctx.lineTo(ux, uy);
      ctx.stroke();

      ctx.save();
      ctx.translate(ux, uy);
      ctx.rotate(0.22);
      const pG = ctx.createRadialGradient(0, -24, 10, 0, 14, 165);
      pG.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      pG.addColorStop(0.65, 'rgba(255, 240, 246, 0.88)');
      pG.addColorStop(1, 'rgba(244, 212, 224, 0.82)');
      ctx.fillStyle = pG;
      ctx.strokeStyle = '#e5be96';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-155, 28);
      ctx.quadraticCurveTo(0, -102, 155, 28);
      // Scalloped lace bottom edge
      for (let i = 6; i >= -6; i--) {
        ctx.quadraticCurveTo(i * 25 + 12, 42, i * 25, 26);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Hanging pearls along lace edge
      for (let i = -5; i <= 5; i += 2) {
        drawPearl(ctx, i * 26, 36, 3.2);
      }
      ctx.restore();
    }

    ctx.restore();
  }

  return { drawHeadpiece, drawScepter, drawSparkle, drawPearl, drawFacetedGem };
})();
