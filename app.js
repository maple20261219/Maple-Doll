(() => {
  'use strict';

  const RAIL_CATEGORIES = [
    { key: 'Hair',     label: '发型', icon: '✂' },
    { key: 'Face',     label: '脸型', icon: '☺' },
    { key: 'Skin',     label: '肤色', icon: '◔' },
    { key: 'Cap',      label: '帽子', icon: '🎩' },
    { key: 'Longcoat', label: '套服', icon: '👗' },
    { key: 'Coat',     label: '上衣', icon: '👕' },
    { key: 'Pants',    label: '裤裙', icon: '👖' },
    { key: 'Shoes',    label: '鞋子', icon: '👟' },
    { key: 'Cape',     label: '披风', icon: '🦋' },
    { key: 'Weapon',   label: '武器', icon: '⚔' },
    { key: 'Chair',    label: '椅子', icon: '🪑' },
    { key: 'FaceAcc',  label: '脸饰', icon: '🎀' },
    { key: 'EyeAcc',   label: '眼饰', icon: '👓' },
    { key: 'Earring',  label: '耳环', icon: '💎' },
    { key: 'Glove',    label: '手套', icon: '🧤' },
    { key: 'Shield',   label: '盾牌', icon: '🛡' }
  ];

  const EQUIP_CATS = RAIL_CATEGORIES.filter(c => c.key !== 'Skin');
  const ZOOM_STEPS = [1, 1.5, 2, 3, 4];

  const HAIR_COLORS = [
    { idx: 0, name: '黑', hex: '#262830' },
    { idx: 1, name: '红', hex: '#d93a3a' },
    { idx: 2, name: '橙', hex: '#ef8636' },
    { idx: 3, name: '黄', hex: '#f3cf47' },
    { idx: 4, name: '绿', hex: '#44b562' },
    { idx: 5, name: '蓝', hex: '#3d86e8' },
    { idx: 6, name: '紫', hex: '#9b5de5' },
    { idx: 7, name: '褐', hex: '#8b5a3c' }
  ];

  const FACE_COLORS = [
    { idx: 0, name: '黑', hex: '#23252c' },
    { idx: 1, name: '蓝', hex: '#3b82f6' },
    { idx: 2, name: '红', hex: '#ef4444' },
    { idx: 3, name: '绿', hex: '#22c55e' },
    { idx: 4, name: '褐', hex: '#b4692c' },
    { idx: 5, name: '青', hex: '#06b6d4' },
    { idx: 6, name: '紫', hex: '#8b5cf6' },
    { idx: 7, name: '粉', hex: '#ec4899' },
    { idx: 8, name: '白', hex: '#dce4f0' }
  ];

  const EMOTIONS = [
    { key: 'default', label: '默认' }, { key: 'blink', label: '眨眼' },
    { key: 'smile', label: '微笑' }, { key: 'wink', label: '抛媚眼' },
    { key: 'love', label: '爱心' }, { key: 'chu', label: '亲亲' },
    { key: 'cheers', label: '开心' }, { key: 'glitter', label: '闪亮' },
    { key: 'shine', label: '星星眼' }, { key: 'angry', label: '生气' },
    { key: 'cry', label: '哭泣' }, { key: 'troubled', label: '困扰' },
    { key: 'bewildered', label: '惊讶' }, { key: 'stunned', label: '眩晕' },
    { key: 'hit', label: '受击' }, { key: 'oops', label: '糟了' },
    { key: 'blaze', label: '燃烧' }, { key: 'hum', label: '哼' },
    { key: 'vomit', label: '呕吐' }, { key: 'pain', label: '痛苦' },
    { key: 'despair', label: '绝望' }, { key: 'qBlue', label: '冷汗' }
  ];

  const ACTIONS = [
    { key: 'stand1', label: '单手站立' }, { key: 'stand2', label: '双手站立' },
    { key: 'walk1', label: '单手行走' }, { key: 'walk2', label: '双手行走' },
    { key: 'alert', label: '警戒' }, { key: 'jump', label: '跳跃' },
    { key: 'sit', label: '坐姿' }, { key: 'prone', label: '趴下' },
    { key: 'fly', label: '飞行' }, { key: 'swingO1', label: '单手挥1' },
    { key: 'swingO2', label: '单手挥2' }, { key: 'swingT1', label: '双手挥1' },
    { key: 'stabO1', label: '刺击' }, { key: 'shoot1', label: '射击' },
    { key: 'ladder', label: '爬梯(背)' }, { key: 'rope', label: '爬绳(背)' }
  ];

  const SORT_CYCLE = [
    { key: 'royal_first', label: '👑 皇家优先' },
    { key: 'id_desc',     label: '最新上架' },
    { key: 'price_asc',   label: '价格低→高' },
    { key: 'price_desc',  label: '价格高→低' },
    { key: 'id_asc',      label: '经典款优先' },
    { key: 'name',        label: '名称排序' }
  ];

  const DRAWER_TITLES = {
    feature: '特征与染色 / 混染',
    emotion: '面部表情预览',
    action: '动作姿态与帧控制',
    bg: '背景、排序与导出设置',
    equipped: '当前穿戴清单与皇家预算',
    presets: '已保存的穿搭方案'
  };

  const SLOT_TIE_PRIORITY = {
    body: 1, head: 2, hairShade: 3, Shoes: 4, Pants: 5, Coat: 6, Longcoat: 6,
    Glove: 7, Cape: 8, Face: 9, FaceAcc: 10, EyeAcc: 11, Earring: 12,
    Hair: 13, Cap: 14, Shield: 15, Weapon: 16
  };

  const WEAPON_TYPE_LABELS = {
    '30': '单手剑', '31': '单手斧', '32': '单手钝器', '33': '短剑',
    '37': '短杖', '38': '长杖', '40': '双手剑', '41': '双手斧',
    '42': '双手钝器', '43': '枪', '44': '矛', '45': '弓',
    '46': '弩', '47': '拳套', '48': '指节', '49': '短枪'
  };

  const EAR_KEY_MAP = { human: 'humanEar', elf: 'ear', flora: 'lefEar', highflora: 'highlefEar' };
  const DEFAULT_HAIR_COLORS = [0, 1, 2, 3, 4, 5, 6, 7];
  const DEFAULT_FACE_COLORS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const PAGE_SIZE = 60;
  const DATA_VER = '18';
  const CAN_HOVER = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(hover: hover)').matches;

  const state = {
    isStatic: false,
    thumbMode: 'atlas',
    tileSize: 56,
    meta: null,
    zOrder: {},
    smap: {},
    catalogs: {},
    availableActions: null,

    activeCat: 'Hair',
    shopFilter: 'all',
    search: '',
    gender: 'all',
    favOnly: false,
    sort: 'royal_first',
    weaponFilter: 'all',
    page: 1,

    skinId: 2000,
    earType: 'human',
    action: 'stand1',
    emotion: 'default',
    weaponType: '',

    hairBaseId: null,
    hairColor: 0,
    hairMixOn: false,
    hairMixColor: 1,
    hairMixRatio: 50,

    faceBaseId: null,
    faceColor: 0,
    faceMixOn: false,
    faceMixColor: 1,
    faceMixRatio: 50,

    equipped: {},

    skinData: null,
    faceData: null,
    faceMixData: null,
    faceDefaultData: null,
    faceDefaultMixData: null,
    blinkData: null,
    blinkMixData: null,
    equipData: {},
    itemEffects: {},
    chairData: null,
    preChairAction: null,
    hairMixData: null,

    // Default 1x razor-sharp pixel art!
    zoom: 1,
    exportScale: 3,
    panX: 0,
    panY: 0,
    flipX: false,
    bgMode: 'white',
    playing: true,
    autoBlink: true,
    capOcclusion: true,
    frameIdx: 0,
    emoFrameIdx: 0,
    blinkingNow: false,
    blinkFrameIdx: 0,
    openDrawer: null,

    favorites: new Set(JSON.parse(localStorage.getItem('mpd_favs') || '[]')),
    presets: JSON.parse(localStorage.getItem('mpd_presets') || '[]')
  };

  // Caches & in-flight deduplication promises
  const imgCache = new Map();
  const loadedImgSync = new Map();
  const mixCanvasCache = new Map();
  const jsonPromiseCache = new Map();
  const liveApiCache = new Map();
  const staticSkinCache = new Map();
  const staticHairFastCache = new Map();
  const staticHairCache = new Map();
  const staticHairExCache = new Map();
  const staticFaceFastCache = new Map();
  const staticFaceCache = new Map();
  const staticFaceEmoCache = new Map();
  const staticEquipFastCache = new Map();
  const staticEquipExtraCache = new Map();
  const staticItemEffCache = new Map();
  const staticChairCache = new Map();
  const atlasBlobUrls = new Map();
  const atlasLoadPromises = new Map();

  const hairByBase = new Map();
  const faceByBase = new Map();
  const catShopCounts = {};
  let staticCatalogsProm = null;
  let staticCatalogsLoaded = false;
  let hairPage1Only = false;
  let staticSkinsFastProm = null;
  let staticSkinsFastData = null;
  let filteredCacheKey = '';
  let filteredCacheList = [];
  let favVersion = 0;

  let fetchToken = 0;
  const slotTokens = {};
  let activeLoadingCount = 0;
  let loadingShowTimer = null;
  let stageCssW = 0, stageCssH = 0;
  let stageRafPending = false;

  const $ = id => document.getElementById(id);
  const canvas = $('avatarCanvas');
  const ctx = canvas.getContext('2d');
  let toastTimer = null;

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2000);
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function copyText(txt, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast(msg)).catch(() => fallbackCopy(txt, msg));
    } else fallbackCopy(txt, msg);
  }
  function fallbackCopy(txt, msg) {
    const ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(msg); } catch { showToast('复制失败'); }
    document.body.removeChild(ta);
  }

  function pushLoading(delta) {
    activeLoadingCount = Math.max(0, activeLoadingCount + delta);
    if (activeLoadingCount > 0) {
      if (!loadingShowTimer) {
        loadingShowTimer = setTimeout(() => {
          loadingShowTimer = null;
          if (activeLoadingCount > 0) $('stageLoading').classList.remove('hidden');
        }, 140);
      }
    } else {
      if (loadingShowTimer) { clearTimeout(loadingShowTimer); loadingShowTimer = null; }
      $('stageLoading').classList.add('hidden');
    }
  }

  function loadImage(dataUrl) {
    if (!dataUrl) return Promise.resolve(null);
    if (loadedImgSync.has(dataUrl)) return Promise.resolve(loadedImgSync.get(dataUrl));
    if (imgCache.has(dataUrl)) return imgCache.get(dataUrl);
    const p = new Promise(resolve => {
      let done = false;
      const finish = (val) => {
        if (done) return;
        done = true;
        clearTimeout(t);
        if (val) loadedImgSync.set(dataUrl, val);
        else imgCache.delete(dataUrl);
        resolve(val);
      };
      const t = setTimeout(() => finish(null), 6000);
      const img = new Image();
      img.onload = () => finish(img);
      img.onerror = () => finish(null);
      img.src = dataUrl;
    });
    imgCache.set(dataUrl, p);
    return p;
  }

  function hydrateParts(parts, imgs) {
    if (!parts || !imgs) return parts;
    for (const p of parts) { if (p.png == null && p.img != null) p.png = imgs[p.img]; }
    return parts;
  }

  async function preloadParts(parts) { if (parts) await Promise.all(parts.map(p => loadImage(p.png))); }
  async function preloadEquipJson(data) {
    if (!data) return;
    const t = [];
    if (data.defaultParts) t.push(preloadParts(data.defaultParts));
    if (data.backDefaultParts) t.push(preloadParts(data.backDefaultParts));
    if (data.frames) for (const k of Object.keys(data.frames)) t.push(preloadParts(data.frames[k]));
    await Promise.all(t);
  }
  async function preloadSkinJson(data) {
    if (!data || !data.frames) return;
    await Promise.all(data.frames.flatMap(f => [preloadParts(f.bodyParts), preloadParts(f.headParts)]));
  }
  async function preloadFaceJson(data) {
    if (!data || !data.frames) return;
    await Promise.all(data.frames.map(f => preloadParts(f.parts)));
  }

  function fetchWithTimeout(url, ms = 12000) {
    if (typeof AbortController === 'undefined') return fetch(url);
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms);
    return fetch(url, { signal: ctrl.signal }).finally(() => clearTimeout(t));
  }

  function apiJson(url) {
    if (jsonPromiseCache.has(url)) return jsonPromiseCache.get(url);
    const p = fetchWithTimeout(url, 12000)
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null)
      .then(val => {
        // Never permanently cache failed / timed-out requests so retrying works cleanly!
        if (val == null) jsonPromiseCache.delete(url);
        return val;
      });
    if (state.isStatic || url.startsWith('./data/')) jsonPromiseCache.set(url, p);
    return p;
  }

  function liveApiJson(url) {
    if (liveApiCache.has(url)) return liveApiCache.get(url);
    const p = fetchWithTimeout(url, 12000)
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null)
      .then(val => {
        if (val == null) liveApiCache.delete(url);
        return val;
      });
    if (liveApiCache.size > 400) liveApiCache.delete(liveApiCache.keys().next().value);
    liveApiCache.set(url, p);
    return p;
  }

  // --- Ultra-Fast Unified Catalog + Pre-Sorted Fast-Shard Data Layer ---
  const UNNAMED_LABEL = {
    Hair: '个性发型', Face: '个性脸型', Cap: '限定帽子', Longcoat: '限定套服',
    Coat: '限定上衣', Pants: '限定裤裙', Shoes: '限定鞋子', Glove: '限定手套',
    Cape: '限定披风', Shield: '限定盾牌', Weapon: '限定武器', Chair: '限定椅子', FaceAcc: '限定脸饰',
    EyeAcc: '限定眼饰', Earring: '限定耳环'
  };
  function indexCatalog(cat, items) {
    const arr = items || [];
    let rCnt = 0, nCnt = 0, oCnt = 0, unSeq = 0;
    for (let i = 0; i < arr.length; i++) {
      const it = arr[i];
      if (!it.name || /#\d+/.test(it.name)) {
        unSeq++;
        it.name = (UNNAMED_LABEL[cat] || '限定装扮') + ' ' + unSeq;
      }
      if (!it.shop) it.shop = 'none';
      if (it.price == null) it.price = 0;
      if (!it.gender) it.gender = 'U';
      if (it.shop === 'royal') rCnt++;
      else if (it.shop === 'normal') nCnt++;
      else oCnt++;
      if (cat === 'Hair' && it.baseId != null) hairByBase.set(it.baseId, it);
      else if (cat === 'Face' && it.baseId != null) faceByBase.set(it.baseId, it);
    }
    state.catalogs[cat] = arr;
    catShopCounts[cat] = { total: arr.length, rCnt, nCnt, oCnt };
    return arr;
  }

  function expandCompactCatalog(cat, rawList, perAtlas, gridCols, isLoose) {
    if (!rawList || rawList.length === 0) return [];
    // Backward compatible: if items already have full `id` key, return as-is
    if (rawList[0].id !== undefined) return rawList;
    const out = new Array(rawList.length);
    for (let idx = 0; idx < rawList.length; idx++) {
      const r = rawList[idx];
      const cell = idx % perAtlas;
      const item = {
        id: r.i,
        name: r.n || '',
        shop: r.s === 1 ? 'royal' : (r.s === 2 ? 'normal' : 'none'),
        price: r.p || 0,
        gender: r.g || 'U',
        sh: r.h
      };
      if (!isLoose) item.a = [Math.floor(idx / perAtlas), cell % gridCols, Math.floor(cell / gridCols)];
      if (r.b != null) item.baseId = r.b;
      if (r.r) item.rawName = r.r;
      if (cat === 'Hair') item.colors = r.c || DEFAULT_HAIR_COLORS;
      else if (cat === 'Face') item.colors = r.c || DEFAULT_FACE_COLORS;
      if (r.k) item.cash = true;
      if (r.x != null) item.shA = r.x;
      if (r.e != null) item.eff = r.e;
      if (r.B) item.big = 1;
      out[idx] = item;
    }
    return out;
  }

  function loadAllStaticCatalogs() {
    if (staticCatalogsProm) return staticCatalogsProm;
    staticCatalogsProm = apiJson(`./data/catalogs.json?v=${DATA_VER}`).then(data => {
      if (data && data.cats) {
        if (data.tile) state.tileSize = data.tile;
        const isLoose = (data.thumbMode === 'loose' || state.thumbMode === 'loose');
        if (isLoose) state.thumbMode = 'loose';
        const perAtlas = data.per || 100;
        const gridCols = data.cols || 10;
        const wasPartial = hairPage1Only;
        for (const cat of Object.keys(data.cats)) {
          indexCatalog(cat, expandCompactCatalog(cat, data.cats[cat], perAtlas, gridCols, isLoose));
        }
        staticCatalogsLoaded = true;
        hairPage1Only = false;
        filteredCacheKey = '';
        if (wasPartial && state.activeCat === 'Hair') {
          const isDefaultPage1 = (state.page === 1 && state.shopFilter === 'all' && !state.search && state.gender === 'all' && !state.favOnly && state.sort === 'royal_first');
          renderShopFilterRow();
          if (isDefaultPage1) {
            const total = (state.catalogs.Hair || []).length;
            const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
            $('gridCountText').textContent = `发型 · ${total} 款`;
            renderPager($('pagerTop'), 1, totalPages);
            renderPager($('pagerBottom'), 1, totalPages);
          } else {
            renderItemGrid();
          }
        }
      } else {
        staticCatalogsProm = null;
      }
      return state.catalogs;
    });
    return staticCatalogsProm;
  }

  function loadSkinsFast() {
    if (staticSkinsFastProm) return staticSkinsFastProm;
    staticSkinsFastProm = apiJson(`./data/skins_fast.json?v=${DATA_VER}`).then(data => {
      if (data && data.skins) {
        const imgs = data.imgs || [];
        for (const sid of Object.keys(data.skins)) {
          for (const f of data.skins[sid]) { hydrateParts(f.bodyParts, imgs); hydrateParts(f.headParts, imgs); }
        }
        staticSkinsFastData = data.skins;
      }
      return staticSkinsFastData;
    });
    return staticSkinsFastProm;
  }

  async function loadCatalog(cat) {
    if (cat === 'Skin') return state.meta ? state.meta.skins : [];
    if (state.catalogs[cat] && !(cat === 'Hair' && hairPage1Only)) return state.catalogs[cat];
    if (state.isStatic) {
      await loadAllStaticCatalogs();
      return state.catalogs[cat] || [];
    }
    const data = await apiJson(`./api/catalog?cat=${encodeURIComponent(cat)}`);
    return indexCatalog(cat, (data && data.items) ? data.items : []);
  }

  function buildSkinActionResponse(skinId, action, earType, rawFrames) {
    const wantEar = EAR_KEY_MAP[earType] || 'humanEar';
    return {
      skinId, action,
      frames: (rawFrames || []).map(f => {
        const allH = f.headParts || [];
        const nonEars = allH.filter(hp => !hp.earKey);
        const chosenEar = allH.find(hp => hp.earKey === wantEar) || allH.find(hp => hp.earKey === 'humanEar');
        return { index: f.index, delay: f.delay, face: f.face, bodyParts: f.bodyParts, headParts: chosenEar ? [...nonEars, chosenEar] : nonEars };
      })
    };
  }

  function fetchStaticSkinFull(skinId) {
    if (staticSkinCache.has(skinId)) return staticSkinCache.get(skinId);
    const p = apiJson(`./data/skins/${skinId}.json?v=${DATA_VER}`).then(bundle => {
      if (!bundle) { staticSkinCache.delete(skinId); return null; }
      const imgs = bundle.imgs || [];
      for (const act of Object.keys(bundle.actions || {})) {
        for (const f of bundle.actions[act]) { hydrateParts(f.bodyParts, imgs); hydrateParts(f.headParts, imgs); }
      }
      return bundle;
    });
    staticSkinCache.set(skinId, p);
    return p;
  }

  async function fetchSkinAction(skinId, action, earType) {
    if (!state.isStatic) {
      return liveApiJson(`./api/skin/${skinId}?action=${encodeURIComponent(action)}&ear=${encodeURIComponent(earType)}`);
    }
    // Ultra-fast 0ms path: ALL 18 skins' stand1 + 4 ear types are preloaded in skins_fast.json!
    if (action === 'stand1') {
      const fastMap = staticSkinsFastData || await loadSkinsFast();
      if (fastMap && fastMap[String(skinId)]) {
        return buildSkinActionResponse(skinId, action, earType, fastMap[String(skinId)]);
      }
    }
    const bundle = await fetchStaticSkinFull(skinId);
    if (!bundle) return null;
    const rawFrames = (bundle.actions && (bundle.actions[action] || bundle.actions.stand1)) || [];
    return buildSkinActionResponse(skinId, action, earType, rawFrames);
  }

  function fetchHairFastShard(sh) {
    if (staticHairFastCache.has(sh)) return staticHairFastCache.get(sh);
    const p = apiJson(`./data/hair_fast/${sh}.json?v=${DATA_VER}`).then(shard => {
      if (!shard) { staticHairFastCache.delete(sh); return null; }
      if (shard.items) {
        const imgs = shard.imgs || [];
        for (const bid of Object.keys(shard.items)) hydrateParts(shard.items[bid].defaultParts, imgs);
      }
      return shard;
    });
    staticHairFastCache.set(sh, p);
    return p;
  }

  function fetchHairFullBundle(bId) {
    if (staticHairCache.has(bId)) return staticHairCache.get(bId);
    const p = apiJson(`./data/hair/${bId}.json?v=${DATA_VER}`).then(bundle => {
      if (!bundle) { staticHairCache.delete(bId); return null; }
      if (bundle.variants) {
        const imgs = bundle.imgs || [];
        for (const vid of Object.keys(bundle.variants)) hydrateParts(bundle.variants[vid].defaultParts, imgs);
      }
      return bundle;
    });
    staticHairCache.set(bId, p);
    return p;
  }

  function fetchHairExBundle(bId) {
    if (staticHairExCache.has(bId)) return staticHairExCache.get(bId);
    const p = apiJson(`./data/hair_ex/${bId}.json?v=${DATA_VER}`).then(ex => {
      if (ex && ex.variants) {
        const imgs = ex.imgs || [];
        for (const vid of Object.keys(ex.variants)) {
          hydrateParts(ex.variants[vid].backDefaultParts, imgs);
          hydrateParts(ex.variants[vid].prone, imgs);
        }
      }
      return ex || null;
    });
    staticHairExCache.set(bId, p);
    return p;
  }

  async function fetchHairEquip(hairId, baseId, action, skinId) {
    if (!state.isStatic) {
      return liveApiJson(`./api/equip/Hair/${hairId}?action=${encodeURIComponent(action)}&skin=${skinId}`);
    }
    const bId = baseId != null ? baseId : Math.floor(hairId / 10) * 10;
    const needExtra = (action === 'ladder' || action === 'rope' || action === 'prone');

    // 0ms Ultra-Fast Path: primary color front hair from prefetched 30-hair shard!
    if (!needExtra && !staticHairCache.has(bId)) {
      const catItem = hairByBase.get(bId);
      if (catItem && catItem.id === hairId && catItem.sh != null) {
        const fShard = await fetchHairFastShard(catItem.sh);
        const fv = fShard && fShard.items && fShard.items[String(bId)];
        if (fv && fv.id === hairId) {
          return { cat: 'Hair', id: fv.id, vslot: fv.vslot || '', frames: {}, defaultParts: fv.defaultParts || [], backDefaultParts: [] };
        }
      }
    }

    const bundle = await fetchHairFullBundle(bId);
    if (!bundle) return null;
    const v = (bundle.variants && (bundle.variants[String(hairId)] || Object.values(bundle.variants)[0])) || null;
    if (!v) return null;

    let backDefaultParts = v.backDefaultParts || [];
    let proneParts = v.prone || null;
    if (needExtra) {
      const ex = await fetchHairExBundle(bId);
      const ev = ex && ex.variants && (ex.variants[String(v.id)] || Object.values(ex.variants)[0]);
      if (ev) {
        if (ev.backDefaultParts) backDefaultParts = ev.backDefaultParts;
        if (ev.prone) proneParts = ev.prone;
      }
    }

    const frames = {};
    if (action === 'prone' && proneParts && proneParts.length > 0) frames['0'] = proneParts;
    return { cat: 'Hair', id: v.id, vslot: v.vslot || '', frames, defaultParts: v.defaultParts || [], backDefaultParts };
  }

  function fetchFaceFastShard(sh) {
    if (staticFaceFastCache.has(sh)) return staticFaceFastCache.get(sh);
    const p = apiJson(`./data/face_fast/${sh}.json?v=${DATA_VER}`).then(shard => {
      if (!shard) { staticFaceFastCache.delete(sh); return null; }
      if (shard.items) {
        const imgs = shard.imgs || [];
        for (const bid of Object.keys(shard.items)) {
          const it = shard.items[bid];
          if (it.default) for (const fr of it.default) hydrateParts(fr.parts, imgs);
          if (it.blink) for (const fr of it.blink) hydrateParts(fr.parts, imgs);
        }
      }
      return shard;
    });
    staticFaceFastCache.set(sh, p);
    return p;
  }

  function fetchFaceFullBundle(bId) {
    if (staticFaceCache.has(bId)) return staticFaceCache.get(bId);
    const p = apiJson(`./data/face/${bId}.json?v=${DATA_VER}`).then(bundle => {
      if (!bundle) { staticFaceCache.delete(bId); return null; }
      if (bundle.variants) {
        const imgs = bundle.imgs || [];
        for (const vid of Object.keys(bundle.variants)) {
          const emos = bundle.variants[vid];
          for (const ek of Object.keys(emos)) for (const fr of emos[ek]) hydrateParts(fr.parts, imgs);
        }
      }
      return bundle;
    });
    staticFaceCache.set(bId, p);
    return p;
  }

  function fetchFaceEmoBundle(bId) {
    if (staticFaceEmoCache.has(bId)) return staticFaceEmoCache.get(bId);
    const p = apiJson(`./data/face_emo/${bId}.json?v=${DATA_VER}`).then(emoBundle => {
      if (emoBundle && emoBundle.variants) {
        const imgs = emoBundle.imgs || [];
        for (const vid of Object.keys(emoBundle.variants)) {
          const emos = emoBundle.variants[vid];
          for (const ek of Object.keys(emos)) for (const fr of emos[ek]) hydrateParts(fr.parts, imgs);
        }
      }
      return emoBundle || null;
    });
    staticFaceEmoCache.set(bId, p);
    return p;
  }

  async function fetchFaceEmotion(faceId, baseId, emotion) {
    if (!state.isStatic) {
      return liveApiJson(`./api/face/${faceId}?emotion=${encodeURIComponent(emotion)}`);
    }
    const bId = baseId != null ? baseId : (faceId - Math.floor((faceId / 100) % 10) * 100);
    const isFastEmo = (emotion === 'default' || emotion === 'blink');

    // 0ms Ultra-Fast Path: primary eye color default+blink from prefetched 30-face shard!
    if (isFastEmo && !staticFaceCache.has(bId)) {
      const catItem = faceByBase.get(bId);
      if (catItem && catItem.id === faceId && catItem.sh != null) {
        const fShard = await fetchFaceFastShard(catItem.sh);
        const fv = fShard && fShard.items && fShard.items[String(bId)];
        if (fv && fv.id === faceId) {
          return { id: fv.id, emotion, emotions: fv.emotions || ['default', 'blink'], frames: fv[emotion] || fv.default || [] };
        }
      }
    }

    const bundle = await fetchFaceFullBundle(bId);
    if (!bundle) return null;
    const v = (bundle.variants && (bundle.variants[String(faceId)] || Object.values(bundle.variants)[0])) || null;
    if (!v) return null;

    let frames = v[emotion];
    if (!frames && !isFastEmo) {
      const emoBundle = await fetchFaceEmoBundle(bId);
      const ev = emoBundle && emoBundle.variants && (emoBundle.variants[String(faceId)] || Object.values(emoBundle.variants)[0]);
      if (ev && ev[emotion]) frames = ev[emotion];
    }
    if (!frames) frames = v.default || Object.values(v)[0] || [];
    return { id: faceId, emotion, emotions: bundle.emotions || Object.keys(v), frames };
  }

  function fetchEquipFastShard(cat, shardIdx) {
    const key = `${cat}_${shardIdx}`;
    if (staticEquipFastCache.has(key)) return staticEquipFastCache.get(key);
    const p = apiJson(`./data/equip/${encodeURIComponent(cat)}_${shardIdx}.json?v=${DATA_VER}`).then(shard => {
      if (!shard) { staticEquipFastCache.delete(key); return null; }
      if (shard.items) {
        const imgs = shard.imgs || [];
        for (const iid of Object.keys(shard.items)) {
          const it = shard.items[iid];
          hydrateParts(it.defaultParts, imgs);
          hydrateParts(it.backDefaultParts, imgs);
          if (it.stand1) for (const fk of Object.keys(it.stand1)) hydrateParts(it.stand1[fk], imgs);
          if (it.actions) for (const ak of Object.keys(it.actions)) for (const fk of Object.keys(it.actions[ak])) hydrateParts(it.actions[ak][fk], imgs);
        }
      }
      return shard;
    });
    staticEquipFastCache.set(key, p);
    return p;
  }

  function fetchEquipExtraShard(cat, shardAIdx) {
    const key = `${cat}_${shardAIdx}`;
    if (staticEquipExtraCache.has(key)) return staticEquipExtraCache.get(key);
    const p = apiJson(`./data/equip_act/${encodeURIComponent(cat)}_${shardAIdx}.json?v=${DATA_VER}`).then(shard => {
      if (!shard) { staticEquipExtraCache.delete(key); return null; }
      if (shard.items) {
        const imgs = shard.imgs || [];
        for (const iid of Object.keys(shard.items)) {
          const it = shard.items[iid];
          hydrateParts(it.backDefaultParts, imgs);
          if (it.actions) for (const ak of Object.keys(it.actions)) for (const fk of Object.keys(it.actions[ak])) hydrateParts(it.actions[ak][fk], imgs);
        }
      }
      return shard;
    });
    if (staticEquipExtraCache.size > 30) {
      const oldestKey = staticEquipExtraCache.keys().next().value;
      staticEquipExtraCache.delete(oldestKey);
    }
    staticEquipExtraCache.set(key, p);
    return p;
  }

  async function fetchStandardEquip(cat, eq, action, skinId, weaponType) {
    if (cat === 'Hair') return fetchHairEquip(eq.id, eq.baseId, action, skinId);
    if (!state.isStatic) {
      const wt = (cat === 'Weapon' && weaponType) ? `&wt=${encodeURIComponent(weaponType)}` : '';
      return liveApiJson(`./api/equip/${encodeURIComponent(cat)}/${eq.id}?action=${encodeURIComponent(action)}&skin=${skinId}${wt}`);
    }

    let sh = eq.sh, shA = eq.shA;
    if (sh == null) {
      const list = await loadCatalog(cat);
      const found = list.find(x => x.id === eq.id);
      if (found) { sh = found.sh; shA = found.shA; eq.sh = sh; eq.shA = shA; }
    }

    // Parallel fetch fast shard + extra-action shard when action !== 'stand1' (cuts non-stand1 latency in half!)
    const needExtra = (action !== 'stand1' && shA != null);
    let [fastShard, exShard] = await Promise.all([
      fetchEquipFastShard(cat, sh ?? 0),
      needExtra ? fetchEquipExtraShard(cat, shA) : Promise.resolve(null)
    ]);
    let item = fastShard && fastShard.items && fastShard.items[String(eq.id)];
    if (!item) {
      // Auto-heal stale shard index from previously saved localStorage presets
      const list = await loadCatalog(cat);
      const found = list.find(x => x.id === eq.id);
      if (found && found.sh != null && found.sh !== sh) {
        sh = found.sh; shA = found.shA; eq.sh = sh; eq.shA = shA; eq.a = found.a;
        [fastShard, exShard] = await Promise.all([
          fetchEquipFastShard(cat, sh),
          (action !== 'stand1' && shA != null) ? fetchEquipExtraShard(cat, shA) : Promise.resolve(null)
        ]);
        item = fastShard && fastShard.items && fastShard.items[String(eq.id)];
      }
    }
    if (!item) return null;

    let frames = (action === 'stand1' && item.stand1) ? item.stand1 : null;
    let backDefaultParts = item.backDefaultParts || null;

    if (action !== 'stand1') {
      const exItem = exShard && exShard.items && exShard.items[String(eq.id)];
      if (exItem) {
        if (exItem.backDefaultParts) backDefaultParts = exItem.backDefaultParts;
        if (exItem.actions && exItem.actions[action]) frames = exItem.actions[action];
      }
      if (!frames && item.actions && item.actions[action]) frames = item.actions[action];
      if (!frames && action !== 'ladder' && action !== 'rope' && !item.defaultParts) frames = item.stand1 || null;
    }

    return {
      cat, id: item.id, islot: item.islot || '', vslot: item.vslot || '',
      weaponType: item.weaponType || '', weaponTypes: [],
      frames: frames || {}, defaultParts: item.defaultParts || null, backDefaultParts
    };
  }

  function fetchItemEffect(setId) {
    if (!setId) return Promise.resolve(null);
    if (!state.isStatic) {
      return liveApiJson(`./api/eff/${encodeURIComponent(setId)}`);
    }
    const key = String(setId);
    if (staticItemEffCache.has(key)) return staticItemEffCache.get(key);
    const p = apiJson(`./data/item_eff/${encodeURIComponent(key)}.json?v=${DATA_VER}`).then(data => {
      if (!data) { staticItemEffCache.delete(key); return null; }
      if (data.frames) {
        const imgs = data.imgs || [];
        for (const fr of data.frames) { if (fr.png == null && fr.img != null) fr.png = imgs[fr.img]; }
      }
      return data;
    });
    staticItemEffCache.set(key, p);
    return p;
  }

  async function preloadEffectJson(eff) {
    if (!eff || !eff.frames) return;
    await Promise.all(eff.frames.map(fr => loadImage(fr.png)));
  }

  function fetchChairData(chairId) {
    if (!chairId) return Promise.resolve(null);
    if (!state.isStatic) {
      return liveApiJson(`./api/chair/${encodeURIComponent(chairId)}`);
    }
    const key = String(chairId);
    if (staticChairCache.has(key)) return staticChairCache.get(key);
    const p = apiJson(`./data/chair/${encodeURIComponent(key)}.json?v=${DATA_VER}`).then(data => {
      if (!data) { staticChairCache.delete(key); return null; }
      const imgs = data.imgs || [];
      if (data.layers) {
        for (const l of data.layers) {
          if (l.frames) {
            for (const fr of l.frames) { if (fr.png == null && fr.img != null) fr.png = imgs[fr.img]; }
          }
        }
      }
      return data;
    });
    if (staticChairCache.size > 40) staticChairCache.delete(staticChairCache.keys().next().value);
    staticChairCache.set(key, p);
    return p;
  }

  async function preloadChairJson(ch) {
    if (!ch || !ch.layers) return;
    const tasks = [];
    for (const l of ch.layers) {
      if (l.frames) for (const fr of l.frames) tasks.push(loadImage(fr.png));
    }
    await Promise.all(tasks);
  }

  // Sequential gentle page prefetch (skips solo giant >95KB items and lazy per-chair files!)
  let prefetchTimer = null;
  let prefetchRunId = 0;
  function schedulePagePrefetch(cat, slice) {
    if (!state.isStatic || cat === 'Skin' || cat === 'Chair' || !slice || slice.length === 0) return;
    clearTimeout(prefetchTimer);
    const runId = ++prefetchRunId;
    const isMob = window.innerWidth <= 900;
    const maxShards = isMob ? 5 : 6;
    prefetchTimer = setTimeout(() => {
      const shards = [];
      const seen = new Set();
      for (const it of slice) {
        if (it.big || it.sh == null || seen.has(it.sh)) continue;
        seen.add(it.sh);
        shards.push(it.sh);
        if (shards.length >= maxShards) break;
      }
      let idx = 0;
      const step = () => {
        if (runId !== prefetchRunId || idx >= shards.length) return;
        const s = shards[idx++];
        const prom = (cat === 'Hair') ? fetchHairFastShard(s)
          : (cat === 'Face') ? fetchFaceFastShard(s)
          : fetchEquipFastShard(cat, s);
        prom.then(() => {
          if (runId === prefetchRunId) setTimeout(step, isMob ? 130 : 40);
        });
      };
      step();
    }, isMob ? 150 : 60);
  }

  // Start fetching on pointerdown / hover (~100ms BEFORE click finishes!) for non-default colors/actions
  function prefetchItemOnIntent(cat, item) {
    if (!state.isStatic || !item) return;
    if (cat === 'Hair') {
      const effId = resolveHairId(item, state.hairColor);
      if (effId !== item.id || state.hairMixOn || state.action === 'ladder' || state.action === 'rope' || state.action === 'prone') {
        fetchHairFullBundle(item.baseId);
        if (state.action === 'ladder' || state.action === 'rope' || state.action === 'prone') fetchHairExBundle(item.baseId);
      } else if (item.sh != null) {
        fetchHairFastShard(item.sh);
      }
    } else if (cat === 'Face') {
      const effId = resolveFaceId(item, state.faceColor);
      if (effId !== item.id || state.faceMixOn || (state.emotion !== 'default' && state.emotion !== 'blink')) {
        fetchFaceFullBundle(item.baseId);
        if (state.emotion !== 'default' && state.emotion !== 'blink') fetchFaceEmoBundle(item.baseId);
      } else if (item.sh != null) {
        fetchFaceFastShard(item.sh);
      }
    } else if (cat === 'Chair') {
      // Lazy-loaded on click only (chairs can be large multi-frame animations)
    } else {
      if (item.sh != null) fetchEquipFastShard(cat, item.sh);
      if (state.action !== 'stand1' && item.shA != null) fetchEquipExtraShard(cat, item.shA);
      if (item.eff != null) fetchItemEffect(item.eff);
    }
  }

  // Bulletproof JS Blob Atlas Loader with 3x Auto-Retry + Shimmer (eliminates WebKit/WeChat blank tiles!)
  function applyAtlasToDom(key, blobUrl, failed) {
    document.querySelectorAll(`.atlas-thumb[data-atlas="${key}"]`).forEach(el => {
      if (blobUrl) {
        el.style.backgroundImage = `url("${blobUrl}")`;
        el.classList.remove('atlas-loading', 'atlas-failed');
      } else if (failed) {
        el.classList.remove('atlas-loading');
        el.classList.add('atlas-failed');
      } else {
        el.classList.remove('atlas-failed');
        el.classList.add('atlas-loading');
      }
    });
  }

  function loadAtlasBlobUrl(cat, sh, forceRetry = false) {
    const key = `${cat}_${sh}`;
    if (!forceRetry && atlasBlobUrls.has(key)) return Promise.resolve(atlasBlobUrls.get(key));
    if (!forceRetry && atlasLoadPromises.has(key)) return atlasLoadPromises.get(key);
    if (forceRetry) applyAtlasToDom(key, null, false);

    const p = (async () => {
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const retryQ = (attempt > 0 || forceRetry) ? `&r=${attempt + (forceRetry ? 10 : 0)}` : '';
          const url = `./data/atlas/${encodeURIComponent(cat)}_${sh}.png?v=${DATA_VER}${retryQ}`;
          const resp = await fetchWithTimeout(url, 12000);
          if (!resp.ok) throw new Error('HTTP ' + resp.status);
          const blob = await resp.blob();
          if (!blob || blob.size < 100) throw new Error('Empty atlas');
          const objUrl = URL.createObjectURL(blob);
          atlasBlobUrls.set(key, objUrl);
          applyAtlasToDom(key, objUrl, false);
          return objUrl;
        } catch {
          if (attempt < 2) await new Promise(r => setTimeout(r, 350 * (attempt + 1)));
        }
      }
      atlasLoadPromises.delete(key);
      applyAtlasToDom(key, null, true);
      return null;
    })();
    atlasLoadPromises.set(key, p);
    return p;
  }

  function syncRenderedAtlases(container) {
    if (!state.isStatic || !container) return;
    container.querySelectorAll('.atlas-thumb[data-atlas]').forEach(el => {
      const key = el.dataset.atlas;
      const url = atlasBlobUrls.get(key);
      if (url) {
        el.style.backgroundImage = `url("${url}")`;
        el.classList.remove('atlas-loading', 'atlas-failed');
      } else {
        const sep = key.lastIndexOf('_');
        if (sep > 0) loadAtlasBlobUrl(key.slice(0, sep), Number(key.slice(sep + 1)));
      }
    });
  }

  // Gently pre-warm sheet 0 Atlas PNGs AFTER full catalog loads via retrying Blob loader
  let atlasWarmStarted = false;
  function warmTopAtlases() {
    if (!state.isStatic || state.thumbMode === 'loose' || atlasWarmStarted) return;
    atlasWarmStarted = true;
    const isMob = window.innerWidth <= 900;
    const queue = isMob
      ? ['Face', 'Cap', 'Longcoat', 'Shoes', 'Cape', 'Weapon']
      : ['Face', 'Cap', 'Longcoat', 'Coat', 'Pants', 'Shoes', 'Cape', 'Weapon', 'Chair', 'FaceAcc', 'EyeAcc', 'Earring', 'Glove', 'Shield'];
    let idx = 0;
    const next = () => {
      if (idx >= queue.length) return;
      const cat = queue[idx++];
      if (!state.catalogs[cat] || state.catalogs[cat].length === 0) { next(); return; }
      loadAtlasBlobUrl(cat, 0).finally(() => setTimeout(next, isMob ? 260 : 90));
    };
    setTimeout(next, isMob ? 450 : 250);
  }

  function resolveHairId(itemOrBase, desiredColor) {
    const item = typeof itemOrBase === 'object' ? itemOrBase : hairByBase.get(itemOrBase);
    const baseId = typeof itemOrBase === 'object' ? itemOrBase.baseId : itemOrBase;
    if (!item || !item.colors || item.colors.length === 0) return baseId;
    return item.colors.includes(desiredColor) ? (baseId + desiredColor) : (baseId + item.colors[0]);
  }
  function resolveFaceId(itemOrBase, desiredColor) {
    const item = typeof itemOrBase === 'object' ? itemOrBase : faceByBase.get(itemOrBase);
    const baseId = typeof itemOrBase === 'object' ? itemOrBase.baseId : itemOrBase;
    if (!item || !item.colors || item.colors.length === 0) return baseId;
    return item.colors.includes(desiredColor) ? (baseId + desiredColor * 100) : (baseId + item.colors[0] * 100);
  }

  function getBlendedImage(imgA, imgB, ratioPct, cacheKey) {
    if (!imgA || !imgB || ratioPct <= 0) return imgA;
    if (ratioPct >= 100) return imgB;
    if (mixCanvasCache.has(cacheKey)) return mixCanvasCache.get(cacheKey);
    const w = Math.max(imgA.width, imgB.width), h = Math.max(imgA.height, imgB.height);
    const cA = document.createElement('canvas'); cA.width = w; cA.height = h;
    const xA = cA.getContext('2d'); xA.drawImage(imgA, 0, 0); const dA = xA.getImageData(0, 0, w, h).data;
    const cB = document.createElement('canvas'); cB.width = w; cB.height = h;
    const xB = cB.getContext('2d'); xB.drawImage(imgB, 0, 0); const dB = xB.getImageData(0, 0, w, h).data;
    const out = document.createElement('canvas'); out.width = w; out.height = h;
    const xO = out.getContext('2d'); const outImg = xO.createImageData(w, h); const dO = outImg.data;
    const t = ratioPct / 100, inv = 1 - t;
    for (let i = 0; i < dO.length; i += 4) {
      dO[i] = Math.round(dA[i] * inv + dB[i] * t);
      dO[i + 1] = Math.round(dA[i + 1] * inv + dB[i + 1] * t);
      dO[i + 2] = Math.round(dA[i + 2] * inv + dB[i + 2] * t);
      dO[i + 3] = Math.round(dA[i + 3] * inv + dB[i + 3] * t);
    }
    xO.putImageData(outImg, 0, 0);
    if (mixCanvasCache.size > 400) mixCanvasCache.delete(mixCanvasCache.keys().next().value);
    mixCanvasCache.set(cacheKey, out);
    return out;
  }

  async function reloadSkinAndAllEquips() {
    const token = ++fetchToken;
    pushLoading(1);
    try {
      const skinProm = fetchSkinAction(state.skinId, state.action, state.earType);
      const equipProms = {};
      const effProms = {};
      for (const slot of Object.keys(state.equipped)) {
        if (slot === 'Face' || slot === 'Chair' || !state.equipped[slot]) continue;
        equipProms[slot] = fetchStandardEquip(slot, state.equipped[slot], state.action, state.skinId, state.weaponType);
        if (state.equipped[slot].eff != null) effProms[slot] = fetchItemEffect(state.equipped[slot].eff);
      }
      const reqChairId = state.equipped.Chair ? state.equipped.Chair.id : null;
      const chairProm = (reqChairId && (!state.chairData || state.chairData.id !== reqChairId))
        ? fetchChairData(reqChairId)
        : Promise.resolve(null);
      let hairMixProm = null;
      if (state.hairMixOn && state.hairBaseId != null && state.equipped.Hair) {
        const mixId = resolveHairId(state.hairBaseId, state.hairMixColor);
        if (mixId !== state.equipped.Hair.id) hairMixProm = fetchHairEquip(mixId, state.hairBaseId, state.action, state.skinId);
      }
      const [skinRes, hairMixRes, chairRes] = await Promise.all([skinProm, hairMixProm, chairProm]);
      const equipResults = {};
      for (const slot of Object.keys(equipProms)) equipResults[slot] = await equipProms[slot];
      const effResults = {};
      const nowTs = performance.now();
      for (const slot of Object.keys(effProms)) {
        const er = await effProms[slot];
        if (er && er.frames && er.frames.length > 0) effResults[slot] = { ...er, frameIdx: 0, lastTick: nowTs };
      }
      if (token !== fetchToken) return;
      state.skinData = skinRes; state.equipData = equipResults; state.itemEffects = effResults; state.hairMixData = hairMixRes;
      // Never clobber a newer chair switched while reloadSkinAndAllEquips was in flight!
      const curChairId = state.equipped.Chair ? state.equipped.Chair.id : null;
      if (!curChairId) {
        state.chairData = null;
      } else if (curChairId === reqChairId && (!state.chairData || state.chairData.id !== curChairId)) {
        state.chairData = (chairRes && chairRes.layers && chairRes.layers.length > 0)
          ? { ...chairRes, layers: chairRes.layers.map(l => ({ ...l, frameIdx: 0, lastTick: nowTs })) }
          : null;
      }
      await preloadSkinJson(skinRes);
      await Promise.all([
        ...Object.values(equipResults).map(preloadEquipJson),
        ...Object.values(effResults).map(preloadEffectJson),
        state.chairData ? preloadChairJson(state.chairData) : Promise.resolve()
      ]);
      if (hairMixRes) await preloadEquipJson(hairMixRes);
      if (token !== fetchToken) return;
      state.frameIdx = 0;
      updateWeaponTypeSelector();
      updateFrameIndicator();
      updateStageHud();
      renderStage();
    } finally { pushLoading(-1); }
  }

  // Ultra-fast 0ms skin/ear switcher (never re-fetches equipped items!)
  async function reloadSkinOnly() {
    const myTok = (slotTokens._skin = (slotTokens._skin || 0) + 1);
    pushLoading(1);
    try {
      const skinProm = fetchSkinAction(state.skinId, state.action, state.earType);
      const hairProm = (!state.isStatic && state.equipped.Hair)
        ? fetchHairEquip(state.equipped.Hair.id, state.hairBaseId, state.action, state.skinId)
        : null;
      const [skinRes, hairRes] = await Promise.all([skinProm, hairProm]);
      if (myTok !== slotTokens._skin) return;
      state.skinData = skinRes;
      if (hairRes) state.equipData.Hair = hairRes;
      await Promise.all([preloadSkinJson(skinRes), hairRes ? preloadEquipJson(hairRes) : Promise.resolve()]);
      if (myTok !== slotTokens._skin) return;
      updateFrameIndicator();
      renderStage();
    } finally { pushLoading(-1); }
  }

  async function reloadSingleSlot(slot) {
    const myTok = (slotTokens[slot] = (slotTokens[slot] || 0) + 1);
    const eq = state.equipped[slot];
    if (slot === 'Chair') {
      if (!eq) { state.chairData = null; renderStage(); return; }
      const targetChairId = eq.id;
      pushLoading(1);
      try {
        const res = await fetchChairData(targetChairId);
        if (myTok !== slotTokens[slot] || !state.equipped.Chair || state.equipped.Chair.id !== targetChairId) return;
        if (!res || !res.layers || res.layers.length === 0) { showToast('网络较慢，请再点一次重试'); return; }
        const nowTs = performance.now();
        const nextChair = { ...res, layers: res.layers.map(l => ({ ...l, frameIdx: 0, lastTick: nowTs })) };
        await preloadChairJson(nextChair);
        if (myTok !== slotTokens[slot] || !state.equipped.Chair || state.equipped.Chair.id !== targetChairId) return;
        state.chairData = nextChair;
        const desiredAct = (res.sitAction && (!state.availableActions || state.availableActions.has(res.sitAction))) ? res.sitAction : 'sit';
        const needActReload = (state.action !== desiredAct) || !state.skinData || (state.skinData.action !== desiredAct);
        if (needActReload) {
          if (!state.preChairAction) state.preChairAction = (state.skinData && state.skinData.action) || state.action;
          state.action = desiredAct;
          renderActionGrid();
          await reloadSkinAndAllEquips();
        } else {
          renderStage();
        }
      } finally { pushLoading(-1); }
      return;
    }
    if (!eq) {
      delete state.equipData[slot];
      delete state.itemEffects[slot];
      if (slot === 'Hair') state.hairMixData = null;
      updateWeaponTypeSelector(); renderStage(); return;
    }
    pushLoading(1);
    try {
      const mainProm = fetchStandardEquip(slot, eq, state.action, state.skinId, state.weaponType);
      const effProm = (eq.eff != null) ? fetchItemEffect(eq.eff) : Promise.resolve(null);
      let mixProm = null;
      if (slot === 'Hair' && state.hairMixOn && state.hairBaseId != null) {
        const mixId = resolveHairId(state.hairBaseId, state.hairMixColor);
        if (mixId !== eq.id) mixProm = fetchHairEquip(mixId, state.hairBaseId, state.action, state.skinId);
      }
      const [res, mres, effRes] = await Promise.all([mainProm, mixProm, effProm]);
      if (myTok !== slotTokens[slot]) return;
      if (!res && !effRes) { showToast('网络较慢，请再点一次重试'); return; }
      state.equipData[slot] = res;
      if (effRes && effRes.frames && effRes.frames.length > 0) {
        state.itemEffects[slot] = { ...effRes, frameIdx: 0, lastTick: performance.now() };
      } else {
        delete state.itemEffects[slot];
      }
      if (slot === 'Hair') state.hairMixData = mres || null;
      await Promise.all([
        preloadEquipJson(res),
        mres ? preloadEquipJson(mres) : Promise.resolve(),
        effRes ? preloadEffectJson(effRes) : Promise.resolve()
      ]);
      if (myTok !== slotTokens[slot]) return;
      updateWeaponTypeSelector();
      renderStage();
      const hasAnyPart = (res && ((res.defaultParts && res.defaultParts.length > 0) ||
        (res.frames && Object.values(res.frames).some(arr => arr && arr.length > 0)))) ||
        (effRes && effRes.frames && effRes.frames.length > 0);
      if (!hasAnyPart && eq.name && !eq.name.includes('透明') && state.action === 'stand1') {
        showToast(`「${eq.name}」站立时隐藏，点左侧「动作 → 跳跃/飞行」可看特效`);
      }
    } finally { pushLoading(-1); }
  }

  async function reloadFace() {
    const myTok = (slotTokens.Face = (slotTokens.Face || 0) + 1);
    const eq = state.equipped.Face;
    if (!eq) {
      state.faceData = state.faceMixData = state.faceDefaultData = state.faceDefaultMixData = state.blinkData = state.blinkMixData = null;
      renderEmotionPills(); renderStage(); return;
    }
    pushLoading(1);
    try {
      const mainProm = fetchFaceEmotion(eq.id, eq.baseId, state.emotion);
      const defProm = state.emotion === 'default' ? mainProm : fetchFaceEmotion(eq.id, eq.baseId, 'default');
      const blinkProm = fetchFaceEmotion(eq.id, eq.baseId, 'blink');
      let mixProm = null, defMixProm = null, blinkMixProm = null;
      if (state.faceMixOn && state.faceBaseId != null) {
        const mixId = resolveFaceId(state.faceBaseId, state.faceMixColor);
        if (mixId !== eq.id) {
          mixProm = fetchFaceEmotion(mixId, state.faceBaseId, state.emotion);
          defMixProm = state.emotion === 'default' ? mixProm : fetchFaceEmotion(mixId, state.faceBaseId, 'default');
          blinkMixProm = fetchFaceEmotion(mixId, state.faceBaseId, 'blink');
        }
      }
      const [mainRes, defRes, blinkRes, mixRes, defMixRes, blinkMixRes] = await Promise.all([mainProm, defProm, blinkProm, mixProm, defMixProm, blinkMixProm]);
      if (myTok !== slotTokens.Face) return;
      state.faceData = mainRes; state.faceDefaultData = defRes; state.blinkData = blinkRes;
      state.faceMixData = mixRes; state.faceDefaultMixData = defMixRes; state.blinkMixData = blinkMixRes;
      await Promise.all([preloadFaceJson(mainRes), preloadFaceJson(defRes), preloadFaceJson(blinkRes), preloadFaceJson(mixRes), preloadFaceJson(defMixRes), preloadFaceJson(blinkMixRes)]);
      if (myTok !== slotTokens.Face) return;
      state.emoFrameIdx = 0;
      renderEmotionPills(); renderStage();
    } finally { pushLoading(-1); }
  }

  // --- Exact MapleStory Anchor & Layer Resolution (151-layer zmap + modern KMS aliases + smap/vslot masking) ---
  const SLOT_DEFAULT_Z = {
    body: 'body', head: 'head', Hair: 'hair', Face: 'face', Cap: 'cap',
    Longcoat: 'mailChest', Coat: 'mailChest', Pants: 'pants', Shoes: 'shoes',
    Glove: 'glove', Cape: 'cape', Weapon: 'weapon', Shield: 'shield',
    FaceAcc: 'accessoryFace', EyeAcc: 'accessoryEye', Earring: 'accessoryEar'
  };
  function getZScore(z, slot) {
    if (z && state.zOrder[z] != null) return state.zOrder[z];
    // Modern KMS/CMS cash item z-layer names ported onto classic-core zmap.img
    if (z === 'capBelowBody') return state.zOrder.capAccessoryBelowBody ?? 72;
    if (z === 'capBelowHead') return (state.zOrder.head ?? 106) - 0.5;
    if (z === 'capBackHair') return (state.zOrder.hairBelowBody ?? 69) + 0.5;
    if (z === 'capeBelowHair') return (state.zOrder.hair ?? 117) - 0.5;
    if (z === 'capeOverFace') return (state.zOrder.face ?? 109) + 0.5;
    if (z === 'mailChestBelowBody') return (state.zOrder.body ?? 75) - 0.5;
    if (z === 'hairBelowHead') return (state.zOrder.head ?? 106) - 0.4;
    if (z === 'accessoryEyeBelowFace') return state.zOrder.accessoryFaceBelowFace ?? 108;
    const defZ = slot && SLOT_DEFAULT_Z[slot];
    if (defZ && state.zOrder[defZ] != null) return state.zOrder[defZ];
    return state.zOrder.body ?? 75;
  }
  function parseVslotTokens(v) { const s = new Set(); if (v) for (let i = 0; i + 1 < v.length; i += 2) s.add(v.substring(i, i + 2)); return s; }

  function getEquipFrameParts(data, frameIdx, isBack) {
    if (!data) return [];
    const fo = data.frames || {};
    const keys = Object.keys(fo).sort((a, b) => Number(a) - Number(b));
    if (keys.length > 0) {
      const k = fo[String(frameIdx)] ? String(frameIdx) : keys[frameIdx % keys.length];
      if (fo[k] && fo[k].length > 0) return fo[k];
    }
    if (isBack && data.backDefaultParts && data.backDefaultParts.length > 0) return data.backDefaultParts;
    if (!isBack && data.defaultParts && data.defaultParts.length > 0) return data.defaultParts;
    return [];
  }

  function resolvePartAnchor(part, anchors, prio) {
    const m = part.map || {};
    for (const k of prio) if (m[k] && anchors[k]) return [anchors[k][0] - m[k][0], anchors[k][1] - m[k][1]];
    for (const k of Object.keys(m)) if (anchors[k]) return [anchors[k][0] - m[k][0], anchors[k][1] - m[k][1]];
    if (prio[0] === 'brow' && anchors.brow) return [anchors.brow[0], anchors.brow[1]];
    return anchors.navel ? [anchors.navel[0], anchors.navel[1]] : [0, 0];
  }

  function collectRenderLayers() {
    if (!state.skinData || !state.skinData.frames || state.skinData.frames.length === 0) return [];
    const fi = state.frameIdx % state.skinData.frames.length;
    const sf = state.skinData.frames[fi];
    const isBack = sf.face === 0;
    const anchors = {}, layers = []; let seq = 0;

    const bodyParts = sf.bodyParts || [];
    const baseBody = bodyParts.find(p => p.name === 'body' || p.z === 'body' || p.z === 'backBody') || bodyParts[0];
    const resolvedBody = new Set();

    const activeChair = (state.equipped.Chair && !state.equipped.Chair.hidden && state.chairData && state.chairData.id === state.equipped.Chair.id) ? state.chairData : null;
    const hideBodyForChair = !!(activeChair && activeChair.removeBody);

    if (baseBody) {
      resolvedBody.add(baseBody);
      if (baseBody.map) for (const k of Object.keys(baseBody.map)) anchors[k] = [baseBody.map[k][0], baseBody.map[k][1]];
      if (!hideBodyForChair) layers.push({ part: baseBody, x: -baseBody.origin[0], y: -baseBody.origin[1], z: getZScore(baseBody.z, 'body'), tie: SLOT_TIE_PRIORITY.body, seq: seq++ });
    }
    for (let pass = 0; pass < 4; pass++) {
      let progress = false;
      for (const bp of bodyParts) {
        if (resolvedBody.has(bp)) continue;
        const m = bp.map || {};
        let mk = ['navel', 'handMove', 'hand', 'neck'].find(k => m[k] && anchors[k]) || Object.keys(m).find(k => anchors[k]);
        if (mk || pass === 3) {
          const wo = mk ? [anchors[mk][0] - m[mk][0], anchors[mk][1] - m[mk][1]] : [0, 0];
          for (const ok of Object.keys(m)) if (!anchors[ok]) anchors[ok] = [wo[0] + m[ok][0], wo[1] + m[ok][1]];
          resolvedBody.add(bp); progress = true;
          if (!hideBodyForChair) layers.push({ part: bp, x: wo[0] - bp.origin[0], y: wo[1] - bp.origin[1], z: getZScore(bp.z, 'body'), tie: SLOT_TIE_PRIORITY.body, seq: seq++ });
        }
      }
      if (!progress) break;
    }
    for (const hp of (sf.headParts || [])) {
      const wo = resolvePartAnchor(hp, anchors, ['neck', 'brow', 'navel']);
      const m = hp.map || {};
      for (const ok of Object.keys(m)) if (!anchors[ok]) anchors[ok] = [wo[0] + m[ok][0], wo[1] + m[ok][1]];
      layers.push({ part: hp, x: wo[0] - hp.origin[0], y: wo[1] - hp.origin[1], z: getZScore(hp.z, 'head'), tie: SLOT_TIE_PRIORITY.head, seq: seq++ });
    }

    const hiddenVslotTokens = new Set();
    if (state.capOcclusion && state.equipped.Cap && !state.equipped.Cap.hidden && state.equipData.Cap) {
      for (const tk of parseVslotTokens(state.equipData.Cap.vslot)) {
        if (tk !== 'Cp' && tk !== 'Hd' && tk !== 'Fc') hiddenVslotTokens.add(tk);
      }
    }

    if (!isBack && state.equipped.Face && !state.equipped.Face.hidden) {
      const useBlink = state.blinkingNow && state.blinkData && state.blinkData.frames && state.blinkData.frames.length > 0;
      let fObj = useBlink ? state.blinkData : state.faceData;
      let fMixObj = useBlink ? state.blinkMixData : state.faceMixData;
      let efIdx = (fObj && fObj.frames && fObj.frames.length > 0)
        ? (useBlink ? (state.blinkFrameIdx % fObj.frames.length) : (state.emoFrameIdx % fObj.frames.length))
        : 0;
      let fParts = (fObj && fObj.frames && fObj.frames[efIdx] && fObj.frames[efIdx].parts) || [];
      if (fParts.length === 0 && state.faceDefaultData && state.faceDefaultData.frames && state.faceDefaultData.frames[0]) {
        fObj = state.faceDefaultData; fMixObj = state.faceDefaultMixData; efIdx = 0; fParts = fObj.frames[0].parts || [];
      }
      if (fParts.length > 0) {
        const mixParts = (fMixObj && fMixObj.frames && fMixObj.frames.length > 0) ? (fMixObj.frames[efIdx % fMixObj.frames.length].parts || []) : null;
        for (let i = 0; i < fParts.length; i++) {
          const fp = fParts[i];
          const wo = resolvePartAnchor(fp, anchors, ['brow', 'neck']);
          let mixPart = null;
          if (state.faceMixOn && mixParts) mixPart = mixParts.find(mp => mp.name === fp.name || mp.z === fp.z) || mixParts[i] || null;
          layers.push({
            part: fp, mixPart, mixRatio: state.faceMixRatio,
            mixKey: mixPart ? `face_${fObj.id}_${fMixObj.id}_${useBlink ? 'b' : state.emotion}_${efIdx}_${fp.name}_${state.faceMixRatio}` : null,
            x: wo[0] - fp.origin[0], y: wo[1] - fp.origin[1], z: getZScore(fp.z, 'Face'), tie: SLOT_TIE_PRIORITY.Face, seq: seq++
          });
        }
      }
    }

    const hideWeaponForChair = !!(activeChair && activeChair.invisibleWeapon);
    const bodyOnlySlots = new Set(['Longcoat', 'Coat', 'Pants', 'Shoes', 'Glove', 'Cape', 'Shield', 'Weapon']);
    const equipSlots = ['Hair', 'Cap', 'Longcoat', 'Coat', 'Pants', 'Shoes', 'Glove', 'Cape', 'Shield', 'Weapon', 'FaceAcc', 'EyeAcc', 'Earring'];
    for (const slot of equipSlots) {
      const eq = state.equipped[slot];
      if (!eq || eq.hidden) continue;
      if (hideBodyForChair && bodyOnlySlots.has(slot)) continue;
      if (hideWeaponForChair && slot === 'Weapon') continue;
      if (isBack && (slot === 'FaceAcc' || slot === 'EyeAcc')) continue;
      const data = state.equipData[slot];
      if (!data) continue;
      const parts = getEquipFrameParts(data, fi, isBack);
      const hairMixParts = (slot === 'Hair' && state.hairMixOn && state.hairMixData) ? getEquipFrameParts(state.hairMixData, fi, isBack) : null;
      let prio = ['navel', 'neck', 'hand', 'brow'];
      if (slot === 'Hair' || slot === 'Cap' || slot === 'FaceAcc' || slot === 'EyeAcc' || slot === 'Earring') prio = ['brow', 'earOverHead', 'earBelowHead', 'neck', 'navel'];
      else if (slot === 'Weapon' || slot === 'Shield') prio = ['hand', 'handMove', 'navel', 'neck'];
      else if (slot === 'Glove') prio = ['navel', 'hand', 'handMove', 'neck'];

      for (const p of parts) {
        if (hiddenVslotTokens.size > 0 && (slot === 'Hair' || slot === 'FaceAcc' || slot === 'EyeAcc' || slot === 'Earring')) {
          const st = state.smap[p.z] || '';
          if (st && hiddenVslotTokens.has(st)) continue;
        }
        const wo = resolvePartAnchor(p, anchors, prio);
        let mixPart = null;
        if (hairMixParts && p.z !== 'hairShade' && p.name !== 'hairShade') {
          mixPart = hairMixParts.find(mp => mp.name === p.name && mp.z === p.z) || hairMixParts.find(mp => mp.z === p.z) || null;
        }
        layers.push({
          part: p, mixPart, mixRatio: state.hairMixRatio,
          mixKey: mixPart ? `hair_${data.id}_${state.hairMixData.id}_${state.action}_${fi}_${p.name}_${p.z}_${state.hairMixRatio}` : null,
          x: wo[0] - p.origin[0], y: wo[1] - p.origin[1], z: getZScore(p.z, slot),
          tie: (p.z === 'hairShade') ? SLOT_TIE_PRIORITY.hairShade : (SLOT_TIE_PRIORITY[slot] || 10), seq: seq++
        });
      }
    }
    // Single-item animated effects (Effect Capes, Hats, etc. from Effect\SetEff.img)
    for (const slot of equipSlots) {
      const eq = state.equipped[slot];
      if (!eq || eq.hidden) continue;
      const eff = state.itemEffects[slot];
      if (!eff || !eff.frames || eff.frames.length === 0) continue;
      const fr = eff.frames[eff.frameIdx % eff.frames.length];
      const anchorY = (eff.pos === 1) ? -51 : 0;
      const effZ = Number(eff.z || -1);
      const zScore = (effZ > 0) ? (500 + effZ) : (-50 + effZ);
      layers.push({
        part: fr,
        x: -fr.origin[0],
        y: anchorY - fr.origin[1],
        z: zScore,
        tie: 100,
        seq: seq++
      });
    }
    // Shift entire character by chair bodyRelMove, then add chair back/front animated layers at ground (0,0)
    if (activeChair) {
      const bx = (activeChair.bodyRel && activeChair.bodyRel[0]) || 0;
      const by = (activeChair.bodyRel && activeChair.bodyRel[1]) || 0;
      if (bx !== 0 || by !== 0) {
        for (const l of layers) { l.x += bx; l.y += by; }
      }
      for (const cl of (activeChair.layers || [])) {
        if (!cl.frames || cl.frames.length === 0) continue;
        const fr = cl.frames[(cl.frameIdx || 0) % cl.frames.length];
        // Exact MapleStory portable-chair pos anchor: pos=1 -> head top (-51), pos=2 -> body center (-30), pos=0/3 -> ground (0)
        const anchorY = (cl.pos === 1) ? -51 : (cl.pos === 2 ? -30 : 0);
        const cz = Number(cl.z != null ? cl.z : -1);
        const zScore = (cz > 0) ? (400 + cz) : (-100 + cz);
        layers.push({
          part: fr,
          x: -fr.origin[0],
          y: anchorY - fr.origin[1],
          z: zScore,
          tie: 95,
          seq: seq++
        });
      }
    }
    layers.sort((a, b) => (a.z - b.z) || (a.tie - b.tie) || (a.seq - b.seq));
    return layers;
  }

  function scheduleStageRender() {
    if (stageRafPending) return;
    stageRafPending = true;
    requestAnimationFrame(() => { stageRafPending = false; renderStage(); });
  }

  function measureStage() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      stageCssW = rect.width;
      stageCssH = rect.height;
    }
  }

  function ensureSyncCache(url) {
    if (!url) return null;
    if (loadedImgSync.has(url)) return loadedImgSync.get(url);
    loadImage(url).then(img => { if (img) scheduleStageRender(); });
    return null;
  }

  function resolveLayerDrawable(layer) {
    const imgA = ensureSyncCache(layer.part.png);
    if (!imgA) return null;
    if (layer.mixPart && layer.mixRatio > 0) {
      const imgB = ensureSyncCache(layer.mixPart.png);
      if (imgB) return getBlendedImage(imgA, imgB, layer.mixRatio, layer.mixKey);
    }
    return imgA;
  }

  // Exact Integer Hardware-Pixel Renderer (ZERO fractional blur, ZERO forced layout reflow!)
  function renderStage() {
    if (stageCssW <= 0 || stageCssH <= 0) measureStage();
    if (stageCssW <= 0 || stageCssH <= 0) return;
    const dpr = window.devicePixelRatio || 1;
    const pw = Math.max(1, Math.round(stageCssW * dpr));
    const ph = Math.max(1, Math.round(stageCssH * dpr));
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, pw, ph);
    ctx.imageSmoothingEnabled = false;

    const layers = collectRenderLayers();
    // Snap scale to exact integer physical pixels so every game pixel is 100% razor-sharp!
    const physScale = Math.max(1, Math.round(state.zoom * dpr));
    const cx = Math.round(pw / 2 + state.panX * dpr);
    const cy = Math.round(ph * (stageCssH <= 340 ? 0.66 : 0.60) + state.panY * dpr);

    const hasActiveChair = !!(state.equipped.Chair && !state.equipped.Chair.hidden && state.chairData && state.chairData.id === state.equipped.Chair.id);
    if (layers.length > 0 && state.bgMode !== 'green' && !hasActiveChair) {
      ctx.save();
      ctx.fillStyle = state.bgMode === 'dark' ? 'rgba(0,0,0,0.38)' : 'rgba(94,108,230,0.12)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2 * physScale, 17 * physScale, 4.0 * physScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.translate(cx, cy);
    ctx.scale(state.flipX ? -physScale : physScale, physScale);
    for (const l of layers) {
      const d = resolveLayerDrawable(l);
      if (d) ctx.drawImage(d, l.x, l.y);
    }
    ctx.restore();
  }

  function renderSnapshotDataUrl(scale = 2, pad = 8) {
    const layers = collectRenderLayers();
    if (layers.length === 0) return null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const ready = [];
    for (const l of layers) {
      const d = resolveLayerDrawable(l); if (!d) continue;
      ready.push({ l, d });
      if (l.x < minX) minX = l.x; if (l.y < minY) minY = l.y;
      if (l.x + d.width > maxX) maxX = l.x + d.width; if (l.y + d.height > maxY) maxY = l.y + d.height;
    }
    if (ready.length === 0) return null;
    const w = Math.max(1, Math.ceil(maxX - minX) + pad * 2), h = Math.max(1, Math.ceil(maxY - minY) + pad * 2);
    const out = document.createElement('canvas'); out.width = w * scale; out.height = h * scale;
    const oc = out.getContext('2d'); oc.imageSmoothingEnabled = false;
    oc.save();
    if (state.flipX) { oc.translate(out.width, 0); oc.scale(-scale, scale); } else oc.scale(scale, scale);
    for (const { l, d } of ready) oc.drawImage(d, l.x - minX + pad, l.y - minY + pad);
    oc.restore();
    return out.toDataURL('image/png');
  }

  // --- Animation Loop ---
  let lastBodyTick = performance.now(), lastEmoTick = performance.now(), nextBlinkAt = performance.now() + 2800, lastBlinkTick = 0;
  function animLoop(now) {
    let dirty = false;
    if (state.playing && state.skinData && state.skinData.frames && state.skinData.frames.length > 1) {
      const curF = state.skinData.frames[state.frameIdx % state.skinData.frames.length];
      if (now - lastBodyTick >= Math.max(60, curF.delay || 200)) {
        lastBodyTick = now; state.frameIdx = (state.frameIdx + 1) % state.skinData.frames.length; updateFrameIndicator(); dirty = true;
      }
    }
    if (state.playing && state.faceData && state.faceData.frames && state.faceData.frames.length > 1) {
      const curE = state.faceData.frames[state.emoFrameIdx % state.faceData.frames.length];
      if (now - lastEmoTick >= Math.max(60, curE.delay || 150)) {
        lastEmoTick = now; state.emoFrameIdx = (state.emoFrameIdx + 1) % state.faceData.frames.length; dirty = true;
      }
    }
    if (state.autoBlink && state.emotion === 'default' && state.blinkData && state.blinkData.frames && state.blinkData.frames.length > 0) {
      if (!state.blinkingNow && now >= nextBlinkAt) {
        state.blinkingNow = true; state.blinkFrameIdx = 0; lastBlinkTick = now; dirty = true;
      } else if (state.blinkingNow) {
        const bf = state.blinkData.frames[state.blinkFrameIdx % state.blinkData.frames.length];
        if (now - lastBlinkTick >= Math.max(55, bf.delay || 65)) {
          lastBlinkTick = now; state.blinkFrameIdx++;
          if (state.blinkFrameIdx >= state.blinkData.frames.length) { state.blinkingNow = false; nextBlinkAt = now + 2600 + Math.random() * 2800; }
          dirty = true;
        }
      }
    } else if (state.blinkingNow) { state.blinkingNow = false; dirty = true; }
    if (state.playing) {
      for (const slot of Object.keys(state.itemEffects)) {
        const eq = state.equipped[slot];
        if (!eq || eq.hidden) continue;
        const eff = state.itemEffects[slot];
        if (!eff || !eff.frames || eff.frames.length <= 1) continue;
        const curEf = eff.frames[eff.frameIdx % eff.frames.length];
        if (now - eff.lastTick >= Math.max(60, curEf.delay || 150)) {
          eff.lastTick = now;
          eff.frameIdx = (eff.frameIdx + 1) % eff.frames.length;
          dirty = true;
        }
      }
      if (state.chairData && state.chairData.layers && state.equipped.Chair && !state.equipped.Chair.hidden) {
        for (const cl of state.chairData.layers) {
          if (!cl.frames || cl.frames.length <= 1) continue;
          const curCf = cl.frames[(cl.frameIdx || 0) % cl.frames.length];
          if (now - cl.lastTick >= Math.max(60, curCf.delay || 150)) {
            cl.lastTick = now;
            cl.frameIdx = ((cl.frameIdx || 0) + 1) % cl.frames.length;
            dirty = true;
          }
        }
      }
    }
    if (dirty) renderStage();
    requestAnimationFrame(animLoop);
  }

  // --- Drawers ---
  function openDrawer(name) {
    if (state.openDrawer === name) { closeDrawer(); return; }
    state.openDrawer = name;
    $('drawerTitle').textContent = DRAWER_TITLES[name] || '设置';
    document.querySelectorAll('.drawer-pane').forEach(p => p.classList.add('hidden'));
    const pane = $('pane-' + name);
    if (pane) pane.classList.remove('hidden');
    $('drawerBackdrop').classList.remove('hidden');
    $('drawer').classList.remove('hidden');
    document.querySelectorAll('.float-btn[data-drawer]').forEach(b => b.classList.toggle('active', b.dataset.drawer === name));

    if (name === 'feature') {
      renderDrawerSkins(); renderHairDyeBars(); renderFaceLensBars();
      if (state.isStatic) {
        if (state.hairBaseId != null) fetchHairFullBundle(state.hairBaseId);
        if (state.faceBaseId != null) fetchFaceFullBundle(state.faceBaseId);
      }
    }
    if (name === 'emotion') {
      renderEmotionPills();
      if (state.isStatic && state.faceBaseId != null) {
        fetchFaceFullBundle(state.faceBaseId);
        fetchFaceEmoBundle(state.faceBaseId);
      }
    }
    if (name === 'action') {
      renderActionGrid();
      if (state.isStatic) {
        fetchStaticSkinFull(state.skinId);
        if (state.hairBaseId != null) { fetchHairFullBundle(state.hairBaseId); fetchHairExBundle(state.hairBaseId); }
        for (const slot of Object.keys(state.equipped)) {
          const eq = state.equipped[slot];
          if (eq && eq.shA != null) fetchEquipExtraShard(slot, eq.shA);
        }
      }
    }
    if (name === 'equipped') renderEquippedList();
    if (name === 'presets') renderPresets();
  }

  function closeDrawer() {
    state.openDrawer = null;
    $('drawerBackdrop').classList.add('hidden');
    $('drawer').classList.add('hidden');
    document.querySelectorAll('.float-btn[data-drawer]').forEach(b => b.classList.remove('active'));
  }

  // --- UI Renderers (NO raw item IDs shown anywhere!) ---
  function renderThumbHtml(cat, item, liveId) {
    if (state.isStatic && (state.thumbMode === 'loose' || (item && !item.a))) {
      const id = item ? item.id : (liveId || 0);
      return `<img class="loose-thumb" src="./data/thumb/${encodeURIComponent(cat)}/${id}.png?v=${DATA_VER}" loading="lazy" alt="" onerror="if(!this.dataset.r){this.dataset.r='1';this.src=this.src.split('&r=')[0]+'&r=1';}" />`;
    }
    if (state.isStatic && item && item.a) {
      const [sh, col, row] = item.a;
      const ts = state.tileSize || 56;
      const key = `${cat}_${sh}`;
      const cached = atlasBlobUrls.get(key);
      if (cached) {
        return `<div class="atlas-thumb" data-atlas="${key}" style="background-image:url('${cached}');background-position:-${col * ts}px -${row * ts}px;"></div>`;
      }
      loadAtlasBlobUrl(cat, sh);
      return `<div class="atlas-thumb atlas-loading" data-atlas="${key}" style="background-position:-${col * ts}px -${row * ts}px;"></div>`;
    }
    const id = liveId != null ? liveId : (item ? item.id : 0);
    return `<img src="./api/thumb/${cat}/${id}.png" loading="lazy" alt="" />`;
  }

  function renderCornerBadge(cat, item) {
    if (cat === 'Hair' || cat === 'Face') {
      if (item.shop === 'royal') return `<span class="corner-badge cb-royal" title="皇家款（券${item.price || 1}皇家/次）">皇</span>`;
      return '';
    }
    if (item.shop === 'royal') {
      return `<span class="corner-badge cb-royal" title="皇家商城 ${item.price} 皇家点">皇${item.price}</span>`;
    }
    if (item.shop === 'normal') {
      const p = Number(item.price || 0);
      const txt = p >= 1000 ? (p % 1000 === 0 ? (p / 1000) + 'k' : (p / 1000).toFixed(1) + 'k') : String(p);
      return `<span class="corner-badge cb-normal" title="点券商城 ${p.toLocaleString()} 点券">${txt}</span>`;
    }
    return '';
  }

  function renderCatRail() {
    const rail = $('catRail');
    rail.innerHTML = '';
    for (const cat of RAIL_CATEGORIES) {
      const hasEq = cat.key === 'Skin' ? false : !!state.equipped[cat.key];
      const btn = document.createElement('button');
      btn.className = 'rail-btn' + (state.activeCat === cat.key ? ' active' : '') + (hasEq ? ' has-equipped' : '');
      btn.dataset.cat = cat.key;
      btn.innerHTML = `<span class="rail-ico">${cat.icon}</span><span class="rail-lbl">${cat.label}</span>`;
      btn.onclick = () => selectCategory(cat.key);
      rail.appendChild(btn);
    }
  }

  // Zero-rebuild surgical highlight updaters (0.1ms instant, zero flicker!)
  function syncCatRailBadges() {
    $('catRail').querySelectorAll('.rail-btn').forEach(btn => {
      const k = btn.dataset.cat;
      btn.classList.toggle('active', state.activeCat === k);
      btn.classList.toggle('has-equipped', k !== 'Skin' && !!state.equipped[k]);
    });
  }

  function syncCardHighlights() {
    const cat = state.activeCat;
    $('itemGrid').querySelectorAll('.item-card').forEach(card => {
      const key = Number(card.dataset.key);
      let isEq = false;
      if (cat === 'Skin') isEq = (key === state.skinId);
      else if (cat === 'Hair') isEq = (state.hairBaseId === key && !!state.equipped.Hair);
      else if (cat === 'Face') isEq = (state.faceBaseId === key && !!state.equipped.Face);
      else isEq = !!(state.equipped[cat] && state.equipped[cat].id === key);
      card.classList.toggle('equipped', isEq);
    });
  }

  function updateBudgetSummary() {
    let royalTotal = 0, nxTotal = 0, royalCount = 0, totalEquipped = 0;
    for (const cat of EQUIP_CATS) {
      const eq = state.equipped[cat.key];
      if (!eq) continue;
      totalEquipped++;
      if (eq.hidden || cat.key === 'Hair' || cat.key === 'Face') continue;
      if (eq.shop === 'royal' && eq.price > 0) { royalTotal += eq.price; royalCount++; }
      else if (eq.shop === 'normal' && eq.price > 0) nxTotal += eq.price;
    }
    const cp = (state.meta && state.meta.coupons) || {};
    const rh = cp.royalHair || 1, rf = cp.royalFace || 1, rs = cp.royalSkin || 10;

    $('royalSumPill').textContent = `👑 ${royalTotal} 皇家` + (nxTotal > 0 ? ` · ${nxTotal}点` : '');
    const eb = $('equippedBadge');
    eb.textContent = String(totalEquipped);
    eb.classList.toggle('hidden', totalEquipped === 0);

    $('budgetRoyal').textContent = `👑 皇家装扮: ${royalTotal} 点` + (royalCount > 0 ? ` (${royalCount}件)` : '');
    $('budgetNx').textContent = `🎫 点券: ${nxTotal.toLocaleString()}`;
    $('budgetNote').textContent = `另：皇家理发券 ${rh}点(60币指定) · 整形券 ${rf}点(30币指定) · 护肤券 ${rs}点`;
  }

  function renderHairDyeBars() {
    const curItem = state.hairBaseId != null ? hairByBase.get(state.hairBaseId) : null;
    const avail = curItem ? curItem.colors : null;
    const fill = (id, activeIdx, onPick) => {
      const el = $(id); if (!el) return;
      el.innerHTML = '';
      for (const c of HAIR_COLORS) {
        const dis = avail && !avail.includes(c.idx);
        const b = document.createElement('button');
        b.className = 'color-swatch' + (activeIdx === c.idx ? ' active' : '') + (dis ? ' disabled' : '');
        b.style.background = c.hex;
        b.title = c.name + (dis ? ' (无此配色)' : '');
        b.onclick = () => { if (!dis) onPick(c.idx); };
        el.appendChild(b);
      }
    };
    const pickMain = (idx) => {
      state.hairColor = idx;
      if (state.hairBaseId != null) equipHairByBase(state.hairBaseId);
      renderHairDyeBars();
      updateStageHud();
      if (state.activeCat === 'Hair' && !state.isStatic) renderItemGrid();
    };
    const pickMix = (idx) => {
      state.hairMixColor = idx;
      renderHairDyeBars();
      updateStageHud();
      if (state.hairBaseId != null && state.hairMixOn) reloadSingleSlot('Hair');
    };
    fill('hairColorSwatches', state.hairColor, pickMain);
    fill('dHairSwatches', state.hairColor, pickMain);
    fill('hairMixSwatches', state.hairMixColor, pickMix);
    fill('dHairMixSwatches', state.hairMixColor, pickMix);

    $('chkHairMix').checked = state.hairMixOn; $('dChkHairMix').checked = state.hairMixOn;
    $('hairMixRow').classList.toggle('hidden', !state.hairMixOn); $('dHairMixRow').classList.toggle('hidden', !state.hairMixOn);
    $('hairMixRatio').value = state.hairMixRatio; $('dHairMixRatio').value = state.hairMixRatio;
    $('hairMixRatioVal').textContent = state.hairMixRatio + '%'; $('dHairMixRatioVal').textContent = state.hairMixRatio + '%';
  }

  function renderFaceLensBars() {
    const curItem = state.faceBaseId != null ? faceByBase.get(state.faceBaseId) : null;
    const avail = curItem ? curItem.colors : null;
    const fill = (id, activeIdx, onPick) => {
      const el = $(id); if (!el) return;
      el.innerHTML = '';
      for (const c of FACE_COLORS) {
        const dis = avail && !avail.includes(c.idx);
        const b = document.createElement('button');
        b.className = 'color-swatch' + (activeIdx === c.idx ? ' active' : '') + (dis ? ' disabled' : '');
        b.style.background = c.hex;
        b.title = c.name + (dis ? ' (无此瞳色)' : '');
        b.onclick = () => { if (!dis) onPick(c.idx); };
        el.appendChild(b);
      }
    };
    const pickMain = (idx) => {
      state.faceColor = idx;
      if (state.faceBaseId != null) equipFaceByBase(state.faceBaseId);
      renderFaceLensBars();
      updateStageHud();
      if (state.activeCat === 'Face' && !state.isStatic) renderItemGrid();
    };
    const pickMix = (idx) => {
      state.faceMixColor = idx;
      renderFaceLensBars();
      updateStageHud();
      if (state.faceBaseId != null && state.faceMixOn) reloadFace();
    };
    fill('faceColorSwatches', state.faceColor, pickMain);
    fill('dFaceSwatches', state.faceColor, pickMain);
    fill('faceMixSwatches', state.faceMixColor, pickMix);
    fill('dFaceMixSwatches', state.faceMixColor, pickMix);

    $('chkFaceMix').checked = state.faceMixOn; $('dChkFaceMix').checked = state.faceMixOn;
    $('faceMixRow').classList.toggle('hidden', !state.faceMixOn); $('dFaceMixRow').classList.toggle('hidden', !state.faceMixOn);
    $('faceMixRatio').value = state.faceMixRatio; $('dFaceMixRatio').value = state.faceMixRatio;
    $('faceMixRatioVal').textContent = state.faceMixRatio + '%'; $('dFaceMixRatioVal').textContent = state.faceMixRatio + '%';
  }

  function renderDrawerSkins() {
    const grid = $('drawerSkinGrid');
    if (!grid || !state.meta) return;
    grid.innerHTML = '';
    for (const sk of state.meta.skins) {
      const b = document.createElement('button');
      b.className = 'skin-dot' + (sk.id === state.skinId ? ' active' : '');
      b.style.background = sk.color;
      b.title = sk.name;
      b.onclick = () => pickSkin(sk.id);
      grid.appendChild(b);
    }
    const cur = state.meta.skins.find(s => s.id === state.skinId);
    $('drawerSkinName').textContent = cur ? cur.name : '';
  }

  function pickSkin(skinId) {
    if (state.skinId === skinId) return;
    state.skinId = skinId;
    if (state.openDrawer === 'feature') renderDrawerSkins();
    if (state.activeCat === 'Skin') syncCardHighlights();
    reloadSkinOnly();
  }

  function updateWeaponTypeSelector() {
    const wd = state.equipData.Weapon;
    const sel = $('weaponTypeSelect');
    if (wd && wd.weaponTypes && wd.weaponTypes.length > 1) {
      sel.classList.remove('hidden');
      sel.innerHTML = '';
      for (const wt of wd.weaponTypes) {
        const opt = document.createElement('option');
        opt.value = wt; opt.textContent = WEAPON_TYPE_LABELS[wt] || '默认握姿';
        if (wt === (state.weaponType || wd.weaponType)) opt.selected = true;
        sel.appendChild(opt);
      }
    } else sel.classList.add('hidden');
    if (state.activeCat === 'Weapon') {
      const grpHidden = $('weaponFilterGroup').classList.contains('hidden');
      $('weaponStudioBar').classList.toggle('hidden', grpHidden && sel.classList.contains('hidden'));
    }
  }

  function updateSubStrips() {
    $('hairStudioBar').classList.toggle('hidden', state.activeCat !== 'Hair');
    $('faceStudioBar').classList.toggle('hidden', state.activeCat !== 'Face');
    $('skinStudioBar').classList.toggle('hidden', state.activeCat !== 'Skin');
    if (state.activeCat === 'Weapon') {
      const weps = state.catalogs.Weapon || [];
      const hasNormalWep = weps.some(x => !x.cash);
      $('weaponFilterGroup').classList.toggle('hidden', !hasNormalWep);
      if (!hasNormalWep && state.weaponFilter !== 'all') state.weaponFilter = 'all';
      updateWeaponTypeSelector();
    } else {
      $('weaponStudioBar').classList.add('hidden');
    }
    $('shopMetaRow').classList.toggle('hidden', state.activeCat === 'Skin');

    if (state.activeCat === 'Hair') renderHairDyeBars();
    if (state.activeCat === 'Face') renderFaceLensBars();
    if (state.activeCat !== 'Skin') renderShopFilterRow();
  }

  function renderShopFilterRow() {
    const row = $('shopFilterRow');
    const cat = state.activeCat;
    const cnt = catShopCounts[cat] || { total: 0, rCnt: 0, nCnt: 0, oCnt: 0 };
    const { total, rCnt, nCnt, oCnt } = cnt;

    let tabs;
    const isMob = window.innerWidth <= 900;
    if (cat === 'Hair' || cat === 'Face') {
      tabs = [
        { k: 'all', cls: '', label: isMob ? '全部' : `全部 ${total}`, tip: `全部 (${total})` },
        { k: 'royal', cls: 'st-royal', label: isMob ? `👑皇家 ${rCnt}` : `👑皇家 ${rCnt}`, tip: `皇家款 (${rCnt})` },
        { k: 'normal', cls: 'st-normal', label: isMob ? '经典' : `经典 ${nCnt}`, tip: `经典款 (${nCnt})` }
      ];
    } else {
      const shopOnly = !!(state.meta && state.meta.shopOnly);
      tabs = [
        { k: 'all', cls: '', label: isMob ? '全部' : `全部 ${total}`, tip: `全部 (${total})` }
      ];
      if (!shopOnly || rCnt > 0) {
        tabs.push({ k: 'royal', cls: 'st-royal', label: isMob ? '👑皇家' : `👑皇家 ${rCnt}`, tip: `皇家商城 (${rCnt})` });
      }
      if (!shopOnly || nCnt > 0) {
        tabs.push({ k: 'normal', cls: 'st-normal', label: isMob ? '点券' : `点券 ${nCnt}`, tip: `点券商城 (${nCnt})` });
      }
      if (!shopOnly && oCnt > 0) {
        const isCosm = !!(state.meta && state.meta.cosmeticOnly);
        const oLbl = isCosm ? (isMob ? '限定' : `限定/活动 ${oCnt}`) : (isMob ? '非商城' : `非商城 ${oCnt}`);
        const oTip = isCosm ? `限定/活动装扮 (${oCnt})` : `非商城 (${oCnt})`;
        tabs.push({ k: 'none', cls: '', label: oLbl, tip: oTip });
      }
    }
    if (!tabs.some(t => t.k === state.shopFilter)) state.shopFilter = 'all';

    row.innerHTML = tabs.map(t =>
      `<button class="shop-tab ${t.cls} ${state.shopFilter === t.k ? 'active' : ''}" data-sf="${t.k}" title="${t.tip}">${t.label}</button>`
    ).join('');
    row.querySelectorAll('.shop-tab').forEach(b => {
      b.onclick = () => {
        state.shopFilter = b.dataset.sf; state.page = 1;
        syncQuickChips(); renderShopFilterRow(); renderItemGrid();
      };
    });
  }

  function syncQuickChips() {
    $('btnQuickRoyal').classList.toggle('royal-active', state.shopFilter === 'royal');
    $('btnQuickFav').classList.toggle('active', state.favOnly);
    $('btnQuickFav').textContent = state.favOnly ? '★' : '☆';
    $('genderSeg').querySelectorAll('.gs-btn').forEach(b => b.classList.toggle('active', b.dataset.g === state.gender));
    const sObj = SORT_CYCLE.find(x => x.key === state.sort);
    $('btnQuickSort').title = '当前排序：' + (sObj ? sObj.label : '');
    $('sortPills').querySelectorAll('.sp').forEach(b => b.classList.toggle('active', b.dataset.sort === state.sort));
  }

  function renderEmotionPills() {
    const wrap = $('emotionPills');
    wrap.innerHTML = '';
    const avail = (state.faceData && state.faceData.emotions) ? new Set(state.faceData.emotions) : null;
    for (const em of EMOTIONS) {
      const b = document.createElement('button');
      b.className = 'emo-pill' + (state.emotion === em.key ? ' active' : '');
      b.textContent = em.label;
      b.disabled = !!(avail && !avail.has(em.key));
      b.onclick = () => { state.emotion = em.key; state.blinkingNow = false; reloadFace(); };
      wrap.appendChild(b);
    }
  }

  function renderActionGrid() {
    const wrap = $('actionGrid');
    wrap.innerHTML = '';
    const list = state.availableActions ? ACTIONS.filter(a => state.availableActions.has(a.key)) : ACTIONS;
    for (const act of list) {
      const b = document.createElement('button');
      b.className = 'emo-pill' + (state.action === act.key ? ' active' : '');
      b.textContent = act.label;
      b.onclick = () => { state.action = act.key; renderActionGrid(); reloadSkinAndAllEquips(); };
      wrap.appendChild(b);
    }
  }

  function updateFrameIndicator() {
    const total = (state.skinData && state.skinData.frames) ? state.skinData.frames.length : 1;
    $('frameIndicator').textContent = `${(state.frameIdx % total) + 1}/${total}`;
  }

  function updateStageHud() {
    const hud = $('stageHud');
    const lines = [];
    if (state.equipped.Hair) {
      const hc = HAIR_COLORS[state.hairColor]?.name || '';
      const mix = (state.hairMixOn && state.hairMixColor !== state.hairColor) ? `+${HAIR_COLORS[state.hairMixColor]?.name}${state.hairMixRatio}%` : '';
      lines.push(`<div class="hud-tag">✂ <b>${escapeHtml(state.equipped.Hair.name)}</b> ${hc}${mix}</div>`);
    }
    if (state.equipped.Face) {
      const fc = FACE_COLORS[state.faceColor]?.name || '';
      const mix = (state.faceMixOn && state.faceMixColor !== state.faceColor) ? `+${FACE_COLORS[state.faceMixColor]?.name}${state.faceMixRatio}%` : '';
      lines.push(`<div class="hud-tag">☺ <b>${escapeHtml(state.equipped.Face.name)}</b> ${fc}${mix}</div>`);
    }
    hud.innerHTML = lines.join('');
  }

  function renderEquippedList() {
    updateBudgetSummary();
    const wrap = $('equippedList');
    wrap.innerHTML = '';
    const activeSlots = EQUIP_CATS.filter(c => state.equipped[c.key]);
    if (activeSlots.length === 0) {
      wrap.innerHTML = '<div class="empty-hint">暂无穿戴装扮，点击衣橱自由搭配</div>';
      return;
    }
    for (const cat of activeSlots) {
      const eq = state.equipped[cat.key];
      let pricePill = '';
      if (cat.key !== 'Hair' && cat.key !== 'Face') {
        if (eq.shop === 'royal' && eq.price > 0) pricePill = `<span class="eq-price royal">👑 ${eq.price}皇家</span>`;
        else if (eq.shop === 'normal' && eq.price > 0) pricePill = `<span class="eq-price normal">🎫 ${Number(eq.price).toLocaleString()}</span>`;
      } else if (eq.shop === 'royal') {
        pricePill = `<span class="eq-price royal">👑 皇家券${eq.price || 1}点</span>`;
      }
      const row = document.createElement('div');
      row.className = 'eq-row' + (eq.hidden ? ' dimmed' : '') + (eq.shop === 'royal' ? ' is-royal' : '');
      row.innerHTML = `
        <div class="eq-thumb">${renderThumbHtml(cat.key, eq, eq.id)}</div>
        <div class="eq-info">
          <div class="eq-line1">
            <span class="eq-slot-tag">${cat.label}</span>
            ${pricePill}
          </div>
          <div class="eq-name">${escapeHtml(eq.name)}</div>
        </div>
        <div class="eq-btns">
          <button class="tiny-btn eye" title="${eq.hidden ? '显示' : '隐藏'}">${eq.hidden ? '🙈' : '👁'}</button>
          <button class="tiny-btn del" title="卸下">✕</button>
        </div>
      `;
      row.querySelector('.eq-thumb').onclick = () => { closeDrawer(); selectCategory(cat.key); };
      row.querySelector('.eq-info').onclick = () => { closeDrawer(); selectCategory(cat.key); };
      row.querySelector('.eye').onclick = () => { eq.hidden = !eq.hidden; renderEquippedList(); renderStage(); };
      row.querySelector('.del').onclick = () => unequipSlot(cat.key);
      wrap.appendChild(row);
    }
    syncRenderedAtlases(wrap);
  }

  // --- Filtering & 4-Col Dense Grid (Cached, Zero-Sort on default royal_first, NO item IDs shown!) ---
  function getFilteredItems() {
    const cat = state.activeCat;
    const q = state.search.trim().toLowerCase();
    const cacheKey = `${cat}|${state.shopFilter}|${q}|${state.gender}|${state.favOnly ? favVersion : -1}|${state.sort}|${cat === 'Weapon' ? state.weaponFilter : ''}`;
    if (cacheKey === filteredCacheKey) return filteredCacheList;

    const list = state.catalogs[cat] || [];
    let out;
    if (state.shopFilter === 'all' && !state.favOnly && state.gender === 'all' && !q && (cat !== 'Weapon' || state.weaponFilter === 'all')) {
      out = state.sort === 'royal_first' ? list : list.slice();
    } else {
      out = [];
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        if (state.shopFilter !== 'all' && (item.shop || 'none') !== state.shopFilter) continue;
        if (state.favOnly && !state.favorites.has(`${cat}:${item.baseId || item.id}`)) continue;
        if (state.gender !== 'all' && item.gender !== state.gender && item.gender !== 'U') continue;
        if (cat === 'Weapon') {
          if (state.weaponFilter === 'cash' && !item.cash) continue;
          if (state.weaponFilter === 'normal' && item.cash) continue;
        }
        if (q) {
          if (!(item.name || '').toLowerCase().includes(q) && !(item.rawName || '').toLowerCase().includes(q)) continue;
        }
        out.push(item);
      }
    }

    // Catalog is ALREADY pre-sorted in exact royal_first order by the server — skip sort completely!
    if (state.sort !== 'royal_first') {
      const rank = s => (s === 'royal' ? 0 : (s === 'normal' ? 1 : 2));
      if (state.sort === 'id_desc') out.sort((a, b) => (b.baseId || b.id) - (a.baseId || a.id));
      else if (state.sort === 'id_asc') out.sort((a, b) => (a.baseId || a.id) - (b.baseId || b.id));
      else if (state.sort === 'price_asc') out.sort((a, b) => (rank(a.shop) - rank(b.shop)) || ((a.price || 0) - (b.price || 0)) || ((b.baseId || b.id) - (a.baseId || a.id)));
      else if (state.sort === 'price_desc') out.sort((a, b) => (rank(a.shop) - rank(b.shop)) || ((b.price || 0) - (a.price || 0)) || ((b.baseId || b.id) - (a.baseId || a.id)));
      else if (state.sort === 'name') out.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'zh-CN'));
    }
    filteredCacheKey = cacheKey;
    filteredCacheList = out;
    return out;
  }

  function renderPager(el, page, totalPages) {
    el.innerHTML = `
      <button class="pg-btn" data-p="${page - 1}" ${page <= 1 ? 'disabled' : ''}>‹</button>
      <span class="pg-txt">${page}/${totalPages}</span>
      <button class="pg-btn" data-p="${page + 1}" ${page >= totalPages ? 'disabled' : ''}>›</button>
    `;
    el.querySelectorAll('.pg-btn').forEach(b => {
      b.onclick = async () => {
        const np = Number(b.dataset.p);
        if (np >= 1 && np <= totalPages && np !== state.page) {
          if (state.isStatic && hairPage1Only) await loadAllStaticCatalogs();
          state.page = np; renderItemGrid(); $('gridScroll').scrollTop = 0;
        }
      };
    });
  }

  function renderItemGrid() {
    const grid = $('itemGrid');
    grid.innerHTML = '';

    if (state.activeCat === 'Skin') {
      const q = state.search.trim().toLowerCase();
      const skins = (state.meta?.skins || []).filter(s => !q || s.name.toLowerCase().includes(q));
      $('gridCountText').textContent = `肤色：共 ${skins.length} 种（皇家护肤券 10 皇家）`;
      $('pagerTop').innerHTML = ''; $('pagerBottom').innerHTML = '';
      for (const sk of skins) {
        const card = document.createElement('div');
        card.className = 'item-card' + (sk.id === state.skinId ? ' equipped' : '');
        card.dataset.key = String(sk.id);
        card.title = sk.name;
        card.innerHTML = `
          ${sk.id >= 2012 ? '<span class="corner-badge cb-royal">皇10</span>' : ''}
          <div class="thumb-wrap"><div class="skin-head-circle" style="background:${sk.color};"></div></div>
          <div class="item-name">${escapeHtml(sk.name)}</div>
        `;
        card.onclick = () => pickSkin(sk.id);
        grid.appendChild(card);
      }
      return;
    }

    const items = getFilteredItems();
    const displayTotal = (hairPage1Only && state.activeCat === 'Hair' && state.shopFilter === 'all' && !state.search && state.gender === 'all' && !state.favOnly && state.meta?.counts?.Hair)
      ? state.meta.counts.Hair
      : items.length;
    const totalPages = Math.max(1, Math.ceil(displayTotal / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;

    const catInfo = RAIL_CATEGORIES.find(c => c.key === state.activeCat);
    $('gridCountText').textContent = `${catInfo.label} · ${displayTotal} 款`;
    renderPager($('pagerTop'), state.page, totalPages);
    renderPager($('pagerBottom'), state.page, totalPages);

    if (items.length === 0) {
      grid.innerHTML = '<div class="empty-hint">没有找到符合条件的装扮</div>';
      return;
    }

    const start = (state.page - 1) * PAGE_SIZE;
    const slice = items.slice(start, start + PAGE_SIZE);
    const frag = document.createDocumentFragment();

    for (const item of slice) {
      let thumbId = item.id, isEq = false, cardKey = item.id;
      if (state.activeCat === 'Hair') { cardKey = item.baseId; thumbId = resolveHairId(item, state.hairColor); isEq = state.hairBaseId === item.baseId && !!state.equipped.Hair; }
      else if (state.activeCat === 'Face') { cardKey = item.baseId; thumbId = resolveFaceId(item, state.faceColor); isEq = state.faceBaseId === item.baseId && !!state.equipped.Face; }
      else { isEq = !!(state.equipped[state.activeCat] && state.equipped[state.activeCat].id === item.id); }

      const favKey = `${state.activeCat}:${cardKey}`;
      const isFav = state.favorites.has(favKey);
      const shopTip = item.shop === 'royal' ? `皇家商城 · ${item.price}皇家` : (item.shop === 'normal' ? `点券商城 · ${item.price}点券` : '非商城');
      const gTip = item.gender === 'F' ? ' · 女款' : (item.gender === 'M' ? ' · 男款' : '');
      const gTag = item.gender === 'F' ? '<span class="gender-tag gt-f">♀</span>' : (item.gender === 'M' ? '<span class="gender-tag gt-m">♂</span>' : '');

      const card = document.createElement('div');
      card.className = 'item-card' + (isEq ? ' equipped' : '');
      card.dataset.key = String(cardKey);
      card.title = `${item.name}${gTip} · ${shopTip}` + (item.eff ? ' · 动态特效' : '');
      card.innerHTML = `
        ${renderCornerBadge(state.activeCat, item)}
        <button class="fav-btn ${isFav ? 'active' : ''}" title="收藏">${isFav ? '★' : '☆'}</button>
        <div class="thumb-wrap">${renderThumbHtml(state.activeCat, item, thumbId)}${gTag}</div>
        <div class="item-name">${escapeHtml(item.name)}</div>
      `;
      card.querySelector('.fav-btn').onclick = (e) => {
        e.stopPropagation();
        if (state.favorites.has(favKey)) state.favorites.delete(favKey); else state.favorites.add(favKey);
        favVersion++;
        localStorage.setItem('mpd_favs', JSON.stringify([...state.favorites]));
        const btn = card.querySelector('.fav-btn');
        const active = state.favorites.has(favKey);
        btn.classList.toggle('active', active);
        btn.textContent = active ? '★' : '☆';
        if (state.favOnly) renderItemGrid();
      };
      const curCat = state.activeCat;
      // Hover intent prefetch ONLY on real mouse/fine-pointer devices (never waste mobile touch-scroll bandwidth!)
      if (CAN_HOVER) {
        card.addEventListener('mouseenter', () => prefetchItemOnIntent(curCat, item), { passive: true });
      }
      card.onclick = () => {
        const failedThumb = card.querySelector('.atlas-thumb.atlas-failed');
        if (failedThumb && item.a) loadAtlasBlobUrl(curCat, item.a[0], true);
        if (curCat === 'Hair') equipHairByBase(item.baseId);
        else if (curCat === 'Face') equipFaceByBase(item.baseId);
        else {
          if (state.equipped[curCat] && state.equipped[curCat].id === item.id) unequipSlot(curCat);
          else equipStandardItem(curCat, item);
        }
      };
      frag.appendChild(card);
    }
    grid.appendChild(frag);
    syncRenderedAtlases(grid);
    schedulePagePrefetch(state.activeCat, slice);
  }

  // --- Surgical Zero-Flicker Equip Actions ---
  async function equipHairByBase(baseId) {
    if (!hairByBase.has(baseId)) await loadCatalog('Hair');
    const item = hairByBase.get(baseId);
    if (!item) return;
    state.hairBaseId = baseId;
    const effId = resolveHairId(item, state.hairColor);
    state.equipped.Hair = { id: effId, baseId, name: item.name, shop: item.shop, price: item.price, a: item.a, sh: item.sh, hidden: false };
    syncCatRailBadges(); updateBudgetSummary(); updateStageHud();
    if (state.activeCat === 'Hair') { renderHairDyeBars(); syncCardHighlights(); }
    await reloadSingleSlot('Hair');
  }

  async function equipFaceByBase(baseId) {
    if (!faceByBase.has(baseId)) await loadCatalog('Face');
    const item = faceByBase.get(baseId);
    if (!item) return;
    state.faceBaseId = baseId;
    const effId = resolveFaceId(item, state.faceColor);
    state.equipped.Face = { id: effId, baseId, name: item.name, shop: item.shop, price: item.price, a: item.a, sh: item.sh, hidden: false };
    syncCatRailBadges(); updateBudgetSummary(); updateStageHud();
    if (state.activeCat === 'Face') { renderFaceLensBars(); syncCardHighlights(); }
    await reloadFace();
  }

  async function equipStandardItem(cat, item) {
    if (cat === 'Longcoat') { delete state.equipped.Coat; delete state.equipData.Coat; delete state.itemEffects.Coat; delete state.equipped.Pants; delete state.equipData.Pants; delete state.itemEffects.Pants; }
    else if (cat === 'Coat' || cat === 'Pants') { delete state.equipped.Longcoat; delete state.equipData.Longcoat; delete state.itemEffects.Longcoat; }
    if (cat === 'Weapon') state.weaponType = '';
    state.equipped[cat] = { id: item.id, name: item.name, shop: item.shop, price: item.price, a: item.a, sh: item.sh, shA: item.shA, eff: item.eff, hidden: false };
    syncCatRailBadges(); updateBudgetSummary();
    if (state.activeCat === cat) syncCardHighlights();
    await reloadSingleSlot(cat);
  }

  function unequipSlot(slot) {
    slotTokens[slot] = (slotTokens[slot] || 0) + 1;
    delete state.equipped[slot]; delete state.equipData[slot]; delete state.itemEffects[slot];
    if (slot === 'Hair') { state.hairBaseId = null; state.hairMixData = null; }
    if (slot === 'Face') { state.faceBaseId = null; state.faceData = state.faceMixData = state.faceDefaultData = state.faceDefaultMixData = state.blinkData = null; renderEmotionPills(); }
    if (slot === 'Weapon') { state.weaponType = ''; updateWeaponTypeSelector(); }
    let needActionReload = false;
    if (slot === 'Chair') {
      state.chairData = null;
      if (state.preChairAction || state.action === 'sit') {
        state.action = state.preChairAction || 'stand1';
        state.preChairAction = null;
        renderActionGrid();
        needActionReload = true;
      }
    }
    syncCatRailBadges(); updateBudgetSummary(); updateStageHud();
    if (state.openDrawer === 'equipped') renderEquippedList();
    if (state.activeCat === slot) syncCardHighlights();
    if (needActionReload) reloadSkinAndAllEquips();
    else renderStage();
  }

  async function selectCategory(cat) {
    state.activeCat = cat; state.page = 1;
    syncCatRailBadges();
    $('gridScroll').scrollTop = 0;
    if (cat !== 'Skin' && (!state.catalogs[cat] || (cat === 'Hair' && hairPage1Only))) {
      $('gridCountText').textContent = '加载中...';
      await loadCatalog(cat);
    }
    updateSubStrips();
    renderItemGrid();
  }

  // --- Presets ---
  function renderPresets() {
    const wrap = $('presetList');
    if (state.presets.length === 0) { wrap.innerHTML = '<div class="empty-hint">暂无保存方案，搭配好后点「保存」</div>'; return; }
    wrap.innerHTML = '';
    state.presets.forEach((p, idx) => {
      const row = document.createElement('div');
      row.className = 'preset-item';
      row.innerHTML = `
        <img src="${p.thumb || ''}" alt="" />
        <div class="preset-meta">
          <div class="preset-title">${escapeHtml(p.title)}</div>
          <div class="preset-sub">${p.time || ''}</div>
        </div>
        <button class="tiny-btn del" title="删除">✕</button>
      `;
      row.onclick = () => { loadPreset(p); closeDrawer(); };
      row.querySelector('.del').onclick = (e) => {
        e.stopPropagation(); state.presets.splice(idx, 1);
        localStorage.setItem('mpd_presets', JSON.stringify(state.presets));
        renderPresets();
      };
      wrap.appendChild(row);
    });
  }

  function savePreset(askName = false) {
    let title = ($('outfitNameInput').value || '').trim() || '我的纸娃娃';
    if (askName) {
      const res = prompt('另存为方案名称：', title + ' (副本)');
      if (!res) return;
      title = res.trim(); $('outfitNameInput').value = title;
    }
    const thumb = renderSnapshotDataUrl(1, 2);
    const snap = {
      title, time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }), thumb,
      skinId: state.skinId, earType: state.earType, action: state.action, emotion: state.emotion, weaponType: state.weaponType,
      hairBaseId: state.hairBaseId, hairColor: state.hairColor, hairMixOn: state.hairMixOn, hairMixColor: state.hairMixColor, hairMixRatio: state.hairMixRatio,
      faceBaseId: state.faceBaseId, faceColor: state.faceColor, faceMixOn: state.faceMixOn, faceMixColor: state.faceMixColor, faceMixRatio: state.faceMixRatio,
      equipped: JSON.parse(JSON.stringify(state.equipped))
    };
    if (!askName) {
      const idx = state.presets.findIndex(x => x.title === title);
      if (idx >= 0) state.presets[idx] = snap; else state.presets.unshift(snap);
    } else state.presets.unshift(snap);
    if (state.presets.length > 24) state.presets.length = 24;
    localStorage.setItem('mpd_presets', JSON.stringify(state.presets));
    renderPresets();
    showToast('已保存方案：' + title);
  }

  async function loadPreset(p) {
    state.skinId = p.skinId || 2000; state.earType = p.earType || 'human';
    state.action = p.action || 'stand1'; state.emotion = p.emotion || 'default'; state.weaponType = p.weaponType || '';
    state.hairBaseId = p.hairBaseId ?? null; state.hairColor = p.hairColor ?? 0;
    state.hairMixOn = !!p.hairMixOn; state.hairMixColor = p.hairMixColor ?? 1; state.hairMixRatio = p.hairMixRatio ?? 50;
    state.faceBaseId = p.faceBaseId ?? null; state.faceColor = p.faceColor ?? 0;
    state.faceMixOn = !!p.faceMixOn; state.faceMixColor = p.faceMixColor ?? 1; state.faceMixRatio = p.faceMixRatio ?? 50;
    state.equipped = JSON.parse(JSON.stringify(p.equipped || {}));
    // Refresh atlas/shard pointers from current catalog in case preset was saved on an older build
    for (const slot of Object.keys(state.equipped)) {
      const eq = state.equipped[slot];
      if (!eq) continue;
      if (slot === 'Hair') {
        const it = hairByBase.get(eq.baseId);
        if (it) { eq.a = it.a; eq.sh = it.sh; }
      } else if (slot === 'Face') {
        const it = faceByBase.get(eq.baseId);
        if (it) { eq.a = it.a; eq.sh = it.sh; }
      } else {
        const list = state.catalogs[slot] || [];
        const it = list.find(x => x.id === eq.id);
        if (it) { eq.a = it.a; eq.sh = it.sh; eq.shA = it.shA; eq.eff = it.eff; }
      }
    }
    $('outfitNameInput').value = p.title || '我的纸娃娃';
    syncEarButtons(); syncCatRailBadges(); updateBudgetSummary(); updateSubStrips(); updateStageHud(); syncCardHighlights();
    await Promise.all([reloadSkinAndAllEquips(), reloadFace()]);
    showToast('已载入方案：' + p.title);
  }

  // --- Opaque Share Link (hides raw IDs!) & Clean Name-Only Outfit List ---
  function buildShareUrl() {
    const obj = {};
    if (state.skinId !== 2000) obj.sk = state.skinId;
    if (state.earType !== 'human') obj.ear = state.earType;
    if (state.action !== 'stand1') obj.act = state.action;
    if (state.emotion !== 'default') obj.emo = state.emotion;
    if (state.hairBaseId != null && state.equipped.Hair && !state.equipped.Hair.hidden) {
      obj.h = state.hairBaseId; obj.hc = state.hairColor;
      if (state.hairMixOn) obj.hm = `${state.hairMixColor}:${state.hairMixRatio}`;
    }
    if (state.faceBaseId != null && state.equipped.Face && !state.equipped.Face.hidden) {
      obj.f = state.faceBaseId; obj.fc = state.faceColor;
      if (state.faceMixOn) obj.fm = `${state.faceMixColor}:${state.faceMixRatio}`;
    }
    for (const cat of EQUIP_CATS) {
      if (cat.key === 'Hair' || cat.key === 'Face') continue;
      const eq = state.equipped[cat.key];
      if (eq && !eq.hidden) obj[cat.key] = eq.id;
    }
    const encoded = btoa(JSON.stringify(obj)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return window.location.origin + window.location.pathname + '#look=' + encoded;
  }

  function shareOutfitLink() {
    const url = buildShareUrl();
    try { history.replaceState(null, '', '#' + url.split('#')[1]); } catch {}
    copyText(url, '已复制穿搭分享链接，发给好友点开直看同款！');
  }

  async function tryRestoreFromHash() {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw) return false;
    let obj = null;
    if (raw.startsWith('look=')) {
      try {
        const b64 = raw.slice(5).replace(/-/g, '+').replace(/_/g, '/');
        obj = JSON.parse(atob(b64));
      } catch { return false; }
    } else if (raw.includes('=')) {
      const p = new URLSearchParams(raw);
      obj = {};
      for (const [k, v] of p.entries()) obj[k] = v;
    }
    if (!obj || (!obj.h && !obj.f && !EQUIP_CATS.some(c => obj[c.key] != null))) return false;

    if (obj.sk) state.skinId = Number(obj.sk) || 2000;
    if (obj.ear) state.earType = obj.ear || 'human';
    if (obj.act) state.action = obj.act || 'stand1';
    if (obj.emo) state.emotion = obj.emo || 'default';

    const cats = new Set(['Hair', 'Face']);
    for (const c of EQUIP_CATS) if (obj[c.key] != null) cats.add(c.key);
    await Promise.all([...cats].map(loadCatalog));

    state.equipped = {};
    if (obj.h != null) {
      const hb = Number(obj.h), it = (state.catalogs.Hair || []).find(x => x.baseId === hb);
      if (it) {
        state.hairBaseId = hb; state.hairColor = obj.hc != null ? Number(obj.hc) : (it.colors[0] || 0);
        if (obj.hm) { const [mc, mr] = String(obj.hm).split(':').map(Number); if (!isNaN(mc)) { state.hairMixOn = true; state.hairMixColor = mc; state.hairMixRatio = isNaN(mr) ? 50 : mr; } }
        state.equipped.Hair = { id: resolveHairId(it, state.hairColor), baseId: hb, name: it.name, shop: it.shop, price: it.price, a: it.a, hidden: false };
      }
    }
    if (obj.f != null) {
      const fb = Number(obj.f), it = (state.catalogs.Face || []).find(x => x.baseId === fb);
      if (it) {
        state.faceBaseId = fb; state.faceColor = obj.fc != null ? Number(obj.fc) : (it.colors[0] || 0);
        if (obj.fm) { const [mc, mr] = String(obj.fm).split(':').map(Number); if (!isNaN(mc)) { state.faceMixOn = true; state.faceMixColor = mc; state.faceMixRatio = isNaN(mr) ? 50 : mr; } }
        state.equipped.Face = { id: resolveFaceId(it, state.faceColor), baseId: fb, name: it.name, shop: it.shop, price: it.price, a: it.a, hidden: false };
      }
    }
    for (const c of EQUIP_CATS) {
      if (c.key === 'Hair' || c.key === 'Face' || obj[c.key] == null) continue;
      const eid = Number(obj[c.key]), it = (state.catalogs[c.key] || []).find(x => x.id === eid);
      if (it) state.equipped[c.key] = { id: it.id, name: it.name, shop: it.shop, price: it.price, a: it.a, sh: it.sh, shA: it.shA, eff: it.eff, hidden: false };
    }
    syncEarButtons();
    return true;
  }

  function copyOutfitList() {
    let royalTotal = 0, nxTotal = 0;
    const skObj = (state.meta?.skins || []).find(s => s.id === state.skinId);
    const lines = [`【MapleSchool纸娃娃】${$('outfitNameInput').value || '我的穿搭'}`, `肤色: ${skObj ? skObj.name : '自然浅肤'}`];
    for (const cat of EQUIP_CATS) {
      const eq = state.equipped[cat.key];
      if (!eq || eq.hidden) continue;
      let extra = '';
      if (cat.key === 'Hair') {
        const c1 = HAIR_COLORS[state.hairColor]?.name || '';
        extra += ` (${c1}色`;
        if (state.hairMixOn && state.hairBaseId != null) extra += ` + ${HAIR_COLORS[state.hairMixColor]?.name || ''}色 ${state.hairMixRatio}%`;
        extra += ')';
      } else if (cat.key === 'Face') {
        const c1 = FACE_COLORS[state.faceColor]?.name || '';
        extra += ` (${c1}瞳`;
        if (state.faceMixOn && state.faceBaseId != null) extra += ` + ${FACE_COLORS[state.faceMixColor]?.name || ''}瞳 ${state.faceMixRatio}%`;
        extra += ')';
      } else {
        if (eq.shop === 'royal' && eq.price > 0) { extra += ` [👑${eq.price}皇家]`; royalTotal += eq.price; }
        else if (eq.shop === 'normal' && eq.price > 0) { extra += ` [🎫${eq.price}点券]`; nxTotal += eq.price; }
        else extra += ` [非商城]`;
      }
      lines.push(`${cat.label}: ${eq.name}${extra}`);
    }
    lines.push(`总计: 👑 ${royalTotal} 皇家 | 🎫 ${nxTotal.toLocaleString()} 点券`);
    copyText(lines.join('\n'), '已复制穿搭清单（含皇家点价格汇总）！');
  }

  const pickRand = arr => (!arr || arr.length === 0) ? null : arr[Math.floor(Math.random() * arr.length)];

  function filterPoolByGender(list) {
    if (!list || state.gender === 'all') return list || [];
    const strict = list.filter(x => x.gender === state.gender);
    if (strict.length > 0) return strict;
    const mixed = list.filter(x => x.gender === state.gender || x.gender === 'U');
    return mixed.length > 0 ? mixed : list;
  }

  async function randomizeHairFace() {
    await Promise.all([loadCatalog('Hair'), loadCatalog('Face')]);
    const h = pickRand(filterPoolByGender(state.catalogs.Hair)), f = pickRand(filterPoolByGender(state.catalogs.Face));
    if (h) { state.hairBaseId = h.baseId; state.hairColor = pickRand(h.colors) ?? 0; state.equipped.Hair = { id: resolveHairId(h, state.hairColor), baseId: h.baseId, name: h.name, shop: h.shop, price: h.price, a: h.a, sh: h.sh, hidden: false }; }
    if (f) { state.faceBaseId = f.baseId; state.faceColor = pickRand(f.colors) ?? 0; state.equipped.Face = { id: resolveFaceId(f, state.faceColor), baseId: f.baseId, name: f.name, shop: f.shop, price: f.price, a: f.a, sh: f.sh, hidden: false }; }
    syncCatRailBadges(); updateBudgetSummary(); updateSubStrips(); updateStageHud(); syncCardHighlights();
    await Promise.all([reloadSingleSlot('Hair'), reloadFace()]);
    showToast('已随机换上新发型与脸型！');
  }

  async function randomizeFullOutfit() {
    await Promise.all(['Hair', 'Face', 'Cap', 'Longcoat', 'Shoes', 'Cape', 'Weapon', 'FaceAcc', 'EyeAcc'].map(loadCatalog));
    slotTokens.Chair = (slotTokens.Chair || 0) + 1;
    state.equipped = {}; state.equipData = {}; state.itemEffects = {}; state.chairData = null;
    if (state.preChairAction || state.action === 'sit') {
      state.action = state.preChairAction || 'stand1';
      state.preChairAction = null;
      renderActionGrid();
    }
    const h = pickRand(filterPoolByGender(state.catalogs.Hair)), f = pickRand(filterPoolByGender(state.catalogs.Face));
    if (h) { state.hairBaseId = h.baseId; state.hairColor = pickRand(h.colors) ?? 0; state.equipped.Hair = { id: resolveHairId(h, state.hairColor), baseId: h.baseId, name: h.name, shop: h.shop, price: h.price, a: h.a, sh: h.sh, hidden: false }; }
    if (f) { state.faceBaseId = f.baseId; state.faceColor = pickRand(f.colors) ?? 0; state.equipped.Face = { id: resolveFaceId(f, state.faceColor), baseId: f.baseId, name: f.name, shop: f.shop, price: f.price, a: f.a, sh: f.sh, hidden: false }; }
    const pickInto = (cat, prob) => {
      if (Math.random() > prob) return;
      const raw = state.catalogs[cat] || [];
      const list = state.gender === 'all' ? raw : raw.filter(x => x.gender === state.gender || x.gender === 'U');
      const rp = list.filter(x => x.shop === 'royal');
      const it = pickRand(rp.length ? rp : list);
      if (it) state.equipped[cat] = { id: it.id, name: it.name, shop: it.shop, price: it.price, a: it.a, sh: it.sh, shA: it.shA, eff: it.eff, hidden: false };
    };
    pickInto('Longcoat', 1); pickInto('Shoes', 0.9); pickInto('Cap', 0.75);
    pickInto('Cape', 0.65); pickInto('Weapon', 0.75); pickInto('FaceAcc', 0.35); pickInto('EyeAcc', 0.25);
    state.weaponType = '';
    syncCatRailBadges(); updateBudgetSummary(); updateSubStrips(); syncCardHighlights();
    await Promise.all([reloadSkinAndAllEquips(), reloadFace()]);
    showToast('已生成一套随机皇家穿搭！');
  }

  function clearNonHairFace() {
    slotTokens.Chair = (slotTokens.Chair || 0) + 1;
    let hadChair = !!state.equipped.Chair;
    for (const k of Object.keys(state.equipped)) {
      if (k !== 'Hair' && k !== 'Face') { delete state.equipped[k]; delete state.equipData[k]; delete state.itemEffects[k]; }
    }
    state.chairData = null;
    let needActionReload = false;
    if (hadChair && (state.preChairAction || state.action === 'sit')) {
      state.action = state.preChairAction || 'stand1';
      state.preChairAction = null;
      renderActionGrid();
      needActionReload = true;
    }
    syncCatRailBadges(); updateBudgetSummary();
    if (state.openDrawer === 'equipped') renderEquippedList();
    syncCardHighlights();
    if (needActionReload) reloadSkinAndAllEquips();
    else renderStage();
    showToast('已卸下服装，保留发型与脸型');
  }

  function syncEarButtons() {
    document.querySelectorAll('#earSelect .sp, #drawerEarSelect .sp').forEach(b => b.classList.toggle('active', b.dataset.ear === state.earType));
  }

  function setZoom(z) {
    state.zoom = Math.max(1, Math.min(4, z));
    $('zoomLabel').textContent = state.zoom + 'x';
    renderStage();
  }

  function stepZoom(dir) {
    let idx = ZOOM_STEPS.findIndex(v => v >= state.zoom);
    if (idx < 0) idx = 0;
    const nextIdx = Math.max(0, Math.min(ZOOM_STEPS.length - 1, idx + dir));
    setZoom(ZOOM_STEPS[nextIdx]);
  }

  function setBg(bg) {
    state.bgMode = bg;
    $('canvasStage').className = 'canvas-stage bg-' + bg;
    $('bgChoiceRow').querySelectorAll('.bg-choice').forEach(b => b.classList.toggle('active', b.dataset.bg === bg));
    renderStage();
  }

  function togglePlay() {
    state.playing = !state.playing;
    $('btnPlayPause').textContent = state.playing ? '⏸' : '▶';
    $('btnPlayPause').classList.toggle('active', state.playing);
    $('btnDrawerPlay').textContent = state.playing ? '⏸ 播放中' : '▶ 已暂停';
    $('btnDrawerPlay').classList.toggle('active', state.playing);
  }

  function toggleFlip() {
    state.flipX = !state.flipX;
    $('btnFlip').classList.toggle('active', state.flipX);
    $('btnDrawerFlip').classList.toggle('active', state.flipX);
    renderStage();
  }

  function toggleCapOcclusion() {
    state.capOcclusion = !state.capOcclusion;
    $('btnFloatCapOcc').classList.toggle('active', state.capOcclusion);
    $('btnCapOcclusion').classList.toggle('active', state.capOcclusion);
    $('capOccLabel').textContent = state.capOcclusion ? '帽遮' : '全发';
    renderStage();
    showToast(state.capOcclusion ? '已开启帽子遮挡头顶发丝' : '已切换为显示全部头发');
  }

  function bindEvents() {
    document.querySelectorAll('.float-btn[data-drawer]').forEach(b => { b.onclick = () => openDrawer(b.dataset.drawer); });
    $('btnBudgetBadge').onclick = () => openDrawer('equipped');
    $('royalSumPill').onclick = () => openDrawer('equipped');
    $('btnCloseDrawer').onclick = closeDrawer;
    $('drawerBackdrop').onclick = closeDrawer;

    $('btnFloatCapOcc').classList.add('active');
    $('btnFloatCapOcc').onclick = toggleCapOcclusion;
    $('btnCapOcclusion').onclick = toggleCapOcclusion;
    $('btnShareLink').onclick = shareOutfitLink;
    $('btnDrawerShare').onclick = shareOutfitLink;
    $('btnCopyIds').onclick = copyOutfitList;
    $('btnDrawerCopy').onclick = copyOutfitList;
    $('btnClearEquips').onclick = clearNonHairFace;
    $('btnDrawerClear').onclick = clearNonHairFace;
    $('btnRandomHairFace').onclick = randomizeHairFace;
    $('btnRandomAll').onclick = randomizeFullOutfit;
    $('btnPlayPause').onclick = togglePlay;
    $('btnDrawerPlay').onclick = togglePlay;
    $('btnFlip').onclick = toggleFlip;
    $('btnDrawerFlip').onclick = toggleFlip;
    $('btnZoomOut').onclick = () => stepZoom(-1);
    $('btnZoomIn').onclick = () => stepZoom(1);
    $('btnResetView').onclick = () => { state.panX = 0; state.panY = 0; setZoom(1); };

    $('btnExportPng').onclick = () => {
      const url = renderSnapshotDataUrl(state.exportScale, 8);
      if (!url) { showToast('当前画布为空'); return; }
      const a = document.createElement('a'); a.href = url;
      const safeName = ($('outfitNameInput').value || '我的纸娃娃').replace(/[\\/:*?"<>|]/g, '');
      a.download = `MapleSchool_${safeName}_${state.exportScale}x.png`;
      a.click();
      showToast(`已导出 ${state.exportScale}x 透明 PNG 图片！`);
    };

    $('btnSavePreset').onclick = () => savePreset(false);
    $('btnDrawerSave').onclick = () => savePreset(false);
    $('btnSaveAsPreset').onclick = () => savePreset(true);
    $('btnNewOutfit').onclick = () => { $('outfitNameInput').value = '新造型'; clearNonHairFace(); };

    $('btnPrevFrame').onclick = () => {
      if (state.playing) togglePlay();
      const total = (state.skinData && state.skinData.frames) ? state.skinData.frames.length : 1;
      state.frameIdx = (state.frameIdx - 1 + total) % total; updateFrameIndicator(); renderStage();
    };
    $('btnNextFrame').onclick = () => {
      if (state.playing) togglePlay();
      const total = (state.skinData && state.skinData.frames) ? state.skinData.frames.length : 1;
      state.frameIdx = (state.frameIdx + 1) % total; updateFrameIndicator(); renderStage();
    };

    $('btnAutoBlink').onclick = () => {
      state.autoBlink = !state.autoBlink;
      $('btnAutoBlink').classList.toggle('active', state.autoBlink);
    };

    $('bgChoiceRow').querySelectorAll('.bg-choice').forEach(b => { b.onclick = () => setBg(b.dataset.bg); });
    $('exportScalePills').querySelectorAll('.sp').forEach(b => {
      b.onclick = () => {
        state.exportScale = Number(b.dataset.sc) || 3;
        $('exportScalePills').querySelectorAll('.sp').forEach(x => x.classList.toggle('active', x === b));
      };
    });
    $('sortPills').querySelectorAll('.sp').forEach(b => {
      b.onclick = () => { state.sort = b.dataset.sort; state.page = 1; syncQuickChips(); renderItemGrid(); };
    });

    document.querySelectorAll('#earSelect .sp, #drawerEarSelect .sp').forEach(b => {
      b.onclick = () => {
        if (state.earType === b.dataset.ear) return;
        state.earType = b.dataset.ear;
        syncEarButtons();
        reloadSkinOnly();
      };
    });

    const si = $('searchInput'); let st = null;
    si.addEventListener('input', () => {
      $('btnClearSearch').classList.toggle('hidden', !si.value);
      clearTimeout(st);
      st = setTimeout(() => { state.search = si.value; state.page = 1; renderItemGrid(); }, 110);
    });
    $('btnClearSearch').onclick = () => { si.value = ''; state.search = ''; state.page = 1; $('btnClearSearch').classList.add('hidden'); renderItemGrid(); };

    $('btnQuickRoyal').onclick = () => {
      state.shopFilter = (state.shopFilter === 'royal') ? 'all' : 'royal';
      state.page = 1; syncQuickChips(); renderShopFilterRow(); renderItemGrid();
      showToast(state.shopFilter === 'royal' ? '已筛选：仅看皇家装扮' : '已显示全部装扮');
    };
    $('btnQuickSort').onclick = () => {
      const idx = SORT_CYCLE.findIndex(x => x.key === state.sort);
      const next = SORT_CYCLE[(idx + 1) % SORT_CYCLE.length];
      state.sort = next.key; state.page = 1; syncQuickChips(); renderItemGrid();
      showToast('排序：' + next.label);
    };
    $('genderSeg').querySelectorAll('.gs-btn').forEach(b => {
      b.onclick = () => {
        const g = b.dataset.g || 'all';
        if (state.gender === g) return;
        state.gender = g;
        state.page = 1;
        syncQuickChips();
        renderItemGrid();
        $('gridScroll').scrollTop = 0;
        showToast(g === 'F' ? '已筛选：♀ 女款装扮（含通用）' : (g === 'M' ? '已筛选：♂ 男款装扮（含通用）' : '已显示全部男女装扮'));
      };
    });
    $('btnQuickFav').onclick = () => {
      state.favOnly = !state.favOnly; state.page = 1; syncQuickChips(); renderItemGrid();
    };

    $('weaponFilterGroup').querySelectorAll('.sp').forEach(b => {
      b.onclick = () => {
        $('weaponFilterGroup').querySelectorAll('.sp').forEach(x => x.classList.remove('active'));
        b.classList.add('active'); state.weaponFilter = b.dataset.wf; state.page = 1; renderItemGrid();
      };
    });
    $('weaponTypeSelect').onchange = (e) => { state.weaponType = e.target.value; reloadSingleSlot('Weapon'); };

    const onHairMixChk = (checked) => { state.hairMixOn = checked; renderHairDyeBars(); updateStageHud(); reloadSingleSlot('Hair'); };
    const onHairRatio = (val) => {
      state.hairMixRatio = Number(val);
      $('hairMixRatio').value = state.hairMixRatio; $('dHairMixRatio').value = state.hairMixRatio;
      $('hairMixRatioVal').textContent = state.hairMixRatio + '%'; $('dHairMixRatioVal').textContent = state.hairMixRatio + '%';
      updateStageHud(); renderStage();
    };
    $('chkHairMix').onchange = e => onHairMixChk(e.target.checked);
    $('dChkHairMix').onchange = e => onHairMixChk(e.target.checked);
    $('hairMixRatio').oninput = e => onHairRatio(e.target.value);
    $('dHairMixRatio').oninput = e => onHairRatio(e.target.value);

    const onFaceMixChk = (checked) => { state.faceMixOn = checked; renderFaceLensBars(); updateStageHud(); reloadFace(); };
    const onFaceRatio = (val) => {
      state.faceMixRatio = Number(val);
      $('faceMixRatio').value = state.faceMixRatio; $('dFaceMixRatio').value = state.faceMixRatio;
      $('faceMixRatioVal').textContent = state.faceMixRatio + '%'; $('dFaceMixRatioVal').textContent = state.faceMixRatio + '%';
      updateStageHud(); renderStage();
    };
    $('chkFaceMix').onchange = e => onFaceMixChk(e.target.checked);
    $('dChkFaceMix').onchange = e => onFaceMixChk(e.target.checked);
    $('faceMixRatio').oninput = e => onFaceRatio(e.target.value);
    $('dFaceMixRatio').oninput = e => onFaceRatio(e.target.value);

    const stageEl = $('canvasStage');
    let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0, tDist = 0, tZoom = 1;
    stageEl.addEventListener('mousedown', e => {
      if (e.target !== canvas) return;
      dragging = true; sx = e.clientX; sy = e.clientY; ox = state.panX; oy = state.panY;
    });
    window.addEventListener('mousemove', e => { if (!dragging) return; state.panX = ox + (e.clientX - sx); state.panY = oy + (e.clientY - sy); renderStage(); });
    window.addEventListener('mouseup', () => { dragging = false; });
    stageEl.addEventListener('wheel', e => { e.preventDefault(); stepZoom(e.deltaY < 0 ? 1 : -1); }, { passive: false });

    stageEl.addEventListener('touchstart', e => {
      if (e.target !== canvas) return;
      if (e.touches.length === 1) { dragging = true; sx = e.touches[0].clientX; sy = e.touches[0].clientY; ox = state.panX; oy = state.panY; }
      else if (e.touches.length === 2) { dragging = false; tDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY) || 1; tZoom = state.zoom; }
    }, { passive: true });
    stageEl.addEventListener('touchmove', e => {
      if (e.touches.length === 1 && dragging) { e.preventDefault(); state.panX = ox + (e.touches[0].clientX - sx); state.panY = oy + (e.touches[0].clientY - sy); renderStage(); }
      else if (e.touches.length === 2) {
        e.preventDefault();
        const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        const raw = tZoom * (dist / tDist);
        let best = ZOOM_STEPS[0], bestD = Infinity;
        for (const v of ZOOM_STEPS) { const d = Math.abs(v - raw); if (d < bestD) { bestD = d; best = v; } }
        if (best !== state.zoom) setZoom(best);
      }
    }, { passive: false });
    stageEl.addEventListener('touchend', () => { dragging = false; });
    window.addEventListener('resize', () => { measureStage(); renderStage(); });
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => { measureStage(); renderStage(); }).observe(stageEl);
    }
  }

  // --- Bootstrap (1-RTT Ultra-Light boot.json First Paint + Silent Background Hydration!) ---
  function hydrateBootEquip(eq, imgs) {
    if (!eq) return null;
    hydrateParts(eq.defaultParts, imgs);
    hydrateParts(eq.backDefaultParts, imgs);
    if (eq.frames) for (const fk of Object.keys(eq.frames)) hydrateParts(eq.frames[fk], imgs);
    return eq;
  }

  async function init() {
    bindEvents();
    measureStage();
    setZoom(1);
    syncQuickChips();

    const isLocalHost = (location.hostname === '127.0.0.1' || location.hostname === 'localhost');
    let meta = null;
    let boot = null;
    if (isLocalHost) {
      meta = await fetch('./api/meta').then(r => r.ok ? r.json() : null).catch(() => null);
    }
    if (meta && meta.zmap) {
      state.isStatic = false;
      state.tileSize = 56;
    } else {
      state.isStatic = true;
      // Only register Service Worker on remote HTTPS origins (localhost loopback is already <1ms and may toggle offline/live modes)
      if (!isLocalHost && 'serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
      // Only kick Hair_0 atlas fetch when index.html preloads Atlas mode (skip in loose-thumb mode -> 0 404s!)
      if (document.querySelector('link[href*="Hair_0.png"]')) loadAtlasBlobUrl('Hair', 0);
      // Single ~35KB (~13KB gz) preloaded boot.json gives FULL first paint in 1 RTT!
      boot = await apiJson(`./data/boot.json?v=${DATA_VER}`);
      if (boot && boot.meta && boot.meta.zmap) {
        meta = boot.meta;
      } else {
        boot = null;
        const [m] = await Promise.all([
          apiJson(`./data/meta.json?v=${DATA_VER}`),
          loadAllStaticCatalogs(),
          loadSkinsFast()
        ]);
        meta = m;
      }
      if (!meta || !meta.zmap) { $('serverStats').textContent = '无法加载装扮图鉴'; return; }
      state.tileSize = meta.tile || 56;
      state.thumbMode = meta.thumbMode || 'atlas';
    }

    state.meta = meta;
    state.smap = meta.smap || {};
    meta.zmap.forEach((z, idx) => { state.zOrder[z] = meta.zmap.length - idx; });
    if (state.isStatic && Array.isArray(meta.actions)) state.availableActions = new Set(meta.actions);

    const totalRoyalEqp = Object.entries(meta.royalCounts || {}).filter(([k]) => k !== 'Hair' && k !== 'Face').reduce((a, [, v]) => a + v, 0);
    const chairCnt = (meta.counts && meta.counts.Chair) ? ` · 椅子 ${meta.counts.Chair} 款` : '';
    const modeTag = meta.shopOnly ? '（仅商城精简版）' : (meta.cosmeticOnly ? '（去普通属性装备版）' : '');
    $('serverStats').textContent = `MapleSchool 装扮图鉴${modeTag} · 发型 ${meta.counts.Hair} 款 · 脸型 ${meta.counts.Face} 款${chairCnt} · 皇家装扮 ${totalRoyalEqp} 件`;

    renderCatRail();
    renderActionGrid();
    renderEmotionPills();

    const rawHash = (window.location.hash || '').replace(/^#/, '');
    const hasShareHash = rawHash.startsWith('look=') || rawHash.includes('=');

    // ULTRA-FAST 1-RTT BOOT PATH (no share hash, boot.json available!)
    if (state.isStatic && boot && !hasShareHash && boot.defaultSkin && boot.defaultSprites && boot.defaultItems) {
      const imgs = boot.imgs || [];
      if (boot.hairPage1) {
        indexCatalog('Hair', boot.hairPage1);
        hairPage1Only = true;
        catShopCounts.Hair = {
          total: meta.counts.Hair || boot.hairPage1.length,
          rCnt: meta.royalCounts.Hair || 0,
          nCnt: meta.normalCounts.Hair || 0,
          oCnt: 0
        };
      }
      for (const f of boot.defaultSkin) { hydrateParts(f.bodyParts, imgs); hydrateParts(f.headParts, imgs); }
      staticSkinsFastData = { '2000': boot.defaultSkin };
      state.skinData = buildSkinActionResponse(2000, 'stand1', state.earType, boot.defaultSkin);

      const di = boot.defaultItems, ds = boot.defaultSprites;
      if (di.Hair) {
        const h = di.Hair;
        if (!h.shop) h.shop = 'none';
        state.hairBaseId = h.baseId;
        state.hairColor = (h.colors && h.colors.includes(0)) ? 0 : (h.colors ? h.colors[0] : 0);
        state.equipped.Hair = { id: h.id, baseId: h.baseId, name: h.name, shop: h.shop, price: h.price || 0, a: h.a, sh: h.sh, hidden: false };
        if (ds.Hair) state.equipData.Hair = hydrateBootEquip(ds.Hair, imgs);
      }
      if (di.Face) {
        const f = di.Face;
        if (!f.shop) f.shop = 'none';
        state.faceBaseId = f.baseId;
        state.faceColor = (f.colors && f.colors.includes(0)) ? 0 : (f.colors ? f.colors[0] : 0);
        state.equipped.Face = { id: f.id, baseId: f.baseId, name: f.name, shop: f.shop, price: f.price || 0, a: f.a, sh: f.sh, hidden: false };
        if (ds.Face) {
          for (const fr of (ds.Face.default || [])) hydrateParts(fr.parts, imgs);
          for (const fr of (ds.Face.blink || [])) hydrateParts(fr.parts, imgs);
          const defObj = { id: ds.Face.id, emotion: 'default', emotions: ds.Face.emotions || ['default', 'blink'], frames: ds.Face.default || [] };
          const blinkObj = { id: ds.Face.id, emotion: 'blink', emotions: ds.Face.emotions || ['default', 'blink'], frames: ds.Face.blink || [] };
          state.faceData = defObj; state.faceDefaultData = defObj; state.blinkData = blinkObj;
        }
      }
      if (di.Longcoat) {
        const c = di.Longcoat;
        state.equipped.Longcoat = { id: c.id, name: c.name, shop: c.shop || 'none', price: c.price || 0, a: c.a, sh: c.sh, shA: c.shA, eff: c.eff, hidden: false };
        if (ds.Longcoat) state.equipData.Longcoat = hydrateBootEquip(ds.Longcoat, imgs);
      }
      if (di.Shoes) {
        const s = di.Shoes;
        state.equipped.Shoes = { id: s.id, name: s.name, shop: s.shop || 'none', price: s.price || 0, a: s.a, sh: s.sh, shA: s.shA, eff: s.eff, hidden: false };
        if (ds.Shoes) state.equipData.Shoes = hydrateBootEquip(ds.Shoes, imgs);
      }

      syncCatRailBadges();
      updateBudgetSummary();
      updateSubStrips();
      updateStageHud();
      renderItemGrid();
      await Promise.all([
        preloadSkinJson(state.skinData),
        ...Object.values(state.equipData).map(preloadEquipJson),
        preloadFaceJson(state.faceData),
        preloadFaceJson(state.blinkData)
      ]);
      updateFrameIndicator();
      renderStage();
      requestAnimationFrame(animLoop);

      // Silently hydrate full 14 catalogs + all 18 skins + top atlases AFTER first paint!
      setTimeout(() => {
        Promise.all([loadAllStaticCatalogs(), loadSkinsFast()]).then(() => warmTopAtlases());
      }, 120);
      return;
    }

    if (state.isStatic) {
      await Promise.all([loadAllStaticCatalogs(), loadSkinsFast()]);
    } else {
      await Promise.all([loadCatalog('Hair'), loadCatalog('Face'), loadCatalog('Longcoat'), loadCatalog('Shoes')]);
    }
    updateSubStrips();

    const restored = await tryRestoreFromHash();
    if (!restored) {
      const hairs = state.catalogs.Hair || [], faces = state.catalogs.Face || [], coats = state.catalogs.Longcoat || [], shoes = state.catalogs.Shoes || [];
      const h = hairByBase.get(71560) || hairs[0];
      const f = faceByBase.get(21001) || faceByBase.get(81016) || faces[0];
      const c = coats.find(x => x.id === 1051955) || coats.find(x => x.shop === 'royal') || coats[0];
      const s = shoes.find(x => x.id === 1074316) || shoes.find(x => x.shop === 'royal') || shoes[0];
      if (h) { state.hairBaseId = h.baseId; state.hairColor = h.colors.includes(0) ? 0 : h.colors[0]; state.equipped.Hair = { id: resolveHairId(h, state.hairColor), baseId: h.baseId, name: h.name, shop: h.shop, price: h.price, a: h.a, sh: h.sh, hidden: false }; }
      if (f) { state.faceBaseId = f.baseId; state.faceColor = f.colors.includes(0) ? 0 : f.colors[0]; state.equipped.Face = { id: resolveFaceId(f, state.faceColor), baseId: f.baseId, name: f.name, shop: f.shop, price: f.price, a: f.a, sh: f.sh, hidden: false }; }
      if (c) state.equipped.Longcoat = { id: c.id, name: c.name, shop: c.shop, price: c.price, a: c.a, sh: c.sh, shA: c.shA, eff: c.eff, hidden: false };
      if (s) state.equipped.Shoes = { id: s.id, name: s.name, shop: s.shop, price: s.price, a: s.a, sh: s.sh, shA: s.shA, eff: s.eff, hidden: false };
    }

    syncCatRailBadges();
    updateBudgetSummary();
    updateSubStrips();
    updateStageHud();
    renderItemGrid();
    await Promise.all([reloadSkinAndAllEquips(), reloadFace()]);
    requestAnimationFrame(animLoop);
    warmTopAtlases();
  }

  init();
})();
