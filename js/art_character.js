/* ==========================================================================
   双时华裳 · High-Craft Anime-Couture Character Anatomy & Asymmetric Pose
   Slim Graceful Arms, Sculpted Orchid Hands (Both Open & Clasping States),
   Natural Neck-Shoulder Proportions, Silky Layered Hair & Jewel Makeup.
   ========================================================================== */

window.ART_CHARACTER = (() => {
  const CX = 415;

  // True Asymmetric Couture Stance:
  // - Left arm glides slimly & softly alongside waist/skirt with delicate downward orchid hand
  // - Right arm bends gracefully with poised wrist at (504, 598) to clasp scepter or rest gracefully
  const LANDMARKS = {
    cx: CX,
    headY: 288,
    eyeY: 293,
    leftEyeX: CX - 20.5,
    rightEyeX: CX + 20.5,
    mouthY: 327,
    foreheadY: 261,
    crownY: 214,
    neckPivotY: 372,
    // Natural soft sloped shoulders
    lShoulder: { x: 356, y: 410 },
    rShoulder: { x: 474, y: 407 },
    waistCenter: { x: 413, y: 564 },
    hipCenter: { x: 418, y: 668 },
    // Slim softly flowing Left Arm (NO outward bow!)
    lElbow: { x: 332, y: 534 },
    lWrist: { x: 325, y: 644 },
    // Gracefully poised Right Arm
    rElbow: { x: 506, y: 522 },
    rWrist: { x: 506, y: 598 },
    handX: 504,
    handY: 608,
    // Graceful contrapposto legs
    lAnkle: { x: 386, y: 1168 },
    rAnkle: { x: 438, y: 1168 },
    footY: 1228,
  };

  function makeSkinGrad(ctx, x1, y1, x2, y2) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    g.addColorStop(0, '#fff9f5');
    g.addColorStop(0.45, '#fde8dd');
    g.addColorStop(0.84, '#f2ccbd');
    g.addColorStop(1, '#e3b5a6');
    return g;
  }

  function getHeadAngle(time) {
    return -0.022 + Math.sin(time * 1.15) * 0.010;
  }

  function withHeadTransform(ctx, time, fn) {
    ctx.save();
    ctx.translate(CX, LANDMARKS.neckPivotY);
    ctx.rotate(getHeadAngle(time));
    ctx.translate(-CX, -LANDMARKS.neckPivotY);
    fn();
    ctx.restore();
  }

  function drawSkinBlush(ctx, x, y, rx, ry, alpha = 0.22) {
    const g = ctx.createRadialGradient(x, y, 1, x, y, Math.max(rx, ry));
    g.addColorStop(0, `rgba(236, 146, 146, ${alpha})`);
    g.addColorStop(1, 'rgba(236, 146, 146, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Unified Graceful Orchid Hand Renderer (works for Left Hand AND Open Right Hand!)
  function drawOrchidHand(ctx, wx, wy, mirror = 1) {
    const ink = 'rgba(134, 80, 78, 0.42)';
    ctx.save();
    ctx.translate(wx, wy);
    ctx.scale(mirror, 1);

    ctx.fillStyle = makeSkinGrad(ctx, -8, -2, 18, 30);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.05;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Slender graceful palm tapering smoothly from dainty wrist
    ctx.beginPath();
    ctx.moveTo(-5.5, -2);
    ctx.quadraticCurveTo(2, -4, 7.5, 2);
    ctx.bezierCurveTo(12, 11, 13, 21, 9, 27);
    ctx.quadraticCurveTo(2, 30, -3.5, 24);
    ctx.bezierCurveTo(-8.5, 16, -9, 7, -5.5, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 4 Individually Tapered Delicate Fingers (gracefully draped downward-inward!)
    const fingers = [
      { x0: -4.5, y0: 20, cx: -10.5, cy: 33, x1: -7.5, y1: 43, w: 1.85 },
      { x0: -0.5, y0: 23, cx: -2.5, cy: 38, x1: 2.0, y1: 49, w: 2.05 },
      { x0: 4.0, y0: 25, cx: 4.5, cy: 41, x1: 9.5, y1: 52, w: 2.15 },
      { x0: 8.2, y0: 22, cx: 13.5, cy: 33, x1: 16.5, y1: 42, w: 2.0 },
    ];
    fingers.forEach((f) => {
      ctx.strokeStyle = ink;
      ctx.lineWidth = f.w * 2 + 1.2;
      ctx.beginPath();
      ctx.moveTo(f.x0, f.y0);
      ctx.quadraticCurveTo(f.cx, f.cy, f.x1, f.y1);
      ctx.stroke();

      ctx.strokeStyle = '#fce7dc';
      ctx.lineWidth = f.w * 2 - 0.35;
      ctx.beginPath();
      ctx.moveTo(f.x0, f.y0);
      ctx.quadraticCurveTo(f.cx, f.cy, f.x1, f.y1);
      ctx.stroke();

      ctx.fillStyle = '#f8c4d0';
      ctx.beginPath();
      ctx.arc(f.x1, f.y1, 1.15, 0, Math.PI * 2);
      ctx.fill();
    });

    // Soft inward-curving thumb
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.8;
    ctx.beginPath();
    ctx.moveTo(7.5, 6);
    ctx.quadraticCurveTo(15.5, 14, 15.0, 23);
    ctx.stroke();
    ctx.strokeStyle = '#fdece2';
    ctx.lineWidth = 3.3;
    ctx.beginPath();
    ctx.moveTo(7.5, 6);
    ctx.quadraticCurveTo(15.5, 14, 15.0, 23);
    ctx.stroke();

    drawSkinBlush(ctx, 4, 22, 9, 7, 0.20);
    ctx.restore();
  }

  function drawLeftOrchidHand(ctx) {
    drawOrchidHand(ctx, LANDMARKS.lWrist.x, LANDMARKS.lWrist.y, 1);
  }

  // Back Palm behind scepter shaft (only needed when holding a scepter!)
  function drawRightHandBase(ctx) {
    const { handX: hx, handY: hy } = LANDMARKS;
    const ink = 'rgba(134, 80, 78, 0.42)';
    ctx.save();
    ctx.translate(hx, hy);
    ctx.fillStyle = makeSkinGrad(ctx, -11, -12, 12, 16);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(9, -12);
    ctx.bezierCurveTo(12, -2, 10, 10, 2, 15);
    ctx.bezierCurveTo(-7, 17, -12, 8, -10, -2);
    ctx.bezierCurveTo(-7, -10, 2, -14, 9, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner Thumb curving gracefully up behind shaft
    ctx.beginPath();
    ctx.moveTo(-5, -5);
    ctx.quadraticCurveTo(-13, -10, -11, -17);
    ctx.quadraticCurveTo(-7, -19, -4, -11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Right Hand Overlay: Clasping delicate fingers if holding scepter, OR open graceful orchid hand if empty-handed!
  function drawRightHandOverlay(ctx, hasScepter = true) {
    if (!hasScepter) {
      drawOrchidHand(ctx, LANDMARKS.rWrist.x, LANDMARKS.rWrist.y, -1);
      return;
    }
    const { handX: hx, handY: hy } = LANDMARKS;
    const ink = 'rgba(134, 80, 78, 0.44)';
    ctx.save();
    ctx.translate(hx, hy);
    ctx.lineCap = 'round';

    const wrapFingers = [
      { x0: 8, y0: -8, cx: -1, cy: -11, x1: -9.5, y1: -7.5, w: 2.15 },
      { x0: 9, y0: -2, cx: -1, cy: -4, x1: -10.5, y1: -0.5, w: 2.25 },
      { x0: 8, y0: 4.5, cx: 0, cy: 3.5, x1: -9.0, y1: 7.0, w: 2.05 },
      { x0: 6.5, y0: 10, cx: 1, cy: 13.5, x1: -6.5, y1: 16.5, w: 1.75 },
    ];

    wrapFingers.forEach((f) => {
      ctx.strokeStyle = ink;
      ctx.lineWidth = f.w * 2 + 1.2;
      ctx.beginPath();
      ctx.moveTo(f.x0, f.y0);
      ctx.quadraticCurveTo(f.cx, f.cy, f.x1, f.y1);
      ctx.stroke();

      ctx.strokeStyle = '#fde7dc';
      ctx.lineWidth = f.w * 2 - 0.35;
      ctx.beginPath();
      ctx.moveTo(f.x0, f.y0);
      ctx.quadraticCurveTo(f.cx, f.cy, f.x1, f.y1);
      ctx.stroke();

      ctx.fillStyle = '#f8c2ce';
      ctx.beginPath();
      ctx.arc(f.x1, f.y1, 1.15, 0, Math.PI * 2);
      ctx.fill();
    });

    drawSkinBlush(ctx, 2, 1, 9, 8, 0.16);
    ctx.restore();
  }

  function drawBaseBody(ctx, hasScepter = true) {
    ctx.save();
    const outline = 'rgba(134, 80, 78, 0.36)';

    // Soft Ground Contact Shadow
    const footShadow = ctx.createRadialGradient(CX, 1232, 14, CX, 1232, 144);
    footShadow.addColorStop(0, 'rgba(16, 10, 26, 0.44)');
    footShadow.addColorStop(0.6, 'rgba(16, 10, 26, 0.14)');
    footShadow.addColorStop(1, 'rgba(16, 10, 26, 0)');
    ctx.fillStyle = footShadow;
    ctx.beginPath();
    ctx.ellipse(CX, 1232, 144, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // ----- Sculpted Contrapposto Fashion Legs (Natural Calf Swell -> Dainty Ankles!) -----
    // Weight-bearing Right Leg
    ctx.fillStyle = makeSkinGrad(ctx, 415, 665, 470, 1200);
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(416, 672);
    ctx.bezierCurveTo(418, 780, 422, 875, 426, 938);
    ctx.bezierCurveTo(421, 995, 424, 1095, 430, 1168);
    ctx.quadraticCurveTo(427, 1202, 431, 1224);
    ctx.quadraticCurveTo(442, 1232, 452, 1222);
    ctx.quadraticCurveTo(452, 1192, 446, 1166);
    ctx.bezierCurveTo(462, 1068, 464, 990, 453, 932);
    ctx.bezierCurveTo(468, 838, 476, 745, 472, 665);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawSkinBlush(ctx, 439, 936, 14, 17, 0.22);

    // Poised Left Leg
    ctx.fillStyle = makeSkinGrad(ctx, 355, 665, 415, 1205);
    ctx.beginPath();
    ctx.moveTo(358, 666);
    ctx.bezierCurveTo(360, 760, 372, 855, 381, 936);
    ctx.bezierCurveTo(371, 1000, 372, 1095, 378, 1168);
    ctx.quadraticCurveTo(369, 1204, 371, 1228);
    ctx.quadraticCurveTo(382, 1236, 394, 1224);
    ctx.quadraticCurveTo(397, 1195, 394, 1168);
    ctx.bezierCurveTo(411, 1068, 414, 988, 406, 932);
    ctx.bezierCurveTo(418, 835, 422, 745, 418, 672);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawSkinBlush(ctx, 394, 935, 14, 17, 0.24);

    // ----- Slim Softly Flowing Left Arm (Asymmetrical Natural Elegance — NO Bowing!) -----
    const ls = LANDMARKS.lShoulder;
    const le = LANDMARKS.lElbow;
    const lw = LANDMARKS.lWrist;
    ctx.fillStyle = makeSkinGrad(ctx, 314, 408, 366, 650);
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(ls.x + 8, ls.y + 1);
    // Soft slim deltoid gliding smoothly down to gently relaxed elbow
    ctx.bezierCurveTo(ls.x - 13, ls.y + 8, le.x - 11, le.y - 48, le.x - 8, le.y);
    // Slender forearm tapering softly down to dainty wrist
    ctx.bezierCurveTo(le.x - 8, le.y + 42, lw.x - 9, lw.y - 36, lw.x - 5.5, lw.y);
    ctx.lineTo(lw.x + 6.5, lw.y - 1);
    // Inner forearm gently curving up to subtle elbow crease
    ctx.bezierCurveTo(lw.x + 8, lw.y - 38, le.x + 11, le.y + 34, le.x + 11, le.y - 4);
    // Inner upper arm up to underarm
    ctx.bezierCurveTo(le.x + 13, le.y - 44, ls.x + 6, ls.y + 42, ls.x + 12, ls.y + 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawSkinBlush(ctx, le.x + 1, le.y + 2, 9, 8, 0.18);

    // ----- Slim Gracefully Poised Right Arm (Bent softly to hold Scepter / rest cleanly!) -----
    const rs = LANDMARKS.rShoulder;
    const re = LANDMARKS.rElbow;
    const rw = LANDMARKS.rWrist;
    ctx.fillStyle = makeSkinGrad(ctx, 464, 405, 526, 615);
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(rs.x - 8, rs.y + 1);
    ctx.bezierCurveTo(rs.x + 15, rs.y + 8, re.x + 12, re.y - 44, re.x + 9, re.y);
    ctx.bezierCurveTo(re.x + 9, re.y + 32, rw.x + 9, rw.y - 26, rw.x + 5.5, rw.y + 2);
    ctx.lineTo(rw.x - 6.5, rw.y - 2);
    ctx.bezierCurveTo(rw.x - 4, rw.y - 26, re.x - 9, re.y + 22, re.x - 10, re.y - 5);
    ctx.bezierCurveTo(re.x - 12, re.y - 42, rs.x - 5, rs.y + 40, rs.x - 12, rs.y + 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawSkinBlush(ctx, re.x - 1, re.y + 2, 9, 8, 0.16);

    // ----- Natural Swan Neck, Soft Sloped Shoulders & Slender S-Curve Torso -----
    ctx.fillStyle = makeSkinGrad(ctx, CX - 66, 344, CX + 66, 690);
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(CX - 11.5, 344);
    ctx.quadraticCurveTo(CX - 12, 376, CX - 17, 386);
    ctx.bezierCurveTo(CX - 32, 396, CX - 48, 398, ls.x, ls.y);
    ctx.quadraticCurveTo(CX - 60, 442, CX - 52, 474);
    ctx.bezierCurveTo(CX - 46, 514, CX - 45, 542, LANDMARKS.waistCenter.x - 40, LANDMARKS.waistCenter.y);
    ctx.bezierCurveTo(CX - 62, 616, CX - 66, 648, LANDMARKS.hipCenter.x - 64, LANDMARKS.hipCenter.y + 8);
    ctx.quadraticCurveTo(LANDMARKS.hipCenter.x, 704, LANDMARKS.hipCenter.x + 64, LANDMARKS.hipCenter.y + 6);
    ctx.bezierCurveTo(CX + 68, 645, CX + 62, 614, LANDMARKS.waistCenter.x + 41, LANDMARKS.waistCenter.y);
    ctx.bezierCurveTo(CX + 45, 540, CX + 47, 512, CX + 53, 474);
    ctx.quadraticCurveTo(CX + 60, 440, rs.x, rs.y);
    ctx.bezierCurveTo(CX + 48, 396, CX + 32, 394, CX + 17, 386);
    ctx.quadraticCurveTo(CX + 12, 376, CX + 11.5, 344);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Soft Chin Cast Shadow on Neck
    const neckShadow = ctx.createRadialGradient(CX, 354, 2, CX, 362, 20);
    neckShadow.addColorStop(0, 'rgba(182, 112, 110, 0.42)');
    neckShadow.addColorStop(1, 'rgba(182, 112, 110, 0)');
    ctx.fillStyle = neckShadow;
    ctx.beginPath();
    ctx.ellipse(CX, 360, 15, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Delicate Collarbone Blush & Highlight
    drawSkinBlush(ctx, CX - 38, 410, 16, 9, 0.15);
    drawSkinBlush(ctx, CX + 38, 408, 16, 9, 0.14);
    ctx.strokeStyle = 'rgba(176, 110, 108, 0.36)';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(CX - 7, 407);
    ctx.quadraticCurveTo(CX - 25, 400, CX - 44, 406);
    ctx.moveTo(CX + 7, 407);
    ctx.quadraticCurveTo(CX + 25, 399, CX + 44, 404);
    ctx.stroke();

    // Minimal Ivory Silk Slip underneath outfits
    const slip = ctx.createLinearGradient(CX - 46, 448, CX + 46, 725);
    slip.addColorStop(0, '#fffcf9');
    slip.addColorStop(1, '#efdcd4');
    ctx.fillStyle = slip;
    ctx.beginPath();
    ctx.moveTo(CX - 46, 458);
    ctx.quadraticCurveTo(CX, 470, CX + 46, 458);
    ctx.lineTo(LANDMARKS.waistCenter.x + 41, LANDMARKS.waistCenter.y);
    ctx.quadraticCurveTo(CX + 64, 640, CX + 66, 722);
    ctx.quadraticCurveTo(CX, 740, CX - 64, 722);
    ctx.quadraticCurveTo(CX - 62, 640, LANDMARKS.waistCenter.x - 40, LANDMARKS.waistCenter.y);
    ctx.closePath();
    ctx.fill();

    // Only draw clenched back palm when actually holding a scepter!
    if (hasScepter) {
      drawRightHandBase(ctx);
    }

    ctx.restore();
  }

  function drawFaceAndMakeup(ctx, state, blinkAmount, time = 0) {
    const DATA = window.GAME_DATA.MAP;
    const eyeStyle = DATA.eyes[state.makeupEye] || window.GAME_DATA.MAKEUP_EYES[0];
    const blushStyle = DATA.blush[state.makeupBlush] || window.GAME_DATA.MAKEUP_BLUSH[0];
    const lipStyle = DATA.lips[state.makeupLip] || window.GAME_DATA.MAKEUP_LIPS[0];
    const adornStyle = DATA.adorn[state.makeupAdorn] || window.GAME_DATA.MAKEUP_ADORN[0];
    const hairDye = DATA.hairDyes[state.hairDye] || window.GAME_DATA.HAIR_DYES[0];

    withHeadTransform(ctx, time, () => {
      const hy = LANDMARKS.headY;

      for (const s of [-1, 1]) {
        ctx.fillStyle = makeSkinGrad(ctx, CX + s * 40, hy - 4, CX + s * 56, hy + 20);
        ctx.strokeStyle = 'rgba(144, 92, 86, 0.34)';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.ellipse(CX + s * 45, hy + 10, 7.2, 13.5, s * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f2d07e';
        ctx.beginPath();
        ctx.arc(CX + s * 47, hy + 22, 2.0, 0, Math.PI * 2);
        ctx.fill();
        const pearlG = ctx.createRadialGradient(CX + s * 47.5, hy + 28, 0.7, CX + s * 47.5, hy + 29, 4.4);
        pearlG.addColorStop(0, '#ffffff');
        pearlG.addColorStop(0.55, '#faf0e0');
        pearlG.addColorStop(1, '#c59e74');
        ctx.fillStyle = pearlG;
        ctx.beginPath();
        ctx.ellipse(CX + s * 47.5, hy + 29, 3.6, 4.6, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      const faceGrad = ctx.createRadialGradient(CX - 14, hy - 14, 6, CX, hy + 8, 70);
      faceGrad.addColorStop(0, '#fffbf8');
      faceGrad.addColorStop(0.62, '#fdeae0');
      faceGrad.addColorStop(1, '#efc9bc');
      ctx.fillStyle = faceGrad;
      ctx.strokeStyle = 'rgba(142, 88, 86, 0.32)';
      ctx.lineWidth = 1.25;

      ctx.beginPath();
      ctx.moveTo(CX, hy - 61);
      ctx.bezierCurveTo(CX + 43, hy - 61, CX + 48, hy - 18, CX + 43, hy + 17);
      ctx.bezierCurveTo(CX + 38, hy + 42, CX + 14, hy + 60, CX, hy + 63);
      ctx.bezierCurveTo(CX - 14, hy + 60, CX - 38, hy + 42, CX - 43, hy + 17);
      ctx.bezierCurveTo(CX - 48, hy - 18, CX - 43, hy - 61, CX, hy - 61);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const foreShadow = ctx.createLinearGradient(CX, hy - 60, CX, hy - 20);
      foreShadow.addColorStop(0, 'rgba(164, 108, 114, 0.22)');
      foreShadow.addColorStop(1, 'rgba(164, 108, 114, 0)');
      ctx.fillStyle = foreShadow;
      ctx.beginPath();
      ctx.ellipse(CX, hy - 44, 41, 21, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 250, 238, 0.78)';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(CX - 41, hy - 8);
      ctx.quadraticCurveTo(CX - 42, hy + 22, CX - 20, hy + 48);
      ctx.stroke();

      if (blushStyle.styleType !== 'none') {
        for (const s of [-1, 1]) {
          const bx = blushStyle.styleType === 'temple' ? CX + s * 29 : CX + s * 25;
          const by = blushStyle.styleType === 'undereye' ? LANDMARKS.eyeY + 13 : LANDMARKS.eyeY + 18;
          const br = blushStyle.styleType === 'temple' ? 19 : 16.5;
          const bGrad = ctx.createRadialGradient(bx, by, 1, bx, by, br);
          bGrad.addColorStop(0, blushStyle.color);
          bGrad.addColorStop(1, 'rgba(255, 160, 175, 0)');
          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.ellipse(bx, by, br * 1.12, br * 0.66, s * -0.14, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const drawEye = (ex, side) => {
        const ey = LANDMARKS.eyeY;
        ctx.save();

        const shGrad = ctx.createRadialGradient(ex + side * 4, ey - 3, 2, ex + side * 4, ey - 3, 21);
        shGrad.addColorStop(0, eyeStyle.shadow);
        shGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = shGrad;
        ctx.beginPath();
        ctx.ellipse(ex + side * 4, ey - 3, 21, 13, side * -0.15, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = eyeStyle.shimmer;
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.ellipse(ex, ey - 10, 7.2, 2.1, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.strokeStyle = 'rgba(136, 82, 80, 0.40)';
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(ex - side * 11.5, ey - 11.2);
        ctx.quadraticCurveTo(ex, ey - 17, ex + side * 13, ey - 9.8);
        ctx.stroke();

        if (blinkAmount > 0.72) {
          ctx.strokeStyle = '#2d1b24';
          ctx.lineWidth = 2.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ex - side * 13, ey + 2);
          ctx.quadraticCurveTo(ex, ey + 7.2, ex + side * 14.5, ey - 1);
          ctx.stroke();
        } else {
          const openScale = Math.max(0.16, 1 - blinkAmount * 1.15);
          ctx.save();
          ctx.translate(ex, ey);
          ctx.scale(1, openScale);

          ctx.beginPath();
          ctx.moveTo(-side * 13.2, 2.4);
          ctx.bezierCurveTo(-side * 7.2, -11.8, side * 8.2, -11.8, side * 14.2, -0.5);
          ctx.bezierCurveTo(side * 9.2, 10.6, -side * 7.2, 10.6, -side * 13.2, 2.4);
          ctx.closePath();
          const scleraG = ctx.createLinearGradient(0, -11, 0, 10);
          scleraG.addColorStop(0, '#d8dff0');
          scleraG.addColorStop(0.32, '#ffffff');
          scleraG.addColorStop(1, '#fff9f9');
          ctx.fillStyle = scleraG;
          ctx.fill();

          ctx.save();
          ctx.clip();

          const irisRx = 8.2;
          const irisRy = 9.6;
          const irisG = ctx.createLinearGradient(0, -irisRy, 0, irisRy);
          irisG.addColorStop(0, eyeStyle.irisTop);
          irisG.addColorStop(0.42, eyeStyle.irisMid);
          irisG.addColorStop(0.80, eyeStyle.irisBot);
          irisG.addColorStop(1, '#ffffff');
          ctx.fillStyle = irisG;
          ctx.beginPath();
          ctx.ellipse(0, 0.8, irisRx, irisRy, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = eyeStyle.irisTop;
          ctx.lineWidth = 1.35;
          ctx.stroke();

          const cresG = ctx.createRadialGradient(0, 5.2, 0.5, 0, 5.2, 6.6);
          cresG.addColorStop(0, 'rgba(255,255,255,0.96)');
          cresG.addColorStop(0.55, eyeStyle.irisBot);
          cresG.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = cresG;
          ctx.beginPath();
          ctx.ellipse(0, 5.2, 6.0, 3.5, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#1b1122';
          ctx.beginPath();
          ctx.ellipse(0, 0.4, 3.3, 4.3, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(24, 14, 36, 0.23)';
          ctx.fillRect(-14, -13, 28, 7.0);

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.ellipse(-3.6, -3.7, 2.7, 2.3, -0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(3.6, 3.5, 1.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(-1.5, 5.4, 0.85, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.fillStyle = '#261722';
          ctx.beginPath();
          ctx.moveTo(-side * 13.8, 1.8);
          ctx.bezierCurveTo(-side * 7.8, -12.4, side * 8.2, -12.6, side * 16.8, -3.5);
          ctx.quadraticCurveTo(side * 14.8, -0.2, side * 13.2, -0.5);
          ctx.bezierCurveTo(side * 7.2, -9.0, -side * 7.2, -9.0, -side * 13.8, 1.8);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = '#2a1824';
          ctx.lineWidth = 1.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(side * 12.2, -6.4);
          ctx.lineTo(side * 17.6, -9.0);
          ctx.moveTo(side * 14.8, -3.0);
          ctx.lineTo(side * 19.6, -4.2);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(138, 86, 88, 0.28)';
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(-side * 7.8, 9.4);
          ctx.quadraticCurveTo(0, 11.4, side * 10.2, 8.0);
          ctx.stroke();

          ctx.restore();
        }

        ctx.strokeStyle = hairDye.mid;
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ex - side * 11.5, ey - 19);
        ctx.quadraticCurveTo(ex + side * 2, ey - 22.8, ex + side * 14, ey - 17);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.restore();
      };

      drawEye(LANDMARKS.leftEyeX, -1);
      drawEye(LANDMARKS.rightEyeX, 1);

      ctx.fillStyle = 'rgba(176, 116, 112, 0.34)';
      ctx.beginPath();
      ctx.ellipse(CX + 1.1, hy + 23, 1.7, 1.05, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
      ctx.beginPath();
      ctx.ellipse(CX - 0.6, hy + 20, 1.2, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();

      const ly = LANDMARKS.mouthY;
      const lipGrad = ctx.createRadialGradient(CX, ly + 1, 1, CX, ly + 1.5, 11);
      lipGrad.addColorStop(0, lipStyle.inner);
      lipGrad.addColorStop(0.55, lipStyle.fill);
      lipGrad.addColorStop(1, 'rgba(232, 138, 152, 0.10)');
      ctx.fillStyle = lipGrad;
      ctx.beginPath();
      ctx.moveTo(CX - 10.2, ly + 0.5);
      ctx.quadraticCurveTo(CX - 3.8, ly - 4.2, CX, ly - 1.9);
      ctx.quadraticCurveTo(CX + 3.8, ly - 4.2, CX + 10.2, ly + 0.5);
      ctx.quadraticCurveTo(CX + 4.8, ly + 6.5, CX, ly + 6.7);
      ctx.quadraticCurveTo(CX - 4.8, ly + 6.5, CX - 10.2, ly + 0.5);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(112, 34, 46, 0.42)';
      ctx.lineWidth = 0.9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(CX - 8.8, ly + 0.6);
      ctx.quadraticCurveTo(CX, ly + 2.1, CX + 8.8, ly + 0.6);
      ctx.stroke();

      ctx.fillStyle = `rgba(255, 255, 255, ${lipStyle.gloss * 0.85})`;
      ctx.beginPath();
      ctx.ellipse(CX - 2.4, ly + 3.6, 2.7, 1.1, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(CX + 2.9, ly + 3.3, 0.95, 0, Math.PI * 2);
      ctx.fill();

      drawFacialAdornment(ctx, adornStyle.id);
    });
  }

  function drawFacialAdornment(ctx, id) {
    if (!id || id === 'none') return;
    const fy = LANDMARKS.foreheadY;
    ctx.save();

    if (id === 'plum_huadian') {
      ctx.translate(CX, fy + 2);
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / 5 - Math.PI / 2);
        ctx.fillStyle = '#cf2b38';
        ctx.beginPath();
        ctx.ellipse(0, -3.8, 2.1, 3.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#fae08c';
      ctx.beginPath();
      ctx.arc(0, 0, 1.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d63e4a';
      ctx.beginPath();
      ctx.arc(-9, 2, 1.15, 0, Math.PI * 2);
      ctx.arc(9, 2, 1.15, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'gold_crescent') {
      ctx.strokeStyle = '#e7be62';
      ctx.lineWidth = 1.85;
      ctx.beginPath();
      ctx.arc(CX, fy, 6.2, 0.25 * Math.PI, 0.75 * Math.PI);
      ctx.stroke();
      ctx.fillStyle = '#fff0b8';
      ctx.beginPath();
      ctx.arc(CX, fy - 2, 2.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e7be62';
      ctx.beginPath();
      ctx.moveTo(CX, fy - 10.5);
      ctx.lineTo(CX + 1.8, fy - 6.2);
      ctx.lineTo(CX, fy - 4.6);
      ctx.lineTo(CX - 1.8, fy - 6.2);
      ctx.closePath();
      ctx.fill();
    } else if (id === 'fox_flame') {
      const g = ctx.createLinearGradient(CX, fy - 10, CX, fy + 7);
      g.addColorStop(0, '#ffd478');
      g.addColorStop(0.55, '#df323a');
      g.addColorStop(1, '#9c1222');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(CX, fy - 10);
      ctx.bezierCurveTo(CX + 6, fy - 2, CX + 5, fy + 4, CX, fy + 7);
      ctx.bezierCurveTo(CX - 5, fy + 4, CX - 6, fy - 2, CX, fy - 10);
      ctx.closePath();
      ctx.fill();
    } else if (id === 'lotus_mianye') {
      ctx.fillStyle = '#d9384a';
      ctx.beginPath();
      ctx.moveTo(CX, fy - 8);
      ctx.quadraticCurveTo(CX + 4.2, fy - 1, CX, fy + 5.2);
      ctx.quadraticCurveTo(CX - 4.2, fy - 1, CX, fy - 8);
      ctx.fill();
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(CX + s * 5.8, fy + 2, 1.9, 3.8, s * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(217, 56, 74, 0.70)';
        ctx.beginPath();
        ctx.arc(CX + s * 24, LANDMARKS.mouthY - 4, 2.0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (id === 'pearl_tears') {
      for (const s of [-1, 1]) {
        const pts = [
          [CX + s * 20, LANDMARKS.eyeY + 13, 2.1],
          [CX + s * 27, LANDMARKS.eyeY + 10.8, 1.6],
          [CX + s * 33, LANDMARKS.eyeY + 7.0, 1.3],
        ];
        pts.forEach(([px, py, pr]) => {
          const pg = ctx.createRadialGradient(px - 0.5, py - 0.5, 0.2, px, py, pr);
          pg.addColorStop(0, '#ffffff');
          pg.addColorStop(0.65, '#f5ecff');
          pg.addColorStop(1, '#c6b4d9');
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    } else if (id === 'star_crystals') {
      const drawStar = (x, y, r) => {
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#a8d4ff';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.moveTo(x, y - r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.quadraticCurveTo(x, y, x, y + r);
        ctx.quadraticCurveTo(x, y, x - r, y);
        ctx.quadraticCurveTo(x, y, x, y - r);
        ctx.fill();
        ctx.shadowBlur = 0;
      };
      drawStar(CX - 32, LANDMARKS.eyeY + 9.5, 4.2);
      drawStar(CX + 32, LANDMARKS.eyeY + 9.5, 4.2);
      drawStar(CX + 24, LANDMARKS.eyeY + 15, 2.4);
      drawStar(CX - 24, LANDMARKS.eyeY + 15, 2.4);
    } else if (id === 'sun_freckles') {
      ctx.fillStyle = 'rgba(168, 96, 72, 0.36)';
      const dots = [
        [-25, 313], [-20, 316], [-29, 317], [-16, 312],
        [25, 313], [20, 316], [29, 317], [16, 312], [-4, 310], [5, 311],
      ];
      dots.forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(CX + dx, dy, 1.0, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = '#f3ca6b';
      ctx.beginPath();
      ctx.arc(CX + 31, LANDMARKS.eyeY + 10.5, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function makeHairGrad(ctx, dye, yTop, yBot) {
    const g = ctx.createLinearGradient(CX - 75, yTop, CX + 85, yBot);
    g.addColorStop(0, dye.mid);
    g.addColorStop(0.24, dye.light);
    g.addColorStop(0.52, dye.base);
    g.addColorStop(0.80, dye.mid);
    g.addColorStop(1, dye.base);
    return g;
  }

  function drawSilkyHairStrands(ctx, dye, xStart, yStart, xEnd, yEnd, count, spread) {
    ctx.save();
    ctx.strokeStyle = dye.light;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 2.0;
    ctx.lineCap = 'round';
    for (let i = 0; i < count; i++) {
      const t = (i / Math.max(1, count - 1) - 0.5) * spread;
      ctx.beginPath();
      ctx.moveTo(xStart + t * 0.45, yStart);
      ctx.quadraticCurveTo((xStart + xEnd) / 2 + t * 0.9, (yStart + yEnd) / 2, xEnd + t, yEnd);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHairHaloSheen(ctx, dye, yCenter) {
    ctx.save();
    const g = ctx.createLinearGradient(CX - 54, yCenter, CX + 54, yCenter);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.22, dye.rim);
    g.addColorStop(0.45, '#ffffff');
    g.addColorStop(0.62, dye.rim);
    g.addColorStop(0.82, '#ffffff');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = g;
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 8.0;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(CX - 43, yCenter + 6);
    ctx.quadraticCurveTo(CX, yCenter - 14, CX + 43, yCenter + 6);
    ctx.stroke();
    ctx.restore();
  }

  function drawBackHair(ctx, hairId, dyeObj, time) {
    const dye = dyeObj || window.GAME_DATA.HAIR_DYES[0];
    const sway = Math.sin(time * 1.45) * 4.5;
    const hy = LANDMARKS.headY;

    withHeadTransform(ctx, time, () => {
      ctx.fillStyle = makeHairGrad(ctx, dye, 190, 950);
      ctx.strokeStyle = dye.base;
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.ellipse(CX, hy - 14, 60, 66, 0, 0, Math.PI * 2);
      ctx.fill();

      if (hairId === 'tang_updo') {
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.ellipse(CX + s * 43, hy - 80, 33, 43, s * 0.30, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = dye.light;
          ctx.globalAlpha = 0.42;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(CX + s * 43, hy - 80, 19, 0.2, Math.PI * 1.35);
          ctx.stroke();
          ctx.globalAlpha = 1;
          ctx.strokeStyle = dye.base;
          ctx.lineWidth = 1.5;
        }
        ctx.beginPath();
        ctx.moveTo(CX - 58, hy + 4);
        ctx.bezierCurveTo(CX - 84, 470, CX - 100 + sway, 680, CX - 70 + sway * 1.3, 865);
        ctx.quadraticCurveTo(CX + sway, 912, CX + 70 + sway * 1.3, 865);
        ctx.bezierCurveTo(CX + 100 + sway, 680, CX + 84, 470, CX + 58, hy + 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawSilkyHairStrands(ctx, dye, CX, 320, CX + sway, 855, 7, 110);
      } else if (hairId === 'xianxia_flow') {
        ctx.beginPath();
        ctx.ellipse(CX, hy - 94, 31, 25, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(CX - 58, hy - 14);
        ctx.bezierCurveTo(CX - 100, 440, CX - 124 + sway, 720, CX - 84 + sway * 1.8, 965);
        ctx.quadraticCurveTo(CX - 34 + sway * 1.5, 918, CX + sway * 1.3, 982);
        ctx.quadraticCurveTo(CX + 44 + sway * 1.5, 922, CX + 86 + sway * 1.8, 962);
        ctx.bezierCurveTo(CX + 124 + sway, 720, CX + 100, 440, CX + 58, hy - 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawSilkyHairStrands(ctx, dye, CX, 310, CX + sway * 1.2, 940, 8, 138);
      } else if (hairId === 'jiangnan_low') {
        ctx.beginPath();
        ctx.ellipse(CX + 38, hy + 62, 35, 27, 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(CX - 56, hy);
        ctx.quadraticCurveTo(CX - 74, 460, CX - 50 + sway, 690);
        ctx.quadraticCurveTo(CX + sway, 740, CX + 60 + sway, 680);
        ctx.quadraticCurveTo(CX + 78, 470, CX + 56, hy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (hairId === 'ancient_twins') {
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.arc(CX + s * 58, hy - 44, 25, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = '#e87e92';
          ctx.lineWidth = 5.2;
          ctx.beginPath();
          ctx.moveTo(CX + s * 60, hy - 22);
          ctx.quadraticCurveTo(CX + s * 78 + sway, 370, CX + s * 68 + sway * 1.4, 495);
          ctx.stroke();
          ctx.strokeStyle = dye.base;
          ctx.lineWidth = 1.5;
        }
        ctx.beginPath();
        ctx.moveTo(CX - 52, hy - 6);
        ctx.quadraticCurveTo(CX - 70, 430, CX - 48 + sway, 620);
        ctx.quadraticCurveTo(CX, 648, CX + 48 + sway, 620);
        ctx.quadraticCurveTo(CX + 70, 430, CX + 52, hy - 6);
        ctx.closePath();
        ctx.fill();
      } else if (hairId === 'paris_waves') {
        ctx.beginPath();
        ctx.moveTo(CX - 56, hy - 28);
        ctx.bezierCurveTo(CX - 76, 338, CX - 96, 424, CX - 84, 498);
        ctx.bezierCurveTo(CX - 114 + sway, 578, CX - 94 + sway * 1.2, 662, CX - 108 + sway * 1.4, 738);
        ctx.bezierCurveTo(CX - 98 + sway * 1.5, 792, CX - 64 + sway * 1.5, 826, CX - 36 + sway * 1.3, 816);
        ctx.quadraticCurveTo(CX + sway, 850, CX + 38 + sway * 1.3, 816);
        ctx.bezierCurveTo(CX + 68 + sway * 1.5, 826, CX + 100 + sway * 1.5, 790, CX + 108 + sway * 1.4, 736);
        ctx.bezierCurveTo(CX + 94 + sway * 1.2, 662, CX + 114 + sway, 578, CX + 84, 498);
        ctx.bezierCurveTo(CX + 96, 424, CX + 76, 338, CX + 56, hy - 28);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawSilkyHairStrands(ctx, dye, CX, 330, CX + sway * 1.1, 798, 9, 146);
      } else if (hairId === 'hime_straight') {
        ctx.beginPath();
        ctx.moveTo(CX - 56, hy - 16);
        ctx.bezierCurveTo(CX - 70, 480, CX - 78 + sway * 0.6, 720, CX - 76 + sway * 0.8, 882);
        ctx.quadraticCurveTo(CX + sway, 912, CX + 76 + sway * 0.8, 882);
        ctx.bezierCurveTo(CX + 78 + sway * 0.6, 720, CX + 70, 480, CX + 56, hy - 16);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawSilkyHairStrands(ctx, dye, CX, 320, CX + sway * 0.7, 870, 7, 112);
      } else if (hairId === 'sweet_twintails') {
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(CX + s * 50, hy - 42);
          ctx.bezierCurveTo(CX + s * 114, 260, CX + s * 140 + sway, 424, CX + s * 112 + sway * 1.5, 624);
          ctx.bezierCurveTo(CX + s * 94 + sway * 1.6, 704, CX + s * 124 + sway * 1.8, 754, CX + s * 84 + sway * 1.9, 794);
          ctx.bezierCurveTo(CX + s * 64 + sway * 1.4, 738, CX + s * 80 + sway, 620, CX + s * 70 + sway * 0.7, 478);
          ctx.bezierCurveTo(CX + s * 66, 368, CX + s * 52, 294, CX + s * 42, hy - 20);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      } else {
        ctx.beginPath();
        ctx.ellipse(CX, hy + 56, 40, 29, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    });
  }

  function drawFrontHair(ctx, hairId, dyeObj, time) {
    const dye = dyeObj || window.GAME_DATA.HAIR_DYES[0];
    const sway = Math.sin(time * 1.45 + 0.5) * 2.4;
    const hy = LANDMARKS.headY;

    withHeadTransform(ctx, time, () => {
      ctx.fillStyle = makeHairGrad(ctx, dye, hy - 84, hy + 210);
      ctx.strokeStyle = dye.base;
      ctx.lineWidth = 1.35;

      ctx.beginPath();
      ctx.moveTo(CX - 54, hy + 2);
      ctx.bezierCurveTo(CX - 62, hy - 62, CX - 32, hy - 82, CX, hy - 82);
      ctx.bezierCurveTo(CX + 32, hy - 82, CX + 62, hy - 62, CX + 54, hy + 2);
      ctx.bezierCurveTo(CX + 46, hy - 38, CX + 25, hy - 48, CX, hy - 50);
      ctx.bezierCurveTo(CX - 25, hy - 48, CX - 46, hy - 38, CX - 54, hy + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (hairId === 'hime_straight') {
        ctx.beginPath();
        ctx.moveTo(CX - 48, hy - 46);
        ctx.quadraticCurveTo(CX - 44, hy - 14, CX - 38, hy - 11);
        ctx.lineTo(CX - 14, hy - 12);
        ctx.lineTo(CX - 9, hy - 28);
        ctx.lineTo(CX - 4, hy - 12);
        ctx.lineTo(CX + 18, hy - 12);
        ctx.lineTo(CX + 23, hy - 26);
        ctx.lineTo(CX + 28, hy - 11);
        ctx.quadraticCurveTo(CX + 44, hy - 14, CX + 48, hy - 46);
        ctx.closePath();
        ctx.fill();

        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(CX + s * 53, hy - 22);
          ctx.bezierCurveTo(CX + s * 60, hy + 30, CX + s * 58, hy + 76, CX + s * 52, hy + 110);
          ctx.lineTo(CX + s * 40, hy + 106);
          ctx.quadraticCurveTo(CX + s * 44, hy + 50, CX + s * 42, hy - 2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      } else if (hairId === 'couture_bun' || hairId === 'tang_updo') {
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(CX, hy - 72);
          ctx.bezierCurveTo(CX + s * 30, hy - 68, CX + s * 54, hy - 42, CX + s * 55, hy + 4);
          ctx.bezierCurveTo(CX + s * 58 + sway * 0.3, hy + 54, CX + s * 44 + sway * 0.6, hy + 106, CX + s * 32 + sway, hy + 138);
          ctx.bezierCurveTo(CX + s * 42 + sway * 0.4, hy + 86, CX + s * 44, hy + 28, CX + s * 40, hy - 16);
          ctx.bezierCurveTo(CX + s * 30, hy - 38, CX + s * 14, hy - 46, CX, hy - 54);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      } else {
        ctx.beginPath();
        ctx.moveTo(CX - 52, hy - 36);
        ctx.bezierCurveTo(CX - 46, hy - 4, CX - 35, hy - 6, CX - 25, hy - 14);
        ctx.quadraticCurveTo(CX - 21, hy - 34, CX - 15, hy - 38);
        ctx.quadraticCurveTo(CX - 13, hy - 14, CX - 6, hy - 16);
        ctx.quadraticCurveTo(CX, hy - 38, CX + 6, hy - 38);
        ctx.quadraticCurveTo(CX + 12, hy - 14, CX + 19, hy - 16);
        ctx.quadraticCurveTo(CX + 25, hy - 34, CX + 29, hy - 38);
        ctx.bezierCurveTo(CX + 37, hy - 8, CX + 46, hy - 4, CX + 52, hy - 36);
        ctx.quadraticCurveTo(CX, hy - 68, CX - 52, hy - 36);
        ctx.closePath();
        ctx.fill();

        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(CX + s * 52, hy - 34);
          ctx.bezierCurveTo(CX + s * 64, hy + 20, CX + s * 64 + sway * 0.4, hy + 92, CX + s * 50 + sway * 0.7, hy + 158);
          ctx.bezierCurveTo(CX + s * 42 + sway, hy + 186, CX + s * 32 + sway * 1.1, hy + 208, CX + s * 26 + sway * 1.1, hy + 222);
          ctx.bezierCurveTo(CX + s * 40 + sway * 0.7, hy + 182, CX + s * 46 + sway * 0.3, hy + 118, CX + s * 43, hy + 54);
          ctx.bezierCurveTo(CX + s * 42, hy + 16, CX + s * 42, hy - 10, CX + s * 38, hy - 26);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = dye.light;
          ctx.globalAlpha = 0.35;
          ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.moveTo(CX + s * 50, hy + 8);
          ctx.quadraticCurveTo(CX + s * 54, hy + 84, CX + s * 42 + sway * 0.7, hy + 166);
          ctx.stroke();
          ctx.globalAlpha = 1;
          ctx.strokeStyle = dye.base;
          ctx.lineWidth = 1.35;
        }
      }

      drawHairHaloSheen(ctx, dye, hy - 47);
    });
  }

  return {
    LANDMARKS,
    withHeadTransform,
    drawBaseBody,
    drawLeftOrchidHand,
    drawRightHandOverlay,
    drawRightHandGripOverlay: drawRightHandOverlay,
    drawFaceAndMakeup,
    drawBackHair,
    drawFrontHair,
  };
})();
