/* ==========================================================================
   双时华裳 · Dual-Era Atelier — Interactive App Controller & Game Loops
   ========================================================================== */

(() => {
  const DATA = window.GAME_DATA;
  const ENGINE = window.ATELIER_ENGINE;

  const STORAGE_KEY = 'dual_era_atelier_save_v1';

  const DEFAULT_LOOK = {
    outfit: 'tang_ruqun',
    outfitDye: 'original',
    hair: 'tang_updo',
    hairDye: 'obsidian',
    makeupEye: 'peach_sunset',
    makeupBlush: 'classical_rouge',
    makeupLip: 'imperial_red',
    makeupAdorn: 'plum_huadian',
    headpiece: 'phoenix_buyao',
    scepter: 'lotus_lantern',
    pet: 'ragdoll',
    petHat: 'mini_crown',
    petCollar: 'gold_lock',
    petOutfit: 'cloud_collar',
    petCharm: 'mini_lantern',
    scene: 'lantern',
    fx: 'fireflies',
  };

  // Persistent Game Progress
  let save = {
    starlight: 320,
    unlocked: [], // IDs of paid shop items already unlocked
    bestRanks: {}, // challengeId -> { rank, score }
    discoveredBonds: [],
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) save = { ...save, ...JSON.parse(raw) };
  } catch (_) {}

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch (_) {}
  }

  // Live Reactive Look State
  const state = { ...DEFAULT_LOOK };

  // UI Navigation State
  const ui = {
    mode: 'free', // 'free' | 'challenge'
    domain: 'character', // 'character' | 'pet'
    category: 'outfit',
    eraFilter: 'all', // 'all' | 'modern' | 'ancient' | 'both'
    makeupSub: 'eye', // 'eye' | 'blush' | 'lip' | 'adorn'
    activeChallenge: null,
    challengeFilter: 'all',
    compTab: 'shop',
    posterTpl: 'magazine',
    posterFilter: 'none',
  };

  const CHAR_CATS = [
    { id: 'outfit', label: '服饰造型', icon: '👘' },
    { id: 'hair', label: '青丝发型', icon: '🪮' },
    { id: 'makeup', label: '眉眼妆容', icon: '💄' },
    { id: 'headpiece', label: '奢华头饰', icon: '👑' },
    { id: 'scepter', label: '特色手杖', icon: '🪄' },
    { id: 'scene', label: '背景氛围', icon: '🏮' },
  ];

  const PET_CATS = [
    { id: 'pet', label: '选择萌宠', icon: '🐾' },
    { id: 'petHat', label: '宠物头饰', icon: '👑' },
    { id: 'petCollar', label: '宠物颈饰', icon: '🔔' },
    { id: 'petOutfit', label: '宠物服饰', icon: '🧥' },
    { id: 'petCharm', label: '宠物光效', icon: '✨' },
  ];

  const $ = (id) => document.getElementById(id);

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  // Pet Dialogue Bubble helper
  let bubbleTimer = null;
  function showPetBubble(text) {
    const el = $('petBubble');
    $('petBubbleText').textContent = text;
    el.classList.remove('hidden');
    // Restart animation cleanly
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = '';
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => el.classList.add('hidden'), 3600);
  }

  function isUnlocked(item) {
    if (!item.price || item.price <= 0) return true;
    return save.unlocked.includes(item.id);
  }

  function tryUnlockItem(item) {
    if (isUnlocked(item)) return true;
    if (save.starlight < item.price) {
      showToast(`星光不足！还需 ${item.price - save.starlight} ✦星光（完成主题委托即可赚取）`);
      return false;
    }
    save.starlight -= item.price;
    save.unlocked.push(item.id);
    persistSave();
    updateTopStats();
    ENGINE.triggerSparkleBurst(415, 520, '#ffe89e', 34);
    showToast(`✦ 成功解锁典藏「${item.name}」！`);
    return true;
  }

  function updateEraTheme() {
    const outfit = DATA.MAP.outfits[state.outfit];
    const scene = DATA.MAP.scenes[state.scene];
    const era = outfit?.era === 'both' ? (scene?.era || 'ancient') : (outfit?.era || 'ancient');
    document.body.setAttribute('data-era-theme', era === 'modern' ? 'modern' : 'ancient');
  }

  function updateSummaryAndStatus() {
    const outfit = DATA.MAP.outfits[state.outfit];
    const pet = DATA.MAP.pets[state.pet];
    const eraText = outfit.era === 'modern' ? '现代高定' : outfit.era === 'ancient' ? '古代华裳' : '摩登新中式';
    $('summaryEra').textContent = eraText;
    $('summaryOutfit').textContent = outfit.name;
    $('summaryPet').textContent = `伴侣：${pet.name.split('·')[0].trim()}`;

    const affinity = DATA.computePetAffinity(state);
    $('moodFill').style.width = `${affinity}%`;
    $('moodVal').textContent = `${affinity}%`;

    // Live Hidden Bond Indicator
    const bonds = DATA.getActiveBonds(state);
    const pill = $('bondLivePill');
    if (bonds.length > 0) {
      $('bondLiveText').textContent = `触发隐藏羁绊「${bonds[0].name}」+${bonds[0].bonus}`;
      pill.classList.remove('hidden');
      bonds.forEach((b) => {
        if (!save.discoveredBonds.includes(b.id)) {
          save.discoveredBonds.push(b.id);
          persistSave();
          showToast(`✦ 发现全新隐藏羁绊「${b.name}」！评分将获额外加分！`);
        }
      });
    } else {
      pill.classList.add('hidden');
    }

    // FX icon
    const fxObj = DATA.FX_MODES.find((f) => f.id === state.fx) || DATA.FX_MODES[0];
    $('fxIcon').textContent = fxObj.icon;
    updateEraTheme();
  }

  function updateTopStats() {
    $('starlightCount').textContent = save.starlight;
  }

  function setCameraUI(mode) {
    ENGINE.setCamera(mode);
    document.querySelectorAll('.cam-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cam === mode);
    });
  }

  function reactPetToOutfitChange() {
    const pet = DATA.MAP.pets[state.pet];
    const affinity = DATA.computePetAffinity(state);
    const pool = affinity >= 76 ? pet.quotes.happy : pet.quotes.clash;
    const msg = pool[Math.floor(Math.random() * pool.length)];
    showPetBubble(msg);
  }

  // ---------------- Wardrobe Rendering ----------------
  function renderCategoryBar() {
    const cats = ui.domain === 'character' ? CHAR_CATS : PET_CATS;
    const bar = $('categoryBar');
    bar.innerHTML = cats
      .map(
        (c) => `
      <button class="cat-pill ${ui.category === c.id ? 'active' : ''}" data-cat="${c.id}">
        <span>${c.icon}</span>${c.label}
      </button>`
      )
      .join('');

    bar.querySelectorAll('.cat-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.category = btn.dataset.cat;
        // Smart auto-camera convenience for Makeup vs Pet vs Full!
        if (ui.category === 'makeup') setCameraUI('face');
        else if (ui.domain === 'pet') setCameraUI('pet');
        else setCameraUI('full');
        renderWardrobe();
      });
    });
  }

  function renderSubcontrols() {
    const panel = $('subcontrolPanel');
    const rows = [];

    if (ui.category === 'makeup') {
      rows.push(`
        <div class="sub-row">
          <span class="sub-label">妆造部位</span>
          <div class="filter-chips">
            <button class="filter-chip ${ui.makeupSub === 'eye' ? 'active' : ''}" data-msub="eye">眼妆美瞳</button>
            <button class="filter-chip ${ui.makeupSub === 'blush' ? 'active' : ''}" data-msub="blush">氛围腮红</button>
            <button class="filter-chip ${ui.makeupSub === 'lip' ? 'active' : ''}" data-msub="lip">水光唇色</button>
            <button class="filter-chip ${ui.makeupSub === 'adorn' ? 'active' : ''}" data-msub="adorn">花钿星钻</button>
          </div>
        </div>
      `);
    } else {
      rows.push(`
        <div class="sub-row">
          <span class="sub-label">时空筛选</span>
          <div class="filter-chips">
            <button class="filter-chip ${ui.eraFilter === 'all' ? 'active' : ''}" data-era="all">全部</button>
            <button class="filter-chip ${ui.eraFilter === 'modern' ? 'active' : ''}" data-era="modern">现代高定</button>
            <button class="filter-chip ${ui.eraFilter === 'ancient' ? 'active' : ''}" data-era="ancient">古代华裳</button>
          </div>
        </div>
      `);
    }

    if (ui.category === 'outfit') {
      rows.push(`
        <div class="sub-row">
          <span class="sub-label">华服幻彩染色</span>
          <div class="dye-swatches">
            ${DATA.OUTFIT_DYES.map(
              (d) => `<button class="dye-orb ${state.outfitDye === d.id ? 'active' : ''}" data-odye="${d.id}" title="${d.name}" style="background:${d.swatch}"></button>`
            ).join('')}
          </div>
        </div>
      `);
    } else if (ui.category === 'hair') {
      rows.push(`
        <div class="sub-row">
          <span class="sub-label">青丝光泽染发</span>
          <div class="dye-swatches">
            ${DATA.HAIR_DYES.map(
              (d) => `<button class="dye-orb ${state.hairDye === d.id ? 'active' : ''}" data-hdye="${d.id}" title="${d.name}" style="background:${d.swatch}"></button>`
            ).join('')}
          </div>
        </div>
      `);
    }

    panel.innerHTML = rows.join('');

    panel.querySelectorAll('[data-era]').forEach((b) =>
      b.addEventListener('click', () => {
        ui.eraFilter = b.dataset.era;
        renderWardrobe();
      })
    );
    panel.querySelectorAll('[data-msub]').forEach((b) =>
      b.addEventListener('click', () => {
        ui.makeupSub = b.dataset.msub;
        renderWardrobe();
      })
    );
    panel.querySelectorAll('[data-odye]').forEach((b) =>
      b.addEventListener('click', () => {
        state.outfitDye = b.dataset.odye;
        ENGINE.triggerSparkleBurst(415, 680, '#f5d694', 18);
        updateSummaryAndStatus();
        renderSubcontrols();
      })
    );
    panel.querySelectorAll('[data-hdye]').forEach((b) =>
      b.addEventListener('click', () => {
        state.hairDye = b.dataset.hdye;
        ENGINE.triggerSparkleBurst(415, 260, '#e6d8ff', 16);
        updateSummaryAndStatus();
        renderSubcontrols();
      })
    );
  }

  function getActiveItemList() {
    if (ui.category === 'outfit') return { list: DATA.OUTFITS, stateKey: 'outfit' };
    if (ui.category === 'hair') return { list: DATA.HAIRSTYLES, stateKey: 'hair' };
    if (ui.category === 'headpiece') return { list: DATA.HEADPIECES, stateKey: 'headpiece' };
    if (ui.category === 'scepter') return { list: DATA.SCEPTERS, stateKey: 'scepter' };
    if (ui.category === 'scene') return { list: DATA.SCENES, stateKey: 'scene' };
    if (ui.category === 'makeup') {
      if (ui.makeupSub === 'eye') return { list: DATA.MAKEUP_EYES, stateKey: 'makeupEye' };
      if (ui.makeupSub === 'blush') return { list: DATA.MAKEUP_BLUSH, stateKey: 'makeupBlush' };
      if (ui.makeupSub === 'lip') return { list: DATA.MAKEUP_LIPS, stateKey: 'makeupLip' };
      return { list: DATA.MAKEUP_ADORN, stateKey: 'makeupAdorn' };
    }
    if (ui.category === 'pet') return { list: DATA.PETS, stateKey: 'pet' };
    if (ui.category === 'petHat') return { list: DATA.PET_HATS, stateKey: 'petHat' };
    if (ui.category === 'petCollar') return { list: DATA.PET_COLLARS, stateKey: 'petCollar' };
    if (ui.category === 'petOutfit') return { list: DATA.PET_OUTFITS, stateKey: 'petOutfit' };
    return { list: DATA.PET_CHARMS, stateKey: 'petCharm' };
  }

  function buildThumbHTML(item, stateKey) {
    if (item.image) {
      return `<img src="${item.image}" alt="${item.name}" loading="lazy" />`;
    }
    if (stateKey === 'makeupEye') {
      return `<div style="width:42px;height:42px;border-radius:50%;background:radial-gradient(circle at 38% 34%,#fff 8%,${item.irisBot} 34%,${item.irisMid} 68%,${item.irisTop} 100%);box-shadow:0 0 14px ${item.irisMid};border:2px solid rgba(255,255,255,0.4)"></div>`;
    }
    if (stateKey === 'makeupBlush') {
      return `<div style="width:44px;height:30px;border-radius:50%;background:radial-gradient(circle,${item.color.replace(/0\.\d+\)/, '0.88)')} 0%,transparent 75%);border:1px dashed rgba(255,255,255,0.2)"></div>`;
    }
    if (stateKey === 'makeupLip') {
      return `<div style="width:44px;height:24px;border-radius:50% 50% 50% 50% / 60% 60% 40% 40%;background:linear-gradient(135deg,${item.fill},${item.inner});box-shadow:inset 0 4px 6px rgba(255,255,255,0.45)"></div>`;
    }
    if (item.palette) {
      return `
        <div style="position:absolute;inset:0;background:linear-gradient(135deg,${item.palette.main} 0%,${item.palette.sub} 58%,${item.palette.accent} 100%);opacity:0.42"></div>
        <span class="thumb-icon">${item.icon || '✦'}</span>`;
    }
    return `<span class="thumb-icon">${item.icon || '✦'}</span>`;
  }

  function renderItemGrid() {
    const { list, stateKey } = getActiveItemList();
    const filtered = list.filter((item) => {
      if (ui.category === 'makeup' || ui.eraFilter === 'all') return true;
      if (item.id === 'none') return true;
      return item.era === ui.eraFilter || item.era === 'both';
    });

    const grid = $('itemGrid');
    grid.innerHTML = filtered
      .map((item) => {
        const selected = state[stateKey] === item.id;
        const unlocked = isUnlocked(item);
        const eraLabel = item.era === 'modern' ? '现代' : item.era === 'ancient' ? '古代' : '通用';
        const eraClass = item.era === 'modern' ? 'modern' : item.era === 'ancient' ? 'ancient' : 'both';
        const stars = item.rarity >= 5 ? '★★★★★' : item.rarity === 4 ? '★★★★' : '';
        const tags = (item.styles || []).slice(0, 2).map((t) => `<span class="item-tag">${t}</span>`).join('');
        return `
        <div class="item-card ${selected ? 'selected' : ''} ${!unlocked ? 'locked' : ''}" data-id="${item.id}" title="${item.desc || item.name}">
          ${item.id !== 'none' ? `<span class="item-era-dot ${eraClass}">${eraLabel}</span>` : ''}
          ${stars ? `<span class="item-rarity">${stars}</span>` : ''}
          <div class="item-thumb">${buildThumbHTML(item, stateKey)}</div>
          <div class="item-name">${item.name}</div>
          <div class="item-tags">${tags}</div>
          ${!unlocked ? `<span class="item-lock-badge">✦ ${item.price} 解锁</span>` : ''}
        </div>`;
      })
      .join('');

    grid.querySelectorAll('.item-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        const item = list.find((x) => x.id === id);
        if (!item) return;
        if (!isUnlocked(item)) {
          if (!tryUnlockItem(item)) return;
        }
        state[stateKey] = id;

        // Smart ambience sync when picking a scene
        if (stateKey === 'scene' && item.defaultFx) {
          state.fx = item.defaultFx;
        }
        // Smart default hair dye if switching hairstyle for natural beauty
        if (stateKey === 'hair' && item.defaultDye && state.hairDye === 'obsidian') {
          state.hairDye = item.defaultDye;
        }

        // Visual feedback bursts
        if (ui.domain === 'pet') {
          ENGINE.triggerPetHop();
          reactPetToOutfitChange();
        } else if (stateKey === 'outfit') {
          ENGINE.triggerSparkleBurst(415, 680, '#f7dd94', 24);
          reactPetToOutfitChange();
        } else if (stateKey === 'scepter') {
          ENGINE.triggerSparkleBurst(530, 420, '#d0eaff', 22);
        } else if (stateKey === 'headpiece' || stateKey.startsWith('makeup')) {
          ENGINE.triggerSparkleBurst(415, 250, '#ffe6f0', 16);
        }

        updateSummaryAndStatus();
        renderItemGrid();
      });
    });
  }

  function renderWardrobe() {
    renderCategoryBar();
    renderSubcontrols();
    renderItemGrid();
  }

  // ---------------- Challenges System ----------------
  function renderChallengesModal() {
    const grid = $('challengeGrid');
    const list = DATA.CHALLENGES.filter((c) => ui.challengeFilter === 'all' || c.era === ui.challengeFilter);
    grid.innerHTML = list
      .map((c) => {
        const best = save.bestRanks[c.id];
        return `
        <div class="challenge-card" data-cid="${c.id}">
          <div>
            <div class="challenge-card-top">
              <span class="era-badge">${c.eraLabel}</span>
              ${best ? `<span class="best-rank-pill">最高 ${best.rank} · ${best.score}分</span>` : `<span class="hint-tag">奖励 ✦${c.reward}</span>`}
            </div>
            <h3 style="margin-top:8px">${c.title}</h3>
            <p style="margin-top:4px">${c.desc}</p>
          </div>
          <div class="challenge-hints">
            ${c.hints.map((h) => `<span class="hint-tag">${h}</span>`).join('')}
          </div>
        </div>`;
      })
      .join('');

    grid.querySelectorAll('.challenge-card').forEach((card) => {
      card.addEventListener('click', () => {
        const ch = DATA.MAP.challenges[card.dataset.cid];
        if (!ch) return;
        startChallenge(ch);
        closeModal('modalChallenges');
      });
    });
  }

  function startChallenge(ch) {
    ui.mode = 'challenge';
    ui.activeChallenge = ch;
    state.scene = ch.scene;
    const scObj = DATA.MAP.scenes[ch.scene];
    if (scObj && scObj.defaultFx) state.fx = scObj.defaultFx;

    $('btnModeFree').classList.remove('active');
    $('btnModeChallenge').classList.add('active');
    $('challengeBanner').classList.remove('hidden');
    $('bannerEra').textContent = ch.eraLabel;
    $('bannerTitle').textContent = ch.title;
    $('bannerDesc').textContent = ch.desc;
    $('bannerHints').innerHTML = ch.hints.map((h) => `<span class="hint-tag">${h}</span>`).join('');

    setCameraUI('full');
    updateSummaryAndStatus();
    showToast(`♛ 已接取委托「${ch.title}」，开始精心搭配吧！`);
  }

  function exitChallengeToFree() {
    ui.mode = 'free';
    ui.activeChallenge = null;
    $('btnModeFree').classList.add('active');
    $('btnModeChallenge').classList.remove('active');
    $('challengeBanner').classList.add('hidden');
  }

  // ---------------- Evaluation & Scoring Modal ----------------
  function openEvaluation() {
    const ch = ui.activeChallenge;
    const result = DATA.evaluateLook(state, ch);

    // Grant Starlight Reward & Save Best Rank
    save.starlight += result.reward;
    if (ch) {
      const prev = save.bestRanks[ch.id];
      if (!prev || result.total > prev.score) {
        save.bestRanks[ch.id] = { rank: result.rank, score: result.total };
      }
    }
    persistSave();
    updateTopStats();

    $('scoreEyebrow').textContent = ch ? 'COMMISSION EVALUATION' : 'FREE COUTURE REVIEW';
    $('scoreThemeTitle').textContent = ch ? `委托评审 · ${ch.title}` : '自由换装 · 美学赏析评分';
    $('rankLetter').textContent = result.rank;
    $('totalScoreNum').textContent = result.total;
    $('scoreRewardPill').textContent = `+${result.reward} ✦星光`;
    $('awardTitleBadge').textContent = result.title;

    $('bondBonusList').innerHTML = result.activeBonds
      .map((b) => `<span class="bond-bonus-chip">✦ 隐藏羁绊「${b.name}」+${b.bonus}</span>`)
      .join('');

    $('dimensionBars').innerHTML = result.dimensions
      .map(
        (d) => `
      <div class="dim-row">
        <span>${d.label}</span>
        <div class="dim-track"><div class="dim-fill" style="width:${d.value}%"></div></div>
        <span class="dim-score">${d.value}</span>
      </div>`
      )
      .join('');

    $('judgeComments').innerHTML = result.comments
      .map((c) => `<div class="comment-line">${c}</div>`)
      .join('');

    openModal('modalScore');
    ENGINE.drawRadarChart($('radarCanvas'), result.dimensions);
    ENGINE.triggerSparkleBurst(450, 480, '#ffe89e', 40);
  }

  // ---------------- Poster / Photo Studio Modal ----------------
  function refreshPosterPreview() {
    ENGINE.renderPoster($('posterCanvas'), state, {
      template: ui.posterTpl,
      title: $('posterTitleInput').value.trim() || '双时华裳',
      subtitle: $('posterSubtitleInput').value.trim() || '绝代风华 · 灵宠相伴',
      filter: ui.posterFilter,
    });
  }

  function openPhotoStudio() {
    const outfit = DATA.MAP.outfits[state.outfit];
    ui.posterTpl = outfit.era === 'modern' ? 'magazine' : 'scroll';
    document.querySelectorAll('#posterTemplates .template-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tpl === ui.posterTpl);
    });
    $('posterTitleInput').value = outfit.era === 'modern' ? '星河高定·摩登缪斯' : '双时华裳·绝代风华';
    $('posterSubtitleInput').value =
      outfit.era === 'modern' ? 'HAUTE COUTURE & ROYAL COMPANION' : '云想衣裳花想容·灵宠相伴赴瑶池';

    openModal('modalPhoto');
    refreshPosterPreview();
  }

  // ---------------- Compendium & Shop Modal ----------------
  function renderCompendium() {
    const body = $('compendiumBody');
    if (ui.compTab === 'shop') {
      const shopItems = [
        ...DATA.OUTFITS.map((x) => ({ ...x, catLabel: '典藏服饰', key: 'outfit' })),
        ...DATA.HEADPIECES.map((x) => ({ ...x, catLabel: '典藏头饰', key: 'headpiece' })),
        ...DATA.SCEPTERS.map((x) => ({ ...x, catLabel: '典藏手杖', key: 'scepter' })),
        ...DATA.PETS.map((x) => ({ ...x, catLabel: '珍稀灵宠', key: 'pet' })),
      ].filter((x) => x.price > 0);

      body.innerHTML = `<div class="shop-grid">${shopItems
        .map((item) => {
          const owned = isUnlocked(item);
          return `
          <div class="shop-card">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="hint-tag">${item.catLabel}</span>
              <span style="font-size:22px">${item.icon}</span>
            </div>
            <strong style="font-family:var(--font-serif);font-size:15.5px;color:#fff4dc">${item.name}</strong>
            <p style="font-size:12px;color:var(--text-soft);line-height:1.45">${item.desc || '工坊限定高定典藏单品，自带超高精致度评分权重。'}</p>
            <button class="${owned ? 'ghost-mini-btn' : 'primary-gold-btn small'}" data-buy-id="${item.id}" data-buy-key="${item.key}">
              ${owned ? '✓ 已拥有 · 立即穿戴' : `✦ ${item.price} 星光解锁`}
            </button>
          </div>`;
        })
        .join('')}</div>`;

      body.querySelectorAll('[data-buy-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = shopItems.find((x) => x.id === btn.dataset.buyId);
          if (!item) return;
          if (!isUnlocked(item)) {
            if (!tryUnlockItem(item)) return;
          }
          state[item.key] = item.id;
          updateSummaryAndStatus();
          renderWardrobe();
          renderCompendium();
          showToast(`✨ 已穿戴「${item.name}」！`);
        });
      });
    } else if (ui.compTab === 'bonds') {
      body.innerHTML = `<div class="bond-grid">${DATA.HIDDEN_BONDS.map((b) => {
        const found = save.discoveredBonds.includes(b.id);
        return `
        <div class="bond-card ${found ? 'discovered' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-family:var(--font-serif);font-size:16px;color:var(--gold-1)">✦ ${b.name}</strong>
            <span class="hint-tag">${found ? '已解锁' : `评分 +${b.bonus}`}</span>
          </div>
          <p style="font-size:12.5px;color:var(--text-soft);line-height:1.5">触发秘诀：${b.hint}</p>
        </div>`;
      }).join('')}</div>`;
    } else {
      const completedChallenges = Object.keys(save.bestRanks).length;
      const sssCount = Object.values(save.bestRanks).filter((r) => r.rank === 'SSS' || r.rank === 'SS').length;
      body.innerHTML = `
        <div class="stats-grid">
          <div class="stat-box"><strong>${save.starlight}</strong><span>当前持有星光 ✦</span></div>
          <div class="stat-box"><strong>${completedChallenges} / ${DATA.CHALLENGES.length}</strong><span>已通关时空委托</span></div>
          <div class="stat-box"><strong>${sssCount}</strong><span>SS / SSS 殿堂评级</span></div>
          <div class="stat-box"><strong>${save.discoveredBonds.length} / ${DATA.HIDDEN_BONDS.length}</strong><span>已发现隐藏羁绊</span></div>
          <div class="stat-box"><strong>${DATA.OUTFITS.length}</strong><span>古今华服总览</span></div>
          <div class="stat-box"><strong>${DATA.PETS.length} × 20</strong><span>萌宠与宠物装扮</span></div>
        </div>`;
    }
  }

  // ---------------- Smart Quick Helpers ----------------
  function applyQuickPetMatch() {
    const outfit = DATA.MAP.outfits[state.outfit];
    const isAncient = outfit.era === 'ancient';
    if (isAncient) {
      state.pet = outfit.color === 'blue' ? 'rabbit' : 'fox';
      state.petHat = outfit.color === 'blue' ? 'jade_pin' : 'tiger_hat';
      state.petCollar = outfit.color === 'blue' ? 'jade_tassel' : 'gold_lock';
      state.petOutfit = outfit.color === 'blue' ? 'celestial_ribbon' : 'cloud_collar';
      state.petCharm = outfit.color === 'blue' ? 'star_halo' : 'mini_lantern';
    } else {
      state.pet = outfit.color === 'gold' ? 'corgi' : 'ragdoll';
      state.petHat = outfit.color === 'pink' ? 'pearl_beret' : 'mini_crown';
      state.petCollar = outfit.color === 'blue' ? 'diamond_lace' : 'pearl_bow';
      state.petOutfit = outfit.color === 'pink' ? 'sakura_tutu' : 'velvet_cape';
      state.petCharm = outfit.color === 'pink' ? 'heart_bubbles' : 'mini_wand';
    }
    ENGINE.triggerPetHop();
    updateSummaryAndStatus();
    renderWardrobe();
    showPetBubble('哇~ 现在我和主人是绝配 CP 啦✨');
    showToast('🐾 已为萌宠一键搭配呼应妆造！');
  }

  function applyRandomInspiration() {
    const pick = (arr) => {
      const pool = arr.filter((x) => isUnlocked(x) && x.id !== 'none');
      return pool[Math.floor(Math.random() * pool.length)];
    };
    const era = Math.random() > 0.5 ? 'modern' : 'ancient';
    const eraFilter = (arr) => {
      const m = arr.filter((x) => isUnlocked(x) && (x.era === era || x.era === 'both') && x.id !== 'none');
      return m.length ? m[Math.floor(Math.random() * m.length)] : pick(arr);
    };

    state.outfit = eraFilter(DATA.OUTFITS).id;
    state.outfitDye = 'original';
    state.hair = eraFilter(DATA.HAIRSTYLES).id;
    state.hairDye = DATA.HAIR_DYES[Math.floor(Math.random() * DATA.HAIR_DYES.length)].id;
    state.makeupEye = eraFilter(DATA.MAKEUP_EYES).id;
    state.makeupBlush = eraFilter(DATA.MAKEUP_BLUSH).id;
    state.makeupLip = eraFilter(DATA.MAKEUP_LIPS).id;
    state.makeupAdorn = eraFilter(DATA.MAKEUP_ADORN).id;
    state.headpiece = eraFilter(DATA.HEADPIECES).id;
    state.scepter = eraFilter(DATA.SCEPTERS).id;
    state.pet = eraFilter(DATA.PETS).id;
    state.petHat = eraFilter(DATA.PET_HATS).id;
    state.petCollar = eraFilter(DATA.PET_COLLARS).id;
    state.petOutfit = eraFilter(DATA.PET_OUTFITS).id;
    state.petCharm = eraFilter(DATA.PET_CHARMS).id;
    if (!ui.activeChallenge) {
      const sc = eraFilter(DATA.SCENES);
      state.scene = sc.id;
      state.fx = sc.defaultFx || 'stardust';
    }

    ENGINE.triggerSparkleBurst(415, 520, '#ffe8a6', 36);
    ENGINE.triggerPetHop();
    updateSummaryAndStatus();
    renderWardrobe();
    reactPetToOutfitChange();
    showToast(`🎲 已生成「${era === 'modern' ? '现代高定' : '古代华裳'}」灵感全套搭配！`);
  }

  // ---------------- Modal Open/Close ----------------
  function openModal(id) {
    $(id).classList.remove('hidden');
  }
  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  // ---------------- Event Wiring ----------------
  function bindEvents() {
    // Top mode buttons
    $('btnModeFree').addEventListener('click', () => {
      exitChallengeToFree();
      showToast('✧ 已切换至自由换装模式');
    });
    $('btnModeChallenge').addEventListener('click', () => {
      renderChallengesModal();
      openModal('modalChallenges');
    });
    $('btnModeCompendium').addEventListener('click', () => {
      renderCompendium();
      openModal('modalCompendium');
    });

    $('btnRandom').addEventListener('click', applyRandomInspiration);
    $('btnPhoto').addEventListener('click', openPhotoStudio);
    $('btnEvaluate').addEventListener('click', openEvaluation);
    $('btnBannerScore').addEventListener('click', openEvaluation);
    $('btnSwitchChallenge').addEventListener('click', () => {
      renderChallengesModal();
      openModal('modalChallenges');
    });

    // Stage controls
    document.querySelectorAll('.cam-btn').forEach((btn) => {
      btn.addEventListener('click', () => setCameraUI(btn.dataset.cam));
    });

    $('btnToggleFx').addEventListener('click', () => {
      const idx = DATA.FX_MODES.findIndex((f) => f.id === state.fx);
      const next = DATA.FX_MODES[(idx + 1) % DATA.FX_MODES.length];
      state.fx = next.id;
      updateSummaryAndStatus();
      showToast(`✨ 氛围特效已切换：${next.name}`);
    });

    $('btnPetInteract').addEventListener('click', () => {
      const pet = DATA.MAP.pets[state.pet];
      ENGINE.triggerPetHop();
      const q = pet.quotes.pet[Math.floor(Math.random() * pet.quotes.pet.length)];
      showPetBubble(q);
    });

    $('btnResetLook').addEventListener('click', () => {
      Object.assign(state, DEFAULT_LOOK);
      ENGINE.triggerSparkleBurst(415, 520, '#fff2c4', 22);
      updateSummaryAndStatus();
      renderWardrobe();
      showToast('↺ 已恢复默认华裳造型');
    });

    $('btnQuickMatch').addEventListener('click', applyQuickPetMatch);

    // Domain tabs (Character vs Pet)
    document.querySelectorAll('.domain-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        ui.domain = tab.dataset.domain;
        document.querySelectorAll('.domain-tab').forEach((t) => t.classList.toggle('active', t === tab));
        ui.category = ui.domain === 'character' ? 'outfit' : 'pet';
        setCameraUI(ui.domain === 'pet' ? 'pet' : 'full');
        renderWardrobe();
      });
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.dataset.close));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.classList.add('hidden');
      });
    });

    // Challenge filter chips
    document.querySelectorAll('#challengeFilterBar .filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.challengeFilter = btn.dataset.cfilter;
        document.querySelectorAll('#challengeFilterBar .filter-chip').forEach((b) => b.classList.toggle('active', b === btn));
        renderChallengesModal();
      });
    });

    // Compendium tabs
    document.querySelectorAll('.compendium-tabs .filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.compTab = btn.dataset.comptab;
        document.querySelectorAll('.compendium-tabs .filter-chip').forEach((b) => b.classList.toggle('active', b === btn));
        renderCompendium();
      });
    });

    // Score -> Photo CTA
    $('btnScoreToPhoto').addEventListener('click', () => {
      closeModal('modalScore');
      openPhotoStudio();
    });

    // Poster studio controls
    document.querySelectorAll('#posterTemplates .template-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.posterTpl = btn.dataset.tpl;
        document.querySelectorAll('#posterTemplates .template-btn').forEach((b) => b.classList.toggle('active', b === btn));
        refreshPosterPreview();
      });
    });
    document.querySelectorAll('#posterFilters .filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.posterFilter = btn.dataset.pfilter;
        document.querySelectorAll('#posterFilters .filter-chip').forEach((b) => b.classList.toggle('active', b === btn));
        refreshPosterPreview();
      });
    });
    $('posterTitleInput').addEventListener('input', refreshPosterPreview);
    $('posterSubtitleInput').addEventListener('input', refreshPosterPreview);

    $('btnDownloadPoster').addEventListener('click', () => {
      refreshPosterPreview();
      const link = document.createElement('a');
      link.download = `双时华裳_${Date.now()}.png`;
      link.href = $('posterCanvas').toDataURL('image/png');
      link.click();
      showToast('📸 高清典藏海报已保存！');
    });
  }

  // ---------------- Boot ----------------
  function init() {
    // Preload real AI painted images cleanly
    window.ART_SCENES.preloadImage('assets/scenes/scene_gala.jpg');

    ENGINE.init($('stageCanvas'), state, () => {
      const pet = DATA.MAP.pets[state.pet];
      const q = pet.quotes.pet[Math.floor(Math.random() * pet.quotes.pet.length)];
      showPetBubble(q);
    });

    bindEvents();
    updateTopStats();
    updateSummaryAndStatus();
    renderWardrobe();

    setTimeout(() => {
      showPetBubble('喵呜~ 欢迎来到双时华裳，点击我或给我换装吧✨');
    }, 900);
  }

  window.addEventListener('DOMContentLoaded', init);
})();
