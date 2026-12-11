import { loadState, saveState } from './storage.js';

export const MEMBERSHIP_PLANS = Object.freeze([
  { id: 'monthly', label: '月度会员', priceYuan: 28, durationDays: 31 },
  { id: 'quarterly', label: '季度会员', priceYuan: 58, durationDays: 93 },
  { id: 'yearly', label: '年度会员', priceYuan: 98, durationDays: 366 },
  { id: 'two_year', label: '两年会员', priceYuan: 158, durationDays: 732 },
  { id: 'three_year', label: '三年会员', priceYuan: 198, durationDays: 1098 },
].map(Object.freeze));

export const VIP_FEATURES = Object.freeze({
  weakness_training: Object.freeze({ id: 'weakness_training', label: '弱项专项训练', vipExclusive: true }),
});
export const VIP_SYSTEM_ENABLED = false;
export const VIP_CONFIG = Object.freeze({
  VIP_SYSTEM_ENABLED,
  get ALIYUN_VIP_API_BASE() {
    return globalThis.window?.__MILO_VIP_CONFIG__?.apiBase ??
      globalThis.document?.querySelector('meta[name="milo-vip-api-base"]')?.content ?? '';
  },
});
const deviceKeyName = 'milo_vip_device_v1';
let testEnabled = null;
const previewKeys = new WeakMap();
const verified = new WeakMap();
const pending = new WeakMap();

export function setVipRuntimeOverrideForTests(enabled = null) {
  if (enabled !== null && typeof enabled !== 'boolean') throw new TypeError('Expected boolean or null');
  testEnabled = enabled;
}
export const isVipSystemEnabled = () => testEnabled ?? VIP_SYSTEM_ENABLED;

// Saved fields are display data. After a cold start sync once before granting VIP.
export function getMembershipStatus(state) {
  const saved = state?.membership;
  const live = verified.get(state);
  const expiresAt = live?.vipUntil ?? saved?.vipUntil ?? null;
  const now = live ? live.serverMs + Math.max(performance.now() - live.tick, Date.now() - live.wall, 0) : Date.now();
  const remaining = live ? Date.parse(live.vipUntil) - now : 0;
  const isVip = Boolean(live?.isVip && live.deviceUid === saved?.deviceId && remaining > 0);
  return {
    systemEnabled: isVipSystemEnabled(), isVip, activePlanId: isVip ? live.activePlanId : null,
    expiresAt, daysRemaining: isVip ? Math.ceil(remaining / 86400000) : 0,
    deviceId: saved?.deviceId ?? null, entitlements: isVip ? [...live.entitlements] : [],
  };
}

export function canAccessVipFeature(featureKey, state) {
  if (!Object.hasOwn(VIP_FEATURES, featureKey)) return { allowed: false, vipExclusive: false, reason: 'unknown_feature' };
  if (!isVipSystemEnabled()) return { allowed: false, vipExclusive: true, reason: 'vip_system_disabled' };
  const status = getMembershipStatus(state);
  if (status.isVip && status.entitlements.includes(featureKey)) return { allowed: true, vipExclusive: true, reason: 'active_vip' };
  return { allowed: false, vipExclusive: true, reason: 'vip_required', plans: MEMBERSHIP_PLANS };
}

const compactCode = value => typeof value === 'string' ? value.toUpperCase().replace(/[-\s]/g, '') : '';
export function validateCdkFormat(value) {
  return typeof value === 'string' && value.length <= 80 && /^MILO(M1|Q1|Y[123])[0-9A-HJKMNP-TV-Z]{18}$/.test(compactCode(value));
}

function getBase() {
  const base = VIP_CONFIG.ALIYUN_VIP_API_BASE;
  if (!base) throw new Error('vip_api_not_configured');
  const url = new URL(base, globalThis.location?.href);
  const loopback = ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
  if (!(url.protocol === 'https:' || (loopback && url.protocol === 'http:')) ||
      url.username || url.password || url.search || url.hash) throw new Error('invalid_vip_api_base');
  return url.href.replace(/\/$/, '');
}

const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
async function getDevice(state, preview) {
  const loadOrCreate = () => {
    let key = preview ? previewKeys.get(state) : localStorage.getItem(deviceKeyName);
    if (key == null) {
      key = hex(crypto.getRandomValues(new Uint8Array(32)));
      if (preview) previewKeys.set(state, key);
      else localStorage.setItem(deviceKeyName, key); // Must succeed before spending a CDK.
    }
    if (!/^[a-f0-9]{64}$/.test(key)) throw new Error('invalid_stored_device_key');
    return key;
  };
  const locks = globalThis.navigator?.locks;
  const key = !preview && locks ? await locks.request(deviceKeyName, loadOrCreate) : loadOrCreate();
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
  return { key, id: hex(new Uint8Array(digest)) };
}

async function requestMembership(state, code, preview) {
  const base = getBase();
  const device = await getDevice(state, preview);
  const redeem = code !== undefined;
  const path = redeem ? '/redeem' : '/status?deviceUid=' + device.id;
  const headers = { Authorization: 'Bearer ' + device.key };
  if (redeem) headers['Content-Type'] = 'application/json';
  const response = await fetch(base + '/api/v1/vip' + path, {
    method: redeem ? 'POST' : 'GET', headers, signal: AbortSignal.timeout(8000),
    body: redeem ? JSON.stringify({ deviceUid: device.id, code: compactCode(code) }) : undefined,
    cache: 'no-store', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
  });
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data?.error || 'vip_request_failed'), { status: response.status });
  const serverMs = Date.parse(data?.serverTime);
  if (data?.deviceUid !== device.id || !Number.isFinite(serverMs) || !Array.isArray(data.entitlements)) {
    throw new Error('invalid_membership_response');
  }
  const validActive = data?.isVip === true && Date.parse(data.vipUntil) > serverMs &&
    MEMBERSHIP_PLANS.some(p => p.id === data.activePlanId) && typeof data.membershipToken === 'string' &&
    data.membershipToken.split('.').length === 3 && data.entitlements?.includes('weakness_training');
  const validInactive = data?.isVip === false && data.activePlanId === null && data.membershipToken === null &&
    (data.vipUntil === null || Date.parse(data.vipUntil) <= serverMs) && data.entitlements?.length === 0;
  if (!(validActive || (!redeem && validInactive))) throw new Error('invalid_membership_response');
  verified.set(state, { ...data, entitlements: Object.freeze([...data.entitlements]), serverMs, tick: performance.now(), wall: Date.now() });
  state.membership = { deviceId: device.id, activePlanId: data.activePlanId, vipUntil: data.vipUntil,
    membershipToken: data.membershipToken, serverTime: data.serverTime, entitlements: [...data.entitlements] };
  if (!preview) saveState({ ...loadState(), membership: state.membership });
  return getMembershipStatus(state);
}

function enqueue(state, code) {
  const preview = testEnabled !== null;
  const task = (pending.get(state) || Promise.resolve()).then(() => requestMembership(state, code, preview));
  pending.set(state, task.catch(() => {}));
  return task;
}

export async function redeemCdkWithAliyun(code, state) {
  if (!isVipSystemEnabled()) throw new Error('vip_system_disabled');
  if (!validateCdkFormat(code)) throw new Error('invalid_cdk');
  return enqueue(state, code);
}

export async function syncMembershipFromAliyun(state) {
  if (!isVipSystemEnabled()) return getMembershipStatus(state);
  return enqueue(state);
}


// Call from the parent surface after a vip_required decision. No DOM is created at module load.
export function openVipRedemptionDialog(state) {
  if (!isVipSystemEnabled()) return Promise.resolve(null);
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label', '会员兑换');
  const title = document.createElement('h2');
  title.textContent = '兑换会员';
  const form = document.createElement('form');
  const label = document.createElement('label');
  label.textContent = '会员兑换码 ';
  const input = document.createElement('input');
  input.required = true;
  input.maxLength = 80;
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.placeholder = 'MILO-…';
  label.append(input);
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.textContent = '兑换';
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '关闭';
  const message = document.createElement('p');
  message.setAttribute('role', 'status');
  form.append(label, submit, close, message);
  dialog.append(title, form);
  let result = null;
  let busy = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    busy = true;
    submit.disabled = close.disabled = input.disabled = true;
    message.textContent = '正在核对兑换码…';
    try {
      result = await redeemCdkWithAliyun(input.value, state);
      dialog.close();
    } catch (error) {
      const messages = { invalid_cdk: '请核对兑换码，再试一次。', unknown_code: '未找到这个兑换码。',
        already_redeemed: '这个兑换码已使用。', expired_code: '这个兑换码已过期。',
        revoked_code: '这个兑换码已停用。', redemption_closed: '兑换暂未开放。' };
      message.textContent = Object.hasOwn(messages, error.message) ? messages[error.message] : '暂时无法确认兑换结果，请刷新会员状态后再试。';
    } finally {
      busy = false;
      submit.disabled = close.disabled = input.disabled = false;
    }
  });
  dialog.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
  close.addEventListener('click', () => dialog.close());
  const completion = new Promise(resolve => dialog.addEventListener('close', () => {
    dialog.remove();
    resolve(result);
  }, { once: true }));
  document.body.append(dialog);
  dialog.showModal();
  return completion;
}
