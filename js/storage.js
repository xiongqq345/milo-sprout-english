// Milo Sprout · 本地持久化存储（打卡日历、连续天数、每个词的掌握度与 Kid-SRS 复习时间）

const STORAGE_KEY = 'milo_sprout_v1';

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getPastDays(count = 7) {
  const days = [];
  const now = new Date();
  for (let i = count - 1; i >= 0; i -= 1) {
    const dt = new Date(now);
    dt.setDate(now.getDate() - i);
    days.push({
      key: getTodayKey(dt),
      weekday: ['日', '一', '二', '三', '四', '五', '六'][dt.getDay()],
      dayNum: dt.getDate(),
      isToday: i === 0,
    });
  }
  return days;
}

function createInitialState() {
  return {
    version: 1,
    selectedMinutes: 10,
    speechRate: 0.88, // 0.78(慢速) | 0.88(适中) | 1.0(标准)
    totalStars: 0,
    // itemId -> { level: 0..4, seen: 0, cleanStreak: 0, wrongCount: 0, lastSeenAt: ms, nextReviewAt: ms, learnedDate: 'YYYY-MM-DD' }
    progress: {},
    stageAssessments: {},
    vocabAssessment: null,
    placementStage: 1,
    // 'YYYY-MM-DD' -> { minutes, sessions, stars, newIds: [], reviewedIds: [], activities: number }
    dailyLogs: {},
    // Recent sessions list (newest first, max 30)
    recentSessions: [],
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    return {
      ...createInitialState(),
      ...parsed,
      progress: parsed.progress || {},
      stageAssessments: parsed.stageAssessments || {},
      dailyLogs: parsed.dailyLogs || {},
      recentSessions: Array.isArray(parsed.recentSessions) ? parsed.recentSessions : [],
    };
  } catch {
    return createInitialState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function computeStreak(state) {
  const logs = state.dailyLogs || {};
  let streak = 0;
  const cursor = new Date();
  const todayKey = getTodayKey(cursor);

  // If haven't played today yet, check starting from yesterday so streak isn't broken mid-day
  if (!logs[todayKey]) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (true) {
    const k = getTodayKey(cursor);
    if (logs[k] && logs[k].sessions > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function getLearnedItems(state) {
  return Object.entries(state.progress || {})
    .filter(([, p]) => p && p.seen > 0)
    .sort((a, b) => (b[1].lastSeenAt || 0) - (a[1].lastSeenAt || 0));
}

export function recordSessionComplete(state, summary) {
  const today = getTodayKey();
  const prev = state.dailyLogs[today] || {
    minutes: 0,
    sessions: 0,
    stars: 0,
    newIds: [],
    reviewedIds: [],
    activities: 0,
  };

  const mergedNew = Array.from(new Set([...prev.newIds, ...(summary.newIds || [])]));
  const mergedRev = Array.from(new Set([...prev.reviewedIds, ...(summary.reviewedIds || [])]));

  state.dailyLogs[today] = {
    minutes: prev.minutes + Math.max(1, Math.round(summary.elapsedSec / 60)),
    sessions: prev.sessions + 1,
    stars: prev.stars + (summary.starsEarned || 0),
    newIds: mergedNew,
    reviewedIds: mergedRev,
    activities: prev.activities + (summary.completedCount || 0),
  };

  state.totalStars = (state.totalStars || 0) + (summary.starsEarned || 0);
  state.recentSessions = [
    {
      date: today,
      timestamp: Date.now(),
      targetMinutes: summary.targetMinutes,
      elapsedSec: summary.elapsedSec,
      starsEarned: summary.starsEarned,
      completedCount: summary.completedCount,
      newIds: summary.newIds || [],
      reviewedIds: summary.reviewedIds || [],
    },
    ...(state.recentSessions || []),
  ].slice(0, 30);

  saveState(state);
  return state;
}

export function resetAllProgress() {
  const fresh = createInitialState();
  saveState(fresh);
  return fresh;
}
