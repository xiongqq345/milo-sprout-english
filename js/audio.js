// Milo Sprout · bilingual voice playback, sound effects, and optional mic participation.

const ASSET_VER = 'v11';
const versioned = (path) => `${path}?v=${ASSET_VER.slice(1)}`;
let audioCtx = null;
let voiceEl = null;
let activeJob = null;
let audioManifest = null;
let manifestRequest = null;
let playbackRate = 1;
const preloadedKeys = new Set();
const FEEDBACK_START_MS = 1200;

const englishRate = (fastPraise) => fastPraise
  ? Math.min(1.22, Math.max(1.12, playbackRate * 1.12))
  : playbackRate;

export function setPlaybackRate(rate) {
  const num = Number(rate);
  if (!Number.isFinite(num)) return playbackRate;
  playbackRate = Math.max(0.65, Math.min(1.15, num));
  if (activeJob?.mediaLang && !/^zh\b/i.test(activeJob.mediaLang)) {
    try {
      voiceEl.playbackRate = englishRate(activeJob.fastPraise);
      activeJob.refreshWatchdog?.();
    } catch {
      // ignore
    }
  }
  return playbackRate;
}

export function getPlaybackRate() {
  return playbackRate;
}

function getAudioCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    try {
      if (Ctx) audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx && ['suspended', 'interrupted'].includes(audioCtx.state)) {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockAudio() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const buf = ctx.createBuffer(1, 1, 22050);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.start(0);
  } catch {
    // ignore
  }
}

export function loadAudioManifest() {
  if (audioManifest) return audioManifest;
  if (!manifestRequest) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    manifestRequest = fetch(versioned('./audio/manifest.json'), { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Voice manifest unavailable');
        return res.json();
      })
      .then((manifest) => (audioManifest = manifest))
      .catch(() => ({}))
      .finally(() => { clearTimeout(timeout); manifestRequest = null; });
  }
  return manifestRequest;
}

export async function preloadClips(keys = []) {
  const manifest = await loadAudioManifest();
  await Promise.all(keys.map(async (key) => {
    const file = manifest[key]?.file;
    if (!file || preloadedKeys.has(key)) return;
    preloadedKeys.add(key);
    try {
      const response = await fetch(versioned(`./${file}`), { priority: 'low' });
      if (!response.ok) throw new Error('Clip unavailable');
      await response.arrayBuffer();
    } catch {
      preloadedKeys.delete(key);
    }
  }));
}

export function cancelCurrentJob() {
  const job = activeJob;
  if (!job) return;
  activeJob = null;
  job.cancelStep?.();
  job.resolve(false);
}

export const stopVoice = cancelCurrentJob;

function playFile(job, url, lang, { feedback, fastPraise }) {
  if (typeof Audio === 'undefined') return Promise.resolve('failed');
  if (!voiceEl) {
    try { voiceEl = new Audio(); } catch { return Promise.resolve('failed'); }
  }
  const el = voiceEl;
  return new Promise((resolve) => {
    let startTimer;
    let guard;
    let started = false;
    let done = false;
    const finish = (status) => {
      if (done) return;
      done = true;
      clearTimeout(startTimer);
      clearTimeout(guard);
      el.onended = null;
      el.onerror = null;
      el.onplaying = null;
      el.onloadedmetadata = null;
      job.cancelStep = null;
      job.mediaLang = null;
      job.fastPraise = false;
      job.refreshWatchdog = null;
      try {
        el.pause();
        el.removeAttribute('src');
        el.load();
      } catch {
        // The job still settles if an interrupted media element cannot be reset.
      }
      resolve(status);
    };
    const armWatchdog = () => {
      if (feedback && !started) return;
      clearTimeout(guard);
      const duration = el.duration;
      const remaining = Number.isFinite(duration) && duration > 0
        ? Math.ceil((Math.max(0, duration - el.currentTime) / Math.max(0.5, el.playbackRate)) * 1000)
        : null;
      const wait = feedback
        ? (remaining ?? 4800) + FEEDBACK_START_MS
        : remaining === null ? 28000 : Math.max(12000, remaining + 4500);
      guard = setTimeout(() => finish('timeout'), wait);
    };
    const onPlaying = () => {
      if (done || started) return;
      started = true;
      clearTimeout(startTimer);
      if (feedback) armWatchdog();
    };
    job.cancelStep = () => finish('cancelled');
    job.mediaLang = lang;
    job.fastPraise = fastPraise;
    job.refreshWatchdog = armWatchdog;
    el.onended = () => finish('played');
    el.onerror = () => finish('failed');
    el.onplaying = onPlaying;
    el.onloadedmetadata = armWatchdog;
    const onPlayError = (error) => finish(error?.name === 'NotAllowedError' ? 'blocked' : 'failed');
    try {
      el.preload = 'auto';
      el.preservesPitch = true;
      el.webkitPreservesPitch = true;
      el.src = url;
      el.playbackRate = /^zh\b/i.test(lang) ? 1 : englishRate(fastPraise);
      // loadeddata alone is not enough: Safari can load a first frame without ever playing it.
      if (feedback) startTimer = setTimeout(() => finish('failed'), FEEDBACK_START_MS);
      else armWatchdog();
      // When the manifest is ready this runs directly on the caller's tap stack.
      el.play()?.then(onPlaying, onPlayError);
    } catch (error) {
      onPlayError(error);
    }
  });
}

function synthesize(job, text, lang, fastPraise) {
  const synth = globalThis.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined' || !text) return Promise.resolve('failed');
  return new Promise((resolve) => {
    const utt = new SpeechSynthesisUtterance(text);
    let startTimer;
    let timer;
    let done = false;
    const finish = (status, cancel = false) => {
      if (done) return;
      done = true;
      clearTimeout(startTimer);
      clearTimeout(timer);
      utt.onstart = null;
      utt.onend = null;
      utt.onerror = null;
      job.cancelStep = null;
      if (cancel) {
        try { synth.cancel(); } catch { /* optional platform API */ }
      }
      resolve(status);
    };
    job.cancelStep = () => finish('cancelled', true);
    try {
      const isChinese = /^zh\b/i.test(lang);
      utt.lang = lang;
      utt.rate = isChinese ? 0.96 : englishRate(fastPraise);
      utt.pitch = 1.05;
      const voices = synth.getVoices() || [];
      const locale = lang.toLowerCase();
      const family = locale.split('-')[0];
      const voice = voices.find((v) => v.lang.toLowerCase().replace('_', '-') === locale)
        || voices.find((v) => !isChinese && v.lang.toLowerCase().split(/[-_]/)[0] === family);
      if (voice) utt.voice = voice;
      utt.onstart = () => {
        clearTimeout(startTimer);
        const durationLimit = Math.min(6000, Math.max(1800, text.length * (isChinese ? 240 : 110)));
        timer = setTimeout(() => finish('timeout', true), durationLimit);
      };
      utt.onend = () => finish('played');
      utt.onerror = (error) => finish(error.error === 'not-allowed' ? 'blocked' : 'failed');
      startTimer = setTimeout(() => finish('failed', true), 700);
      synth.speak(utt);
    } catch (error) {
      finish(error?.name === 'NotAllowedError' ? 'blocked' : 'failed', true);
    }
  });
}

function pause(job, ms) {
  return new Promise((resolve) => {
    const finish = () => {
      clearTimeout(timer);
      job.cancelStep = null;
      resolve();
    };
    const timer = setTimeout(finish, ms);
    job.cancelStep = finish;
  });
}

function normalizedPrompt(text) {
  return text.toLowerCase().trim().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').replace(/[.!?。！？]+$/, '');
}

async function playStep(job, {
  key, fallback = '', lang, requireMatchingText = false, fastPraise = false,
}, feedback) {
  const locale = lang || (key?.includes('__zh_') ? 'zh-CN' : 'en-US');
  const entry = audioManifest?.[key];
  fastPraise ||= key?.startsWith('sys_praise_') || key === 'sys_celebrate_finish' || key === 'sys_high_five';
  if (entry?.file && (!requireMatchingText || key?.startsWith('sys_') || !fallback ||
      typeof entry.text === 'string' && normalizedPrompt(entry.text) === normalizedPrompt(fallback))) {
    const result = await playFile(job, versioned(`./${entry.file}`), locale, { feedback, fastPraise });
    // A failed feedback clip should not add another wait by queuing TTS after the tap.
    if (feedback || result === 'played' || result === 'blocked' || activeJob !== job) return result;
  }
  return synthesize(job, fallback || entry?.text, locale, fastPraise);
}

export function playSequence(steps = [], { onAutoplayBlocked, feedback = false } = {}) {
  cancelCurrentJob();
  return new Promise((resolve) => {
    const job = { resolve, cancelStep: null };
    activeJob = job;
    const run = async () => {
      if (!audioManifest && steps.some((s) => s.key)) await loadAudioManifest();
      let played = false;
      for (const step of steps) {
        if (activeJob !== job) return false;
        if (step.pauseMs) {
          await pause(job, step.pauseMs);
          continue;
        }
        const status = await playStep(job, step, feedback);
        if (activeJob !== job) return false;
        if (status === 'blocked') {
          onAutoplayBlocked?.();
          return played;
        }
        // One stalled clip is enough to exit feedback; don't stack waits on a slow connection.
        if (feedback && status !== 'played') return played;
        played ||= status === 'played';
      }
      return played;
    };
    const finish = (ok) => {
      if (activeJob !== job) return;
      activeJob = null;
      resolve(ok);
    };
    run().then(finish, () => finish(false));
  });
}

export function playClip(key, fallbackText = '', opts = {}) {
  return playSequence([{ ...opts, key, fallback: fallbackText }], opts);
}

export function speakChinese(text, opts = {}) {
  return playClip('', text, { ...opts, lang: 'zh-CN' });
}

export const PRAISE_KEYS = ['sys_praise_1', 'sys_praise_2', 'sys_praise_3', 'sys_praise_4', 'sys_praise_5'];
let praiseIdx = 0;

export function nextPraiseKey() {
  const k = PRAISE_KEYS[praiseIdx % PRAISE_KEYS.length];
  praiseIdx += 1;
  return k;
}

// ====================================================
// Web Audio 儿童愉悦音效合成（完全本地，零延迟，温暖柔和）
// ====================================================
function playTone(freq, startOffset, duration, type = 'sine', peakGain = 0.18, endFreq = null) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // ignore
  }
}

export const SFX = {
  // 清脆泡泡点击音
  pop() {
    playTone(520, 0, 0.09, 'sine', 0.18, 860);
  },
  // 温柔果冻摇晃提示音（绝不是刺耳的错误红叉声！）
  gentleBoop() {
    playTone(340, 0, 0.14, 'triangle', 0.12, 290);
    playTone(290, 0.11, 0.14, 'triangle', 0.1, 320);
  },
  // 答对星星叮咚
  starChime() {
    playTone(783.99, 0, 0.09, 'sine', 0.10);
    playTone(1046.5, 0.06, 0.14, 'sine', 0.12);
  },
  // 连答里程碑：明亮的大三和弦与高八度收尾。
  milestoneChime() {
    playTone(587.33, 0, 0.14, 'triangle', 0.14);
    playTone(739.99, 0.07, 0.14, 'triangle', 0.15);
    playTone(880, 0.14, 0.16, 'triangle', 0.16);
    playTone(1174.66, 0.21, 0.31, 'sine', 0.20);
  },
  // 麦克风开启柔和叮
  micStart() {
    playTone(660, 0, 0.12, 'sine', 0.15, 880);
  },
  // 每日结束大庆典欢呼和弦
  celebrate() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, idx * 0.1, idx === notes.length - 1 ? 0.55 : 0.16, 'triangle', 0.2);
    });
  },
  // 与小熊击掌拍手音
  highFive() {
    playTone(440, 0, 0.08, 'triangle', 0.2, 880);
    playTone(880, 0.06, 0.22, 'sine', 0.22, 1320);
  },
};

// A local sound-energy interaction, not speech recognition or pronunciation grading.
export function startToddlerListening({ durationMs = 4600, onStart, onLevel, onResult } = {}) {
  let stopped = false;
  let stream = null;
  let rafId = null;
  let timeoutId = null;
  let source = null;
  const stopTracks = (capture) => capture?.getTracks().forEach((track) => track.stop());

  const cleanup = () => {
    if (stopped) return;
    stopped = true;
    clearTimeout(timeoutId);
    if (rafId !== null) cancelAnimationFrame(rafId);
    stopTracks(stream);
    source?.disconnect();
    stream = null;
    source = null;
  };

  const finish = (res) => {
    if (stopped) return;
    cleanup();
    if (onResult) onResult(res);
  };

  const media = globalThis.navigator?.mediaDevices;
  const context = getAudioCtx();
  const capture = async () => {
    if (!media?.getUserMedia || !context) {
      await Promise.resolve();
      finish({ ok: false, mode: 'unavailable' });
      return;
    }
    try {
      const granted = await media.getUserMedia({ audio: true });
      if (stopped) {
        stopTracks(granted);
        return;
      }
      stream = granted;
      source = context.createMediaStreamSource(stream);
      const analyser = context.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      let activeMs = 0;
      let lastTs = performance.now();
      timeoutId = setTimeout(() => finish({ ok: false, mode: 'timeout' }), durationMs);
      const tick = (now) => {
        if (stopped) return;
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (const sample of data) sum += ((sample - 128) / 128) ** 2;
        const rms = Math.sqrt(sum / data.length);
        onLevel?.(Math.min(1, rms * 6.5));
        const dt = Math.min(50, Math.max(0, now - lastTs));
        lastTs = now;
        activeMs = rms > 0.045 ? activeMs + dt : Math.max(0, activeMs - dt);
        if (activeMs >= 240) {
          finish({ ok: true, mode: 'voice_energy' });
          return;
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
      onStart?.();
    } catch (error) {
      finish({ ok: false, mode: error?.name === 'NotAllowedError' ? 'denied' : 'unavailable' });
    }
  };
  capture();
  return { stop: cleanup };
}
