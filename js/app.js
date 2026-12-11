// Milo Sprout · 主应用控制器（横屏 iOS 启蒙体验）

import { CURRICULUM, CURRICULUM_BY_ID, SCENES } from './curriculum.js';
import { getActivityZh } from './translations_zh.js';
import { renderArt, renderMilo, renderSceneBackdrop } from './illustrations.js';
import { icon } from './icons.js';
import {
  PRAISE_KEYS,
  SFX,
  loadAudioManifest,
  nextPraiseKey,
  playClip,
  playSequence,
  preloadClips,
  setPlaybackRate,
  startToddlerListening,
  stopVoice,
  unlockAudio,
} from './audio.js';
import {
  computeStreak,
  getLearnedItems,
  getPastDays,
  loadState,
  recordSessionComplete,
  resetAllProgress,
  saveState,
} from './storage.js';
import {
  buildPreviewActivity, createAdaptiveSession, getCurrentStageInfo, getStageActivityMatrix, isScoredActivity,
  createPlazaCategorySession, getWeakItems, createWeaknessSession, createStageAssessment, evaluateStageAssessment,
  createAssessmentReview, applyStagePlacement, createVocabEstimateQuiz, computeQuizVocabEstimate, estimateVocabulary,
  LEARNING_ITEMS_BY_ID,
} from './engine.js';
import { buildPlazaCategories, PLAZA_CATEGORIES, PLAZA_EXTRA_WORDS, getPlazaAudioWords } from './plaza_catalog.js';
import * as membership from './membership.js';
import {
  isVipSystemEnabled, getMembershipStatus, canAccessVipFeature, openVipRedemptionDialog as openVipRedeemModal,
  syncMembershipFromAliyun, VIP_FEATURES, MEMBERSHIP_PLANS,
} from './membership.js';

const appEl = document.getElementById('app');
const confettiEl = document.getElementById('confetti-layer');

let state = loadState();
state.showCardWords = state.showCardWords === true;
let view = 'home'; // 'home' | 'play' | 'summary'
let mode = 'practice';
let activeSession = null;
let lastSummary = null;
let highFiveDone = false;

// Current question runtime state
let displayedActivity = null;
let questionEpoch = 0;
let qAudioSerial = 0;
let qVoiceOwner = '';
let qAudioRetry = null;
let qZhAssisted = false;
let qCheckpointZhAssisted = false;
let qLocked = false;
let qWrongAttempts = 0;
let qTurnIndex = 0;
let qStepBusy = false;
let resumePrompt = false;
let resumeRoleplay = null;
let qTimerInterval = null;
let qNudgeTimeout = null;
let activeMicController = null;
let micEpoch = 0;
let sessionCleanStreak = 0;
let questionsSincePraise = 0;

const byId = (id) => document.getElementById(id);
const isCurrent = (epoch) => view === 'play' && epoch === questionEpoch;
const escapeText = (value) => String(value ?? '').replace(/[&<>"']/g, (char) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const STAGE_MATRIX = getStageActivityMatrix();
const ACTIVITY_NAMES = {
  discover: '认识新词', listen: '听音选图', scene: '生活场景', letter: '字母发音',
  yesno: '小熊问你答', qa: '趣味问答', build_sentence: '点词成句', dialogue: '情景对话',
  story: '绘本故事', speak: '开口跟读', reply_choice: '听听怎么回答',
  zh_to_en: '听中文选英文', en_to_zh: '听英文选意思', say_en: '听中文说英语',
  pair_match: '找朋友配对', follow_steps: '听两步指令', spot_contrast: '仔细比一比',
  category_pick: '分一分', phonics_blend: '玩字母声音', roleplay_dialogue: '情景小剧场',
};
let previewSelection = { stageId: STAGE_MATRIX[0].stageId, type: 'discover', itemIdx: 0 };
let previewRun = null;
let closeActiveModal = null;

// 把英文题目自然翻译为 3 岁宝宝一听就懂的中文（与离线中文语音包共用 translations_zh.js 单一数据源）
function getPromptZhInfo(act) {
  if (!act || !act.item) return { clipKey: '', text: '' };
  if (act.promptLang === 'zh-CN') return { clipKey: act.promptClip, text: act.promptText };
  const prompt = currentPrompt(act);
  if (prompt.promptZhText || prompt.promptZhClip) return { clipKey: prompt.promptZhClip, text: prompt.promptZhText };
  return getActivityZh(act.item, act.type, act.promptText);
}

const currentPrompt = (act) => act.type === 'roleplay_dialogue' ? act.turns[qTurnIndex] || act : act;
const isBridgeChoice = (act) => act.type === 'zh_to_en' || act.type === 'en_to_zh';
const isSpeakingPractice = (act) => act?.type === 'speak' || act?.type === 'say_en';
const episodeTitle = (episode) => typeof episode?.title === 'string' ? episode.title : episode?.title?.zh || episode?.enTitle || '';

function showPreviewStatus(text) {
  const el = document.createElement('div');
  el.className = 'preview-toast';
  el.setAttribute('role', 'status');
  el.textContent = text;
  byId('preview-status').replaceChildren(el);
}

function showMilestone(title) {
  const stage = byId('activity-stage');
  stage.querySelector('.duo-milestone-banner')?.remove();
  const banner = document.createElement('div');
  banner.className = 'duo-milestone-banner';
  banner.setAttribute('role', 'status');
  banner.innerHTML = `${icon('star-fill', 20, 'gold-icon')} <strong>${escapeText(title)}</strong>`;
  stage.appendChild(banner);

  const milo = byId('rail-milo');
  const stars = byId('star-counter');
  milo.classList.add('milo-milestone-cheer');
  stars.classList.add('star-bump');
  setTimeout(() => {
    milo.classList.remove('milo-milestone-cheer');
    stars.classList.remove('star-bump');
  }, 580);
}

function fadeMilestone() {
  const banner = byId('activity-stage')?.querySelector('.duo-milestone-banner');
  if (!banner) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    banner.remove();
    return;
  }
  banner.classList.add('is-leaving');
  setTimeout(() => banner.remove(), 220);
}

const DEFAULT_SPEECH_RATE = 1.0;
const SPEED_PRESETS = [
  { rate: 0.86, label: '慢速', desc: '慢速清晰跟读' },
  { rate: DEFAULT_SPEECH_RATE, label: '标准', desc: '自然生动美语（推荐）' },
  { rate: 1.1, label: '轻快', desc: '轻快流利语速' },
];

function getSpeedPreset(rate) {
  return SPEED_PRESETS.find((preset) => preset.rate === Number(rate)) || SPEED_PRESETS[1];
}

function migrateSpeechRate() {
  const rate = Number(state.speechRate);
  const updated = rate === 0.78 ? SPEED_PRESETS[0].rate : getSpeedPreset(rate).rate;
  if (state.speechRate === updated) return;
  state.speechRate = updated;
  saveState(state);
}

function cycleSpeechRate() {
  const rate = mode === 'preview' ? previewRun.rate : state.speechRate;
  const curIdx = SPEED_PRESETS.indexOf(getSpeedPreset(rate));
  const next = SPEED_PRESETS[(curIdx + 1) % SPEED_PRESETS.length];
  if (mode === 'preview') previewRun.rate = next.rate;
  else {
    state.speechRate = next.rate;
    saveState(state);
  }
  setPlaybackRate(next.rate);
  return next;
}

// Expose tiny debug hook for E2E tests (e.g. fast-forwarding timer)
window.__MILO_DEBUG__ = {
  getState: () => state,
  membership: { ...membership, openVipRedeemModal, setVipRuntimeOverrideForTests(override) {
    membership.setVipRuntimeOverrideForTests(override?.systemEnabled ?? override);
    if (byId('btn-close-parent')) openParentPanel();
  } },
  buildPlazaCategories: (items = CURRICULUM, progress = state.progress) => buildPlazaCategories(items, progress),
  PLAZA_CATEGORIES, PLAZA_EXTRA_WORDS, getPlazaAudioWords: (items = CURRICULUM) => getPlazaAudioWords(items),
  createPlazaCategorySession, createStageAssessment,
  getWeakItems: (snapshot = state) => getWeakItems(snapshot),
  estimateVocabulary: (snapshot = state) => estimateVocabulary(snapshot),
  createWeaknessSession: (snapshot = state, opts) => createWeaknessSession(snapshot, opts),
  createVocabEstimateQuiz: (snapshot = state, opts) => createVocabEstimateQuiz(snapshot, opts),
  getSession: () => activeSession,
  getDisplayedActivity: () => displayedActivity,
  getStageActivityMatrix,
  buildPreviewActivity,
  openPreview,
  forceTimeUp: () => {
    if (activeSession && mode === 'practice') {
      activeSession.startedAt = Date.now() - activeSession.targetDurationMs - 1000;
      updateTopbarProgress();
    }
  },
};

function clearNudge() {
  if (qNudgeTimeout) {
    clearTimeout(qNudgeTimeout);
    qNudgeTimeout = null;
  }
}

function stopMic() {
  micEpoch += 1;
  activeMicController?.stop();
  activeMicController = null;
  const mic = byId('btn-mic');
  mic?.classList.remove('listening');
  if (mic) mic.disabled = false;
  if (byId('mic-status')?.dataset.listening === 'true') {
    byId('mic-status').dataset.listening = 'false';
    byId('mic-status').textContent = '准备好就点麦克风';
  }
}

function disposeQuestion() {
  questionEpoch += 1;
  qAudioSerial += 1;
  qVoiceOwner = '';
  qAudioRetry = null;
  resumeRoleplay = null;
  resumePrompt = false;
  displayedActivity = null;
  clearNudge();
  stopMic();
  stopVoice();
  closeActiveModal?.(false);
}

function clearSessionTimers() {
  disposeQuestion();
  confettiEl?.replaceChildren();
  if (qTimerInterval) {
    clearInterval(qTimerInterval);
    qTimerInterval = null;
  }
}

function spawnConfetti(count = 8) {
  if (!confettiEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#E89B1E', '#E8E1D7', '#2A9D6F'];
  const cx = window.innerWidth * 0.56;
  const cy = window.innerHeight * 0.46;
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 48 + Math.random() * 90;
    piece.style.left = `${cx}px`;
    piece.style.top = `${cy}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    piece.style.setProperty('--dy', `${Math.sin(angle) * dist + 70}px`);
    confettiEl.appendChild(piece);
    setTimeout(() => piece.remove(), 580);
  }
}

function getGreetingInfo() {
  const hr = new Date().getHours();
  if (hr < 12) {
    return {
      en: 'Good morning! Ready to play with Milo?',
      title: 'Good morning',
      zh: '早上好，来和小熊听英语',
      clip: 'sys_good_morning',
    };
  }
  if (hr >= 18) {
    return {
      en: "Hello, little star! Let's play together!",
      title: 'Good evening',
      zh: '晚上好，来和小熊听英语',
      clip: 'sys_good_evening',
    };
  }
  return {
    en: "Hi there! I'm Milo! Let's play in English!",
    title: 'Hi, I’m Milo',
    zh: '你好呀，和小熊一起听英语',
    clip: 'sys_hello_milo',
  };
}

// ====================================================
// HOME SCREEN
// ====================================================
function renderHome() {
  clearSessionTimers();
  view = 'home';
  mode = 'practice';
  activeSession = null;
  previewRun = null;
  setPlaybackRate(state.speechRate);

  const streak = computeStreak(state);
  const stageInfo = getCurrentStageInfo(state);
  const days = getPastDays(7);
  const learned = getLearnedItems(state);
  const greet = getGreetingInfo();
  const stagePct = Math.round((stageInfo.stageLearned / Math.max(1, stageInfo.stageTotal)) * 100);

  const recentChipsHtml = learned.length
    ? learned
        .slice(0, 8)
        .map(([id]) => {
          const item = LEARNING_ITEMS_BY_ID[id];
          if (!item) return '';
          return `<button class="mini-word-chip" data-speak-id="${item.id}" type="button">
            <span class="mini-art">${renderArt(item.art, item.word)}</span>
            <span>${escapeText(item.anchorWord || item.word)}</span>
          </button>`;
        })
        .join('')
    : `<span class="recent-label">准备认识第一个词</span>`;

  appEl.innerHTML = `
    <div class="home-layout">
      <section class="home-left">
        <div class="brand-row">
          <div class="brand-pill">${icon('sprout', 22)} <span>Milo 英语</span></div>
          <div class="brand-actions">
            <button class="icon-chip-btn" id="btn-plaza" type="button" aria-label="分类广场" title="分类广场">${icon('grid')} <span>分类广场</span></button>
            <button class="icon-chip-btn" id="btn-stickers" type="button" aria-label="贴纸本 (${learned.length})">${icon('book')} <span>贴纸本</span></button>
            <button class="icon-chip-btn" id="btn-parent" type="button" aria-label="家长">${icon('parent')} <span>家长</span></button>
          </div>
        </div>

        <div class="milo-hero-stage">
          <div class="speech-bubble">
            <h1 lang="en-US">${greet.title}</h1>
            <p class="sub-zh">${greet.zh}</p>
          </div>
          <button class="milo-tap-btn" id="btn-milo-greet" type="button" aria-label="和Milo打招呼">
            ${renderMilo('happy')}
          </button>
        </div>

        <div class="stage-footer-card">
          <div class="stage-footer-top">
            <span>${escapeText(stageInfo.stage.name)}</span>
            <span>${stageInfo.stageLearned}/${stageInfo.stageTotal}</span>
          </div>
          <div class="stage-bar-track">
            <div class="stage-bar-fill" style="width:${stagePct}%"></div>
          </div>
        </div>
      </section>

      <section class="home-right">
        <div class="panel-card stats-panel">
          <div class="stats-top-row">
            <div class="stat-tile">
              <div class="stat-ico">${icon('sun', 22)}</div>
              <div>
                <div class="stat-val">${streak} 天</div>
                <div class="stat-lbl">连续打卡</div>
              </div>
            </div>
            <div class="stat-tile">
              <div class="stat-ico">${icon('star-fill', 22, 'gold-icon')}</div>
              <div>
                <div class="stat-val">${state.totalStars || 0}</div>
                <div class="stat-lbl">获得星星</div>
              </div>
            </div>
            <div class="stat-tile">
              <div class="stat-ico">${icon('grid', 22)}</div>
              <div>
                <div class="stat-val">${learned.length}</div>
                <div class="stat-lbl">认识贴纸</div>
              </div>
            </div>
          </div>

          <div class="checkin-row" aria-label="最近7天打卡">
            ${days
              .map((d) => {
                const log = state.dailyLogs[d.key];
                const done = log && log.sessions > 0;
                return `<div class="day-pill ${done ? 'done' : ''} ${d.isToday ? 'today' : ''}" aria-label="${d.isToday ? '今天' : '周' + d.weekday}，${done ? '已打卡' : '未打卡'}">
                  <span class="wk">${d.isToday ? '今天' : '周' + d.weekday}</span>
                  <span class="mark" aria-hidden="true">${done ? icon('paw-fill', 16) : '<span class="day-dot"></span>'}</span>
                </div>`;
              })
              .join('')}
          </div>

          <div class="recent-strip">
            ${learned.length ? '<span class="recent-label">最近玩过</span>' : ''}
            ${recentChipsHtml}
          </div>
        </div>

        <div class="panel-card start-panel">
          <div class="duration-header">
            <span>一起玩多久</span>
          </div>
          <div class="duration-grid" role="group" aria-label="一起玩多久">
            ${[5, 10, 15, 20]
              .map(
                (m) => `
              <button class="dur-btn ${state.selectedMinutes === m ? 'active' : ''}" data-minutes="${m}" type="button" aria-pressed="${state.selectedMinutes === m}">
                <span class="num">${m}</span>
                <span class="unit">分钟</span>
              </button>`
              )
              .join('')}
          </div>
          <button class="start-cta-btn" id="btn-start-play" type="button">
            ${icon('play-fill', 22)}
            <span>开始玩</span>
          </button>
        </div>
      </section>
    </div>
  `;

  // Event bindings
  document.getElementById('btn-milo-greet')?.addEventListener('click', () => {
    unlockAudio();
    SFX.pop();
    playClip(greet.clip, greet.en);
  });

  document.querySelectorAll('.dur-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      unlockAudio();
      SFX.pop();
      const mins = Number(btn.dataset.minutes);
      state.selectedMinutes = mins;
      saveState(state);
      document.querySelectorAll('.dur-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
    });
  });

  document.querySelectorAll('[data-speak-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      unlockAudio();
      SFX.pop();
      const item = LEARNING_ITEMS_BY_ID[btn.dataset.speakId];
      if (item) playClip(`${item.id}__word`, item.anchorWord || item.word);
    });
  });

  byId('btn-plaza').addEventListener('click', () => { unlockAudio(); openPlaza(); });
  document.getElementById('btn-stickers')?.addEventListener('click', () => {
    unlockAudio();
    SFX.pop();
    openStickerBook();
  });

  document.getElementById('btn-parent')?.addEventListener('click', () => {
    unlockAudio();
    SFX.pop();
    openParentPanel();
  });

  document.getElementById('btn-start-play')?.addEventListener('click', () => {
    unlockAudio();
    startSession(state.selectedMinutes || 10);
  });
}

// ====================================================
// PLAY SCREEN
// ====================================================
function startSession(minutes) {
  clearSessionTimers();
  mode = 'practice';
  activeSession = createAdaptiveSession(state, minutes);
  sessionCleanStreak = 0;
  questionsSincePraise = 0;
  mountPlayScreen();
  const session = activeSession;
  qTimerInterval = setInterval(() => {
    if (activeSession === session) updateTopbarProgress();
  }, 500);
}

function startQuestionSession(session) {
  if (!session) return;
  clearSessionTimers();
  unlockAudio();
  mode = session.mode;
  activeSession = session;
  sessionCleanStreak = questionsSincePraise = 0;
  mountPlayScreen();
}

function openPreview(stageId, actType, itemIdx = 0, opts = {}) {
  const stage = STAGE_MATRIX.find((row) => row.stageId === Number(stageId));
  if (actType === 'qa' && !stage?.itemsByType.qa) actType = 'reply_choice';
  const items = stage?.itemsByType[actType];
  if (!items?.length || !Number.isInteger(itemIdx) || !items[itemIdx]) return false;
  const act = buildPreviewActivity(stage.stageId, actType, itemIdx, opts);
  if (!act) return false;

  const rate = previewRun?.rate ?? state.speechRate ?? DEFAULT_SPEECH_RATE;
  clearSessionTimers();
  mode = 'preview';
  activeSession = null;
  previewSelection = { stageId: stage.stageId, type: actType, itemIdx };
  previewRun = { items, opts: { ...opts }, rate };
  setPlaybackRate(rate);
  mountPlayScreen(act);
  return true;
}

function nextPreview() {
  const { items, opts } = previewRun;
  const itemIdx = (previewSelection.itemIdx + 1) % items.length;
  const act = buildPreviewActivity(previewSelection.stageId, previewSelection.type, itemIdx, opts);
  if (!act) return;
  previewSelection.itemIdx = itemIdx;
  renderCurrentActivity(act);
}

function exitPreview(focusId) {
  renderHome();
  openParentPanel(focusId);
}

function mountPlayScreen(firstActivity) {
  view = 'play';

  appEl.innerHTML = `
    <div class="play-layout">
      ${mode === 'preview' ? `
      <header class="play-topbar preview-bar">
        <div class="preview-info">
          <strong id="preview-position">${icon('eye', 17)} <span id="preview-position-label"></span></strong>
          <div id="preview-status"></div>
        </div>
        <div class="preview-controls">
          <button id="btn-preview-change" type="button">${icon('refresh', 17)} 换题型</button>
          <button id="btn-preview-next" type="button">${icon('arrow-right', 17)} 下一题</button>
          <button id="btn-preview-exit" type="button">${icon('close', 17)} 返回家长页</button>
        </div>
      </header>` : `
      <header class="play-topbar">
        <button class="exit-btn" id="btn-exit-play" type="button" aria-label="返回首页">${icon('home', 22)}</button>
        <div class="rainbow-track">
          <div class="rainbow-fill" id="rainbow-fill" style="width:0%"></div>
        </div>
        <div class="star-counter" id="star-counter">${mode === 'practice' ? icon('star-fill', 22, 'gold-icon') : escapeText(activeSession.title)} <span id="star-num">0</span></div>
      </header>`}

      <main class="play-workspace">
        <aside class="companion-rail">
          <div class="mode-badge" id="mode-badge"></div>
          <div class="episode-badge" id="episode-badge" hidden></div>
          <button class="rail-milo" id="rail-milo" type="button" aria-label="再听小熊说一遍">${renderMilo('happy')}</button>
          <div class="rail-audio-controls">
            <button class="repeat-audio-btn" id="btn-repeat-audio" type="button">
              ${icon('speaker', 17)}
              <span>再听一遍</span>
            </button>
            <button class="speed-toggle-btn" id="btn-speed-toggle" type="button" title="切换英文语速">
              ${icon('speed', 17)} <span id="speed-label">${getSpeedPreset(mode === 'preview' ? previewRun.rate : state.speechRate).label}</span>
            </button>
            <button class="audio-retry-banner" id="btn-audio-retry" type="button" hidden>${icon('speaker', 17)} 点一下听声音</button>
            ${mode === 'practice' ? `<button class="gentle-skip-btn" id="btn-activity-skip" type="button" hidden aria-label="跳过这一题">跳过 ${icon('arrow-right', 17)}</button>` : ''}
            ${mode === 'assessment' || mode === 'vocab' ? `<button class="gentle-skip-btn" id="btn-pass-question" type="button">还不熟悉 ${icon('arrow-right', 16)}</button>` : ''}
          </div>
        </aside>

        <section class="activity-stage" id="activity-stage">
          <div class="question-hero-bar" id="question-hero-bar">
            <button class="question-en-btn" id="btn-question-en" type="button" title="点一下重听英文题目">
              <span class="q-en-text" id="q-en-text" lang="en-US"></span>
            </button>
            <button class="zh-trans-btn" id="btn-zh-trans" type="button" title="听中文意思" aria-expanded="false" aria-controls="zh-bubble-line">
              ${icon('translate', 17)}
              <span>中文</span>
            </button>
            <div class="zh-bubble-line" id="zh-bubble-line" lang="zh-CN" tabindex="0" role="status" hidden></div>
          </div>
          <div class="activity-canvas" id="activity-canvas"></div>
        </section>
      </main>
    </div>
  `;

  // Count a burst on the same wrong answer once. A different choice is
  // immediately available, including the next step in a multi-part game.
  let lastMissButton;
  let lastMissAt = 0;
  let missesBeforeTap = 0;
  const canvas = byId('activity-canvas');
  canvas.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button && button === lastMissButton && performance.now() - lastMissAt < 350) {
      event.stopPropagation();
      return;
    }
    lastMissButton = null;
    missesBeforeTap = qWrongAttempts;
  }, true);
  canvas.addEventListener('click', (event) => {
    if (qWrongAttempts <= missesBeforeTap) return;
    lastMissButton = event.target.closest('button');
    lastMissAt = performance.now();
    if (qWrongAttempts >= 2 && byId('btn-activity-skip')) byId('btn-activity-skip').hidden = false;
  });

  document.getElementById('btn-exit-play')?.addEventListener('click', () => {
    if (mode !== 'practice') {
      if (activeSession.isTimeUp()) { finishSession(); return; }
      const categoryId = activeSession.categoryId;
      renderHome();
      if (categoryId) openPlaza(categoryId);
      else openParentPanel();
      return;
    }
    if (activeSession && activeSession.completedCount > 0) {
      finishSession();
    } else {
      renderHome();
    }
  });

  byId('btn-preview-exit')?.addEventListener('click', () => exitPreview('btn-start-preview'));
  byId('btn-preview-change')?.addEventListener('click', () => exitPreview('preview-stage-select'));
  byId('btn-preview-next')?.addEventListener('click', () => {
    unlockAudio();
    nextPreview();
  });

  document.getElementById('btn-speed-toggle')?.addEventListener('click', () => {
    if (!qLocked) byId('speed-label').textContent = cycleSpeechRate().label;
  });

  const replay = () => {
    if (qLocked || qStepBusy) return;
    unlockAudio();
    speakCurrentPrompt();
  };
  for (const id of ['btn-repeat-audio', 'rail-milo', 'btn-question-en']) byId(id).addEventListener('click', replay);
  byId('btn-audio-retry').addEventListener('click', () => {
    if (qLocked || qStepBusy) return;
    unlockAudio();
    qAudioRetry?.();
  });

  const toggleZh = () => {
    if (!displayedActivity) return;
    if (displayedActivity.promptLang === 'zh-CN') {
      if (qLocked || qStepBusy) return;
      unlockAudio();
      speakCurrentPrompt();
      return;
    }
    const bubble = byId('zh-bubble-line');
    const button = byId('btn-zh-trans');
    if (bubble.hidden && (qLocked || qStepBusy)) return;
    bubble.hidden = !bubble.hidden;
    button.setAttribute('aria-expanded', String(!bubble.hidden));
    if (bubble.hidden) {
      if (qVoiceOwner === 'zh') {
        qAudioSerial += 1;
        stopVoice();
        hideAudioRetry();
      }
      return;
    }
    unlockAudio();
    const { clipKey, text } = getPromptZhInfo(displayedActivity);
    bubble.textContent = text || '';
    if (mode !== 'preview' && (displayedActivity.type !== 'en_to_zh' || mode === 'assessment' || mode === 'vocab')) {
      qZhAssisted = qCheckpointZhAssisted = true;
    }
    playQuestionVoice([promptStep(clipKey, text, { lang: 'zh-CN' })], { owner: 'zh' });
  };
  byId('btn-zh-trans').addEventListener('click', toggleZh);
  byId('question-hero-bar').addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || byId('zh-bubble-line').hidden) return;
    event.stopPropagation();
    toggleZh();
    byId('btn-zh-trans').focus();
  });
  byId('btn-activity-skip')?.addEventListener('click', () => {
    if (qLocked || qStepBusy || !activeSession) return;
    activeSession.skipCurrent(state, { wrongAttempts: qWrongAttempts, zhAssisted: qZhAssisted });
    activeSession.advanceCurrent();
    if (activeSession.isTimeUp()) finishSession();
    else renderCurrentActivity();
  });
  byId('btn-pass-question')?.addEventListener('click', () => {
    if (qLocked || qStepBusy) return;
    qLocked = true;
    activeSession.completeCurrent(state, { wrongAttempts: Math.max(1, qWrongAttempts), zhAssisted: qZhAssisted, skipped: true });
    if (activeSession.isTimeUp()) finishSession();
    else { activeSession.advanceCurrent(); renderCurrentActivity(); }
  });

  renderCurrentActivity(firstActivity);
}

function updateTopbarProgress() {
  if (!activeSession || view !== 'play') return;
  if (activeSession.count) byId('star-num').textContent = (activeSession.cursor + 1) + ' / ' + activeSession.count;
  const fill = document.getElementById('rainbow-fill');
  const pct = Math.round(activeSession.getProgressRatio() * 100);
  if (fill) fill.style.width = `${pct}%`;
}

function setMiloMood(mood) {
  const el = document.getElementById('rail-milo');
  if (!el) return;
  el.innerHTML = renderMilo(mood);
}

function scheduleGentleNudge(epoch, audioSerial) {
  clearNudge();
  if (mode === 'preview' || isSpeakingPractice(displayedActivity)) return;
  qNudgeTimeout = setTimeout(() => {
    if (!isCurrent(epoch) || audioSerial !== qAudioSerial || qLocked || activeMicController) return;
    byId('btn-repeat-audio')?.classList.add('pulse');
  }, 8500);
}

function hideAudioRetry() {
  qAudioRetry = null;
  const retry = byId('btn-audio-retry');
  if (retry) retry.hidden = true;
  byId('rail-milo')?.classList.remove('audio-blocked');
}

const promptStep = (key, fallback, opts = {}) => ({ key, fallback, ...opts });
const prefixStep = (source, prefix) => promptStep(source[`${prefix}Clip`], source[`${prefix}Text`], {
  lang: source[`${prefix}Lang`],
  requireMatchingText: Boolean(source[`${prefix}Clip`]?.startsWith('tb__')),
});
const wordStepFor = (item, text = item.speakShort || item.word) => promptStep(`${item.id}__word`, text);
const speakTargetFor = (item) => item.speakShort || item.word;
const dialogueTopic = (item) => item.zh?.includes(' · ') ? item.zh.split(' · ', 1)[0] : item.unit || '情景对话';

async function playQuestionVoice(steps, { owner = 'en', nudge = false, feedback = false, offerRetry = false, onPlayed } = {}) {
  const epoch = questionEpoch;
  if (!isCurrent(epoch) || (qLocked && !feedback)) return false;
  const audioSerial = ++qAudioSerial;
  qVoiceOwner = owner;
  clearNudge();
  if (!feedback) stopMic();
  hideAudioRetry();
  byId('btn-repeat-audio')?.classList.remove('pulse');
  const retry = () => {
    if (!isCurrent(epoch) || audioSerial !== qAudioSerial || qLocked) return;
    qAudioRetry = () => playQuestionVoice(steps, { owner, nudge, feedback, offerRetry, onPlayed });
    byId('btn-audio-retry').hidden = false;
    byId('rail-milo').classList.add('audio-blocked');
    if (byId('btn-activity-skip') && (displayedActivity?.isTextbook || displayedActivity?.turnStyle === 'audio_first')) byId('btn-activity-skip').hidden = false;
  };
  const ok = await playSequence(steps, { feedback, onAutoplayBlocked: retry });
  if (!isCurrent(epoch) || audioSerial !== qAudioSerial) return false;
  if (!ok && offerRetry) retry();
  if (ok) onPlayed?.();
  if (nudge && ok && !qLocked) scheduleGentleNudge(epoch, audioSerial);
  return ok;
}

function discoverSteps(item) {
  if (item.kind === 'dialogue') return [
    promptStep(`${item.id}__dlg_q`, item.miloSays),
    { pauseMs: 180 },
    promptStep(`${item.id}__dlg_a`, item.bestReply),
  ];
  return [promptStep(`${item.id}__intro`, item.introText || item.word)];
}

function speakCurrentPrompt() {
  const act = displayedActivity;
  if (!act || qLocked || qStepBusy) return;
  if (document.hidden) { resumePrompt = true; return; }
  const prompt = currentPrompt(act);
  const question = prefixStep(prompt, 'prompt');
  if (act.isReplyChoice || isBridgeChoice(act) || act.type === 'say_en'
    || act.type === 'spot_contrast' || (act.type === 'build_sentence' && act.item.buildPrompt)) {
    question.requireMatchingText = true;
  }
  let steps = [question];
  if (act.type === 'discover') steps = act.item.kind === 'story' ? [question] : discoverSteps(act.item);
  if (act.type === 'build_sentence') steps = [question, promptStep(act.answerClip, act.answerText)];
  if (act.type === 'speak') steps = [wordStepFor(act.item, speakTargetFor(act.item))];
  if (act.type === 'story') {
    steps = [promptStep(act.storyClip, act.storyText), { pauseMs: 320 }, question];
  }
  if (act.type === 'phonics_blend' && act.mode === 'blend') {
    const heard = act.slots.map((slot) => act.tiles.find((tile) => tile.grapheme === slot))
      .filter(Boolean).flatMap((tile) => [{ pauseMs: 180 }, promptStep(tile.soundClip)]);
    steps = [question, wordStepFor(act.item, act.wordText), ...heard];
  }
  return playQuestionVoice(steps, { nudge: true, offerRetry: act.isTextbook });
}

function renderCurrentActivity(act = activeSession?.currentActivity()) {
  if (!act) {
    if (activeSession) finishSession();
    return;
  }
  disposeQuestion();
  displayedActivity = act;
  qLocked = false;
  qWrongAttempts = 0;
  qZhAssisted = false;
  qCheckpointZhAssisted = false;
  qTurnIndex = 0;
  qStepBusy = false;

  const stageEl = byId('activity-canvas');
  stageEl.scrollTop = 0;
  byId('activity-stage').dataset.activity = act.type;
  document.querySelector('.play-layout').classList.toggle('has-textbook',
    Boolean(act.isTextbook || act.type === 'spot_contrast' || act.isReplyChoice || isBridgeChoice(act)));
  byId('mode-badge').textContent = act.badge || ACTIVITY_NAMES[act.type];
  const label = act.phase === 'review' ? '温故知新' : episodeTitle(act.episode);
  byId('episode-badge').textContent = label;
  byId('episode-badge').hidden = !label || mode === 'preview';
  if (byId('btn-activity-skip')) byId('btn-activity-skip').hidden = true;
  hideAudioRetry();
  byId('q-en-text').textContent = act.type === 'discover' && act.item.kind === 'dialogue'
    ? act.item.miloSays : act.promptText || act.item.word;
  const promptInChinese = act.promptLang === 'zh-CN';
  byId('q-en-text').lang = promptInChinese ? 'zh-CN' : 'en-US';
  byId('btn-question-en').title = promptInChinese ? '点一下重听中文题目' : '点一下重听英文题目';
  if (act.type === 'dialogue') {
    const tag = document.createElement('span');
    tag.className = 'dialogue-context';
    tag.lang = 'zh-CN';
    tag.textContent = `Milo · ${dialogueTopic(act.item)}`;
    byId('q-en-text').prepend(tag);
  }
  byId('zh-bubble-line').hidden = true;
  byId('zh-bubble-line').textContent = '';
  const zhButton = byId('btn-zh-trans');
  zhButton.title = promptInChinese ? '重听中文题目' : act.type === 'en_to_zh' ? '听中文玩法' : '听中文意思';
  if (promptInChinese) {
    zhButton.removeAttribute('aria-expanded');
    zhButton.removeAttribute('aria-controls');
    zhButton.setAttribute('aria-label', zhButton.title);
  } else {
    zhButton.setAttribute('aria-expanded', 'false');
    zhButton.setAttribute('aria-controls', 'zh-bubble-line');
    zhButton.removeAttribute('aria-label');
  }
  if (mode === 'preview') {
    const detail = [episodeTitle(act.episode), ACTIVITY_NAMES[act.type]].filter(Boolean).join(' · ');
    const title = `家长预览 · 第 ${previewSelection.stageId} 阶 (${previewSelection.itemIdx + 1}/${previewRun.items.length})`;
    byId('preview-position-label').textContent = act.isTextbook ? `${title} · ${detail}` : title;
    byId('preview-position-label').title = byId('preview-position-label').textContent;
    byId('preview-status').replaceChildren();
  }
  setMiloMood(isSpeakingPractice(act) ? 'listen' : act.type === 'yesno' ? 'think' : 'happy');
  updateTopbarProgress();

  const renderTextbook = {
    pair_match: renderPairMatchStage, follow_steps: renderFollowStepsStage,
    spot_contrast: renderSpotContrastStage, category_pick: renderCategoryPickStage,
    phonics_blend: renderPhonicsBlendStage, roleplay_dialogue: renderRoleplayDialogueStage,
    reply_choice: renderSpokenReplyStage,
    zh_to_en: renderSpokenReplyStage, en_to_zh: renderSpokenReplyStage,
  }[act.type];
  if (renderTextbook) {
    renderTextbook(stageEl, act);
  } else if (act.type === 'discover') {
    renderDiscoverStage(stageEl, act);
  } else if (act.type === 'listen' || act.type === 'qa') {
    renderChoiceStage(stageEl, act);
  } else if (act.type === 'scene') {
    renderSceneStage(stageEl, act);
  } else if (act.type === 'letter') {
    renderLetterStage(stageEl, act);
  } else if (act.type === 'yesno') {
    renderYesNoStage(stageEl, act);
  } else if (act.type === 'build_sentence') {
    renderBuildSentenceStage(stageEl, act);
  } else if (act.type === 'dialogue') {
    renderDialogueStage(stageEl, act);
  } else if (act.type === 'story') {
    renderStoryStage(stageEl, act);
  } else if (isSpeakingPractice(act)) {
    renderSpeakStage(stageEl, act);
  }

  speakCurrentPrompt();
  const next = mode === 'preview'
    ? buildPreviewActivity(previewSelection.stageId, previewSelection.type,
      (previewSelection.itemIdx + 1) % previewRun.items.length, previewRun.opts)
    : activeSession?.upcomingActivities(1)[0];
  void preloadClips([
    ...activityClipKeys(act), ...activityClipKeys(next),
    'sys_yes', 'sys_no_silly', ...PRAISE_KEYS,
  ]);
}

function activityClipKeys(act) {
  if (!act) return [];
  const keys = new Set([`${act.item.id}__word`]);
  if (act.shownItem) keys.add(`${act.shownItem.id}__word`);
  const collect = (value) => {
    for (const [key, child] of Object.entries(value)) {
      if (key === 'item' || key === 'episode' || key === 'shownItem') continue;
      if ((key.endsWith('Clip') || key === 'key' || key === 'clipKey') && typeof child === 'string' && child) keys.add(child);
      if (child && typeof child === 'object') collect(child);
    }
  };
  collect(act);
  const zh = act.type === 'roleplay_dialogue' ? null : getPromptZhInfo(act);
  if (zh?.clipKey) keys.add(zh.clipKey);
  return [...keys];
}

function highlightedAnchor(item) {
  const word = item.anchorWord || item.speakShort || item.word;
  const start = item.graphemeStart;
  const length = item.graphemeLength;
  if (!Number.isInteger(start) || !Number.isInteger(length) || start < 0 ||
      length < 1 || start + length > word.length) return escapeText(word);
  return `${escapeText(word.slice(0, start))}<mark class="phonics-hl">${escapeText(word.slice(start, start + length))}</mark>${escapeText(word.slice(start + length))}`;
}

function cardCaption(act, item, { grapheme = false, hidden = false } = {}) {
  const show = !hidden && mode !== 'vocab' && (state.showCardWords || act.item.stage > 6 || act.item.kind === 'qa');
  const word = item.kind === 'qa' ? item.qaAnswer || item.word : item.anchorWord || item.word;
  const text = grapheme && item.id === act.item.id && show ? highlightedAnchor(item) : escapeText(word);
  return `<span class="tiny-word${show ? '' : ' hidden-word'}" lang="en-US">${text}</span>`;
}

function choiceCard(act, item, grapheme = false) {
  const label = item.anchorWord || (item.kind === 'qa' ? item.qaAnswer : '') || item.word;
  return `<button class="choice-card" data-opt-id="${item.id}" type="button" aria-label="${escapeText(label)}">
    <span class="art-box">${renderArt(item.art, label)}</span>
    ${cardCaption(act, item, { grapheme })}
  </button>`;
}

function bindPictureChoices(stageEl, act, buttonSelector) {
  stageEl.querySelectorAll(buttonSelector).forEach((button) => {
    button.addEventListener('click', () => {
      if (qLocked) return;
      unlockAudio();
      const item = act.options.find((opt) => opt.id === button.dataset.optId);
      if (!item) return;
      if (item.id !== act.item.id) {
        handleGentleMiss(button, act, stageEl);
        return;
      }
      button.classList.remove('gentle-hint');
      button.classList.add('correct-win', 'revealed');
      const caption = button.querySelector('.tiny-word');
      if (act.type === 'letter' && caption) caption.innerHTML = highlightedAnchor(item);
      const answer = act.type === 'qa'
        ? promptStep(act.answerClip, act.answerText || item.word)
        : wordStepFor(item, item.anchorWord || item.speakShort || item.word);
      if (act.type === 'scene') deliverSceneItem(button, stageEl, item);
      handleActivityWin(act, { wordStep: answer });
    });
  });
}

function renderDiscoverStage(stageEl, act) {
  const item = act.item;
  if (item.kind === 'dialogue') {
    stageEl.innerHTML = `
      <div class="discover-wrap" data-variant="dialogue">
        <div class="discover-conversation">
          <button type="button" class="discover-turn" data-turn="q" lang="en-US"><strong>Milo</strong><span>${escapeText(item.miloSays)}</span>${icon('speaker')}</button>
          <button type="button" class="discover-turn" data-turn="a" lang="en-US"><strong>You</strong><span>${escapeText(item.bestReply)}</span>${icon('speaker')}</button>
        </div>
        <button class="gentle-skip-btn" id="btn-discover-pop" type="button">继续 ${icon('arrow-right')}</button>
      </div>`;
    stageEl.querySelectorAll('[data-turn]').forEach((button) => {
      button.addEventListener('click', () => {
        const isQuestion = button.dataset.turn === 'q';
        playQuestionVoice([promptStep(`${item.id}__dlg_${button.dataset.turn}`, isQuestion ? item.miloSays : item.bestReply)]);
      });
    });
    byId('btn-discover-pop').addEventListener('click', () => handleActivityWin(act));
    return;
  }
  const isLetter = item.kind === 'letter';
  const modelText = isLetter ? highlightedAnchor(item) : escapeText(item.word);
  stageEl.innerHTML = `
    <div class="discover-wrap" data-variant="${escapeText(item.kind)}">
      ${isLetter ? `<button type="button" class="letter-block discovery-letter" id="btn-discover-letter" aria-label="Hear the letter ${escapeText(item.letter)}">
        <span lang="en-US">${escapeText(item.letter + item.letter.toLowerCase())}</span>${icon('speaker', 16)}
      </button>` : ''}
      <button class="discover-card-btn" id="btn-discover-pop" type="button">
        <span class="discover-art">${renderArt(item.art, item.word)}</span>
        <span class="discover-word" lang="en-US">${modelText}</span>
      </button>
      <div class="discover-tap-hint">点图听一听</div>
    </div>
  `;
  byId('btn-discover-letter')?.addEventListener('click', () => {
    unlockAudio();
    playQuestionVoice(discoverSteps(item));
  });
  byId('btn-discover-pop').addEventListener('click', () => {
    if (qLocked) return;
    unlockAudio();
    byId('btn-discover-pop').classList.add('correct-win');
    handleActivityWin(act, {
      wordStep: wordStepFor(item, isLetter ? item.anchorWord || speakTargetFor(item)
        : item.kind === 'sentence' ? item.word : speakTargetFor(item)),
    });
  });
}

// 2. 听力辨图 & 趣味问答（2选1 -> 3选1 -> 4选1）
function renderChoiceStage(stageEl, act) {
  if (act.type === 'qa' && (act.isSentenceChoice || act.item.kind === 'sentence')) {
    const choices = act.options.map((opt) => ({
      id: opt.id, text: opt.qaAnswer || opt.word, correct: opt.id === act.item.id,
      key: `${opt.id}__${opt.qaAnswer ? 'qa_a' : 'word'}`,
    }));
    stageEl.innerHTML = `<div class="adv-stage sentence-choice-stage">
      <div class="reply-list sentence-replies">${renderReplyOptions(choices)}</div>
    </div>`;
    bindReplyChoices(stageEl, act, choices);
    return;
  }
  stageEl.innerHTML = `
    <div class="choice-grid cols-${act.options.length}">
      ${act.options.map((opt) => choiceCard(act, opt)).join('')}
    </div>
  `;
  bindPictureChoices(stageEl, act, '.choice-card');
}

// 3. 生活场景练习 · 帮小熊忙
function renderSceneStage(stageEl, act) {
  const sceneMeta = SCENES[act.sceneId] || SCENES.park;
  stageEl.innerHTML = `
    <div class="scene-stage">
      ${renderSceneBackdrop(act.sceneId)}
      <div class="scene-header">
        <div class="scene-banner">${escapeText(sceneMeta.title)}</div>
        <div class="scene-anchor" aria-label="米洛的托盘">
          <div class="scene-milo" aria-hidden="true">${renderMilo('happy')}</div>
          <div class="scene-tray" aria-hidden="true"></div>
        </div>
      </div>
      <div class="scene-items-row">
        ${act.options
          .map(
            (opt) => `
          <button class="scene-item-btn" data-opt-id="${opt.id}" type="button" aria-label="${escapeText(opt.word)}">
            <span class="scene-item-art">${renderArt(opt.art, opt.word)}</span>
            ${cardCaption(act, opt, { hidden: !state.showCardWords })}
          </button>`
          )
          .join('')}
      </div>
    </div>
  `;

  bindPictureChoices(stageEl, act, '.scene-item-btn');
}

function deliverSceneItem(button, stageEl, item) {
  const tray = stageEl.querySelector('.scene-tray');
  const source = button.querySelector('.scene-item-art').getBoundingClientRect();
  const destination = tray.getBoundingClientRect();
  tray.style.setProperty('--delivery-x', `${source.x + source.width / 2 - destination.x - destination.width / 2}px`);
  tray.style.setProperty('--delivery-y', `${source.y + source.height / 2 - destination.y - destination.height / 2}px`);
  tray.innerHTML = `${renderArt(item.art, item.word)}${icon('check', 15, 'tb-check')}`;
  tray.classList.add('scene-deliver-win');
}

// Textbook games keep a fixed board; only selections, slots and feedback change.
const tbStatus = '<span class="tb-sr tb-status" role="status"></span>';
const tbCheck = () => `<span class="tb-check" aria-hidden="true">${icon('check', 16)}</span>`;
const tbArt = (art, label) => `<span class="tb-art" aria-hidden="true">${renderArt(art, label)}</span>`;
const canTapTextbook = (act) => displayedActivity === act && !qLocked && !qStepBusy;
const optionLabel = (option) => option.label || option.word || option.labelText || '';

function announceTextbook(stageEl, text) {
  const el = stageEl.querySelector('.tb-status');
  if (el) el.textContent = text;
}

function tbMiss(stageEl, button, act, { hint, correctButton, checkpointMisses = qWrongAttempts + 1 } = {}) {
  qWrongAttempts += 1;
  button.classList.remove('tb-wobble');
  void button.offsetWidth;
  button.classList.add('tb-wobble');
  SFX.gentleBoop();
  announceTextbook(stageEl, '再试试看');
  if (checkpointMisses >= 2 && correctButton) correctButton.classList.add('gentle-hint');
  if (hint?.key || hint?.fallback) playQuestionVoice([hint], { offerRetry: act.isTextbook });
  else speakCurrentPrompt();
}

function bindTextbook(stageEl, selector, act, handler) {
  stageEl.querySelectorAll(selector).forEach((button, index) => {
    button.addEventListener('click', () => {
      if (!canTapTextbook(act) || button.getAttribute('aria-disabled') === 'true') return;
      unlockAudio();
      handler(button, index);
    });
  });
}

function tbCard(option, { caption = state.showCardWords } = {}) {
  const label = optionLabel(option);
  return `<button type="button" class="tb-card tb-option" data-opt-id="${escapeText(option.id)}" aria-label="${escapeText(label)}">
    ${tbArt(option.art, label)}<span class="tb-caption${caption ? '' : ' tb-caption-hidden'}" lang="en-US">${escapeText(label)}</span>${tbCheck()}
  </button>`;
}

function tbFill(slot, content) {
  slot.classList.add('is-filled');
  slot.classList.remove('is-active');
  slot.removeAttribute('aria-current');
  slot.insertAdjacentHTML('beforeend', `${content}${tbCheck()}`);
}

function tbLock(button) {
  button.classList.remove('tb-selected', 'gentle-hint', 'tb-wobble');
  button.classList.add('tb-matched');
  if (button.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', 'true');
  button.setAttribute('aria-disabled', 'true');
  button.tabIndex = -1;
}

function focusNextTextbook(stageEl, selector, button) {
  if (document.activeElement === button) stageEl.querySelector(`${selector}:not([aria-disabled="true"])`)?.focus();
}

function finishTextbook(act, { prefix = 'answer', audioSteps = [], evidenceByItem } = {}) {
  const answer = prefixStep(act, prefix);
  return handleActivityWin(act, {
    audioSteps,
    wordStep: answer.key || answer.fallback ? answer : null,
    evidenceByItem,
  });
}

function renderPairMatchStage(stageEl, act) {
  let left = null;
  let right = null;
  const matches = new Set();
  const leftButtons = new Map();
  const rightButtons = new Map();
  const evidenceByItem = {};
  const misses = new Map();
  stageEl.innerHTML = `<div class="pair-stage tb-board">
    <div class="pair-column" role="group" aria-label="听英文">${act.pairs.map((pair, index) =>
      `<button class="tb-card pair-pill" type="button" data-pair-left="${escapeText(pair.id)}" aria-pressed="false">
        ${icon('speaker', 19)} <span ${act.mode === 'audio_picture' ? '' : 'lang="en-US"'}>${escapeText(
          act.mode === 'audio_picture' ? `听声音 ${index + 1}` : pair.leftText)}</span>${tbCheck()}
      </button>`).join('')}</div>
    <div class="pair-column" role="group" aria-label="找朋友">${act.rightPairs.map((pair) =>
      `<button class="tb-card pair-tile" type="button" data-pair-right="${escapeText(pair.id)}" aria-label="${escapeText(pair.rightLabel || pair.rightText)}" aria-pressed="false">
        ${pair.rightArt ? tbArt(pair.rightArt, pair.rightLabel) : `<span lang="en-US">${escapeText(pair.rightText || pair.rightLabel)}</span>`}${tbCheck()}
      </button>`).join('')}</div>
    ${tbStatus}</div>`;
  stageEl.querySelectorAll('[data-pair-left]').forEach((button) => leftButtons.set(button.dataset.pairLeft, button));
  stageEl.querySelectorAll('[data-pair-right]').forEach((button) => rightButtons.set(button.dataset.pairRight, button));
  const select = (buttons, id) => {
    for (const [key, button] of buttons) {
      if (matches.has(key)) continue;
      button.classList.toggle('tb-selected', key === id);
      button.setAttribute('aria-pressed', String(key === id));
    }
  };
  const compare = (trigger, heardStep) => {
    if (!left || !right) return;
    const pair = act.pairs.find(({ id }) => id === left);
    const chosen = rightButtons.get(right);
    if (left !== right) {
      const current = (misses.get(left) || 0) + 1;
      misses.set(left, current);
      right = null;
      select(rightButtons, right);
      tbMiss(stageEl, chosen, act, { hint: prefixStep(pair, 'left'), checkpointMisses: current });
      return;
    }
    if (pair.itemId) evidenceByItem[pair.itemId] = {
      wrongAttempts: misses.get(left) || 0,
      zhAssisted: qCheckpointZhAssisted,
      modeled: matches.size === act.pairs.length - 1,
    };
    matches.add(left);
    qCheckpointZhAssisted = !byId('zh-bubble-line').hidden;
    tbLock(leftButtons.get(left));
    tbLock(chosen);
    left = right = null;
    SFX.pop();
    announceTextbook(stageEl, `找到 ${matches.size} / ${act.pairs.length} 对`);
    if (matches.size === act.pairs.length) {
      finishTextbook(act, { prefix: 'resolve', audioSteps: heardStep ? [heardStep] : [], evidenceByItem });
    } else {
      if (heardStep) playQuestionVoice([heardStep], { offerRetry: true });
      focusNextTextbook(stageEl, '.pair-pill', trigger);
    }
  };
  bindTextbook(stageEl, '[data-pair-left]', act, (button) => {
    left = button.dataset.pairLeft;
    select(leftButtons, left);
    const step = prefixStep(act.pairs.find(({ id }) => id === left), 'left');
    if (right) compare(button, step);
    else playQuestionVoice([step], { offerRetry: true });
  });
  bindTextbook(stageEl, '[data-pair-right]', act, (button) => {
    right = button.dataset.pairRight;
    select(rightButtons, right);
    const pair = act.rightPairs.find(({ id }) => id === right);
    const step = pair.rightClip ? prefixStep(pair, 'right') : null;
    if (left) compare(button, step);
    else if (step) playQuestionVoice([step], { offerRetry: true });
  });
}

function renderFollowStepsStage(stageEl, act) {
  let stepIndex = 0;
  let checkpointMisses = 0;
  const evidenceByItem = {};
  stageEl.innerHTML = `<div class="follow-stage tb-board">
    <div class="follow-strip">
      ${act.boardArt ? `<div class="follow-board">${tbArt(act.boardArt, '')}</div>` : ''}
      ${act.steps.map((_, index) =>
        `<div class="tb-slot${index === 0 ? ' is-active' : ''}" ${index === 0 ? 'aria-current="step"' : ''}>
          <span class="tb-number">${index + 1}</span></div>`).join('')}
    </div>
    <div class="tb-options" style="--options:${act.targets.length}">${act.targets.map((target) => tbCard(target)).join('')}</div>
    ${tbStatus}</div>`;
  const slots = [...stageEl.querySelectorAll('.tb-slot')];
  bindTextbook(stageEl, '.tb-option', act, (button, index) => {
    const target = act.targets[index];
    const step = act.steps[stepIndex];
    if (target.id !== step.targetId) {
      checkpointMisses += 1;
      tbMiss(stageEl, button, act, {
        checkpointMisses,
        hint: checkpointMisses >= 2 ? prefixStep(step, 'recap') : prefixStep(act, 'hint'),
      });
      return;
    }
    tbFill(slots[stepIndex], tbArt(target.art, target.label));
    if (act.trackItemIds.length === act.steps.length) {
      evidenceByItem[act.trackItemIds[stepIndex]] = { wrongAttempts: checkpointMisses, zhAssisted: qCheckpointZhAssisted };
    }
    stepIndex += 1;
    checkpointMisses = 0;
    qCheckpointZhAssisted = !byId('zh-bubble-line').hidden;
    SFX.pop();
    announceTextbook(stageEl, `完成第 ${stepIndex} 步`);
    if (stepIndex === slots.length) finishTextbook(act, { prefix: 'resolve', evidenceByItem });
    else {
      playQuestionVoice([prefixStep(step, 'recap')]);
      slots[stepIndex].classList.add('is-active');
      slots[stepIndex].setAttribute('aria-current', 'step');
      if (!act.steps.slice(stepIndex).some((next) => next.targetId === target.id)) tbLock(button);
      focusNextTextbook(stageEl, '.tb-option', button);
    }
  });
}

function renderSpotContrastStage(stageEl, act) {
  stageEl.innerHTML = `<div class="contrast-stage tb-board">
    <div class="tb-options" style="--options:${act.options.length}">${act.options.map((option) => tbCard(option)).join('')}</div>
    ${tbStatus}</div>`;
  const correctIndex = act.options.findIndex((option) => option.correct);
  bindTextbook(stageEl, '.tb-option', act, (button, index) => {
    if (!act.options[index].correct) {
      tbMiss(stageEl, button, act, {
        hint: prefixStep(act, 'hint'), correctButton: stageEl.querySelectorAll('.tb-option')[correctIndex],
      });
      return;
    }
    stageEl.querySelectorAll('.tb-caption').forEach((caption) => caption.classList.remove('tb-caption-hidden'));
    tbLock(button);
    announceTextbook(stageEl, `找到啦：${optionLabel(act.options[index])}`);
    finishTextbook(act);
  });
}

function renderCategoryPickStage(stageEl, act) {
  let collected = 0;
  const total = act.mode === 'odd_one_out' ? 1 : 2;
  stageEl.innerHTML = `<div class="category-stage tb-board">
    <div class="category-bin">
      ${tbArt(act.destinationArt || 'board_picnic_basket', '')}
      <div class="category-slots">${Array.from({ length: total }, () => '<div class="tb-slot"></div>').join('')}</div>
      <div class="tb-count" role="status">0 / ${total}</div>
    </div>
    <div class="tb-options" style="--options:${act.options.length}">${act.options.map((option) => tbCard(option)).join('')}</div>
    ${tbStatus}</div>`;
  const slots = [...stageEl.querySelectorAll('.tb-slot')];
  bindTextbook(stageEl, '.tb-option', act, (button, index) => {
    const option = act.options[index];
    if (!option.correct) {
      tbMiss(stageEl, button, act, { hint: prefixStep(act, 'hint') });
      return;
    }
    tbFill(slots[collected], tbArt(option.art, optionLabel(option)));
    collected += 1;
    tbLock(button);
    stageEl.querySelector('.tb-count').textContent = `${collected} / ${total}`;
    SFX.pop();
    if (collected === total) finishTextbook(act);
    else focusNextTextbook(stageEl, '.tb-option', button);
  });
}

function renderPhonicsBlendStage(stageEl, act) {
  if (act.mode === 'blend') {
    renderPhonicsWord(stageEl, act);
    return;
  }
  let collected = 0;
  const total = act.options.filter((option) => option.correct).length;
  const letter = String(act.letter || '');
  stageEl.innerHTML = `<div class="phonics-stage phonics-hunt tb-board">
    <div class="phonics-focus">
      <button class="tb-card sound-letter" type="button" aria-label="重听声音">
        <span lang="en-US">${escapeText(letter.toUpperCase())} <small>${escapeText(letter.toLowerCase())}</small></span>${icon('speaker', 19)}
      </button>
      <span class="tb-count" role="status">0 / ${total}</span>
    </div>
    <div class="tb-options" style="--options:${act.options.length}">${act.options.map((option, index) =>
      `<div class="sound-option">${tbCard(option, { caption: false })}
        ${option.labelClip ? `<button type="button" class="reply-replay tb-listen" data-word-preview="${index}" aria-label="Listen: ${escapeText(optionLabel(option))}">${icon('speaker', 19)}</button>` : ''}
      </div>`).join('')}</div>${tbStatus}</div>`;
  bindTextbook(stageEl, '.sound-letter', act, () => speakCurrentPrompt());
  bindTextbook(stageEl, '[data-word-preview]', act, (button) => {
    playQuestionVoice([prefixStep(act.options[Number(button.dataset.wordPreview)], 'label')], { offerRetry: true });
  });
  bindTextbook(stageEl, '.tb-option', act, (button, index) => {
    if (!act.options[index].correct) {
      tbMiss(stageEl, button, act);
      return;
    }
    tbLock(button);
    SFX.pop();
    collected += 1;
    stageEl.querySelector('.tb-count').textContent = `${collected} / ${total}`;
    if (collected === total) {
      stageEl.querySelectorAll('.tb-caption').forEach((caption, i) => {
        const label = optionLabel(act.options[i]);
        const focus = letter.toLowerCase();
        const start = focus === 'x' ? label.toLowerCase().lastIndexOf(focus) : 0;
        if (act.options[i].correct && focus && start >= 0 && label.toLowerCase().slice(start).startsWith(focus)) {
          caption.innerHTML = `${escapeText(label.slice(0, start))}<mark class="phonics-hl">${escapeText(
            label.slice(start, start + focus.length))}</mark>${escapeText(label.slice(start + focus.length))}`;
        }
        caption.classList.remove('tb-caption-hidden');
      });
      finishTextbook(act);
    } else focusNextTextbook(stageEl, '.tb-option', button);
  });
}

function renderPhonicsWord(stageEl, act) {
  let slotIndex = 0;
  stageEl.innerHTML = `<div class="phonics-stage phonics-blend tb-board">
    <div class="blend-workbench">
      <div class="blend-slots" aria-label="拼读顺序">
        ${act.slots.map((_, index) => `<div class="tb-slot${index === 0 ? ' is-active' : ''}" ${index === 0 ? 'aria-current="step"' : ''}><span class="blend-placeholder">–</span></div>`).join('')}
      </div>
      <div class="blend-tiles">${act.tiles.map((tile) =>
        `<button type="button" class="tb-card blend-tile" data-tile="${escapeText(tile.id)}" lang="en-US">${escapeText(tile.grapheme)}</button>`).join('')}</div>
    </div>
    <div class="blend-reveal" aria-label="神秘单词">${icon('lock', 30)}</div>${tbStatus}</div>`;
  const slots = [...stageEl.querySelectorAll('.tb-slot')];
  bindTextbook(stageEl, '.blend-tile', act, (button, index) => {
    const tile = act.tiles[index];
    if (tile.grapheme !== act.slots[slotIndex]) {
      tbMiss(stageEl, button, act);
      return;
    }
    tbFill(slots[slotIndex], `<span lang="en-US">${escapeText(tile.grapheme)}</span>`);
    slotIndex += 1;
    SFX.pop();
    announceTextbook(stageEl, `拼好 ${slotIndex} / ${slots.length} 个声音`);
    // Keep repeated graphemes usable if a later slot needs the same tile.
    if (!act.slots.slice(slotIndex).includes(tile.grapheme)) tbLock(button);
    const sound = promptStep(tile.soundClip);
    if (slotIndex === slots.length) {
      const reveal = stageEl.querySelector('.blend-reveal');
      reveal.classList.add('is-revealed');
      reveal.removeAttribute('aria-label');
      reveal.innerHTML = `${tbArt(act.wordArt, act.wordText)}<strong lang="en-US">${escapeText(act.wordText)}</strong>`;
      finishTextbook(act, { audioSteps: sound.key ? [sound, { pauseMs: 120 }] : [] });
    } else {
      slots[slotIndex].classList.add('is-active');
      slots[slotIndex].setAttribute('aria-current', 'step');
      const epoch = questionEpoch;
      qStepBusy = true;
      playQuestionVoice([sound], { offerRetry: true }).finally(() => {
        if (isCurrent(epoch)) qStepBusy = false;
      });
      focusNextTextbook(stageEl, '.blend-tile', button);
    }
  });
}

function renderSpokenReplies(stageEl, act, replies, { onCorrect, hint, scene = false } = {}) {
  const list = stageEl.querySelector('.reply-list');
  const heard = new Set();
  let pending = null;
  let playbackId = 0;
  let selected = null;
  let misses = 0;
  const audioFirst = act.turnStyle === 'audio_first';
  const bridge = isBridgeChoice(act);
  list.innerHTML = replies.map((reply, index) => `<div class="reply-option">
    <button class="reply-card" data-opt-id="${escapeText(reply.id)}" type="button" ${audioFirst ? 'aria-pressed="false"' : ''}>
      <span class="reply-ico" aria-hidden="true">${audioFirst ? icon('speaker', 15) : String.fromCharCode(65 + index)}</span>
      <span class="reply-txt" lang="${reply.lang === 'zh-CN' ? 'zh-CN' : 'en-US'}">${escapeText(reply.replyText || reply.text)}</span>
      ${audioFirst ? `<span class="reply-send" hidden>${icon('check', 17)} <span>点我回答</span></span>` : ''}
      ${tbCheck()}
    </button>
    <button class="reply-replay tb-listen" type="button" data-reply-preview="${index}" aria-label="${bridge ? '听选项' : 'Listen to choice'} ${index + 1}">
      ${icon('speaker', 20)}
    </button></div>`).join('');
  const cards = [...list.querySelectorAll('.reply-card')];
  const markSelection = () => cards.forEach((card, index) => {
    if (!audioFirst) return;
    const active = selected === index;
    card.classList.toggle('tb-selected', active);
    card.setAttribute('aria-pressed', String(active));
    card.querySelector('.reply-send').hidden = !(active && heard.has(index));
  });
  const hear = (reply, index) => {
    pending = index;
    const id = ++playbackId;
    const step = bridge
      ? promptStep(reply.clipKey, reply.text, { lang: reply.lang, requireMatchingText: true })
      : reply.replyClip ? prefixStep(reply, 'reply') : promptStep(reply.key, reply.text);
    return playQuestionVoice([step], {
      owner: 'reply', offerRetry: true,
      onPlayed() {
        // The entire reply must be audible before its body can commit.
        if (!list.isConnected) return;
        heard.add(index);
        markSelection();
        if (audioFirst && selected === index) announceTextbook(stageEl, '再点一下回答');
      },
    }).finally(() => {
      if (id === playbackId) pending = null;
    });
  };
  bindTextbook(list, '[data-reply-preview]', act, (_, index) => hear(replies[index], index));
  bindTextbook(list, '.reply-card', act, (button, index) => {
    const reply = replies[index];
    if (audioFirst && !heard.has(index)) {
      selected = index;
      markSelection();
      if (pending !== index) hear(reply, index);
      return;
    }
    if (!reply.correct) {
      selected = null;
      markSelection();
      misses += 1;
      tbMiss(stageEl, button, act, { hint: hint?.(), checkpointMisses: misses,
        correctButton: bridge ? cards[replies.findIndex((choice) => choice.correct)] : undefined });
      return;
    }
    tbLock(button);
    button.classList.add('correct-win');
    if (scene) announceTextbook(stageEl, '回答正确');
    onCorrect(reply, misses);
  });
}

function renderSpokenReplyStage(stageEl, act) {
  const bridge = isBridgeChoice(act);
  const label = bridge ? act.badge : '听一听，选一句回答';
  stageEl.innerHTML = `<div class="spoken-reply-stage tb-board${bridge ? ' bridge-choices' : ''}"><div class="reply-list" aria-label="${escapeText(label)}"></div>${tbStatus}</div>`;
  renderSpokenReplies(stageEl, act, act.choices, {
    onCorrect(reply) {
      const answer = bridge
        ? promptStep(act.answerClip, act.answerText, { requireMatchingText: true, lang: 'en-US' })
        : promptStep(reply.key || act.answerClip, reply.text);
      handleActivityWin(act, { wordStep: answer });
    },
  });
}

function renderRoleplayDialogueStage(stageEl, act) {
  const epoch = questionEpoch;
  const evidenceByItem = {};
  function renderTurn(moveFocus = false) {
    const turn = act.turns[qTurnIndex];
    const turnIndex = qTurnIndex;
    byId('q-en-text').textContent = `${turn.speakerName ? `${turn.speakerName}: ` : ''}${turn.promptText || ''}`;
    const bubble = byId('zh-bubble-line');
    if (!bubble.hidden) bubble.textContent = getPromptZhInfo(act).text || '';
    stageEl.innerHTML = `<div class="roleplay-stage tb-board">
      <div class="roleplay-scene">
        ${tbArt(turn.sceneArt, turn.speakerName)}
        <div class="turn-dots" role="status" aria-label="第 ${turnIndex + 1} 轮，共 ${act.turns.length} 轮">
          ${act.turns.map((_, index) => `<span class="turn-dot ${index < turnIndex ? 'is-done' : index === turnIndex ? 'is-now' : ''}" aria-hidden="true">${index < turnIndex ? icon('check', 13) : ''}</span>`).join('')}
        </div>
      </div>
      <div class="reply-list" aria-label="听一听，选一句回答"></div>${tbStatus}
    </div>`;
    renderSpokenReplies(stageEl, act, turn.replies, {
      scene: true,
      hint: () => prefixStep(turn, 'hint'),
      async onCorrect(reply, misses) {
        const response = prefixStep(reply, 'reply');
        if (act.trackItemIds.length === act.turns.length) {
          evidenceByItem[act.trackItemIds[turnIndex]] = { wrongAttempts: misses, zhAssisted: qCheckpointZhAssisted };
        }
        if (turnIndex === act.turns.length - 1) {
          stageEl.querySelectorAll('.turn-dot')[turnIndex]?.classList.replace('is-now', 'is-done');
          const dot = stageEl.querySelectorAll('.turn-dot')[turnIndex];
          if (dot) dot.innerHTML = icon('check', 13);
          stageEl.querySelector('.turn-dots').setAttribute('aria-label', '所有对话都完成啦');
          finishTextbook(act, { prefix: 'outro', audioSteps: [response], evidenceByItem });
          return;
        }
        qStepBusy = true;
        await playQuestionVoice([response], { owner: 'reply', feedback: true });
        await new Promise((resolve) => setTimeout(resolve, 70));
        if (!isCurrent(epoch) || turnIndex !== qTurnIndex) return;
        const advance = () => {
          if (!isCurrent(epoch) || turnIndex !== qTurnIndex) return;
          const focusWasInTurn = stageEl.contains(document.activeElement);
          qTurnIndex += 1;
          qStepBusy = false;
          qCheckpointZhAssisted = !byId('zh-bubble-line').hidden;
          renderTurn(focusWasInTurn);
          speakCurrentPrompt();
        };
        if (document.hidden) resumeRoleplay = advance;
        else advance();
      },
    });
    if (moveFocus) stageEl.querySelector('.reply-replay')?.focus({ preventScroll: true });
  }
  renderTurn();
}

// 4. 字母声音桥梁 · 字母变变变
function renderLetterStage(stageEl, act) {
  const L = escapeText(act.item.letter || 'A');
  stageEl.innerHTML = `
    <div class="letter-stage">
      <button class="letter-block" id="btn-letter-sound" type="button" lang="en-US" aria-label="Replay the prompt for letter ${L}">
        <div class="letter-big">${L}</div>
        <div class="letter-small">${L.toLowerCase()}</div>
        ${icon('speaker', 16)}
      </button>
      <div class="choice-grid cols-${act.options.length}">
        ${act.options.map((opt) => choiceCard(act, opt, true)).join('')}
      </div>
    </div>
  `;

  document.getElementById('btn-letter-sound')?.addEventListener('click', () => {
    unlockAudio();
    playQuestionVoice([promptStep(act.promptClip, act.promptText)]);
  });

  bindPictureChoices(stageEl, act, '.choice-card');
}

// 5. 小熊问你答 · 是非判断 (Yes / No)
function renderYesNoStage(stageEl, act) {
  stageEl.innerHTML = `
    <div class="yesno-stage">
      <div class="yesno-showcase">
        <div class="yesno-art">${renderArt(act.shownItem.art, act.shownItem.word)}</div>
        <div class="yesno-word" lang="en-US"></div>
      </div>
      <div class="yesno-btns">
        <button class="yn-btn yes" data-yn="yes" type="button" lang="en-US">${icon('check', 22)} <span>Yes</span></button>
        <button class="yn-btn no" data-yn="no" type="button" lang="en-US">${icon('close', 22)} <span>No</span></button>
      </div>
    </div>
  `;

  stageEl.querySelectorAll('.yn-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (qLocked) return;
      unlockAudio();
      const pickedYes = btn.dataset.yn === 'yes';
      if (pickedYes === act.expectedYes) {
        btn.classList.remove('gentle-hint');
        btn.classList.add('correct-win');
        stageEl.querySelector('.yesno-word').textContent = act.shownItem.word;
        const answerStep = act.expectedYes
          ? { key: 'sys_yes', fallback: 'Yes! You got it!' }
          : { key: 'sys_no_silly', fallback: 'No! Silly Milo!' };
        handleActivityWin(act, { audioSteps: [
          answerStep, { pauseMs: 110 },
          { key: `${act.shownItem.id}__word`, fallback: act.shownItem.word },
        ] });
      } else {
        qWrongAttempts += 1;
        SFX.gentleBoop();
        btn.classList.add('soft-dim');
        if (qWrongAttempts > 1) {
          const rightSel = act.expectedYes ? '[data-yn="yes"]' : '[data-yn="no"]';
          stageEl.querySelector(rightSel)?.classList.add('gentle-hint');
        }
        speakCurrentPrompt();
      }
    });
  });
}

// 7. 点词成句 · 听示范，点词块拼成一句话
function renderBuildSentenceStage(stageEl, act) {
  let nextIndex = 0;
  const model = promptStep(act.answerClip || `${act.item.id}__word`, act.answerText || act.item.word, {
    requireMatchingText: true,
  });

  const renderSlots = () =>
    act.expectedBlocks
      .map((block, i) => `<span class="sent-slot${i < nextIndex ? ' filled' : ''}${i === nextIndex ? ' next-slot' : ''}"
        ${i < nextIndex ? '' : `aria-label="空位 ${i + 1}"`}><span>${escapeText(block.text)}</span></span>`)
      .join('');

  stageEl.innerHTML = `
    <div class="adv-stage sentence-stage">
      <div class="adv-top-card">
        <div class="adv-mini-art">${renderArt(act.item.art, act.item.word)}</div>
        <div class="adv-top-info">
          <div class="sent-slots" id="sent-slots" lang="en-US">${renderSlots()}</div>
        </div>
        <button id="btn-sentence-model" class="sentence-model" type="button" lang="zh-CN">
          ${icon('speaker', 18)} <span>先听整句示范</span>
        </button>
      </div>
      <div class="word-bank" id="word-bank" lang="en-US">
        ${act.shuffledBlocks.map((blk) => `
          <button class="word-tile" data-order="${blk.order}" type="button">
            ${icon('speaker', 15)} <span>${escapeText(blk.text)}</span>
          </button>`).join('')}
      </div>
    </div>
  `;

  const slotsEl = stageEl.querySelector('#sent-slots');
  stageEl.querySelector('#btn-sentence-model').addEventListener('click', () => {
    if (qLocked && mode !== 'preview') return;
    unlockAudio();
    playQuestionVoice([model], { feedback: qLocked });
  });

  const tiles = Array.from(stageEl.querySelectorAll('.word-tile'));
  tiles.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (qLocked || btn.disabled) return;
      unlockAudio();
      const order = Number(btn.dataset.order);
      const clicked = act.expectedBlocks[order];
      const step = promptStep(clicked.clipKey, clicked.text, { requireMatchingText: true });
      const matchesNext = (block) => block.text.trim() === act.expectedBlocks[nextIndex].text.trim();
      if (matchesNext(clicked)) {
        btn.disabled = true;
        btn.classList.remove('soft-dim');
        btn.classList.add('used');
        nextIndex += 1;
        slotsEl.innerHTML = renderSlots();
        tiles.forEach((tile) => tile.classList.remove('gentle-hint'));

        if (nextIndex >= act.expectedBlocks.length) {
          handleActivityWin(act, {
            audioLeadIn: step,
            audioSteps: [{ pauseMs: 120 }],
            wordStep: model,
          });
        } else {
          playQuestionVoice([step]);
        }
      } else {
        qWrongAttempts += 1;
        btn.classList.add('soft-dim');
        const epoch = questionEpoch;
        setTimeout(() => { if (isCurrent(epoch) && !qLocked) btn.classList.remove('soft-dim'); }, 450);
        tiles.find((tile) => !tile.disabled && matchesNext(act.expectedBlocks[Number(tile.dataset.order)]))
          ?.classList.add('gentle-hint');
        playQuestionVoice([step]);
      }
    });
  });
}

function renderReplyOptions(choices) {
  return choices.map((choice, idx) => {
    const marker = choice.marker || String.fromCharCode(65 + idx);
    return `<div class="reply-option">
      <button class="reply-card" data-opt-id="${choice.id}" data-correct="${choice.correct ? '1' : '0'}" data-reply="${idx}" type="button">
        <span class="reply-ico" aria-hidden="true">${escapeText(marker)}</span>
        <span class="reply-txt" lang="en-US">${escapeText(choice.text)}</span>
      </button>
      <button class="reply-replay" data-reply-replay="${idx}" type="button" lang="en-US" aria-label="Listen to choice ${escapeText(marker)}: ${escapeText(choice.text)}">${icon('speaker')}</button>
    </div>`;
  }).join('');
}

function bindReplyChoices(stageEl, act, choices) {
  stageEl.querySelectorAll('[data-reply-replay]').forEach((button) => {
    button.addEventListener('click', () => {
      if (qLocked) return;
      unlockAudio();
      const choice = choices[Number(button.dataset.replyReplay)];
      playQuestionVoice([promptStep(choice.key || (choice.correct ? act.answerClip : ''), choice.text)]);
    });
  });
  stageEl.querySelectorAll('.reply-card').forEach((button) => {
    button.addEventListener('click', () => {
      if (qLocked) return;
      unlockAudio();
      const choice = choices[Number(button.dataset.reply)];
      if (choice.correct) {
        button.classList.remove('gentle-hint');
        button.classList.add('correct-win');
        handleActivityWin(act, {
          wordStep: promptStep(act.answerClip || choice.key, act.answerText || choice.text),
        });
      } else {
        qWrongAttempts += 1;
        SFX.gentleBoop();
        button.classList.add('soft-dim');
        if (qWrongAttempts > 1) stageEl.querySelector('.reply-card[data-correct="1"]')?.classList.add('gentle-hint');
        playQuestionVoice([promptStep(act.promptClip, act.promptText)], { nudge: true });
      }
    });
  });
}

function renderDialogueStage(stageEl, act) {
  stageEl.innerHTML = `
    <div class="adv-stage">
      <div class="adv-top-card dialogue-card">
        <div class="dialogue-art" aria-hidden="true">${renderArt(act.item.art, dialogueTopic(act.item))}</div>
        <button class="dialogue-turn" id="btn-dialogue-replay" type="button" lang="en-US">
          <span><strong>Milo</strong> ${escapeText(act.promptText)}</span>${icon('speaker')}
        </button>
      </div>
      <div class="reply-list">${renderReplyOptions(act.choices)}</div>
    </div>`;
  byId('btn-dialogue-replay').addEventListener('click', () => {
    unlockAudio();
    speakCurrentPrompt();
  });
  bindReplyChoices(stageEl, act, act.choices);
}

function renderStoryStage(stageEl, act) {
  stageEl.innerHTML = `
    <div class="adv-stage">
      <div class="adv-top-card story-card-box">
        <div class="story-hero-art" aria-hidden="true">${renderArt(act.item.art, act.item.word)}</div>
        <div class="adv-top-info">
          <strong class="story-title" lang="en-US">${icon('book')} ${escapeText(act.item.word)}</strong>
          <div class="story-text-box" tabindex="0" lang="en-US" aria-label="Story transcript">${escapeText(act.storyText)}</div>
        </div>
        <div class="story-controls">
          <button class="story-replay" id="btn-story-replay" type="button">${icon('speaker', 17)} 听故事</button>
          <button class="story-replay" id="btn-story-question" type="button">${icon('speaker', 17)} 听问题</button>
          <button class="story-transcript-open" id="btn-story-transcript" type="button" aria-haspopup="dialog">${icon('document', 17)} 看故事全文</button>
        </div>
      </div>
      <div class="reply-list">${renderReplyOptions(act.choices)}</div>
    </div>
  `;

  byId('btn-story-replay').addEventListener('click', () => {
    playQuestionVoice([promptStep(act.storyClip, act.storyText)]);
  });
  byId('btn-story-question').addEventListener('click', () => {
    playQuestionVoice([promptStep(act.promptClip, act.promptText)]);
  });
  byId('btn-story-transcript').addEventListener('click', (event) => {
    if (qLocked && mode !== 'preview') return;
    mountModal({
      title: act.item.word, titleIcon: 'book', titleLang: 'en-US', focusReturn: event.currentTarget,
      body: `<div class="transcript-body" lang="en-US">${escapeText(act.storyText)}</div>`,
      closeId: 'btn-close-transcript', className: 'transcript-modal',
    });
  });
  bindReplyChoices(stageEl, act, act.choices);
}

// 6. 开口朗读 · 星星麦克风
function renderSpeakStage(stageEl, act) {
  const bridge = act.type === 'say_en';
  const speakTarget = bridge ? act.answerText : speakTargetFor(act.item);
  const model = bridge
    ? promptStep(act.answerClip, speakTarget, { lang: 'en-US', requireMatchingText: true })
    : wordStepFor(act.item, speakTarget);
  stageEl.innerHTML = `
    <div class="speak-stage${bridge ? ' say-stage' : ''}">
      <div class="speak-card">
        ${bridge
          ? `<div class="say-illustration">${renderArt(act.item.art, act.item.zh)}</div>
             <button class="gentle-skip-btn say-hint" id="btn-say-hint" type="button">${icon('speaker', 18)} <span>先听英文示范</span></button>`
          : `<button class="speak-art" id="btn-speak-art" type="button" lang="en-US" aria-label="Listen: ${escapeText(speakTarget)}">${renderArt(act.item.art, act.item.word)}${icon('speaker', 17)}</button>`}
        <div class="speak-word" lang="en-US"${bridge ? ' hidden' : ''}>${escapeText(speakTarget)}</div>
      </div>
      <div class="mic-zone">
        <button class="mic-btn" id="btn-mic" type="button">${icon('mic', 28)} <span>我来说</span></button>
        <div class="mic-bars" id="mic-bars" aria-hidden="true">
          <span class="mic-bar"></span><span class="mic-bar"></span><span class="mic-bar"></span><span class="mic-bar"></span><span class="mic-bar"></span>
        </div>
        <div class="mic-status" id="mic-status" role="status">准备好就点麦克风</div>
        <button class="gentle-skip-btn" id="btn-speak-easy-pass" type="button">${bridge ? '听示范跟读继续' : '听一遍继续'} ${icon('arrow-right')}</button>
      </div>
    </div>
  `;

  const micBtn = document.getElementById('btn-mic');
  const statusEl = document.getElementById('mic-status');
  const bars = Array.from(stageEl.querySelectorAll('.mic-bar'));
  const revealModel = () => { if (bridge) stageEl.querySelector('.speak-word').hidden = false; };

  const beginListen = () => {
    if (qLocked) return;
    stopMic();
    clearNudge();
    qAudioSerial += 1;
    stopVoice();
    hideAudioRetry();
    const epoch = questionEpoch;
    const captureEpoch = micEpoch;
    const isListening = () => isCurrent(epoch) && captureEpoch === micEpoch && !qLocked;
    micBtn.disabled = true;
    statusEl.dataset.listening = 'true';
    statusEl.textContent = '正在等待麦克风权限…';

    activeMicController = startToddlerListening({
      durationMs: 4600,
      onStart: () => {
        if (!isListening()) return;
        micBtn.classList.add('listening');
        statusEl.textContent = '小熊正在听';
      },
      onLevel: (lvl) => {
        if (!isListening()) return;
        bars.forEach((b, idx) => {
          const factor = idx === 2 ? 1 : idx === 1 || idx === 3 ? 0.78 : 0.55;
          b.style.height = `${Math.round(8 + lvl * 24 * factor)}px`;
        });
      },
      onResult: (res) => {
        if (!isListening()) return;
        activeMicController = null;
        micBtn.classList.remove('listening');
        micBtn.disabled = false;
        statusEl.dataset.listening = 'false';
        bars.forEach((b) => (b.style.height = '10px'));
        if (res.ok) {
          statusEl.textContent = '听到你了';
          revealModel();
          handleActivityWin(act, { wordStep: model });
        } else {
          statusEl.textContent = res.mode === 'timeout'
            ? '没听清，再试一次或听一遍继续'
            : '麦克风不可用，可以听一遍继续';
        }
      },
    });
  };

  document.getElementById(bridge ? 'btn-say-hint' : 'btn-speak-art')?.addEventListener('click', () => {
    if (qLocked) return;
    unlockAudio();
    revealModel();
    playQuestionVoice([model]);
  });

  micBtn?.addEventListener('click', () => {
    unlockAudio();
    beginListen();
  });

  document.getElementById('btn-speak-easy-pass')?.addEventListener('click', () => {
    if (qLocked) return;
    unlockAudio();
    revealModel();
    handleActivityWin(act, {
      wordStep: model,
      oralParticipation: false,
    });
  });
}

// 零挫败温柔纠错
function handleGentleMiss(clickedEl, act, stageEl) {
  qWrongAttempts += 1;
  SFX.gentleBoop();
  clickedEl.classList.add('soft-dim');
  const rightCard = stageEl.querySelector(`[data-opt-id="${act.item.id}"]`);
  if (rightCard) rightCard.classList.add('gentle-hint');
  speakCurrentPrompt();
}

async function handleActivityWin(act, { wordStep = null, audioSteps = [], audioLeadIn = null, oralParticipation = true, evidenceByItem } = {}) {
  const epoch = questionEpoch;
  if (!isCurrent(epoch) || act !== displayedActivity || qLocked) return;
  qLocked = true;
  clearNudge();
  stopMic();
  hideAudioRetry();
  const steps = wordStep ? [...audioSteps, wordStep] : [...audioSteps];
  const playWinVoice = async () => {
    // A missing or stalled optional clip must not suppress the fluent answer.
    if (audioLeadIn) {
      const leadIn = playQuestionVoice([audioLeadIn], { feedback: true });
      const serial = qAudioSerial;
      await leadIn;
      if (!isCurrent(epoch) || serial !== qAudioSerial) return false;
    }
    return steps.length > 0 && playQuestionVoice(steps, { feedback: true });
  };

  if (mode === 'preview') {
    setMiloMood('celebrate');
    showPreviewStatus(isScoredActivity(act.type) ? '已答对' : '已完成');
    if (steps.length || audioLeadIn) void playWinVoice();
    else stopVoice();
    return;
  }

  const session = activeSession;
  if (!session) return;
  const previousCleanStreak = sessionCleanStreak;
  const scored = isScoredActivity(act.type);
  if (scored) {
    questionsSincePraise += 1;
    const tracked = act.trackItemIds ?? [act.item.id];
    const checks = tracked.filter((id) => !evidenceByItem?.[id]?.modeled
      && CURRICULUM_BY_ID[id]?.assessmentMode !== 'model_only');
    if (checks.length && act.purpose !== 'model') {
      sessionCleanStreak = qWrongAttempts === 0 && !qZhAssisted ? sessionCleanStreak + 1 : 0;
    }
  }

  const isStreakMilestone = sessionCleanStreak > previousCleanStreak && sessionCleanStreak >= 5 && sessionCleanStreak % 5 === 0;
  const isIntervalMilestone = scored && questionsSincePraise >= 8;
  const shouldCelebrate = isStreakMilestone || isIntervalMilestone;
  const started = performance.now();

  setMiloMood(shouldCelebrate ? 'highfive' : 'celebrate');

  const result = session.completeCurrent(state, { wrongAttempts: qWrongAttempts, zhAssisted: qZhAssisted,
    oralParticipation, evidenceByItem });
  const starNum = document.getElementById('star-num');
  if (starNum && !session.count) starNum.textContent = String(session.starsEarned);

  if (shouldCelebrate) {
    questionsSincePraise = 0;
    SFX.milestoneChime();
    spawnConfetti(26);
    showMilestone(isStreakMilestone ? `连对 ${sessionCleanStreak} 题` : '表现很棒');
    if (steps.length) steps.push({ pauseMs: 80 });
    steps.push(promptStep(nextPraiseKey()));
  } else {
    SFX.starChime();
  }

  if (!steps.length && !audioLeadIn) stopVoice();
  const voicePlayed = await playWinVoice();
  if (!isCurrent(epoch)) return;

  const dwell = voicePlayed ? 70 : Math.max(0, 70 - (performance.now() - started));
  if (dwell) await new Promise((resolve) => setTimeout(resolve, dwell));
  if (!isCurrent(epoch) || activeSession !== session) return;

  if (result.finished || session.isTimeUp()) {
    finishSession();
  } else {
    fadeMilestone();
    session.advanceCurrent();
    renderCurrentActivity();
  }
}

// ====================================================
// CELEBRATION & PARENT SUMMARY SCREEN
// ====================================================
function finishSession() {
  if (view !== 'play' || !activeSession) return;
  if (activeSession.count) { finishQuestionSession(activeSession); return; }
  clearSessionTimers();
  view = 'summary';
  highFiveDone = false;

  lastSummary = activeSession.buildSummary();
  recordSessionComplete(state, lastSummary);

  SFX.celebrate();
  spawnConfetti();
  const epoch = questionEpoch;
  let summaryReplayStarted = false;
  setTimeout(() => {
    if (view === 'summary' && epoch === questionEpoch && !highFiveDone && !summaryReplayStarted && !document.hidden) {
      playClip('sys_celebrate_finish', 'Hooray!! We finished today! Come on, give me five!');
    }
  }, 260);

  const minsShown = Math.max(1, Math.round(lastSummary.elapsedSec / 60));
  const newItems = lastSummary.newIds.map((id) => CURRICULUM_BY_ID[id]).filter(Boolean);
  const revItems = lastSummary.reviewedIds.map((id) => CURRICULUM_BY_ID[id]).filter(Boolean);

  const renderWordCards = (items) =>
    items
      .map(
        (it) => `
      <button class="summary-word-card" data-summary-speak="${it.id}" type="button">
        <div class="sw-art">${renderArt(it.art, it.word)}</div>
        <div>
          <div class="sw-en" lang="en-US">${escapeText(it.anchorWord || it.word)}</div>
          <div class="sw-zh">${escapeText(it.zh)}</div>
        </div>
        ${icon('speaker', 17)}
      </button>`
      )
      .join('');

  appEl.innerHTML = `
    <div class="summary-layout">
      <section class="summary-left">
        <div>
          <h1 class="summary-title">今天完成了</h1>
        </div>

        <div class="summary-milo" id="summary-milo">${renderMilo('highfive')}</div>

        <button class="highfive-btn" id="btn-highfive" type="button">
          <span id="highfive-icon">${icon('paw-fill', 22)}</span> <span id="highfive-label">和 Milo 击个掌</span>
        </button>
      </section>

      <section class="summary-right">
        <div class="summary-metrics">
          <div class="stat-tile">
            <div class="stat-ico">${icon('clock', 22)}</div>
            <div>
              <div class="stat-val">${minsShown} 分钟</div>
              <div class="stat-lbl">今日时长</div>
            </div>
          </div>
          <div class="stat-tile">
            <div class="stat-ico">${icon('star-fill', 22, 'gold-icon')}</div>
            <div>
              <div class="stat-val">+${lastSummary.starsEarned}</div>
              <div class="stat-lbl">收获星星</div>
            </div>
          </div>
          <div class="stat-tile">
            <div class="stat-ico">${icon('grid', 22)}</div>
            <div>
              <div class="stat-val">${lastSummary.completedCount} 关</div>
              <div class="stat-lbl">完成互动</div>
            </div>
          </div>
        </div>

        <div class="summary-scroll">
          ${
            newItems.length
              ? `<div>
                  <h3 class="summary-sec-title">今天认识的新词</h3>
                  <div class="summary-word-grid">${renderWordCards(newItems)}</div>
                </div>`
              : ''
          }
          ${
            revItems.length
              ? `<div>
                  <h3 class="summary-sec-title">今天复习的词</h3>
                  <div class="summary-word-grid">${renderWordCards(revItems)}</div>
                </div>`
              : ''
          }
          ${
            !newItems.length && !revItems.length
              ? `<p>今天和 Milo 热了个身</p>`
              : ''
          }
        </div>

        <button class="start-cta-btn" id="btn-back-home" type="button">
          ${icon('home', 22)} 回到首页
        </button>
      </section>
    </div>
  `;

  document.getElementById('btn-highfive')?.addEventListener('click', () => {
    unlockAudio();
    SFX.highFive();
    const btn = document.getElementById('btn-highfive');
    const milo = document.getElementById('summary-milo');
    if (milo) milo.innerHTML = renderMilo('celebrate');
    if (btn && !highFiveDone) {
      highFiveDone = true;
      btn.classList.add('stamped');
      byId('highfive-icon').innerHTML = icon('check', 22);
      byId('highfive-label').textContent = '已打卡';
    }
    playClip('sys_high_five', 'Give me five!! Yeah!! See you tomorrow, superstar!');
  });

  document.querySelectorAll('[data-summary-speak]').forEach((btn) => {
    btn.addEventListener('click', () => {
      unlockAudio();
      SFX.pop();
      const item = CURRICULUM_BY_ID[btn.dataset.summarySpeak];
      summaryReplayStarted = true;
      if (item) playClip(`${item.id}__word`, item.anchorWord || item.word);
    });
  });

  document.getElementById('btn-back-home')?.addEventListener('click', () => {
    unlockAudio();
    SFX.pop();
    stopVoice();
    renderHome();
  });
}

// ====================================================
// STICKER BOOK & PARENT PANEL MODALS
// ====================================================
function openStickerBook() {
  const { modal } = mountModal({
    title: '英语贴纸本', titleIcon: 'book', closeId: 'btn-close-modal', focusReturn: byId('btn-stickers'),
    body: `<div class="sticker-grid">${[...CURRICULUM, ...getPlazaAudioWords(CURRICULUM).filter(item => state.progress[item.id]?.seen)].map((item) => {
      const p = state.progress[item.id];
      const unlocked = p && p.seen > 0;
      const level = Math.min(5, p?.level || 0);
      const status = !unlocked ? `${icon('lock', 14)} 未解锁` : level > 0
        ? `<span class="st-rating" role="img" aria-label="掌握等级 ${level}">${icon('star-fill', 12).repeat(level)}</span>`
        : '已接触';
      return `<button class="sticker-tile ${unlocked ? '' : 'locked'}" data-st-id="${item.id}" type="button" ${unlocked ? '' : 'disabled'}>
        <div class="st-art"${unlocked ? '' : ' aria-hidden="true"'}>${renderArt(item.art, item.word)}</div>
        ${unlocked ? `<div class="st-en" lang="en-US">${escapeText(item.word)} ${icon('speaker', 14)}</div>` : ''}
        <div class="st-stars">${status}</div>
      </button>`;
    }).join('')}</div>`,
  });
  modal.querySelectorAll('[data-st-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      unlockAudio();
      SFX.pop();
      const item = LEARNING_ITEMS_BY_ID[btn.dataset.stId];
      if (item && state.progress[item.id]?.seen > 0) {
        playClip(`${item.id}__word`, item.word);
      }
    });
  });
}

function mountModal({ title, titleIcon, titleLang = 'zh-CN', body, closeId, focusReturn = document.activeElement, focusId, className = '' }) {
  closeActiveModal?.(false);
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.innerHTML = `<section class="modal-sheet ${className}" role="dialog" aria-modal="true" aria-labelledby="${closeId}-title">
    <div class="modal-header">
      <h2 id="${closeId}-title" lang="${titleLang}">${icon(titleIcon, 20)} ${escapeText(title)}</h2>
      <button class="icon-chip-btn" id="${closeId}" type="button">${icon('close')} 关闭</button>
    </div>
    <div class="modal-body"${className === 'transcript-modal' ? ' tabindex="0" aria-label="故事全文"' : ''}>${body}</div>
  </section>`;
  const close = (restoreFocus = true) => {
    if (closeActiveModal !== close) return;
    closeActiveModal = null;
    appEl.inert = false;
    modal.remove();
    if (restoreFocus && focusReturn?.isConnected) focusReturn.focus();
  };
  closeActiveModal = close;
  document.body.appendChild(modal);
  appEl.inert = true;
  modal.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      const focusables = [...modal.querySelectorAll('button:not(:disabled), select:not(:disabled), input:not(:disabled), [tabindex="0"]')]
        .filter((el) => el.getClientRects().length);
      const end = event.shiftKey ? focusables[0] : focusables.at(-1);
      if (document.activeElement === end) {
        event.preventDefault();
        (event.shiftKey ? focusables.at(-1) : focusables[0])?.focus();
      }
    }
  });
  modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
  byId(closeId).addEventListener('click', () => close());
  (byId(focusId) || byId(closeId)).focus();
  return { modal, close };
}


const natureTopics = new Set(['pets_farm', 'wild_animals', 'ocean_animals', 'birds', 'insects', 'plants_flowers',
  'dinosaurs_prehistoric', 'air_space', 'weather_seasons', 'nature_landforms']);
const plazaFilters = [['all', '全部 ' + PLAZA_CATEGORIES.length + ' 类'], ['lit', '已点亮'], ['daily', '日常核心'], ['nature', '自然百科']];

function openPlaza(categoryId = null, filter = 'all', focusId) {
  const categories = buildPlazaCategories(CURRICULUM, state.progress);
  const category = categories.find(cat => cat.id === categoryId);
  let body;
  if (category) {
    const wordCards = category.cards.map(card => {
      const lit = card.status !== 'unseen';
      const mastered = card.status === 'mastered';
      const lesson = card.sourceIds.some(id => CURRICULUM_BY_ID[id] && (state.progress[id]?.lessonSeen ?? state.progress[id]?.seen));
      const status = mastered ? '已掌握' : lit ? (lesson ? '正课已学' : '已点亮') : '待探索';
      return `<button class="plaza-word-card" type="button" data-card-id="${card.id}" data-status="${card.status}" aria-expanded="false">
        <span class="word-status">${icon(mastered ? 'star-fill' : lit ? 'sprout' : 'sun', 13)} ${status}</span>
        <span class="plaza-word-art">${renderArt(card.art, card.word)}</span>
        <strong lang="en-US">${escapeText(card.word)}</strong>
        <span class="card-meaning" hidden>${escapeText(card.zh)}</span>
        <span class="card-example" hidden lang="en-US">${escapeText(card.introText || '')}</span>
      </button>`;
    }).join('');
    body = `<div class="plaza-tools"><button class="icon-chip-btn" id="plaza-back" type="button">${icon('grid')} 全部分类</button>
      <p><b lang="en-US">${escapeText(category.enTitle)}</b> · ${category.cards.length} 张词卡</p>
      <button class="start-cta-btn" id="btn-start-plaza-drill" type="button">${icon('play-fill', 16)} 开始本类特训</button></div>
      <div class="plaza-word-grid">${wordCards}</div>`;
  } else {
    const shown = categories.filter(cat => filter === 'all' || (filter === 'lit' ? cat.cards.some(c => c.status !== 'unseen')
      : natureTopics.has(cat.id) === (filter === 'nature')));
    const tiles = shown.map(cat => `<button class="plaza-category" type="button" data-category-id="${cat.id}" id="cat-${cat.id}" style="--tile-tint:${cat.themeBg}">
      <span class="plaza-cover">${renderArt(cat.iconArt, cat.title)}</span>
      <span class="plaza-titles"><strong>${escapeText(cat.title)}</strong><small lang="en-US">${escapeText(cat.enTitle)}</small></span>
      <span class="plaza-lit">${icon('sprout', 13)} 已点亮 ${cat.cards.filter(c => c.status !== 'unseen').length} / ${cat.cards.length}</span>
    </button>`).join('');
    body = `<nav class="plaza-tools" aria-label="分类筛选">${plazaFilters.map(([id, name]) =>
      `<button class="icon-chip-btn" type="button" id="filter-${id}" data-filter="${id}" aria-pressed="${filter === id}">${name}</button>`).join('')}</nav>
      ${tiles ? '<div class="plaza-category-grid">' + tiles + '</div>' : '<p class="hub-empty">玩一节正课或分类特训，就能在这里找到点亮的词卡。</p>'}`;
  }
  const { modal } = mountModal({ title: category?.title || '分类训练广场', titleIcon: 'grid',
    closeId: 'btn-close-plaza', className: 'plaza-modal', focusReturn: byId('btn-plaza'), focusId, body });
  modal.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.filter) return openPlaza(null, button.dataset.filter, button.id);
    if (button.dataset.categoryId) return openPlaza(button.dataset.categoryId, filter, 'plaza-back');
    if (button.id === 'plaza-back') return openPlaza(null, filter, 'cat-' + category.id);
    if (button.id === 'btn-start-plaza-drill') return startQuestionSession(createPlazaCategorySession(state, category.id));
    if (button.dataset.cardId) {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      for (const el of button.querySelectorAll('.card-meaning, .card-example')) el.hidden = !open;
      const card = category.cards.find(c => c.id === button.dataset.cardId);
      unlockAudio();
      playClip(card.id + '__word', card.word);
    }
  });
}

function vocabReport(estimate, quiz) {
  const hasEvidence = quiz || estimate.verifiedSeen || estimate.estimatedReceptiveVocab;
  return `<div class="vocab-report">
    ${hasEvidence ? `<div class="vocab-totals"><span><b>${estimate.estimatedReceptiveVocab}</b>预计能听懂</span>
      <span><b>${estimate.estimatedExpressiveVocab}</b>预计能表达</span></div>
      <p>听力参考范围 ${estimate.rangeLow}–${estimate.rangeHigh} 词</p>` :
      '<p>完成几道练习，或做一次小测，就能看到孩子的词汇量参考范围。</p>'}
    <p>已实证掌握 ${estimate.verifiedMastered} 项 · 已接触 ${estimate.verifiedSeen} / ${estimate.totalItems} 项</p>
    ${quiz ? `<p>最近小测 · ${new Date(quiz.testedAt).toLocaleDateString('zh-CN')} · 约 ${quiz.estimatedWords} 词（${quiz.rangeLow}–${quiz.rangeHigh}），建议第 ${quiz.recommendedStage} 阶起步。</p>
      ${quiz.bands?.length ? `<details class="vocab-detail"><summary>查看各阶词量与答题情况</summary>
        <div class="vocab-bands">${quiz.bands.map(b => {
          const size = b.ceiling - b.floor;
          return `<div><span>第 ${b.stage} 阶</span>
            ${size > 0 ? `<meter min="0" max="${size}" value="${b.estimatedKnown}" aria-label="第 ${b.stage} 阶预计听懂词量"></meter><span>约 ${b.estimatedKnown} / ${size} 词</span>` : ''}
            <small>${b.asked ? '独立答对 ' + b.correct + ' / ' + b.asked : '本次未抽到'}</small></div>`;
        }).join('')}</div></details>` : ''}` : ''}
    <small>按课程表现推算，分级仅供选课参考。表达词量为间接估计。</small>
  </div>`;
}

function finishQuestionSession(session) {
  if (!session.isTimeUp()) return;
  let title = session.title + '完成', body;
  let placement = 0, retry = false;
  if (session.mode === 'assessment') {
    const result = evaluateStageAssessment(state, session.stageId, session.results);
    title = result.passed ? '第 ' + session.stageId + ' 阶通关认证' : '第 ' + session.stageId + ' 阶考核报告';
    placement = result.passed && session.stageId > getCurrentStageInfo(state).stage.id ? session.stageId : 0;
    retry = result.misses.length > 0;
    body = `<strong class="report-score">${result.score} / 10</strong><p>首次独立答对 ${result.score} 题</p>
      ${result.passed ? '' : '<p>今天找到了一些可以再练的词句。听一听，再试一次。</p>'}
      ${result.stars ? '<p class="stage-medal">' + icon('star-fill', 22).repeat(result.stars) + ' 阶段勋章</p>' : ''}
      ${retry ? '<h3>下次一起练</h3><ul class="review-words">' + result.misses.map(m => '<li>' + escapeText(m.word) + (m.zhAssisted ? ' · 用了中文提示' : ' · 再认一认') + '</li>').join('') + '</ul>' : ''}`;
  } else if (session.mode === 'vocab') {
    const quiz = computeQuizVocabEstimate(session.results);
    state.vocabAssessment = quiz;
    saveState(state);
    title = '词汇量预估报告';
    placement = quiz.recommendedStage;
    body = vocabReport(estimateVocabulary(state), quiz);
  } else {
    const words = [...new Set(session.results.map(r => r.word))];
    body = `<strong class="report-score">${session.count} / ${session.count}</strong><p>本次练习的词句</p>
      <ul class="review-words">${words.map(w => '<li>' + escapeText(w) + '</li>').join('')}</ul>`;
  }
  renderHome();
  const { close } = mountModal({ title, titleIcon: 'sprout', closeId: 'btn-close-report', className: 'learning-report',
    focusReturn: byId(session.categoryId ? 'btn-plaza' : 'btn-parent'),
    body: `<div class="report-content">${body}<div class="report-actions">
      ${placement ? `<button class="start-cta-btn" id="btn-apply-placement" type="button">设第 ${placement} 阶为当前学习起点</button>` : ''}
      ${retry ? '<button class="start-cta-btn" id="btn-review-misses" type="button">针对错题练一练</button>' : ''}
      <button class="icon-chip-btn" id="btn-report-back" type="button">${session.categoryId ? '回到本类词卡' : '返回家长页'}</button>
    </div></div>` });
  byId('btn-review-misses')?.addEventListener('click', () => startQuestionSession(createAssessmentReview(state, session.stageId)));
  byId('btn-apply-placement')?.addEventListener('click', () => {
    applyStagePlacement(state, placement); close(false); renderHome(); byId('btn-start-play').focus();
  });
  byId('btn-report-back').addEventListener('click', () => session.categoryId ? openPlaza(session.categoryId) : openParentPanel());
}

function learningPanels() {
  const weak = getWeakItems(state);
  const stageId = getCurrentStageInfo(state).stage.id;
  const vipEnabled = isVipSystemEnabled();
  return `<section class="hub-card" id="hub-weak"><h3>${icon('sprout')} 弱项训练</h3>
    <p>${weak.length ? weak.length + ' 项待巩固 · ' + weak.slice(0, 4).map(i => escapeText(i.anchorWord || i.word)).join('、') :
      '当前暂无薄弱项，先带宝贝玩几节正课吧。'}</p>
    <button class="icon-chip-btn" id="btn-weakness-train" data-vip-feature="${VIP_FEATURES.weakness_training.id}" type="button" ${vipEnabled && weak.length ? '' : 'disabled'}>${vipEnabled ? '开始弱项特训' : '弱项特训暂未开放'}</button></section>
    <section class="hub-card" id="hub-assessment"><h3>${icon('star-fill', 18, 'gold-icon')} 阶段考核</h3>
    <p>每阶 10 题，首次独立答对 8 题即可获得勋章。</p><div class="hub-actions">
    <label>考核阶段 <select id="assessment-stage-select">${STAGE_MATRIX.map(s => `<option value="${s.stageId}" ${s.stageId === stageId ? 'selected' : ''}>第 ${s.stageId} 阶${state.stageAssessments[s.stageId]?.bestStars ? ' · 已通关' : ''}</option>`).join('')}</select></label>
    <button class="icon-chip-btn" id="btn-start-assessment" type="button">开始阶段考核</button></div></section>
    <section class="hub-card hub-vocab" id="hub-vocab"><h3>${icon('book')} 词汇量预估</h3>
    ${vocabReport(estimateVocabulary(state), state.vocabAssessment)}
    <button class="icon-chip-btn" id="btn-start-vocab-quiz" type="button">${icon('clock', 16)} 3 分钟测测词汇量</button></section>
    ${vipEnabled ? '<section class="hub-card"><h3>' + icon('star-fill') + ' 会员</h3><p id="membership-status" role="status"></p><button class="icon-chip-btn" id="btn-vip-redeem" type="button">CDK 兑换码激活</button></section>' : ''}`;
}

function bindLearningPanels(modal) {
  const statusEl = byId('membership-status');
  const showStatus = () => {
    if (!statusEl?.isConnected) return;
    const status = getMembershipStatus(state);
    const plan = MEMBERSHIP_PLANS.find(p => p.id === status.activePlanId);
    statusEl.textContent = status.isVip ? plan.label + ' · 剩余 ' + status.daysRemaining + ' 天' : '尚未激活会员';
  };
  showStatus();
  const verified = statusEl && membership.VIP_CONFIG.ALIYUN_VIP_API_BASE
    ? syncMembershipFromAliyun(state).then(showStatus, () => {
      if (statusEl.isConnected) statusEl.textContent = '暂时无法刷新会员状态';
    }) : null;
  const redeem = async () => { await openVipRedeemModal(state); showStatus(); };
  byId('btn-vip-redeem')?.addEventListener('click', redeem);
  byId('btn-weakness-train').addEventListener('click', async () => {
    await verified;
    if (!modal.isConnected || !isVipSystemEnabled()) return;
    if (!canAccessVipFeature('weakness_training', state).allowed) { await redeem(); return; }
    startQuestionSession(createWeaknessSession(state));
  });
  byId('btn-start-assessment').addEventListener('click', () => startQuestionSession(createStageAssessment(state, byId('assessment-stage-select').value)));
  byId('btn-start-vocab-quiz').addEventListener('click', () => startQuestionSession(createVocabEstimateQuiz(state)));
  for (const button of modal.querySelectorAll('[data-hub-target]')) button.addEventListener('click', () => {
    const panel = byId(button.dataset.hubTarget);
    const control = panel.querySelector('select, button:not(:disabled)') || panel.querySelector('h3');
    control.tabIndex = control.matches('h3') ? -1 : 0;
    control.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start' });
  });
}

function openParentPanel(focusId) {
  const { pendingReviewCount } = getCurrentStageInfo(state);
  const stageRows = STAGE_MATRIX.map(({ stage: st }) => {
    const items = CURRICULUM.filter((i) => i.stage === st.id);
    const seen = items.filter((i) => state.progress[i.id]?.seen > 0).length;
    const assessed = items.filter((item) => item.assessmentMode !== 'model_only');
    const mastered = assessed.filter((item) => state.progress[item.id]?.level >= 5
      && !state.progress[item.id].needsConsolidation).length;
    return `<div class="parent-stage-row">
      <div>
        <div class="parent-stage-name">${escapeText(st.name)} ${state.stageAssessments[st.id]?.bestStars ?
          '<span class="stage-medal" aria-label="通关勋章">' + icon('star-fill', 12).repeat(state.stageAssessments[st.id].bestStars) + '</span>' : ''}</div>
        <div class="parent-stage-subtitle">${escapeText(st.subtitle)}</div>
      </div>
      <div class="parent-stage-stats">
        <span>已接触 ${seen} / ${items.length}</span>
        <span>已掌握 ${mastered} / ${assessed.length}</span>
      </div>
    </div>`;
  }).join('');

  const { modal, close } = mountModal({
    title: '家长 · 学习进度', titleIcon: 'parent', closeId: 'btn-close-parent', focusId, className: 'parent-modal',
    focusReturn: byId('btn-parent'),
    body: `
      <nav class="hub-nav" aria-label="学习工具">
        <button type="button" data-hub-target="hub-weak">弱项训练</button>
        <button type="button" data-hub-target="hub-assessment">阶段考核</button>
        <button type="button" data-hub-target="hub-vocab">词汇量预估</button>
        <button type="button" data-hub-target="hub-preview">家长预览</button>
      </nav>
      <div class="parent-tools">
        <section class="parent-preview-card" id="hub-preview" aria-labelledby="preview-title">
          <div class="preview-heading">
            <h3 id="preview-title">${icon('eye', 19)} 家长预览</h3>
            <p>不计入学习记录</p>
          </div>
          <div class="preview-fields">
            <label>阶段 <select id="preview-stage-select">
              ${STAGE_MATRIX.map(({ stageId }) => `<option value="${stageId}" ${stageId === previewSelection.stageId ? 'selected' : ''}>第 ${stageId} 阶</option>`).join('')}
            </select></label>
            <label>从哪一题开始 <select id="preview-item-select"></select></label>
          </div>
          <div class="preview-type-pills" id="preview-type-pills" role="group" aria-label="题型 · 题目数量">
            ${Object.entries(ACTIVITY_NAMES).map(([type, name]) =>
              `<button class="icon-chip-btn preview-type-btn" type="button" data-preview-type="${type}" aria-pressed="false">${name}</button>`).join('')}
          </div>
          <button class="start-cta-btn" id="btn-start-preview" type="button">${icon('eye', 20)} 开始预览</button>
        </section>
        <div class="parent-settings-card">
          <label class="parent-card-words">
            <input id="toggle-card-words" type="checkbox" ${state.showCardWords ? 'checked' : ''} />
            <span>做题卡片显示英文词</span>
          </label>
          <p>关闭时，第 1–6 阶听音图片先不显示英文词，答对后再揭晓。完整回复仍然可见。</p>
          <strong class="settings-heading">${icon('speed')} 英文语速</strong>
          <div class="parent-speed-options">
            ${SPEED_PRESETS.map((p) => {
              return `<button class="icon-chip-btn parent-speed-btn" data-rate="${p.rate}" type="button" title="${p.desc}" aria-pressed="${getSpeedPreset(state.speechRate) === p}">${p.label} · ${Math.round(p.rate * 100)}%</button>`;
            }).join('')}
          </div>
        </div>
      </div>
        <section class="parent-progress">
          <h3>12 阶学习进度</h3>
          <p>「已接触」包含看图、听音和互动；「已掌握」指独立答题达到 Lv5，不代表通过语言能力考试。</p>
          ${pendingReviewCount ? `<p>${pendingReviewCount} 项会优先安排复习。Milo 会穿插熟悉的内容，等孩子找回手感再继续。</p>` : ''}
          <div class="parent-stage-list">${stageRows}</div>
        </section>
        ${learningPanels()}
        <div class="parent-reset">
          <span>清除本地学习记录和打卡</span>
          <button class="icon-chip-btn" id="btn-reset-all" type="button">重置学习进度</button>
        </div>
      `,
  });

  bindLearningPanels(modal);
  const pills = [...modal.querySelectorAll('[data-preview-type]')];
  const stageSelect = byId('preview-stage-select');
  const itemsSelect = byId('preview-item-select');
  const startButton = byId('btn-start-preview');
  const refreshPreviewOptions = () => {
    const stage = STAGE_MATRIX.find((row) => row.stageId === previewSelection.stageId);
    if (!stage.itemsByType[previewSelection.type]) previewSelection.type = stage.types[0];
    for (const pill of pills) {
      const type = pill.dataset.previewType;
      const count = stage.itemsByType[type]?.length || 0;
      pill.textContent = `${ACTIVITY_NAMES[type]} (${count})`;
      pill.disabled = count === 0;
      pill.setAttribute('aria-pressed', String(type === previewSelection.type));
    }
    const items = stage.itemsByType[previewSelection.type] || [];
    previewSelection.itemIdx = Math.min(previewSelection.itemIdx, Math.max(0, items.length - 1));
    itemsSelect.replaceChildren(...items.map((item, index) => new Option(
      `${index + 1}. ${[item.episodeTitle, item.anchorWord || item.word].filter(Boolean).join(' · ')}`, index, false, index === previewSelection.itemIdx,
    )));
    startButton.disabled = !items.length;
  };
  refreshPreviewOptions();
  stageSelect.addEventListener('change', () => {
    previewSelection.stageId = Number(stageSelect.value);
    previewSelection.itemIdx = 0;
    refreshPreviewOptions();
  });
  for (const pill of pills) pill.addEventListener('click', () => {
    previewSelection.type = pill.dataset.previewType;
    previewSelection.itemIdx = 0;
    refreshPreviewOptions();
  });
  itemsSelect.addEventListener('change', () => { previewSelection.itemIdx = Number(itemsSelect.value); });
  startButton.addEventListener('click', () => {
    const { stageId, type, itemIdx } = previewSelection;
    unlockAudio();
    openPreview(stageId, type, itemIdx);
    byId('btn-preview-next')?.focus();
  });

  byId('toggle-card-words').addEventListener('change', (event) => {
    state.showCardWords = event.currentTarget.checked;
    saveState(state);
  });
  modal.querySelectorAll('.parent-speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      unlockAudio();
      const rate = Number(btn.dataset.rate);
      state.speechRate = rate;
      setPlaybackRate(rate);
      saveState(state);
      modal.querySelectorAll('.parent-speed-btn').forEach((b) => {
        b.setAttribute('aria-pressed', String(Number(b.dataset.rate) === rate));
      });
      playClip('sys_hello_milo', "Hi there! I'm Milo! Let's play in English!");
    });
  });

  modal.querySelector('#btn-reset-all')?.addEventListener('click', () => {
    if (window.confirm('确定要重置宝宝的所有学习进度和打卡记录吗？')) {
      state = resetAllProgress();
      close(false);
      renderHome();
    }
  });
}

// ====================================================
// BOOTSTRAP & SERVICE WORKER
// ====================================================
function boot() {
  migrateSpeechRate();
  void loadAudioManifest();
  if (view === 'home') renderHome();
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
  }
}

document.addEventListener('visibilitychange', () => {
  if (view !== 'play') return;
  if (document.hidden) {
    resumePrompt = !qLocked && !qStepBusy && !activeMicController;
    stopMic();
    clearNudge();
    qAudioSerial += 1;
    stopVoice();
  } else if (resumeRoleplay) {
    const resume = resumeRoleplay;
    resumeRoleplay = null;
    resumePrompt = false;
    resume();
  } else if (resumePrompt) {
    resumePrompt = false;
    speakCurrentPrompt();
  }
});

boot();
