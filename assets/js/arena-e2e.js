/* Java Arena · transfer note end-to-end encryption (z317)
 *
 * Private ECDH keys never leave the browser. The server only receives:
 * - the account public key;
 * - an ephemeral sender public key;
 * - AES-GCM ciphertext and IV.
 *
 * A note is encrypted with an ephemeral ECDH key and the recipient's account
 * public key, then bound to sender / recipient / amount / requestId with AAD.
 */
(function () {
  'use strict';

  const ALG = 'ECDH-P256/AES-256-GCM';
  const DB_NAME = 'arena_e2e_v1';
  const STORE = 'identity';
  const HKDF_INFO = 'java-arena-transfer-note-v1';
  const AAD_PREFIX = 'java-arena-transfer-note-v1';

  let currentUser = null;
  let identityPromise = null;
  let identity = null;
  let identityUserId = '';
  let memoryIdentity = null;
  let persistent = true;
  let lastError = '';

  function subtleAvailable() {
    return Boolean(window.crypto && window.crypto.subtle);
  }

  function bytesToB64url(value) {
    const bytes = value instanceof Uint8Array ? value : new Uint8Array(value || []);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  function b64urlToBytes(value) {
    const raw = String(value || '');
    const padded = raw.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (raw.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  function bytesToHex(value) {
    return Array.from(new Uint8Array(value), b => b.toString(16).padStart(2, '0')).join('');
  }

  async function sha256Hex(value) {
    const bytes = typeof value === 'string' ? new TextEncoder().encode(value) : value;
    return bytesToHex(await window.crypto.subtle.digest('SHA-256', bytes));
  }

  function openDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('当前浏览器没有 IndexedDB'));
        return;
      }
      const request = window.indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('IndexedDB 打开失败'));
    });
  }

  async function idbGet(key) {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error || new Error('IndexedDB 读取失败'));
      });
    } catch (error) {
      persistent = false;
      lastError = error.message || String(error);
      return null;
    }
  }

  async function idbPut(key, value) {
    try {
      const db = await openDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put(value, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error || new Error('IndexedDB 写入失败'));
        tx.onabort = () => reject(tx.error || new Error('IndexedDB 事务中止'));
      });
      persistent = true;
      return true;
    } catch (error) {
      persistent = false;
      lastError = error.message || String(error);
      return false;
    }
  }

  function makeStoreKey(userId) {
    return 'identity:' + String(userId || '');
  }

  function setUser(user) {
    const next = user || null;
    const nextId = next && next.id != null ? String(next.id) : '';
    if (nextId !== identityUserId) {
      identityPromise = null;
      identity = null;
      identityUserId = nextId;
    }
    currentUser = next;
    if (!nextId) {
      memoryIdentity = null;
      lastError = '';
      return;
    }
    // 后台预热，不阻塞登录；失败时下一次操作会重试。
    ensureIdentity().catch(() => {});
  }

  async function generateIdentity(userId) {
    let pair;
    try {
      pair = await window.crypto.subtle.generateKey(
        { name: 'ECDH', namedCurve: 'P-256' },
        false,
        ['deriveBits'],
      );
      // 先把公钥导出一次，确认当前浏览器允许导出公钥；不允许则退回到可导出密钥对。
      await window.crypto.subtle.exportKey('spki', pair.publicKey);
    } catch (_) {
      pair = await window.crypto.subtle.generateKey(
        { name: 'ECDH', namedCurve: 'P-256' },
        true,
        ['deriveBits'],
      );
    }
    const publicBytes = await window.crypto.subtle.exportKey('spki', pair.publicKey);
    const publicKey = bytesToB64url(publicBytes);
    const keyId = await sha256Hex(publicBytes);
    return {
      userId: String(userId),
      privateKey: pair.privateKey,
      publicKey: pair.publicKey,
      publicKeyB64: publicKey,
      keyId,
      registeredKeyId: '',
      createdAt: Date.now(),
    };
  }

  async function persistIdentity(record) {
    const storeKey = makeStoreKey(record.userId);
    const ok = await idbPut(storeKey, record);
    if (!ok) memoryIdentity = record;
    // 即使 IDB 不可用，也保留内存 key，保证本次会话能收发。
    memoryIdentity = record;
    return record;
  }

  async function registerIdentity(record) {
    if (!record || !record.publicKeyB64) return record;
    if (record.registeredKeyId === record.keyId) return record;
    if (!window.ArenaAPI || !window.ArenaAPI.registerTransferKey) {
      throw new Error('密钥服务未加载');
    }
    const data = await window.ArenaAPI.registerTransferKey(record.publicKeyB64);
    const serverKeyId = data && data.keyId ? String(data.keyId) : '';
    if (serverKeyId && serverKeyId !== record.keyId) {
      throw new Error('服务端公钥指纹不一致');
    }
    record.registeredKeyId = record.keyId;
    await persistIdentity(record);
    return record;
  }

  async function loadIdentity(user) {
    const storeKey = makeStoreKey(user.id);
    const stored = await idbGet(storeKey);
    let record = stored;
    if (!record && memoryIdentity && memoryIdentity.userId === String(user.id)) {
      record = memoryIdentity;
    }
    if (!record || !record.privateKey || !record.publicKey) {
      record = await generateIdentity(user.id);
      await persistIdentity(record);
    } else {
      // 旧记录没有公钥指纹时补算，避免密钥更新后还使用旧指纹。
      if (!record.publicKeyB64) {
        const publicBytes = await window.crypto.subtle.exportKey('spki', record.publicKey);
        record.publicKeyB64 = bytesToB64url(publicBytes);
        record.keyId = await sha256Hex(publicBytes);
      }
      if (!record.keyId) {
        record.keyId = await sha256Hex(b64urlToBytes(record.publicKeyB64));
      }
      record.userId = String(user.id);
      await persistIdentity(record);
    }
    try {
      await registerIdentity(record);
    } catch (error) {
      lastError = error && error.message ? error.message : String(error);
      // 注册失败不丢 key；收件人下一次成功注册后即可收到。
    }
    return record;
  }

  async function ensureIdentity() {
    if (!currentUser || currentUser.id == null) throw new Error('登录后才能使用端到端加密');
    if (!subtleAvailable()) throw new Error('当前浏览器不支持 Web Crypto，无法使用端到端加密');
    if (identity && identity.userId === String(currentUser.id)) {
      if (identity.registeredKeyId !== identity.keyId) {
        try { await registerIdentity(identity); } catch (error) {
          lastError = error && error.message ? error.message : String(error);
        }
      }
      return identity;
    }
    if (!identityPromise) {
      const userId = String(currentUser.id);
      identityPromise = loadIdentity(currentUser).then((record) => {
        if (identityUserId === userId) identity = record;
        return record;
      }).catch((error) => {
        identityPromise = null;
        lastError = error && error.message ? error.message : String(error);
        throw error;
      });
    }
    return identityPromise;
  }

  function status() {
    return {
      ready: Boolean(identity && identity.publicKeyB64),
      persistent,
      keyId: identity ? identity.keyId : '',
      registered: Boolean(identity && identity.registeredKeyId && identity.registeredKeyId === identity.keyId),
      error: lastError,
      algorithm: ALG,
    };
  }

  function recipientAad(meta) {
    return new TextEncoder().encode(
      AAD_PREFIX + '|' + String(meta.senderId) + '|' + String(meta.recipientId)
      + '|' + String(meta.amount) + '|' + String(meta.requestId),
    );
  }

  async function importPublic(publicKeyB64) {
    return window.crypto.subtle.importKey(
      'spki',
      b64urlToBytes(publicKeyB64),
      { name: 'ECDH', namedCurve: 'P-256' },
      false,
      [],
    );
  }

  async function deriveAesKey(privateKey, publicKey) {
    const bits = await window.crypto.subtle.deriveBits(
      { name: 'ECDH', public: publicKey },
      privateKey,
      256,
    );
    const ikm = await window.crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
    return window.crypto.subtle.deriveKey(
      {
        name: 'HKDF',
        hash: 'SHA-256',
        salt: new Uint8Array(16),
        info: new TextEncoder().encode(HKDF_INFO),
      },
      ikm,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt'],
    );
  }

  async function encryptNote(plaintext, recipientKey, meta) {
    if (!recipientKey || !recipientKey.publicKey) throw new Error('对方还没有可用的加密公钥');
    const text = String(plaintext == null ? '' : plaintext).trim();
    if (!text) throw new Error('附言不能为空');
    if (text.length > 200) throw new Error('附言最多 200 个字符');
    const recipientPublic = await importPublic(recipientKey.publicKey);
    const ephemeral = await window.crypto.subtle.generateKey(
      { name: 'ECDH', namedCurve: 'P-256' },
      false,
      ['deriveBits'],
    );
    const aes = await deriveAesKey(ephemeral.privateKey, recipientPublic);
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const senderPublicBytes = await window.crypto.subtle.exportKey('spki', ephemeral.publicKey);
    const aad = recipientAad(meta);
    const ciphertext = await window.crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: aad },
      aes,
      new TextEncoder().encode(text),
    );
    const envelope = {
      alg: ALG,
      ciphertext: bytesToB64url(ciphertext),
      iv: bytesToB64url(iv),
      senderPublicKey: bytesToB64url(senderPublicBytes),
      recipientKeyId: String(recipientKey.keyId || ''),
    };
    return { envelope, plaintext: text };
  }

  async function decryptNote(item) {
    if (!item || !item.senderPublicKey || !item.ciphertext || !item.iv) throw new Error('附言密文不完整');
    const record = await ensureIdentity();
    const senderPublic = await importPublic(item.senderPublicKey);
    const aes = await deriveAesKey(record.privateKey, senderPublic);
    const meta = {
      senderId: item.senderId,
      recipientId: item.recipientId,
      amount: item.amount,
      requestId: item.requestId,
    };
    const plaintext = await window.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: b64urlToBytes(item.iv), additionalData: recipientAad(meta) },
      aes,
      b64urlToBytes(item.ciphertext),
    );
    return new TextDecoder().decode(plaintext);
  }

  async function envelopeHash(envelope) {
    if (!envelope) return '';
    return sha256Hex(
      String(envelope.alg || '') + '|' + String(envelope.ciphertext || '') + '|'
      + String(envelope.iv || '') + '|' + String(envelope.senderPublicKey || '') + '|'
      + String(envelope.recipientKeyId || ''),
    );
  }

  window.ArenaE2E = {
    setUser,
    ensureIdentity,
    status,
    encryptNote,
    decryptNote,
    envelopeHash,
    algorithm: ALG,
  };
})();
