/* Java Arena · 爪哇币 client bridge (z212)
 * Server wallet is authoritative. On local preview hosts only, it falls back
 * to a small localStorage wallet so the store UI can be tested before deploy.
 */
(function () {
  'use strict';

  const PRICE = 4000;
  const STORAGE_PREFIX = 'arena_javacoin_v1:';
  const listeners = new Set();
  const grantListeners = new Set();

  const state = {
    loaded: false,
    loading: null,
    balance: 0,
    owned: ['default'],
    allUnlocked: false,
    unlimited: false,
    equipped: 'default',
    status: 'active',
    frozen: false,
    frozenReason: '',
    offline: false,
    localPreview: false,
    error: '',
    welcome: false,
    grants: [],
    lastAward: null,
    userKey: ''
  };

  let currentUser = null;

  function hostIsLocal() {
    const host = String(location.hostname || '').toLowerCase();
    return location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1' || host === '::1';
  }

  function keyOf(user) {
    if (!user) return 'guest';
    return String(user.id != null ? user.id : (user.username || 'guest'));
  }

  function localKey() {
    return STORAGE_PREFIX + keyOf(currentUser);
  }

  function readLocal() {
    try {
      const raw = localStorage.getItem(localKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Number.isFinite(Number(parsed.balance))) return parsed;
      }
    } catch (e) {}
    return null;
  }

  function writeLocal(next) {
    try {
      localStorage.setItem(localKey(), JSON.stringify({
        balance: Number(next.balance || 0),
        owned: Array.from(new Set(next.owned || ['default'])),
        allUnlocked: Boolean(next.allUnlocked),
        unlimited: Boolean(next.unlimited),
        equipped: String(next.equipped || 'default')
      }));
    } catch (e) {}
  }

  function ensureLocalWallet() {
    let local = readLocal();
    if (!local) {
      local = {
        balance: 100,
        owned: ['default'],
        allUnlocked: false,
        equipped: 'default'
      };
      writeLocal(local);
      state.welcome = true;
    }
    applyLocal(local);
  }

  function applyLocal(local) {
    state.balance = Number(local.balance || 0);
    state.owned = Array.from(new Set(['default'].concat(local.owned || [])));
    state.allUnlocked = Boolean(local.allUnlocked);
    state.unlimited = Boolean(local.unlimited);
    state.equipped = String(local.equipped || 'default');
    state.offline = true;
    state.localPreview = true;
    state.error = '';
  }

  function mergeServer(data) {
    if (!data) return;
    if (data.balance != null) state.balance = Number(data.balance);
    if (Array.isArray(data.owned)) state.owned = Array.from(new Set(['default'].concat(data.owned)));
    if (data.allUnlocked != null) state.allUnlocked = Boolean(data.allUnlocked);
    if (data.unlimited != null) state.unlimited = Boolean(data.unlimited);
    if (data.unlimited == null && data.allUnlocked != null) state.unlimited = Boolean(data.allUnlocked);
    if (data.equipped) state.equipped = String(data.equipped);
    if (data.prices) state.prices = data.prices;
    if (data.status) state.status = String(data.status);
    state.frozen = Boolean(data.frozen) || state.status === 'cheat';
    if (data.frozenReason != null) state.frozenReason = String(data.frozenReason || '');
    if (data.welcome) state.welcome = true;
    if (Array.isArray(data.grants) && data.grants.length) {
      state.grants = data.grants;
      data.grants.forEach(grant => {
        grantListeners.forEach(fn => { try { fn(grant); } catch (e) {} });
      });
    }
    state.offline = false;
    state.localPreview = false;
    state.error = '';
  }

  function packPrice(pack) {
    if (pack === 'default') return 0;
    const data = window.ArenaData && window.ArenaData.SOUND_PACKS
      ? window.ArenaData.SOUND_PACKS.find(item => item.id === pack)
      : null;
    return data && Number(data.price) ? Number(data.price) : PRICE;
  }

  function isOwned(pack) {
    return pack === 'default' || state.allUnlocked || (state.owned || []).includes(pack);
  }

  function format(value) {
    return Number(value || 0).toLocaleString('zh-CN');
  }

  function pulse(amount) {
    document.querySelectorAll('[data-coin-balance]').forEach(node => {
      node.classList.remove('coin-pulse');
      // restart the CSS animation
      void node.offsetWidth;
      node.classList.add('coin-pulse');
      if (amount != null) node.dataset.coinDelta = (amount > 0 ? '+' : '') + amount;
    });
  }

  function render() {
    document.querySelectorAll('[data-coin-balance]').forEach(node => {
      const value = node.querySelector('[data-coin-value]');
      if (value) value.textContent = !state.loaded ? '···' : state.unlimited ? '∞' : format(state.balance);
      node.classList.toggle('is-offline', state.offline);
      node.classList.toggle('is-unlocked', state.allUnlocked);
      node.classList.toggle('is-infinite', state.unlimited);
      node.title = state.frozen
        ? '钱包已冻结：账本异常，已标记作弊'
        : state.offline
          ? '本地预览钱包 · 部署后自动切换为账号余额'
          : state.unlimited
            ? '无限爪哇币 · 全部皮肤与音效永久解锁'
            : (state.allUnlocked ? '爪哇币 · 该账号已解锁全部音效' : '爪哇币余额');
      node.classList.toggle('is-frozen', state.frozen);
    });
    const perk = document.getElementById('walletPerk');
    if (perk) perk.hidden = !state.unlimited;
    const note = document.getElementById('walletNote');
    if (note) {
      note.textContent = state.frozen
        ? '钱包已冻结：账本与余额不一致，已标记作弊。请联系开发者复核。'
        : state.unlimited
          ? '创始人账户：全部音效与名片皮肤永久解锁，爪哇币无限，购买不会扣减。'
          : '新用户登录送 100；真人对局胜利 +10、失败 +3；AI 练习赛不计币，每日/每周有奖励上限；可把自己的币转给其他账号（欢迎赠送币不可转出），可附端到端加密留言。';
    }
    listeners.forEach(fn => { try { fn(state); } catch (e) {} });
  }

  async function load(force) {
    if (!currentUser || !window.ArenaAPI || !window.ArenaAPI.loggedIn) {
      state.loaded = true;
      state.loading = null;
      state.balance = 0;
      state.owned = ['default'];
      state.allUnlocked = false;
      state.equipped = 'default';
      state.offline = false;
      state.localPreview = false;
      state.error = '';
      state.userKey = '';
      render();
      return state;
    }
    if (state.loading && !force) return state.loading;
    state.userKey = keyOf(currentUser);
    state.loading = (async () => {
      try {
        const data = await window.ArenaAPI.economyMe();
        mergeServer(data);
        state.loaded = true;
        state.error = '';
      } catch (error) {
        state.loaded = true;
        if (hostIsLocal()) {
          ensureLocalWallet();
        } else {
          state.balance = 0;
          state.owned = ['default'];
          state.allUnlocked = false;
          state.offline = false;
          state.error = (error && error.message) || '爪哇币服务暂时不可用';
        }
      }
      state.loading = null;
      render();
      return state;
    })();
    return state.loading;
  }

  function applyServerBalance(balance) {
    const value = Number(balance);
    if (!Number.isSafeInteger(value) || value < 0) return false;
    state.balance = value;
    state.loaded = true;
    state.offline = false;
    state.error = '';
    render();
    return true;
  }

  function bindUser(user) {
    const next = user || null;
    const nextKey = keyOf(next);
    if (!next) {
      currentUser = null;
      state.userKey = '';
      state.loaded = false;
      state.balance = 0;
      state.owned = ['default'];
      state.allUnlocked = false;
      state.unlimited = false;
      state.equipped = 'default';
      state.status = 'active';
      state.frozen = false;
      state.frozenReason = '';
      state.offline = false;
      state.error = '';
      render();
      return Promise.resolve(state);
    }
    if (currentUser && currentUser.id != null && next.id != null && String(currentUser.id) === String(next.id) && state.loaded) {
      currentUser = next;
      return Promise.resolve(state);
    }
    currentUser = next;
    state.loaded = false;
    state.loading = null;
    state.userKey = nextKey;
    return load(true);
  }

  const LEDGER_KINDS = {
    welcome: ['新账户礼', 'in'],
    match_win: ['1V1 胜利', 'in'],
    match_draw: ['1V1 平局', 'in'],
    match_loss: ['1V1 完成', 'in'],
    season_top: ['赛季周榜第一', 'in'],
    team_top: ['战队周榜第一', 'in'],
    purchase: ['兑换音效', 'out'],
    equip: ['装备音效', 'out'],
    card_draw: ['卡面抽奖', 'out'],
    card_refund: ['抽卡返还', 'in'],
    transfer_out: ['转给对方', 'out'],
    transfer_in: ['对方转入', 'in']
  };

  function ledgerRow(item) {
    const meta = LEDGER_KINDS[item.kind] || [item.kind || '爪哇币变动', item.amount >= 0 ? 'in' : 'out'];
    const at = item.at ? new Date(item.at) : null;
    const when = at && !isNaN(at)
      ? (at.getMonth() + 1) + '月' + at.getDate() + '日 ' + String(at.getHours()).padStart(2, '0') + ':' + String(at.getMinutes()).padStart(2, '0')
      : '';
    const sign = item.amount > 0 ? '+' : '';
    return '<div class="eco-ledger-row' + (meta[1] === 'out' ? ' out' : '') + '">'
      + '<div class="elr-copy"><b>' + meta[0] + '</b><small>' + when + '</small></div>'
      + '<div class="elr-amount">' + sign + item.amount + '<small>余 ' + item.balance + '</small></div>'
      + '</div>';
  }

  function ensureLedgerSheet() {
    let sheet = document.getElementById('ecoLedger');
    if (sheet) return sheet;
    sheet = document.createElement('div');
    sheet.id = 'ecoLedger';
    sheet.className = 'eco-sheet';
    sheet.hidden = true;
    sheet.innerHTML = '<div class="eco-sheet-backdrop" data-eco-close></div>'
      + '<div class="eco-sheet-panel" role="dialog" aria-modal="true" aria-label="爪哇币流水">'
      + '<div class="eco-sheet-grab" aria-hidden="true"></div>'
      + '<header class="eco-sheet-head"><div><small>JAVA COIN LEDGER</small><b>爪哇币流水</b></div>'
      + '<button class="icon-btn eco-sheet-close" type="button" data-eco-close aria-label="关闭">✕</button></header>'
      + '<div class="eco-sheet-balance"><span>当前余额</span><b data-ledger-balance>0</b></div>'
      + '<div class="eco-ledger-list" data-ledger-list><div class="eco-ledger-empty">正在读取流水…</div></div>'
      + '</div>';
    document.body.appendChild(sheet);
    sheet.addEventListener('click', event => {
      if (event.target.closest('[data-eco-close]')) closeLedger();
    });
    return sheet;
  }

  function closeLedger() {
    const sheet = document.getElementById('ecoLedger');
    if (!sheet) return;
    sheet.classList.remove('open');
    document.body.classList.remove('eco-sheet-open');
    setTimeout(() => { sheet.hidden = true; }, 220);
  }

  async function openLedger() {
    if (!currentUser) { return false; }
    const sheet = ensureLedgerSheet();
    sheet.hidden = false;
    requestAnimationFrame(() => sheet.classList.add('open'));
    document.body.classList.add('eco-sheet-open');
    const list = sheet.querySelector('[data-ledger-list]');
    const balance = sheet.querySelector('[data-ledger-balance]');
    list.innerHTML = '<div class="eco-ledger-empty">正在读取流水…</div>';
    balance.textContent = state.unlimited ? '∞' : format(state.balance);
    try {
      const data = window.ArenaAPI && window.ArenaAPI.economyLedger ? await window.ArenaAPI.economyLedger(30) : null;
      const items = data && Array.isArray(data.items) ? data.items : [];
      if (data && data.balance != null) {
        state.balance = Number(data.balance);
        if (typeof data.unlimited === 'boolean') state.unlimited = data.unlimited;
        render();
      }
      balance.textContent = state.unlimited ? '∞' : format(state.balance);
      list.innerHTML = items.length
        ? items.map(ledgerRow).join('')
        : '<div class="eco-ledger-empty">还没有流水。赢一局 1V1，第一笔 +10 就会出现在这里。</div>';
    } catch (error) {
      list.innerHTML = '<div class="eco-ledger-empty">流水暂时读不到：' + String(error && error.message || error) + '</div>';
    }
    return true;
  }

  async function purchase(pack) {
    if (!currentUser) throw new Error('登录后才能购买音效');
    if (pack === 'default') return { ok: true, already: true, balance: state.balance };
    if (state.unlimited) return { ok: true, already: true, unlimited: true, balance: state.balance, owned: state.owned };
    if (isOwned(pack)) return { ok: true, already: true, balance: state.balance, owned: state.owned };
    if (state.offline) {
      const price = packPrice(pack);
      if (state.balance < price) {
        const error = new Error('爪哇币不足');
        error.code = 'INSUFFICIENT';
        error.balance = state.balance;
        error.price = price;
        throw error;
      }
      state.balance -= price;
      state.owned = Array.from(new Set(state.owned.concat(pack)));
      writeLocal(state);
      render();
      pulse(-price);
      return { ok: true, local: true, balance: state.balance, price, pack, owned: state.owned };
    }
    const data = await window.ArenaAPI.economyPurchase(pack);
    mergeServer(data);
    state.loaded = true;
    render();
    pulse(-Number(data.price || packPrice(pack)));
    return data;
  }

  async function equip(pack) {
    if (!currentUser) throw new Error('登录后才能装备音效');
    if (!isOwned(pack)) throw new Error('还没有解锁这个音效');
    if (state.offline) {
      state.equipped = pack;
      writeLocal(state);
      render();
      return { ok: true, local: true, equipped: pack };
    }
    const data = await window.ArenaAPI.economyEquip(pack);
    if (data && data.equipped) state.equipped = String(data.equipped);
    else state.equipped = pack;
    render();
    return data;
  }

  async function awardMatch(kind, matchId) {
    if (!currentUser || !matchId) return null;
    if (state.offline) {
      let paid = {};
      try { paid = JSON.parse(localStorage.getItem(STORAGE_PREFIX + 'awards') || '{}'); } catch (e) {}
      const ref = String(kind) + ':' + String(matchId);
      if (paid[ref]) return { ok: true, already: true, amount: 0, balance: state.balance };
      const outcome = String((arguments[2] && arguments[2].outcome) || 'loss');
      const amount = outcome === 'win' ? 10 : outcome === 'draw' ? 5 : 3;
      paid[ref] = true;
      try { localStorage.setItem(STORAGE_PREFIX + 'awards', JSON.stringify(paid)); } catch (e) {}
      state.balance += amount;
      writeLocal(state);
      render();
      pulse(amount);
      state.lastAward = { outcome, amount, balance: state.balance };
      return { ok: true, local: true, outcome, amount, balance: state.balance };
    }
    try {
      const data = await window.ArenaAPI.economyMatch(kind, matchId);
      if (data && data.balance != null) state.balance = Number(data.balance);
      if (data && typeof data.unlimited === 'boolean') state.unlimited = data.unlimited;
      state.loaded = true;
      state.lastAward = data;
      render();
      if (data && data.amount) pulse(Number(data.amount));
      return data;
    } catch (error) {
      // 409 means the server has not finished writing the result yet; do not
      // turn a network hiccup into a fake local reward in production.
      if (error && error.status === 409) return { ok: false, pending: true };
      if (hostIsLocal()) {
        return awardMatch(kind, matchId, { outcome: 'loss' });
      }
      return { ok: false, error: error && error.message };
    }
  }

  function onChange(fn) {
    if (typeof fn === 'function') listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function onGrant(fn) {
    if (typeof fn === 'function') grantListeners.add(fn);
    return () => grantListeners.delete(fn);
  }

  window.ArenaEconomy = {
    state,
    PRICE,
    packPrice,
    isOwned,
    format,
    bindUser,
    load,
    purchase,
    equip,
    awardMatch,
    openLedger,
    closeLedger,
    onChange,
    onGrant,
    render,
    pulse,
    applyServerBalance,
    hostIsLocal
  };
})();
