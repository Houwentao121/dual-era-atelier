/* ==========================================================================
   双时华裳 · Dual-Era Atelier — Complete Game Catalog, Challenges & Scoring
   ========================================================================== */

window.GAME_DATA = (() => {
  // Luxury Hair Dye Palettes (primary, mid, shadow, highlight)
  const HAIR_DYES = [
    { id: 'obsidian', name: '墨玉玄黑', swatch: '#23202d', base: '#1e1b29', mid: '#322d44', light: '#686084', rim: '#c4bbe2', colorTag: 'black' },
    { id: 'chestnut', name: '琥珀暖棕', swatch: '#6b4232', base: '#573326', mid: '#7e4e3a', light: '#b88367', rim: '#f5d2b5', colorTag: 'gold' },
    { id: 'champagne', name: '香槟流金', swatch: '#dfb977', base: '#b08644', mid: '#dcb572', light: '#f8e3b3', rim: '#fff7de', colorTag: 'gold' },
    { id: 'moonlight', name: '月华银白', swatch: '#dfe4f2', base: '#9da7c2', mid: '#cfd7ea', light: '#f4f7ff', rim: '#ffffff', colorTag: 'white' },
    { id: 'sakura', name: '落樱雾粉', swatch: '#e6a2b8', base: '#b86c86', mid: '#e298b2', light: '#ffd4e4', rim: '#fff0f6', colorTag: 'pink' },
    { id: 'mistblue', name: '霁青雾蓝', swatch: '#6489b3', base: '#3e5e87', mid: '#6289b8', light: '#a3c6ea', rim: '#e0f1ff', colorTag: 'blue' },
    { id: 'wisteria', name: '烟紫藤萝', swatch: '#987ec2', base: '#664d94', mid: '#9278bf', light: '#cfb8f0', rim: '#f2e8ff', colorTag: 'purple' },
    { id: 'crimson', name: '绯红酒绛', swatch: '#8f293e', base: '#631727', mid: '#91293f', light: '#cc6077', rim: '#ffbac8', colorTag: 'red' },
  ];

  // Luxury Outfit Dye Overlays (subtle harmonized re-tinting)
  const OUTFIT_DYES = [
    { id: 'original', name: '原设高定', swatch: 'linear-gradient(135deg,#f8e6bd,#d89eb4,#85b5d8)', hue: 0, sat: 1, bri: 1, colorTag: null },
    { id: 'rose', name: '玫瑰绯霞', swatch: '#e592a9', hue: -25, sat: 1.15, bri: 1.03, colorTag: 'pink' },
    { id: 'jade', name: '天青玉露', swatch: '#78bfb0', hue: 145, sat: 0.92, bri: 1.02, colorTag: 'jade' },
    { id: 'sapphire', name: '星夜蓝晶', swatch: '#4a6ab5', hue: 205, sat: 1.12, bri: 0.96, colorTag: 'blue' },
    { id: 'imperial', name: '鎏金宫红', swatch: '#c54144', hue: -45, sat: 1.22, bri: 0.98, colorTag: 'red' },
    { id: 'lilac', name: '紫雾极光', swatch: '#a386d9', hue: 265, sat: 1.05, bri: 1.02, colorTag: 'purple' },
    { id: 'pearl', name: '月白珠光', swatch: '#ece8f0', hue: 0, sat: 0.22, bri: 1.16, colorTag: 'white' },
  ];

  // 10 Couture Outfits (5 Modern + 5 Ancient)
  const OUTFITS = [
    // Ancient (5)
    {
      id: 'tang_ruqun',
      name: '盛唐霓裳 · 齐胸襦裙',
      era: 'ancient',
      styles: ['华丽', '仙气', '古典'],
      color: 'pink',
      rarity: 5,
      price: 0,
      icon: '👘',
      palette: { main: '#f2a4a8', sub: '#fff4ef', accent: '#e7bd67', ribbon: '#74c6be' },
      desc: '蜜桃霞色织金齐胸襦裙，配天青描金飘逸披帛，盛唐气韵跃然纸上。',
    },
    {
      id: 'xianxia_robe',
      name: '昆仑月华 · 广袖流仙裙',
      era: 'ancient',
      styles: ['清冷', '仙气', '优雅'],
      color: 'blue',
      rarity: 5,
      price: 0,
      icon: '🌙',
      palette: { main: '#c4dcf5', sub: '#f5faff', accent: '#dbe6ff', ribbon: '#8ab7e8' },
      desc: '月白冰蓝渐变层叠轻纱，流云仙鹤银丝绣纹，如九天谪仙临尘。',
    },
    {
      id: 'ming_mamian',
      name: '凤华织金 · 明制马面裙',
      era: 'ancient',
      styles: ['华丽', '端庄', '古典'],
      color: 'red',
      rarity: 5,
      price: 0,
      icon: '🏮',
      palette: { main: '#b82c36', sub: '#fdf6ea', accent: '#e3b85e', ribbon: '#398a88' },
      desc: '正宫朱砂织金马面褶裙配象牙立领琵琶袖袄，点翠珍珠云肩尽显华贵。',
    },
    {
      id: 'song_beizi',
      name: '江南烟雨 · 宋制青黛褙子',
      era: 'ancient',
      styles: ['清冷', '优雅', '温婉'],
      color: 'jade',
      rarity: 4,
      price: 0,
      icon: '🎋',
      palette: { main: '#6ea8a1', sub: '#f7f4ec', accent: '#3d636e', ribbon: '#b5d6ce' },
      desc: '天青细纱长褙子配月白百褶裙，墨竹镶边，宛若雨巷撑伞画中人。',
    },
    {
      id: 'dunhuang_fly',
      name: '敦煌飞天 · 鎏金青金舞衣',
      era: 'ancient',
      styles: ['华丽', '仙气', '飒爽'],
      color: 'gold',
      rarity: 5,
      price: 140,
      icon: '🪷',
      palette: { main: '#335d99', sub: '#df6c4f', accent: '#f1c462', ribbon: '#f4b55c' },
      desc: '青金石蓝与朱砂鎏金交织，璎珞珠串垂坠，大漠飞天流光溢彩。',
    },
    // Modern (5)
    {
      id: 'starlight_gown',
      name: '星辰夜曲 · 高定鱼尾礼服',
      era: 'modern',
      styles: ['华丽', '优雅', '浪漫'],
      color: 'blue',
      rarity: 5,
      price: 0,
      icon: '👗',
      palette: { main: '#253263', sub: '#485da3', accent: '#f3d48c', ribbon: '#a5b9f2' },
      desc: '午夜星蓝丝缎抹胸高定长裙，缀满香槟金星座刺绣与碎钻薄纱拖尾。',
    },
    {
      id: 'paris_tweed',
      name: '香榭丽舍 · 法式名媛套装',
      era: 'modern',
      styles: ['甜美', '优雅', '摩登'],
      color: 'pink',
      rarity: 4,
      price: 0,
      icon: '🎀',
      palette: { main: '#faf1e6', sub: '#f2b7c6', accent: '#dfb56a', ribbon: '#e698ad' },
      desc: '象牙白粗花呢山茶花金扣短外套，配蜜桃粉百褶真丝裙与珍珠玛丽珍鞋。',
    },
    {
      id: 'crimson_velvet',
      name: '绯红魅影 · 红毯丝绒长裙',
      era: 'modern',
      styles: ['华丽', '飒爽', '摩登'],
      color: 'red',
      rarity: 5,
      price: 0,
      icon: '🌹',
      palette: { main: '#8c172b', sub: '#c92e46', accent: '#f0c778', ribbon: '#5e0c1b' },
      desc: '酒红天鹅绒露肩高开叉红毯礼服，鎏金腰链勾勒身姿，气场全开。',
    },
    {
      id: 'neo_cheongsam',
      name: '青瓷月影 · 摩登新中式旗袍',
      era: 'both',
      styles: ['优雅', '摩登', '古典'],
      color: 'jade',
      rarity: 5,
      price: 0,
      icon: '🫖',
      palette: { main: '#7cc2b2', sub: '#eefaf6', accent: '#e5c174', ribbon: '#ffffff' },
      desc: '新中式青瓷提花改良小旗袍，缀珍珠盘扣与现代不对称轻纱拖尾，古今交融！',
    },
    {
      id: 'aurora_party',
      name: '极光幻紫 · 星钻派对短裙',
      era: 'modern',
      styles: ['甜美', '浪漫', '摩登'],
      color: 'purple',
      rarity: 5,
      price: 120,
      icon: '✨',
      palette: { main: '#9b7be0', sub: '#f5b8da', accent: '#e6f0ff', ribbon: '#c6a8ff' },
      desc: '幻彩薰衣草紫与星粉层叠蓬蓬纱裙，泡泡袖缀星钻银链，闪耀派对焦点。',
    },
  ];

  // 8 Hairstyles (4 Ancient + 4 Modern)
  const HAIRSTYLES = [
    { id: 'tang_updo', name: '盛唐凌云双环髻', era: 'ancient', styles: ['华丽', '古典'], rarity: 5, price: 0, icon: '🪮', defaultDye: 'obsidian' },
    { id: 'xianxia_flow', name: '昆仑半挽流云发', era: 'ancient', styles: ['仙气', '清冷', '优雅'], rarity: 5, price: 0, icon: '🌊', defaultDye: 'obsidian' },
    { id: 'jiangnan_low', name: '江南温婉堕马髻', era: 'ancient', styles: ['温婉', '古典', '优雅'], rarity: 4, price: 0, icon: '🌿', defaultDye: 'obsidian' },
    { id: 'ancient_twins', name: '青丝灵动双丫髻', era: 'ancient', styles: ['甜美', '古典'], rarity: 4, price: 0, icon: '🌸', defaultDye: 'obsidian' },
    { id: 'paris_waves', name: '法式浪漫大波浪', era: 'modern', styles: ['优雅', '浪漫', '华丽'], rarity: 5, price: 0, icon: '💫', defaultDye: 'chestnut' },
    { id: 'hime_straight', name: '丝滑缎面公主切', era: 'both', styles: ['飒爽', '清冷', '摩登'], rarity: 4, price: 0, icon: '🖤', defaultDye: 'obsidian' },
    { id: 'sweet_twintails', name: '星光微卷双马尾', era: 'modern', styles: ['甜美', '浪漫'], rarity: 4, price: 0, icon: '🎀', defaultDye: 'sakura' },
    { id: 'couture_bun', name: '高定优雅法式低盘', era: 'modern', styles: ['优雅', '端庄', '摩登'], rarity: 5, price: 0, icon: '👑', defaultDye: 'champagne' },
  ];

  // Independent 4-Layer Makeup Catalog
  const MAKEUP_EYES = [
    { id: 'amber_gold', name: '蜜糖琥珀星瞳', era: 'both', styles: ['优雅', '甜美'], color: 'gold', irisTop: '#5e3418', irisMid: '#b57435', irisBot: '#f5cc7d', shadow: 'rgba(218,142,118,0.34)', shimmer: '#ffecc2' },
    { id: 'sapphire_star', name: '星河蓝宝石瞳', era: 'modern', styles: ['华丽', '浪漫'], color: 'blue', irisTop: '#162859', irisMid: '#3767bd', irisBot: '#94d0ff', shadow: 'rgba(116,138,218,0.36)', shimmer: '#dcebff' },
    { id: 'moon_silver', name: '清冷月华银瞳', era: 'ancient', styles: ['清冷', '仙气'], color: 'white', irisTop: '#3e4d66', irisMid: '#7d92b5', irisBot: '#dce8ff', shadow: 'rgba(155,180,218,0.32)', shimmer: '#ffffff' },
    { id: 'peach_sunset', name: '醉桃落霞绯瞳', era: 'ancient', styles: ['仙气', '古典', '甜美'], color: 'pink', irisTop: '#6b223b', irisMid: '#c95a7e', irisBot: '#ffc2d6', shadow: 'rgba(224,104,122,0.40)', shimmer: '#ffdbe6' },
    { id: 'amethyst', name: '紫晶幻梦星瞳', era: 'modern', styles: ['浪漫', '摩登'], color: 'purple', irisTop: '#3c1f6e', irisMid: '#8356c9', irisBot: '#dfc4ff', shadow: 'rgba(164,112,218,0.36)', shimmer: '#f0dcff' },
    { id: 'jade_ink', name: '江南烟翠琉璃瞳', era: 'ancient', styles: ['清冷', '温婉'], color: 'jade', irisTop: '#1d4c4d', irisMid: '#4c948e', irisBot: '#b6ebe2', shadow: 'rgba(92,158,146,0.32)', shimmer: '#d8fff7' },
    { id: 'crimson_fox', name: '青丘赤焰狐眸', era: 'ancient', styles: ['华丽', '飒爽', '仙气'], color: 'red', irisTop: '#63141c', irisMid: '#bf343d', irisBot: '#ffad85', shadow: 'rgba(205,62,64,0.42)', shimmer: '#ffd89e' },
    { id: 'rose_cat', name: '摩登猫眼玫瑰棕', era: 'modern', styles: ['飒爽', '摩登', '优雅'], color: 'gold', irisTop: '#3b2429', irisMid: '#8a525c', irisBot: '#e3b2aa', shadow: 'rgba(150,82,96,0.38)', shimmer: '#ffe4cf' },
  ];

  const MAKEUP_BLUSH = [
    { id: 'peach_soft', name: '蜜桃初绽微醺', era: 'both', styles: ['甜美', '优雅'], color: 'rgba(244, 146, 158, 0.36)', styleType: 'soft' },
    { id: 'classical_rouge', name: '古典落霞胭脂', era: 'ancient', styles: ['古典', '华丽'], color: 'rgba(224, 96, 108, 0.42)', styleType: 'temple' },
    { id: 'drunk_eye', name: '微醺眼下腮红', era: 'modern', styles: ['甜美', '浪漫'], color: 'rgba(245, 118, 146, 0.44)', styleType: 'undereye' },
    { id: 'apricot_nude', name: '奶杏日杂清透', era: 'modern', styles: ['优雅', '摩登'], color: 'rgba(232, 152, 122, 0.32)', styleType: 'soft' },
    { id: 'snow_plum', name: '清冷雪梅淡红', era: 'ancient', styles: ['清冷', '仙气'], color: 'rgba(232, 134, 156, 0.28)', styleType: 'soft' },
    { id: 'none', name: '澄澈裸感无腮', era: 'both', styles: ['清冷'], color: 'rgba(0,0,0,0)', styleType: 'none' },
  ];

  const MAKEUP_LIPS = [
    { id: 'rose_velvet', name: '玫瑰豆沙水光', era: 'both', styles: ['优雅', '温婉'], fill: '#cf6776', inner: '#a63e50', gloss: 0.72 },
    { id: 'imperial_red', name: '正宫朱砂点绛', era: 'ancient', styles: ['华丽', '古典', '飒爽'], fill: '#c82d39', inner: '#8f121e', gloss: 0.62 },
    { id: 'cherry_jelly', name: '樱桃果冻镜面', era: 'modern', styles: ['甜美', '浪漫'], fill: '#e85d7c', inner: '#c43154', gloss: 0.92 },
    { id: 'berry_wine', name: '红毯浆果酒红', era: 'modern', styles: ['华丽', '飒爽', '摩登'], fill: '#8c223c', inner: '#570e21', gloss: 0.68 },
    { id: 'petal_bite', name: '古风花瓣咬唇', era: 'ancient', styles: ['仙气', '温婉', '甜美'], fill: '#ea8d9a', inner: '#c9455a', gloss: 0.58 },
    { id: 'milk_peach', name: '蜜桃乌龙裸粉', era: 'modern', styles: ['甜美', '优雅'], fill: '#e3908c', inner: '#c46a68', gloss: 0.76 },
    { id: 'mermaid_shimmer', name: '星钻人鱼姬唇', era: 'modern', styles: ['浪漫', '华丽'], fill: '#e072a4', inner: '#b33b76', gloss: 0.96 },
  ];

  const MAKEUP_ADORN = [
    { id: 'none', name: '清透素额', era: 'both', styles: ['优雅', '清冷'], icon: '○' },
    { id: 'plum_huadian', name: '古代朱砂落梅花钿', era: 'ancient', styles: ['古典', '华丽', '温婉'], icon: '🌺' },
    { id: 'gold_crescent', name: '鎏金步月额纹', era: 'ancient', styles: ['仙气', '清冷', '华丽'], icon: '🌙' },
    { id: 'fox_flame', name: '青丘赤焰眉心印', era: 'ancient', styles: ['仙气', '华丽', '飒爽'], icon: '🔥' },
    { id: 'lotus_mianye', name: '盛唐莲花面靥', era: 'ancient', styles: ['古典', '甜美'], icon: '🪷' },
    { id: 'pearl_tears', name: '现代眼下珍珠泪钻', era: 'modern', styles: ['浪漫', '优雅', '华丽'], icon: '🫧' },
    { id: 'star_crystals', name: '星月银钻高定贴', era: 'modern', styles: ['华丽', '摩登', '浪漫'], icon: '✦' },
    { id: 'sun_freckles', name: '法式微雀斑小金星', era: 'modern', styles: ['甜美', '摩登'], icon: '✨' },
  ];

  // 8 Luxury Headpieces (4 Ancient + 4 Modern) + None
  const HEADPIECES = [
    { id: 'none', name: '不佩戴头饰', era: 'both', styles: ['清冷'], color: 'none', rarity: 1, price: 0, icon: '✕' },
    { id: 'phoenix_buyao', name: '鎏金点翠凤凰步摇', era: 'ancient', styles: ['华丽', '古典', '端庄'], color: 'gold', rarity: 5, price: 0, icon: '🦚' },
    { id: 'jade_magnolia', name: '白玉兰花流苏发簪', era: 'ancient', styles: ['清冷', '仙气', '温婉'], color: 'white', rarity: 5, price: 0, icon: '🤍' },
    { id: 'nine_phoenix_crown', name: '东珠九凤御金冠', era: 'ancient', styles: ['华丽', '端庄', '古典'], color: 'red', rarity: 5, price: 130, icon: '🏯' },
    { id: 'jade_forehead', name: '青玉玲珑垂珠抹额', era: 'ancient', styles: ['仙气', '温婉', '古典'], color: 'jade', rarity: 4, price: 0, icon: '💠' },
    { id: 'sapphire_tiara', name: '星月蓝宝石皇冠', era: 'modern', styles: ['华丽', '浪漫', '优雅'], color: 'blue', rarity: 5, price: 0, icon: '👑' },
    { id: 'paris_veil_hat', name: '法式珍珠网纱礼帽', era: 'modern', styles: ['优雅', '摩登', '浪漫'], color: 'pink', rarity: 5, price: 0, icon: '🎩' },
    { id: 'velvet_star_bow', name: '丝绒星钻蝴蝶结发箍', era: 'modern', styles: ['甜美', '摩登'], color: 'red', rarity: 4, price: 0, icon: '🎀' },
    { id: 'crystal_halo', name: '极光碎钻星辰发冠', era: 'both', styles: ['浪漫', '仙气', '华丽'], color: 'purple', rarity: 5, price: 110, icon: '🌟' },
  ];

  // 8 Signature Scepters / Handhelds (with bespoke Canvas particle FX!)
  const SCEPTERS = [
    { id: 'none', name: '空手优雅仪态', era: 'both', styles: ['清冷'], color: 'none', rarity: 1, price: 0, icon: '✕', fx: 'none' },
    { id: 'lotus_lantern', name: '琉璃荷花宫灯手杖', era: 'ancient', styles: ['华丽', '古典', '仙气'], color: 'pink', rarity: 5, price: 0, icon: '🏮', fx: 'fireflies' },
    { id: 'jade_staff', name: '昆仑白玉仙灵法杖', era: 'ancient', styles: ['清冷', '仙气', '优雅'], color: 'blue', rarity: 5, price: 0, icon: '🪄', fx: 'celestial' },
    { id: 'gold_fan', name: '鎏金牡丹玉骨折扇', era: 'ancient', styles: ['古典', '温婉', '优雅'], color: 'gold', rarity: 4, price: 0, icon: '🪭', fx: 'goldleaf' },
    { id: 'plum_umbrella', name: '江南绘梅油纸伞', era: 'ancient', styles: ['温婉', '清冷', '古典'], color: 'jade', rarity: 5, price: 100, icon: '☂️', fx: 'petals' },
    { id: 'star_scepter', name: '星辰星盘水晶权杖', era: 'modern', styles: ['华丽', '浪漫', '摩登'], color: 'blue', rarity: 5, price: 0, icon: '🔮', fx: 'stardust' },
    { id: 'rosegold_cane', name: '玫瑰金钻石名媛手杖', era: 'modern', styles: ['优雅', '飒爽', '摩登'], color: 'gold', rarity: 5, price: 0, icon: '🦯', fx: 'champagne' },
    { id: 'amethyst_wand', name: '紫晶蔷薇魔法长杖', era: 'modern', styles: ['浪漫', '甜美', '华丽'], color: 'purple', rarity: 5, price: 110, icon: '💐', fx: 'lilac' },
    { id: 'lace_parasol', name: '纯白珍珠蕾丝洋伞', era: 'both', styles: ['甜美', '优雅', '浪漫'], color: 'white', rarity: 4, price: 0, icon: '⛱️', fx: 'bokeh' },
  ];

  // 5 Selectable Companion Pets (Ragdoll uses real AI-painted transparent PNG!)
  const PETS = [
    {
      id: 'ragdoll',
      name: '星蓝布偶猫 · 露娜',
      era: 'modern',
      styles: ['优雅', '甜美', '华丽'],
      color: 'blue',
      rarity: 5,
      price: 0,
      icon: '🐱',
      image: 'assets/pets/pet_ragdoll.png',
      // Normalized anchor coordinates inside pet bounding box (0..1)
      anchors: { head: { x: 0.44, y: 0.19, scale: 0.92 }, neck: { x: 0.44, y: 0.46, scale: 1.0 }, back: { x: 0.56, y: 0.56, scale: 1.05 }, charm: { x: 0.16, y: 0.30 } },
      quotes: {
        happy: ['喵呜~ 主人今天的穿搭太耀眼啦！', '蓝宝石眼睛都被主人迷住啦✨', '我们就是全场最优雅的搭档喵~'],
        pet: ['呼噜呼噜~ 最喜欢被主人摸头啦♥', '喵~ 再多摸一下嘛！', '软乎乎地贴贴主人~'],
        clash: ['喵？古今混搭得有点奇妙呢~', '歪头观察中…要不要给我换件呼应的小披风？'],
      },
    },
    {
      id: 'fox',
      name: '青丘九尾灵狐 · 灼华',
      era: 'ancient',
      styles: ['仙气', '华丽', '古典'],
      color: 'pink',
      rarity: 5,
      price: 0,
      icon: '🦊',
      anchors: { head: { x: 0.43, y: 0.25, scale: 0.88 }, neck: { x: 0.44, y: 0.50, scale: 0.94 }, back: { x: 0.54, y: 0.58, scale: 0.98 }, charm: { x: 0.16, y: 0.26 } },
      quotes: {
        happy: ['嘤嘤~ 仙姿绝代，本狐愿伴君游九天！', '九条尾巴都开心得摇出桃花啦🌸', '如此风华，青丘亦无双色~'],
        pet: ['哼哼…也就准许主人摸本灵狐的耳朵♥', '尾巴毛很软吧，只给你摸哟~', '灵力满满，今天定能拿 SSS！'],
        clash: ['嗯？这身打扮倒是跳脱三界之外呢~', '给本狐戴上古风长命锁会更登对哦！'],
      },
    },
    {
      id: 'rabbit',
      name: '广寒白玉兔 · 望舒',
      era: 'ancient',
      styles: ['清冷', '甜美', '仙气'],
      color: 'white',
      rarity: 4,
      price: 0,
      icon: '🐰',
      anchors: { head: { x: 0.46, y: 0.32, scale: 0.84 }, neck: { x: 0.46, y: 0.56, scale: 0.90 }, back: { x: 0.55, y: 0.64, scale: 0.92 }, charm: { x: 0.18, y: 0.28 } },
      quotes: {
        happy: ['月宫桂花香都不及主人今日明媚🌙', '耳朵竖起来啦，这套清雅极了！', '蹦蹦跳跳~ 我们一起去赴月下雅集吧！'],
        pet: ['软绵绵~ 玉兔开心得转圈圈♥', '长耳朵挠痒痒好舒服呀~'],
        clash: ['咦？这个风格好新鲜，兔子正在努力理解！', '戴朵小玉兰花饰，咱俩就超搭啦~'],
      },
    },
    {
      id: 'corgi',
      name: '奶霜皇家柯基 · 伯爵',
      era: 'modern',
      styles: ['甜美', '摩登', '优雅'],
      color: 'gold',
      rarity: 4,
      price: 0,
      icon: '🐶',
      anchors: { head: { x: 0.44, y: 0.24, scale: 0.94 }, neck: { x: 0.45, y: 0.50, scale: 1.0 }, back: { x: 0.56, y: 0.58, scale: 1.0 }, charm: { x: 0.15, y: 0.26 } },
      quotes: {
        happy: ['汪！红毯焦点非我们莫属✨', '小短腿已经准备好陪主人走秀啦！', '香槟金色和本伯爵的毛色绝配！'],
        pet: ['汪呜~ 开心到摇起小屁股♥', '摸摸头，给你满分好心情！'],
        clash: ['汪？主人今天在玩时空穿越吗！', '快给本伯爵戴上小皇冠或贝雷帽吧~'],
      },
    },
    {
      id: 'dragon',
      name: '祥云小白龙 · 沧溟',
      era: 'ancient',
      styles: ['仙气', '华丽', '清冷', '飒爽'],
      color: 'jade',
      rarity: 5,
      price: 150,
      icon: '🐉',
      anchors: { head: { x: 0.44, y: 0.25, scale: 0.86 }, neck: { x: 0.45, y: 0.48, scale: 0.90 }, back: { x: 0.54, y: 0.58, scale: 0.92 }, charm: { x: 0.14, y: 0.24 } },
      quotes: {
        happy: ['吟~ 瑞气千条，此装可镇四海八荒！', '祥云环绕，主人气场已至化境✨', '腾云驾雾也要紧随主人左右！'],
        pet: ['本小龙的龙角可不是谁都能摸的…好吧给你摸♥', '珠光闪闪，灵气充沛！'],
        clash: ['有趣！竟有跨越古今的奇思妙想~', '配上玉佩或云肩，人龙共鸣更强哦！'],
      },
    },
  ];

  // 4-Slot Pet Dress-Up Accessories (20 bespoke painted items!)
  const PET_HATS = [
    { id: 'none', name: '清爽露耳', era: 'both', styles: ['清冷'], color: 'none', icon: '✕' },
    { id: 'mini_crown', name: '迷你水晶小皇冠', era: 'modern', styles: ['华丽', '优雅'], color: 'gold', icon: '👑' },
    { id: 'pearl_beret', name: '法式珍珠贝雷帽', era: 'modern', styles: ['甜美', '摩登', '优雅'], color: 'pink', icon: '👒' },
    { id: 'tiger_hat', name: '古风绣花虎头帽', era: 'ancient', styles: ['古典', '甜美', '华丽'], color: 'red', icon: '🐯' },
    { id: 'jade_pin', name: '玉兰流苏小发簪', era: 'ancient', styles: ['清冷', '仙气', '温婉'], color: 'white', icon: '🪷' },
    { id: 'star_bow', name: '星月丝绒蝴蝶结', era: 'both', styles: ['浪漫', '甜美'], color: 'purple', icon: '🎀' },
  ];

  const PET_COLLARS = [
    { id: 'none', name: '无颈饰', era: 'both', styles: ['清冷'], color: 'none', icon: '✕' },
    { id: 'pearl_bow', name: '丝绒珍珠蝴蝶结', era: 'modern', styles: ['优雅', '甜美', '华丽'], color: 'pink', icon: '🎗️' },
    { id: 'gold_lock', name: '古风鎏金长命锁', era: 'ancient', styles: ['华丽', '古典', '端庄'], color: 'gold', icon: '🔒' },
    { id: 'jade_bell', name: '翡翠红绳小铃铛', era: 'ancient', styles: ['古典', '温婉', '甜美'], color: 'jade', icon: '🔔' },
    { id: 'diamond_lace', name: '星钻蕾丝贵族圈', era: 'modern', styles: ['华丽', '浪漫', '摩登'], color: 'blue', icon: '💎' },
    { id: 'jade_tassel', name: '白玉流苏平安扣', era: 'both', styles: ['清冷', '仙气', '优雅'], color: 'white', icon: '🟢' },
  ];

  const PET_OUTFITS = [
    { id: 'none', name: '蓬松自然毛发', era: 'both', styles: ['清冷'], color: 'none', icon: '✕' },
    { id: 'velvet_cape', name: '酒红天鹅绒金边披风', era: 'modern', styles: ['华丽', '优雅', '飒爽'], color: 'red', icon: '🧥' },
    { id: 'cloud_collar', name: '古风点翠织金小云肩', era: 'ancient', styles: ['华丽', '古典', '端庄'], color: 'jade', icon: '🧣' },
    { id: 'sakura_tutu', name: '樱花粉蕾丝小蓬裙', era: 'modern', styles: ['甜美', '浪漫'], color: 'pink', icon: '🩰' },
    { id: 'celestial_ribbon', name: '月白仙气轻纱披帛', era: 'ancient', styles: ['仙气', '清冷', '优雅'], color: 'blue', icon: '🌬️' },
    { id: 'tweed_shawl', name: '香槟名媛粗花呢披肩', era: 'modern', styles: ['摩登', '优雅'], color: 'gold', icon: '🤎' },
  ];

  const PET_CHARMS = [
    { id: 'none', name: '无漂浮挂件', era: 'both', styles: ['清冷'], color: 'none', icon: '✕' },
    { id: 'mini_wand', name: '漂浮迷你星辰魔杖', era: 'modern', styles: ['浪漫', '华丽', '甜美'], color: 'blue', icon: '🪄' },
    { id: 'mini_lantern', name: '环绕琉璃小荷灯', era: 'ancient', styles: ['古典', '仙气', '华丽'], color: 'pink', icon: '🏮' },
    { id: 'star_halo', name: '璀璨星尘金光环', era: 'both', styles: ['华丽', '仙气', '浪漫'], color: 'gold', icon: '💫' },
    { id: 'peach_aura', name: '青丘飘落桃花瓣', era: 'ancient', styles: ['仙气', '古典', '温婉'], color: 'pink', icon: '🌸' },
    { id: 'heart_bubbles', name: '心动粉金爱心泡', era: 'modern', styles: ['甜美', '浪漫'], color: 'pink', icon: '💗' },
  ];

  // 6 Scenes (including real AI-painted scene_gala.jpg!)
  const SCENES = [
    { id: 'gala', name: '星耀红毯大殿', era: 'modern', styles: ['华丽', '优雅', '摩登'], color: 'red', icon: '🏛️', image: 'assets/scenes/scene_gala.jpg', defaultFx: 'stardust' },
    { id: 'paris', name: '巴黎星夜露台', era: 'modern', styles: ['浪漫', '优雅'], color: 'blue', icon: '🌃', defaultFx: 'stardust' },
    { id: 'teahouse', name: '樱花日光花厅', era: 'modern', styles: ['甜美', '优雅', '浪漫'], color: 'pink', icon: '🌸', defaultFx: 'sakura' },
    { id: 'lantern', name: '长安上元灯会', era: 'ancient', styles: ['华丽', '古典'], color: 'gold', icon: '🏮', defaultFx: 'fireflies' },
    { id: 'bamboo', name: '江南月下竹梅', era: 'ancient', styles: ['清冷', '温婉', '古典'], color: 'jade', icon: '🎋', defaultFx: 'snow' },
    { id: 'celestial', name: '昆仑瑶池云巅', era: 'ancient', styles: ['仙气', '清冷', '华丽'], color: 'blue', icon: '☁️', defaultFx: 'gold' },
  ];

  const FX_MODES = [
    { id: 'sakura', name: '落樱花瓣', icon: '🌸' },
    { id: 'stardust', name: '星尘流光', icon: '✨' },
    { id: 'fireflies', name: '上元萤火', icon: '🏮' },
    { id: 'snow', name: '月夜飞雪', icon: '❄️' },
    { id: 'gold', name: '鎏金星屑', icon: '🌟' },
    { id: 'none', name: '纯净无粒子', icon: '○' },
  ];

  // 6 Hidden Set / Bond Combos (Triggers live resonance pill + bonus evaluation score!)
  const HIDDEN_BONDS = [
    {
      id: 'qingqiu_xianzi',
      name: '青丘仙姿',
      bonus: 12,
      hint: '古代华服 + 九尾灵狐 + 荷花宫灯/玉骨折扇 + 花钿或狐火印',
      check: (s) =>
        ['tang_ruqun', 'xianxia_robe', 'dunhuang_fly'].includes(s.outfit) &&
        s.pet === 'fox' &&
        ['lotus_lantern', 'gold_fan', 'jade_staff'].includes(s.scepter) &&
        ['plum_huadian', 'fox_flame', 'gold_crescent'].includes(s.makeupAdorn),
    },
    {
      id: 'starlight_queen',
      name: '星河女皇',
      bonus: 12,
      hint: '星辰夜曲礼服 + 星月蓝宝石皇冠 + 星辰水晶权杖 + 宠物小皇冠或星钻颈圈',
      check: (s) =>
        s.outfit === 'starlight_gown' &&
        ['sapphire_tiara', 'crystal_halo'].includes(s.headpiece) &&
        s.scepter === 'star_scepter' &&
        (s.petHat === 'mini_crown' || s.petCollar === 'diamond_lace'),
    },
    {
      id: 'imperial_phoenix',
      name: '凤仪盛世',
      bonus: 12,
      hint: '明制织金马面裙/盛唐襦裙 + 凤凰步摇/九凤金冠 + 宠物长命锁或织金云肩',
      check: (s) =>
        ['ming_mamian', 'tang_ruqun'].includes(s.outfit) &&
        ['phoenix_buyao', 'nine_phoenix_crown'].includes(s.headpiece) &&
        (s.petCollar === 'gold_lock' || s.petOutfit === 'cloud_collar'),
    },
    {
      id: 'paris_aristocrat',
      name: '香榭贵族双星',
      bonus: 10,
      hint: '法式名媛套装/绯红丝绒裙 + 法式礼帽/蝴蝶结 + 玫瑰金手杖/蕾丝洋伞 + 布偶猫或柯基穿披风/贝雷帽',
      check: (s) =>
        ['paris_tweed', 'crimson_velvet'].includes(s.outfit) &&
        ['paris_veil_hat', 'velvet_star_bow'].includes(s.headpiece) &&
        ['rosegold_cane', 'lace_parasol'].includes(s.scepter) &&
        ['ragdoll', 'corgi'].includes(s.pet) &&
        (s.petHat === 'pearl_beret' || s.petOutfit === 'velvet_cape' || s.petOutfit === 'tweed_shawl'),
    },
    {
      id: 'moon_celestial',
      name: '广寒仙梦',
      bonus: 12,
      hint: '昆仑广袖流仙裙 + 白玉兰发簪/垂珠抹额 + 昆仑白玉法杖 + 广寒玉兔或小白龙',
      check: (s) =>
        s.outfit === 'xianxia_robe' &&
        ['jade_magnolia', 'jade_forehead'].includes(s.headpiece) &&
        s.scepter === 'jade_staff' &&
        ['rabbit', 'dragon'].includes(s.pet),
    },
    {
      id: 'dual_era_muse',
      name: '古今绝代 · 国潮缪斯',
      bonus: 14,
      hint: '摩登新中式青瓷旗袍 + 任意古代与现代元素精妙混搭 + 已给宠物佩戴至少2件饰品',
      check: (s) => {
        const petAccCount = [s.petHat, s.petCollar, s.petOutfit, s.petCharm].filter((v) => v && v !== 'none').length;
        return s.outfit === 'neo_cheongsam' && s.headpiece !== 'none' && s.scepter !== 'none' && petAccCount >= 2;
      },
    },
  ];

  // 9 Curated Story Challenges (3 Modern + 3 Ancient + 3 Dual-Era Crossover!)
  const CHALLENGES = [
    {
      id: 'c_gala',
      title: '星耀红毯首映夜',
      era: 'modern',
      eraLabel: '现代高定',
      scene: 'gala',
      desc: '顶级高定电影节红毯之夜，镁光灯聚焦全场，请用华丽现代礼服、璀璨头饰与权杖惊艳四座。',
      preferredStyles: ['华丽', '优雅', '摩登'],
      preferredColors: ['blue', 'red', 'gold'],
      requireScepter: true,
      requirePetDressed: true,
      hints: ['现代高定礼服', '华丽/优雅', '推荐手持权杖', '宠物同步盛装'],
      reward: 50,
    },
    {
      id: 'c_paris',
      title: '巴黎星夜浪漫晚宴',
      era: 'modern',
      eraLabel: '现代高定',
      scene: 'paris',
      desc: '塞纳河畔的玫瑰露台晚宴，微风轻拂，需要浪漫精致的现代名媛或星空造型与爱宠共赏夜色。',
      preferredStyles: ['浪漫', '优雅', '甜美'],
      preferredColors: ['blue', 'pink', 'purple'],
      requireScepter: true,
      requirePetDressed: true,
      hints: ['浪漫优雅现代装', '珍珠/星钻妆容', '布偶猫/柯基加分'],
      reward: 50,
    },
    {
      id: 'c_tea',
      title: '樱花日光复古下午茶',
      era: 'modern',
      eraLabel: '现代高定',
      scene: 'teahouse',
      desc: '午后阳光洒满樱花玻璃花厅，换上甜美轻盈的现代装扮，与戴着精致帽饰的萌宠共度茶歇。',
      preferredStyles: ['甜美', '优雅', '浪漫'],
      preferredColors: ['pink', 'white', 'gold'],
      requireScepter: false,
      requirePetDressed: true,
      hints: ['甜美粉/象牙白', '法式礼帽/蝴蝶结', '宠物贝雷帽/小蓬裙'],
      reward: 45,
    },
    {
      id: 'c_lantern',
      title: '长安上元灯会夜游',
      era: 'ancient',
      eraLabel: '古代华裳',
      scene: 'lantern',
      desc: '东风夜放花千树，火树银花不夜天。请穿戴华丽典雅的盛唐或明制古装，提一盏宫灯游赏上元！',
      preferredStyles: ['华丽', '古典', '端庄'],
      preferredColors: ['red', 'pink', 'gold'],
      requireScepter: true,
      requirePetDressed: true,
      hints: ['盛唐/明制古代华服', '步摇/凤冠+花钿', '琉璃荷花宫灯杖'],
      reward: 55,
    },
    {
      id: 'c_jiangnan',
      title: '江南烟雨月下雅集',
      era: 'ancient',
      eraLabel: '古代华裳',
      scene: 'bamboo',
      desc: '月照青竹、暗香浮动，文人雅士相聚水榭。需清雅温婉的古典风姿，切忌过于繁复浮夸。',
      preferredStyles: ['清冷', '温婉', '古典'],
      preferredColors: ['jade', 'white', 'blue'],
      requireScepter: true,
      requirePetDressed: true,
      hints: ['宋制褙子/清冷仙裙', '天青/月白冷色调', '玉骨折扇/绘梅油纸伞'],
      reward: 55,
    },
    {
      id: 'c_kunlun',
      title: '昆仑瑶池仙会盛典',
      era: 'ancient',
      eraLabel: '古代华裳',
      scene: 'celestial',
      desc: '九重云巅仙雾缭绕，携灵狐、玉兔或祥云小白龙赴宴，展现不食人间烟火的仙灵气韵。',
      preferredStyles: ['仙气', '清冷', '华丽'],
      preferredColors: ['blue', 'white', 'gold'],
      requireScepter: true,
      requirePetDressed: true,
      hints: ['广袖流仙裙/敦煌飞天', '白玉仙杖+额纹', '灵狐/玉兔/小白龙'],
      reward: 65,
    },
    {
      id: 'c_guochao',
      title: '国潮新中式高定大秀',
      era: 'crossover',
      eraLabel: '古今跨界',
      scene: 'gala',
      desc: '国际时装周压轴大秀！打破古今界限，将东方古典韵味与现代摩登剪裁融为一体，惊艳世界。',
      preferredStyles: ['优雅', '摩登', '古典'],
      preferredColors: ['jade', 'gold', 'red'],
      requireScepter: true,
      requirePetDressed: true,
      hints: ['新中式青瓷旗袍王牌', '古今头饰/手杖巧混搭', '萌宠装扮点睛'],
      reward: 70,
    },
    {
      id: 'c_timetravel',
      title: '穿越千年的时空舞会',
      era: 'crossover',
      eraLabel: '古今跨界',
      scene: 'paris',
      desc: '一位古代仙子误入现代星夜派对！请故意保留鲜明的「古今碰撞美学」，同时保持色彩和谐统一。',
      preferredStyles: ['浪漫', '仙气', '华丽'],
      preferredColors: ['blue', 'purple', 'pink'],
      requireScepter: true,
      requirePetDressed: true,
      hints: ['古代与现代单品同框', '保持同色系和谐', '星钻或月纹妆容'],
      reward: 75,
    },
    {
      id: 'c_petball',
      title: '灵宠与女王的星月之约',
      era: 'crossover',
      eraLabel: '古今跨界',
      scene: 'celestial',
      desc: '今晚的主角不仅是你，更是身旁的萌宠！请把宠物从头到脚精心装扮，与主人达成极致 CP 默契。',
      preferredStyles: ['华丽', '甜美', '浪漫'],
      preferredColors: ['gold', 'pink', 'blue'],
      requireScepter: true,
      requirePetDressed: true,
      petWeightBoost: true,
      hints: ['宠物4槽位全穿戴', '人宠同色系/同风格', '触发隐藏羁绊冲SSS'],
      reward: 80,
    },
  ];

  // Helper lookup maps
  const byId = (arr) => Object.fromEntries(arr.map((x) => [x.id, x]));
  const MAP = {
    outfits: byId(OUTFITS),
    hairstyles: byId(HAIRSTYLES),
    hairDyes: byId(HAIR_DYES),
    outfitDyes: byId(OUTFIT_DYES),
    eyes: byId(MAKEUP_EYES),
    blush: byId(MAKEUP_BLUSH),
    lips: byId(MAKEUP_LIPS),
    adorn: byId(MAKEUP_ADORN),
    headpieces: byId(HEADPIECES),
    scepters: byId(SCEPTERS),
    pets: byId(PETS),
    petHats: byId(PET_HATS),
    petCollars: byId(PET_COLLARS),
    petOutfits: byId(PET_OUTFITS),
    petCharms: byId(PET_CHARMS),
    scenes: byId(SCENES),
    challenges: byId(CHALLENGES),
  };

  // Color harmony groups
  const HARMONY_PAIRS = {
    gold: ['red', 'pink', 'white', 'blue', 'jade', 'black', 'gold'],
    white: ['blue', 'pink', 'jade', 'purple', 'gold', 'red', 'white'],
    pink: ['white', 'gold', 'purple', 'red', 'pink'],
    blue: ['white', 'gold', 'purple', 'jade', 'blue'],
    jade: ['white', 'gold', 'blue', 'red', 'jade'],
    red: ['gold', 'white', 'black', 'pink', 'jade', 'red'],
    purple: ['white', 'pink', 'blue', 'gold', 'purple'],
    black: ['gold', 'red', 'white', 'purple', 'blue', 'black'],
  };

  function getActiveBonds(state) {
    return HIDDEN_BONDS.filter((b) => b.check(state));
  }

  function computePetAffinity(state) {
    const outfit = MAP.outfits[state.outfit];
    const pet = MAP.pets[state.pet];
    const hat = MAP.petHats[state.petHat];
    const collar = MAP.petCollars[state.petCollar];
    const pOutfit = MAP.petOutfits[state.petOutfit];
    const charm = MAP.petCharms[state.petCharm];
    const outfitDye = MAP.outfitDyes[state.outfitDye];
    const mainColor = (outfitDye && outfitDye.colorTag) || outfit.color;

    let score = 42;
    const accs = [hat, collar, pOutfit, charm].filter((a) => a && a.id !== 'none');
    score += accs.length * 10; // up to +40 for dressing all 4 slots

    // Era resonance between owner & pet / pet accessories
    const ownerEra = outfit.era;
    if (ownerEra === 'both' || pet.era === ownerEra) score += 8;
    let eraMatches = 0;
    let colorMatches = 0;
    for (const a of accs) {
      if (a.era === 'both' || ownerEra === 'both' || a.era === ownerEra) eraMatches++;
      if (a.color === mainColor || (HARMONY_PAIRS[mainColor] && HARMONY_PAIRS[mainColor].includes(a.color))) {
        colorMatches++;
      }
    }
    score += Math.min(8, eraMatches * 3);
    score += Math.min(8, colorMatches * 2.5);
    if (getActiveBonds(state).length > 0) score += 8;

    return Math.max(25, Math.min(100, Math.round(score)));
  }

  /**
   * 5-Dimensional Intelligent Dress-Up Evaluation Engine
   * Dimensions:
   * 1. themeFit    (主题契合度)
   * 2. colorHarmony(色彩和谐度)
   * 3. styleUnity  (风格统一性)
   * 4. craftDetail (妆造与手杖点睛)
   * 5. petSynergy  (人宠CP默契)
   */
  function evaluateLook(state, challenge = null) {
    const outfit = MAP.outfits[state.outfit];
    const hair = MAP.hairstyles[state.hair];
    const hairDye = MAP.hairDyes[state.hairDye];
    const outfitDye = MAP.outfitDyes[state.outfitDye];
    const eye = MAP.eyes[state.makeupEye];
    const blush = MAP.blush[state.makeupBlush];
    const lip = MAP.lips[state.makeupLip];
    const adorn = MAP.adorn[state.makeupAdorn];
    const head = MAP.headpieces[state.headpiece];
    const scepter = MAP.scepters[state.scepter];
    const pet = MAP.pets[state.pet];
    const scene = MAP.scenes[state.scene];
    const petAccs = [
      MAP.petHats[state.petHat],
      MAP.petCollars[state.petCollar],
      MAP.petOutfits[state.petOutfit],
      MAP.petCharms[state.petCharm],
    ].filter((x) => x && x.id !== 'none');

    const mainColor = (outfitDye && outfitDye.colorTag) || outfit.color;
    const comments = [];

    // 1. Theme Fit (主题契合度)
    let themeFit = 78;
    const eraItems = [outfit, hair, head, scepter, adorn].filter((i) => i && i.id !== 'none');
    const modernCount = eraItems.filter((i) => i.era === 'modern').length;
    const ancientCount = eraItems.filter((i) => i.era === 'ancient').length;

    if (challenge) {
      if (challenge.era === 'crossover') {
        const hasMix = (modernCount >= 1 && ancientCount >= 1) || outfit.era === 'both';
        themeFit = hasMix ? 94 : 68;
        if (hasMix) comments.push('✦ 古今元素交融得恰到好处，完美切中跨时空命题！');
        else comments.push('💡 本关为「古今跨界」彩蛋题，尝试混搭新中式或古今配饰可大幅涨分！');
      } else {
        const matchCnt = eraItems.filter((i) => i.era === challenge.era || i.era === 'both').length;
        const ratio = eraItems.length ? matchCnt / eraItems.length : 1;
        themeFit = Math.round(52 + ratio * 44);
        if (scene.era === challenge.era) themeFit = Math.min(100, themeFit + 5);
        if (ratio >= 0.85) comments.push(`✦ 整体时空氛围严丝合缝，宛若置身「${challenge.title}」现场！`);
        else comments.push(`💡 部分配饰与「${challenge.eraLabel}」主题略有穿帮，统一时代单品会更惊艳。`);
      }
      // Preferred styles match
      const allStyles = [...outfit.styles, ...hair.styles, ...(head.styles || []), ...(scepter.styles || [])];
      const styleHits = challenge.preferredStyles.filter((st) => allStyles.includes(st)).length;
      themeFit = Math.min(100, Math.round(themeFit + (styleHits - 1) * 4));
    } else {
      // Free mode: reward clear era identity OR tasteful neo-Chinese fusion
      const dominant = Math.max(modernCount, ancientCount);
      const ratio = eraItems.length ? dominant / eraItems.length : 1;
      if (outfit.era === 'both') {
        themeFit = 94;
        comments.push('✦ 以新中式为核心桥梁，走出极具巧思的摩登东方风范！');
      } else if (ratio >= 0.8) {
        themeFit = 90 + (scene.era === outfit.era ? 6 : 0);
        comments.push(`✦ ${outfit.era === 'ancient' ? '古韵盎然' : '现代高定感拉满'}，与场景氛围相得益彰。`);
      } else {
        themeFit = 78;
        comments.push('✦ 大胆的古今混搭创意！若想追求古典或高定极致纯粹感，可微调头饰与手杖。');
      }
    }

    // 2. Color Harmony (色彩和谐度)
    const paletteColors = [
      mainColor,
      eye.color,
      head.color !== 'none' ? head.color : null,
      scepter.color !== 'none' ? scepter.color : null,
      hairDye.colorTag,
      ...petAccs.map((a) => a.color).filter((c) => c && c !== 'none'),
    ].filter(Boolean);

    let harmonyHits = 0;
    const allowed = HARMONY_PAIRS[mainColor] || [];
    paletteColors.forEach((c) => {
      if (c === mainColor || allowed.includes(c)) harmonyHits++;
    });
    let colorHarmony = Math.round(62 + (harmonyHits / Math.max(1, paletteColors.length)) * 36);
    if (challenge && challenge.preferredColors && challenge.preferredColors.includes(mainColor)) {
      colorHarmony = Math.min(100, colorHarmony + 6);
    }
    if (colorHarmony >= 90) {
      comments.push('🎨 全身主色调与妆容、头饰、手杖色系彼此呼应，色彩层次高级通透！');
    } else if (colorHarmony < 78) {
      comments.push('💡 可试试用「幻彩染色」调整礼服或发色，让主色与手杖、宠物饰品更和谐。');
    }

    // 3. Style Unity (风格统一性)
    const styleFreq = {};
    const styleSources = [outfit, hair, eye, lip, head, scepter, pet, ...petAccs];
    styleSources.forEach((item) => {
      if (!item || item.id === 'none' || !item.styles) return;
      item.styles.forEach((st) => {
        styleFreq[st] = (styleFreq[st] || 0) + 1;
      });
    });
    const topStyleEntry = Object.entries(styleFreq).sort((a, b) => b[1] - a[1])[0] || ['优雅', 3];
    const styleUnity = Math.max(64, Math.min(100, Math.round(58 + topStyleEntry[1] * 6.5)));

    // 4. Craftsmanship & Scepter/Makeup Highlight (妆造与手杖点睛)
    let craftDetail = 64;
    if (head.id !== 'none') craftDetail += 11 + (head.rarity >= 5 ? 3 : 0);
    if (scepter.id !== 'none') craftDetail += 13 + (scepter.rarity >= 5 ? 3 : 0);
    if (adorn.id !== 'none') craftDetail += 6;
    if (blush.id !== 'none') craftDetail += 3;
    craftDetail = Math.min(100, craftDetail);

    if (scepter.id !== 'none' && head.id !== 'none') {
      comments.push(`✨ 「${head.name}」与「${scepter.name}」形成上下视觉高光，仪式感十足！`);
    } else if (scepter.id === 'none') {
      comments.push('💡 搭配一柄契合气质的特色手杖（如水晶权杖或宫灯杖），气场分还能再涨一大截！');
    }

    // 5. Pet Synergy (人宠CP默契)
    const petSynergy = computePetAffinity(state);
    if (petSynergy >= 86) {
      comments.push(`🐾 你与「${pet.name}」默契爆棚，同频装扮堪称本场最强人宠 CP！`);
    } else if (petAccs.length < 2) {
      comments.push(`💡 别忘了切到「灵宠装扮」给 ${pet.name} 戴上小帽子、项圈或小披风，可激活高额人宠默契分！`);
    }

    // Hidden Bonds Bonus
    const activeBonds = getActiveBonds(state);
    const bondBonus = activeBonds.reduce((acc, b) => acc + b.bonus, 0);

    // Weighted total
    const petW = challenge && challenge.petWeightBoost ? 0.30 : 0.20;
    const themeW = challenge && challenge.petWeightBoost ? 0.20 : 0.25;
    let rawTotal =
      themeFit * themeW +
      colorHarmony * 0.18 +
      styleUnity * 0.17 +
      craftDetail * 0.20 +
      petSynergy * petW;

    const total = Math.min(100, Math.round(rawTotal + Math.min(15, bondBonus * 0.85)));

    let rank = 'B';
    if (total >= 95) rank = 'SSS';
    else if (total >= 90) rank = 'SS';
    else if (total >= 84) rank = 'S';
    else if (total >= 75) rank = 'A';

    // Bespoke witty titles
    let title = '「初露锋芒 · 时尚新秀」';
    if (activeBonds.length > 0 && total >= 92) {
      title = `「${activeBonds[0].name} · 绝代风华」`;
    } else if (rank === 'SSS') {
      title = outfit.era === 'ancient' ? '「倾国倾城 · 千年画中仙」' : '「万众瞩目 · 高定星河女王」';
    } else if (rank === 'SS') {
      title = topStyleEntry[0] === '清冷' ? '「月华清韵 · 惊鸿照影」' : '「流光溢彩 · 时空缪斯」';
    } else if (rank === 'S') {
      title = petSynergy >= 90 ? '「人宠绝配 · 心动满分」' : '「优雅永不过时 · 质感佳人」';
    } else if (rank === 'A') {
      title = '「独具巧思 · 灵动佳作」';
    }

    const baseReward = challenge ? challenge.reward : 25;
    const rankMul = { SSS: 1.4, SS: 1.2, S: 1.0, A: 0.75, B: 0.5 }[rank];
    const reward = Math.round(baseReward * rankMul) + activeBonds.length * 15;

    return {
      total,
      rank,
      title,
      reward,
      topStyle: topStyleEntry[0],
      activeBonds,
      dimensions: [
        { key: 'themeFit', label: '主题契合', value: themeFit },
        { key: 'colorHarmony', label: '色彩和谐', value: colorHarmony },
        { key: 'styleUnity', label: '风格统一', value: styleUnity },
        { key: 'craftDetail', label: '妆杖点睛', value: craftDetail },
        { key: 'petSynergy', label: '人宠默契', value: petSynergy },
      ],
      comments: comments.slice(0, 4),
    };
  }

  return {
    HAIR_DYES,
    OUTFIT_DYES,
    OUTFITS,
    HAIRSTYLES,
    MAKEUP_EYES,
    MAKEUP_BLUSH,
    MAKEUP_LIPS,
    MAKEUP_ADORN,
    HEADPIECES,
    SCEPTERS,
    PETS,
    PET_HATS,
    PET_COLLARS,
    PET_OUTFITS,
    PET_CHARMS,
    SCENES,
    FX_MODES,
    HIDDEN_BONDS,
    CHALLENGES,
    MAP,
    getActiveBonds,
    computePetAffinity,
    evaluateLook,
  };
})();
