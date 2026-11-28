/* ==========================================================================
   双时华裳 · High-DPI Live Canvas Engine, Particle FX, Radar & Poster Studio
   ========================================================================== */

window.ATELIER_ENGINE = (() => {
  const W = 900;
  const H = 1320;

  let canvas = null;
  let ctx = null;
  let stateRef = null;

  // Smooth Camera Zoom States
  const CAM_TARGETS = {
    full: { scale: 1.0, tx: 0, ty: 0 },
    face: { scale: 2.25, tx: -415 * 2.25 + W * 0.5, ty: -292 * 2.25 + H * 0.44 },
    pet: { scale: 1.80, tx: -700 * 1.80 + W * 0.5, ty: -1060 * 1.80 + H * 0.50 },
  };
  let camMode = 'full';
  let camCur = { scale: 1.0, tx: 0, ty: 0 };

  // Live Animation Timers
  let startTime = performance.now();
  let blinkPhase = 0;
  let nextBlinkAt = 2.8;
  let petHopVel = 0;
  let petHopY = 0;

  // Particles: ambient weather + scepter sparks + burst sparkles on equip
  const weatherParticles = [];
  const burstParticles = [];
  const scepterParticles = [];

  function initParticles() {
    weatherParticles.length = 0;
    for (let i = 0; i < 42; i++) {
      weatherParticles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.6,
        vy: 0.4 + Math.random() * 1.1,
        r: 2 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.04,
        phase: Math.random() * Math.PI * 2,
      });
    }
    scepterParticles.length = 0;
    for (let i = 0; i < 18; i++) {
      scepterParticles.push({
        angle: Math.random() * Math.PI * 2,
        dist: 12 + Math.random() * 54,
        yOff: (Math.random() - 0.5) * 80,
        speed: 0.6 + Math.random() * 1.4,
        size: 1.8 + Math.random() * 3.6,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function triggerSparkleBurst(cx = 415, cy = 540, color = '#ffe8a8', count = 26) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 2.2 + Math.random() * 6.5;
      burstParticles.push({
        x: cx + (Math.random() - 0.5) * 70,
        y: cy + (Math.random() - 0.5) * 140,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        life: 1.0,
        decay: 0.018 + Math.random() * 0.016,
        size: 3 + Math.random() * 6,
        color: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? color : '#ffb8d2',
      });
    }
  }

  function triggerPetHop() {
    petHopVel = 13.5;
    triggerSparkleBurst(window.ART_PETS.PET_CX, window.ART_PETS.PET_BASE_Y - 190, '#ffb4cc', 18);
  }

  function setCamera(mode) {
    if (CAM_TARGETS[mode]) camMode = mode;
  }

  function drawScepterParticles(targetCtx, scepterObj, time) {
    if (!scepterObj || scepterObj.id === 'none' || scepterObj.fx === 'none') return;
    const fx = scepterObj.fx;
    const ox = fx === 'goldleaf' ? 520 : 540;
    const oy = fx === 'goldleaf' ? 550 : fx === 'champagne' ? 452 : 355;

    targetCtx.save();
    scepterParticles.forEach((p) => {
      const a = p.angle + time * p.speed;
      const px = ox + Math.cos(a) * p.dist;
      const py = oy + Math.sin(a) * (p.dist * 0.55) + Math.sin(time * 1.8 + p.phase) * 24;
      const alpha = 0.35 + 0.55 * Math.abs(Math.sin(time * 2.4 + p.phase));
      targetCtx.globalAlpha = alpha;

      if (fx === 'fireflies') {
        targetCtx.fillStyle = '#ffe28a';
        targetCtx.shadowColor = '#ffaa38';
        targetCtx.shadowBlur = 10;
        targetCtx.beginPath();
        targetCtx.arc(px + 50, py + 55, p.size, 0, Math.PI * 2);
        targetCtx.fill();
      } else if (fx === 'petals' || fx === 'lilac') {
        targetCtx.fillStyle = fx === 'lilac' ? '#e5b8ff' : '#ff9eb5';
        targetCtx.beginPath();
        targetCtx.ellipse(px, py, p.size * 1.6, p.size * 0.9, a, 0, Math.PI * 2);
        targetCtx.fill();
      } else if (fx === 'celestial') {
        targetCtx.fillStyle = '#c8ecff';
        targetCtx.shadowColor = '#84c9ff';
        targetCtx.shadowBlur = 8;
        targetCtx.beginPath();
        targetCtx.arc(px - 15, py, p.size, 0, Math.PI * 2);
        targetCtx.fill();
      } else {
        window.ART_ACCESSORIES.drawSparkle(
          targetCtx,
          px - 10,
          py,
          p.size * 1.4,
          fx === 'stardust' ? '#d4ecff' : '#fff0b8'
        );
      }
    });
    targetCtx.restore();
  }

  function drawWeather(targetCtx, fxMode, time, advance = true) {
    if (!fxMode || fxMode === 'none') return;
    targetCtx.save();
    weatherParticles.forEach((p) => {
      if (advance) {
        if (fxMode === 'fireflies') {
          p.y -= p.vy * 0.65;
          p.x += Math.sin(time * 1.6 + p.phase) * 0.7;
          if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; }
        } else {
          p.y += p.vy * (fxMode === 'snow' ? 0.9 : 1.15);
          p.x += p.vx + Math.sin(time * 1.2 + p.phase) * 0.65;
          p.rot += p.vrot;
          if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
          if (p.x < -20) p.x = W + 20;
          if (p.x > W + 20) p.x = -20;
        }
      }

      if (fxMode === 'sakura') {
        targetCtx.save();
        targetCtx.translate(p.x, p.y);
        targetCtx.rotate(p.rot);
        targetCtx.fillStyle = 'rgba(255, 192, 212, 0.78)';
        targetCtx.beginPath();
        targetCtx.ellipse(0, 0, p.r * 1.35, p.r * 0.72, 0, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.restore();
      } else if (fxMode === 'snow') {
        const g = targetCtx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, p.r);
        g.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        g.addColorStop(1, 'rgba(220, 240, 255, 0)');
        targetCtx.fillStyle = g;
        targetCtx.beginPath();
        targetCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        targetCtx.fill();
      } else if (fxMode === 'fireflies') {
        const glow = 0.4 + 0.6 * Math.abs(Math.sin(time * 2.2 + p.phase));
        const g = targetCtx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r * 2.4);
        g.addColorStop(0, `rgba(255, 244, 188, ${glow})`);
        g.addColorStop(0.5, `rgba(255, 180, 76, ${glow * 0.5})`);
        g.addColorStop(1, 'rgba(255, 160, 60, 0)');
        targetCtx.fillStyle = g;
        targetCtx.beginPath();
        targetCtx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
        targetCtx.fill();
      } else {
        // stardust or gold
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(time * 2.6 + p.phase));
        targetCtx.globalAlpha = tw;
        window.ART_ACCESSORIES.drawSparkle(
          targetCtx,
          p.x,
          p.y,
          p.r * 1.15,
          fxMode === 'gold' ? '#ffe7a6' : '#e6f0ff'
        );
      }
    });
    targetCtx.restore();
  }

  function renderFullComposition(targetCtx, state, time, advanceFX = true) {
    const MAP = window.GAME_DATA.MAP;
    const sceneObj = MAP.scenes[state.scene] || window.GAME_DATA.SCENES[0];
    const hairDyeObj = MAP.hairDyes[state.hairDye] || window.GAME_DATA.HAIR_DYES[0];
    const outfitDyeObj = MAP.outfitDyes[state.outfitDye] || window.GAME_DATA.OUTFIT_DYES[0];
    const scepterObj = MAP.scepters[state.scepter];

    // 1. Lush Painted Scene Backdrop
    window.ART_SCENES.drawScene(targetCtx, sceneObj, W, H, time);

    // Subtle Dreamy Backlit Aura behind Character & Pet
    const charAura = targetCtx.createRadialGradient(435, 580, 40, 435, 580, 380);
    charAura.addColorStop(0, 'rgba(255, 246, 226, 0.18)');
    charAura.addColorStop(1, 'rgba(255, 246, 226, 0)');
    targetCtx.fillStyle = charAura;
    targetCtx.fillRect(0, 0, W, H);

    // Subtle Character Breathing Motion
    const breathY = Math.sin(time * 1.75) * 2.8;

    targetCtx.save();
    targetCtx.translate(0, breathY);

    // 2. Back Hair Layer
    window.ART_CHARACTER.drawBackHair(targetCtx, state.hair, hairDyeObj, time);

    const hasScepter = Boolean(state.scepter && state.scepter !== 'none');

    // 3. Base Character Body
    window.ART_CHARACTER.drawBaseBody(targetCtx, hasScepter);

    // 4. Couture Outfit Layer (with Dye Colorway!)
    window.ART_OUTFITS.drawOutfit(targetCtx, state.outfit, outfitDyeObj, time);

    // 4b. Delicate Left Orchid Hand emerges cleanly from every sleeve cuff!
    window.ART_CHARACTER.drawLeftOrchidHand(targetCtx);

    // 5. Face + 4-Layer Makeup + Live Blinking (with gentle organic head tilt)
    window.ART_CHARACTER.drawFaceAndMakeup(targetCtx, state, blinkPhase, time);

    // 6. Front Hair Layer
    window.ART_CHARACTER.drawFrontHair(targetCtx, state.hair, hairDyeObj, time);

    // 7. Luxury Headpiece Layer (synchronized with subtle head micro-sway!)
    window.ART_CHARACTER.withHeadTransform(targetCtx, time, () => {
      window.ART_ACCESSORIES.drawHeadpiece(targetCtx, state.headpiece, time);
    });

    // 8. Signature Scepter / Handheld Layer + Sculpted Right Hand (Clasping OR Open Orchid!)
    window.ART_ACCESSORIES.drawScepter(targetCtx, state.scepter, time);
    window.ART_CHARACTER.drawRightHandOverlay(targetCtx, hasScepter);

    // 9. Bespoke Scepter Magical Particles
    drawScepterParticles(targetCtx, scepterObj, time);

    targetCtx.restore();

    // 10. Companion Pet + 4-Slot Pet Dress-Up Layer
    window.ART_PETS.drawPetAndAccessories(targetCtx, state, time, petHopY);

    // 11. Foreground Atmospheric Weather Particles
    drawWeather(targetCtx, state.fx, time, advanceFX);

    // 12. Burst Sparkles (when changing items / petting)
    if (advanceFX && burstParticles.length > 0) {
      targetCtx.save();
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const bp = burstParticles[i];
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.vy += 0.08;
        bp.life -= bp.decay;
        if (bp.life <= 0) {
          burstParticles.splice(i, 1);
          continue;
        }
        targetCtx.globalAlpha = bp.life;
        window.ART_ACCESSORIES.drawSparkle(targetCtx, bp.x, bp.y, bp.size, bp.color);
      }
      targetCtx.restore();
    }
  }

  function frameLoop(now) {
    const time = (now - startTime) / 1000;

    // Periodic Natural Eyelid Blinking
    if (time >= nextBlinkAt) {
      const dt = time - nextBlinkAt;
      if (dt < 0.09) blinkPhase = dt / 0.09;
      else if (dt < 0.21) blinkPhase = Math.max(0, 1 - (dt - 0.09) / 0.12);
      else {
        blinkPhase = 0;
        nextBlinkAt = time + 2.6 + Math.random() * 3.2;
      }
    }

    // Pet Hop Physics
    if (petHopY > 0 || petHopVel !== 0) {
      petHopY += petHopVel;
      petHopVel -= 0.95;
      if (petHopY <= 0) {
        petHopY = 0;
        petHopVel = 0;
      }
    }

    // Smooth Camera Ease
    const target = CAM_TARGETS[camMode] || CAM_TARGETS.full;
    camCur.scale += (target.scale - camCur.scale) * 0.11;
    camCur.tx += (target.tx - camCur.tx) * 0.11;
    camCur.ty += (target.ty - camCur.ty) * 0.11;

    if (ctx && stateRef) {
      ctx.save();
      ctx.clearRect(0, 0, W, H);
      ctx.translate(camCur.tx, camCur.ty);
      ctx.scale(camCur.scale, camCur.scale);
      renderFullComposition(ctx, stateRef, time, true);
      ctx.restore();
    }

    requestAnimationFrame(frameLoop);
  }

  function init(stageCanvas, state, onPetClick) {
    canvas = stageCanvas;
    ctx = canvas.getContext('2d');
    stateRef = state;
    initParticles();

    // Stage click handler for petting the pet directly on canvas!
    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const rawX = ((e.clientX - rect.left) / rect.width) * W;
      const rawY = ((e.clientY - rect.top) / rect.height) * H;
      const worldX = (rawX - camCur.tx) / camCur.scale;
      const worldY = (rawY - camCur.ty) / camCur.scale;
      if (window.ART_PETS.hitTestPet(worldX, worldY)) {
        triggerPetHop();
        if (onPetClick) onPetClick();
      } else {
        triggerSparkleBurst(worldX, worldY, '#ffe9b8', 10);
      }
    });

    requestAnimationFrame(frameLoop);
  }

  // ==================== 5-AXIS RADAR CHART ====================
  function drawRadarChart(radarCanvas, dimensions) {
    const rCtx = radarCanvas.getContext('2d');
    const rw = radarCanvas.width;
    const rh = radarCanvas.height;
    const cx = rw * 0.5;
    const cy = rh * 0.52;
    const maxR = Math.min(rw, rh) * 0.34;
    const n = dimensions.length;

    rCtx.clearRect(0, 0, rw, rh);

    // Concentric pentagons
    for (let ring = 1; ring <= 4; ring++) {
      const rr = (maxR * ring) / 4;
      rCtx.beginPath();
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / n;
        const x = cx + Math.cos(a) * rr;
        const y = cy + Math.sin(a) * rr;
        if (i === 0) rCtx.moveTo(x, y);
        else rCtx.lineTo(x, y);
      }
      rCtx.closePath();
      rCtx.strokeStyle = ring === 4 ? 'rgba(235, 198, 130, 0.45)' : 'rgba(255, 255, 255, 0.12)';
      rCtx.lineWidth = 1;
      rCtx.stroke();
    }

    // Spokes & Labels
    rCtx.font = '600 11.5px "PingFang SC", sans-serif';
    rCtx.textAlign = 'center';
    rCtx.textBaseline = 'middle';
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / n;
      const x = cx + Math.cos(a) * maxR;
      const y = cy + Math.sin(a) * maxR;
      rCtx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      rCtx.beginPath();
      rCtx.moveTo(cx, cy);
      rCtx.lineTo(x, y);
      rCtx.stroke();

      const lx = cx + Math.cos(a) * (maxR + 24);
      const ly = cy + Math.sin(a) * (maxR + 18);
      rCtx.fillStyle = '#f4dfb4';
      rCtx.fillText(dimensions[i].label, lx, ly);
    }

    // Data Polygon
    rCtx.beginPath();
    dimensions.forEach((d, i) => {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / n;
      const rr = (Math.max(15, d.value) / 100) * maxR;
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a) * rr;
      if (i === 0) rCtx.moveTo(x, y);
      else rCtx.lineTo(x, y);
    });
    rCtx.closePath();
    const fillG = rCtx.createRadialGradient(cx, cy, 6, cx, cy, maxR);
    fillG.addColorStop(0, 'rgba(250, 224, 152, 0.52)');
    fillG.addColorStop(1, 'rgba(234, 146, 178, 0.34)');
    rCtx.fillStyle = fillG;
    rCtx.fill();
    rCtx.strokeStyle = '#f8e0a2';
    rCtx.lineWidth = 2.2;
    rCtx.stroke();
  }

  // ==================== HIGH-RES POSTER STUDIO RENDERER ====================
  function renderPoster(posterCanvas, state, opts) {
    const pCtx = posterCanvas.getContext('2d');
    const time = (performance.now() - startTime) / 1000;
    const { template = 'magazine', title = '双时华裳 · 绝代风华', subtitle = '云想衣裳花想容', filter = 'none' } = opts;

    pCtx.save();
    pCtx.clearRect(0, 0, W, H);

    // Apply Optional Photographic Filter
    if (filter === 'warm') pCtx.filter = 'sepia(0.16) saturate(1.16) contrast(1.04)';
    else if (filter === 'dream') pCtx.filter = 'brightness(1.06) saturate(1.12) contrast(0.95)';
    else if (filter === 'ink') pCtx.filter = 'hue-rotate(12deg) saturate(0.76) contrast(1.08)';
    else pCtx.filter = 'none';

    renderFullComposition(pCtx, state, time, false);
    pCtx.filter = 'none';

    if (template === 'magazine') {
      // Modern Haute Couture Magazine Cover (VOGUE / ATELIER Style)
      const topGrad = pCtx.createLinearGradient(0, 0, 0, 280);
      topGrad.addColorStop(0, 'rgba(14, 10, 24, 0.72)');
      topGrad.addColorStop(1, 'rgba(14, 10, 24, 0)');
      pCtx.fillStyle = topGrad;
      pCtx.fillRect(0, 0, W, 280);

      const botGrad = pCtx.createLinearGradient(0, H - 300, 0, H);
      botGrad.addColorStop(0, 'rgba(14, 10, 24, 0)');
      botGrad.addColorStop(1, 'rgba(14, 10, 24, 0.85)');
      pCtx.fillStyle = botGrad;
      pCtx.fillRect(0, H - 300, W, 300);

      // Gilded Outer Cover Frame
      pCtx.strokeStyle = 'rgba(246, 222, 166, 0.72)';
      pCtx.lineWidth = 3;
      pCtx.strokeRect(26, 26, W - 52, H - 52);

      // Masthead Typography (Positioned cleanly above tall crowns!)
      pCtx.fillStyle = '#fff5db';
      pCtx.font = '700 96px Georgia, "Times New Roman", serif';
      pCtx.textAlign = 'center';
      pCtx.fillText('ATELIER', W * 0.5, 114);

      pCtx.fillStyle = '#efd090';
      pCtx.font = '600 16px "PingFang SC", sans-serif';
      pCtx.fillText('DUAL-ERA COUTURE  ·  COLLECTION EDITION  ·  NO. 01', W * 0.5, 146);

      // Cover Headline Bottom Left
      pCtx.textAlign = 'left';
      pCtx.fillStyle = '#fff7e6';
      pCtx.font = '700 44px "Songti SC", "Noto Serif SC", serif';
      pCtx.fillText(title, 58, H - 122);

      pCtx.fillStyle = '#ebd09a';
      pCtx.font = '400 22px "PingFang SC", sans-serif';
      pCtx.fillText(subtitle, 58, H - 76);

      // Editorial Tag Bottom Right
      const outfitName = window.GAME_DATA.MAP.outfits[state.outfit]?.name || '';
      const petName = window.GAME_DATA.MAP.pets[state.pet]?.name || '';
      pCtx.textAlign = 'right';
      pCtx.fillStyle = 'rgba(255,245,225,0.85)';
      pCtx.font = '500 17px "PingFang SC", sans-serif';
      pCtx.fillText(outfitName, W - 58, H - 102);
      pCtx.fillStyle = '#f2b8c8';
      pCtx.fillText(`✦ ${petName}`, W - 58, H - 72);
    } else if (template === 'scroll') {
      // Ancient Chinese Vertical Painting Scroll (宋瓷宣纸立轴 + 竖排题字 + 朱砂印章!)
      pCtx.strokeStyle = '#f3ebd8';
      pCtx.lineWidth = 52;
      pCtx.strokeRect(26, 26, W - 52, H - 52);
      pCtx.strokeStyle = '#c9a156';
      pCtx.lineWidth = 3;
      pCtx.strokeRect(52, 52, W - 104, H - 104);
      pCtx.strokeStyle = 'rgba(182, 138, 66, 0.5)';
      pCtx.lineWidth = 1.5;
      pCtx.strokeRect(62, 62, W - 124, H - 124);

      const titleChars = Array.from(title.replace(/\s+/g, '')).slice(0, 9);
      const hasAsciiSub = /^[A-Za-z0-9\s&·.,-]+$/.test(subtitle);
      const scrollSub = hasAsciiSub ? '云想衣裳花想容·灵宠相伴赴华宴' : subtitle;
      const subChars = Array.from(scrollSub.replace(/\s+/g, '')).slice(0, 14);
      const cartH = Math.max(460, 110 + Math.max(titleChars.length * 40 + 78, subChars.length * 28 + 30));

      // Translucent Ink-Wash Calligraphy Cartouche on Upper Left
      const cartG = pCtx.createLinearGradient(76, 78, 214, 78 + cartH);
      cartG.addColorStop(0, 'rgba(248, 241, 224, 0.88)');
      cartG.addColorStop(0.85, 'rgba(248, 241, 224, 0.52)');
      cartG.addColorStop(1, 'rgba(248, 241, 224, 0.06)');
      pCtx.fillStyle = cartG;
      pCtx.beginPath();
      pCtx.roundRect(76, 78, 136, cartH, 12);
      pCtx.fill();

      // Vertical Calligraphy Title
      pCtx.fillStyle = '#2c201e';
      pCtx.font = '700 32px "Songti SC", "STSong", serif';
      pCtx.textAlign = 'center';
      titleChars.forEach((ch, idx) => {
        pCtx.fillText(ch, 166, 126 + idx * 38);
      });

      // Vertical Poetic Subtitle
      pCtx.fillStyle = '#5c463e';
      pCtx.font = '500 19px "Songti SC", "STSong", serif';
      subChars.forEach((ch, idx) => {
        pCtx.fillText(ch, 114, 138 + idx * 27);
      });

      // Iconic Cinnabar Red Carved Seal positioned cleanly BELOW the last title char!
      const sx = 145;
      const sy = 126 + titleChars.length * 38 + 14;
      pCtx.fillStyle = '#b9292f';
      pCtx.beginPath();
      pCtx.roundRect(sx, sy, 42, 42, 4);
      pCtx.fill();
      pCtx.strokeStyle = '#f8ebd6';
      pCtx.lineWidth = 2;
      pCtx.strokeRect(sx + 4, sy + 4, 34, 34);
      pCtx.fillStyle = '#fff3e2';
      pCtx.font = '700 14px "Songti SC", serif';
      pCtx.fillText('华裳', sx + 21, sy + 18);
      pCtx.fillText('之印', sx + 21, sy + 35);
    } else {
      // Clean Collector Frame
      pCtx.strokeStyle = 'rgba(246, 224, 174, 0.55)';
      pCtx.lineWidth = 2;
      pCtx.strokeRect(24, 24, W - 48, H - 48);
    }

    pCtx.restore();
  }

  return {
    init,
    setCamera,
    triggerSparkleBurst,
    triggerPetHop,
    drawRadarChart,
    renderPoster,
  };
})();
