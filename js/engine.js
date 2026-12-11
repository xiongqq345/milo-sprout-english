// Milo Sprout · 自适应儿童英语学习引擎 (Kid-SRS + 螺旋式动态出题 + 零压力进阶)
// 核心特点：
// 1. 家长和宝宝不需要选学什么，只选 5 / 10 / 15 / 20 分钟
// 2. 自动安排「开心热身 -> 低强度新知螺旋输入 -> 跨天科学复习 -> 场景/问答/跟读巩固」
// 3. 7种无拼写游戏形式交替出现，保持3岁宝宝好奇心
// 4. 后台记录首次作答是否一次点对，动态决定下次题型难度（2选1 -> 3选1 -> 场景/问答/开口）

import { CURRICULUM, CURRICULUM_BY_ID, STAGES, SENTENCE_INSTRUCTION, getYesNoPrompt } from './curriculum.js';
import { getTodayKey, saveState } from './storage.js';
import { buildPlazaCategories, getPlazaAudioWords } from './plaza_catalog.js';
import { TEXTBOOK_EPISODES, TEXTBOOK_ACTIVITIES, TEXTBOOK_ACT_BY_ID, resolveTextbookLine } from './textbook_episodes.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const learningItems = [...CURRICULUM, ...getPlazaAudioWords(CURRICULUM)];
export const LEARNING_ITEMS_BY_ID = Object.freeze(Object.fromEntries(learningItems.map(item => [item.id, item])));

// 每日温和新词配额（绝不填鸭，重在日复一日的轻松积累）
const NEW_ITEM_QUOTA_BY_MINUTES = {
  5: 2,
  10: 3,
  15: 4,
  20: 5,
};
const MAX_NEW_ITEMS_PER_DAY = 6;
const CONFIDENCE_WINS = 2;
const STRUGGLE_WINDOW = 3;

// Kid-SRS 复习间隔（天）
const SRS_INTERVAL_DAYS = [0, 1, 2, 5, 10, 21];
const TEXTBOOK_TYPES = ['pair_match', 'follow_steps', 'spot_contrast', 'category_pick', 'phonics_blend', 'roleplay_dialogue'];
const BRIDGE_TYPES = ['zh_to_en', 'en_to_zh', 'say_en'];
const BRIDGE_KINDS = new Set(['word', 'phrase', 'action', 'polite', 'qa', 'sentence']);
const isOralPractice = (type) => type === 'speak' || type === 'say_en';
const SCORED_TYPES = new Set(['listen', 'scene', 'letter', 'yesno', 'qa', 'reply_choice', 'build_sentence',
  'dialogue', 'story', 'zh_to_en', 'en_to_zh', ...TEXTBOOK_TYPES]);
const EPISODES = [...TEXTBOOK_EPISODES].sort((a, b) => a.stage - b.stage || a.order - b.order);
const EPISODE_BY_ID = new Map(EPISODES.map((episode) => [episode.id, episode]));
const yesNoFoilsById = new Map();
let stageActivityMatrix;
const isPictureGrid = (act) => act?.type === 'listen'
  || act?.type === 'qa' && !act.isReplyChoice && !act.isSentenceChoice;

export function isScoredActivity(type) {
  return SCORED_TYPES.has(type);
}

function shuffle(arr, rng = Math.random) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function needsReview(progress, now) {
  return progress?.needsConsolidation === true || (progress?.needsConsolidation == null
    && progress?.wrongCount > 0 && !progress.cleanStreak && (progress.nextReviewAt || 0) <= now);
}

export function getCurrentStageInfo(state) {
  const now = Date.now();
  const pending = (item) => item.assessmentMode !== 'model_only' && needsReview(state.progress?.[item.id], now);
  const isLearned = (item) => state.progress?.[item.id]?.seen > 0 && !pending(item);
  const nextUnlearned = CURRICULUM.find((item) => item.stage >= (state.placementStage || 1) && !isLearned(item));
  const stageId = nextUnlearned ? nextUnlearned.stage : STAGES[STAGES.length - 1].id;
  const stage = STAGES.find((s) => s.id === stageId) || STAGES[0];
  const stageItems = CURRICULUM.filter((i) => i.stage === stage.id);
  return {
    stage,
    stageLearned: stageItems.filter(isLearned).length,
    stageTotal: stageItems.length,
    totalLearned: CURRICULUM.filter(isLearned).length,
    totalCurriculum: CURRICULUM.length,
    pendingReviewCount: CURRICULUM.filter(pending).length,
  };
}

// 更新单个词的 Kid-SRS 掌握状态
export function recordAttempt(state, itemId, {
  wrongAttempts = 0, activityType = 'listen', zhAssisted = false, oralParticipation = true, save = true, source = 'lesson',
} = {}) {
  const now = Date.now();
  const today = getTodayKey();
  const existing = state.progress[itemId] || {
    level: 0,
    seen: 0,
    cleanStreak: 0,
    wrongCount: 0,
    lastSeenAt: 0,
    nextReviewAt: now,
    learnedDate: today,
  };

  const firstExposure = !existing.seen;
  if (CURRICULUM_BY_ID[itemId]) existing.lessonSeen = source === 'lesson' || (existing.lessonSeen ?? !firstExposure);
  const wasShaky = needsReview(existing, now);
  existing.seen = (existing.seen || 0) + 1;
  existing.lastSeenAt = now;
  if (!existing.learnedDate) existing.learnedDate = today;

  if (firstExposure) existing.nextReviewAt = now + DAY_MS;
  if (activityType === 'discover') {
    existing.level = Math.max(existing.level || 0, 1);
  } else if (isOralPractice(activityType)) {
    const field = oralParticipation ? 'spokenCount' : 'listenOnlyCount';
    existing[field] = (existing[field] || 0) + 1;
  } else if (isScoredActivity(activityType)) {
    if (wrongAttempts === 0 && !zhAssisted) {
      existing.needsConsolidation = false;
      existing.cleanStreak = (existing.cleanStreak || 0) + 1;
      if ((existing.level || 0) < 5 && existing.lastLevelUpDate !== today) {
        existing.level = Math.min(5, (existing.level || 0) + 1);
        existing.lastLevelUpDate = today;
        existing.nextReviewAt = now + SRS_INTERVAL_DAYS[existing.level] * DAY_MS;
        if (existing.level === 5) existing.lastCleanReviewDate = today;
      } else if (existing.level >= 5 && existing.lastCleanReviewDate !== today) {
        existing.lastCleanReviewDate = today;
        existing.nextReviewAt = now + SRS_INTERVAL_DAYS[5] * DAY_MS;
      } else if (wasShaky) {
        existing.nextReviewAt = now + SRS_INTERVAL_DAYS[existing.level || 1] * DAY_MS;
      }
    } else {
      existing.wrongCount = (existing.wrongCount || 0) + wrongAttempts;
      existing.cleanStreak = 0;
      if (wrongAttempts > 0) {
        existing.needsConsolidation = true;
        existing.level = Math.max(1, (existing.level || 1) - Number(wrongAttempts >= 2));
        existing.nextReviewAt = now;
      } else {
        existing.nextReviewAt = wasShaky ? now : Math.min(existing.nextReviewAt || now + DAY_MS, now + DAY_MS);
      }
    }
  }

  state.progress[itemId] = existing;
  if (save) saveState(state);
  return existing;
}

// 提取视觉唯一键（防止相同插画或相同 Emoji 在同一道题重复出现）
export function getVisualKey(item) {
  if (!item || !item.art) return '';
  if (item.art.startsWith('ico:')) {
    return 'ico:' + (item.art.split(':')[1] || item.art);
  }
  return item.art;
}

const STRICT_CATEGORY_FIRST = new Set([
  'color', 'number', 'prep', 'time', 'weather', 'feeling', 'body', 'family', 'action', 'polite',
  'phrase', 'qa', 'animal', 'food', 'clothes', 'job', 'school', 'routine', 'place', 'phonics',
  'compare', 'tense', 'life', 'vehicle', 'nature', 'toy', 'home', 'space', 'sentence', 'letter',
]);

// 挑选高质量、无歧义的视觉/语义干扰项
function pickDistractors(targetItem, count, poolIds = [], rng = Math.random, { eligible, poolOnly = false } = {}) {
  const targetVis = getVisualKey(targetItem);
  const targetWordLower = (targetItem.anchorWord || targetItem.word || '').toLowerCase();

  const canPair = (a, b) => !(a.concept && a.concept === b.concept)
    && !a.excludeDistractorIds?.includes(b.id) && !b.excludeDistractorIds?.includes(a.id);
  const isCompatibleCandidate = (it) => {
    if (!it || it.id === targetItem.id) return false;
    if (eligible && !eligible(it)) return false;
    if (!canPair(it, targetItem)) return false;
    const vis = getVisualKey(it);
    if (vis && vis === targetVis) return false;
    const candWord = (it.anchorWord || it.word || '').toLowerCase();
    if (candWord === targetWordLower) return false;

    // 句子题只能用其他句子做干扰项，绝不混入单词卡片
    if (targetItem.kind === 'sentence') return it.kind === 'sentence';
    // Stage 6 问答句只能用其他问答句做干扰项
    if (targetItem.kind === 'qa') return it.kind === 'qa';
    // 单词/动作/礼貌/词组/字母题绝不混入长句子、对话或绘本故事
    if (['sentence', 'dialogue', 'story', 'qa'].includes(it.kind)) return false;

    if (targetItem.kind === 'letter') {
      // 字母首音题仅选具象单词/字母词，且首字母绝对不能与目标字母相同
      if (it.kind !== 'word' && it.kind !== 'letter') return false;
      if (!it.art || (it.kind === 'word' &&
        ['color', 'number', 'prep', 'time', 'weather', 'feeling', 'phonics'].includes(it.category))) return false;
      const targetL = (targetItem.letter || '').toUpperCase();
      const candFirst = (candWord[0] || '').toUpperCase();
      const candL = (it.letter || candFirst).toUpperCase();
      if (targetL && (candL === targetL || candFirst === targetL)) return false;
      // 字母 X (box) 避免出现含 x 的词（如 fox / six）造成歧义
      if (targetL === 'X' && candWord.includes('x')) return false;
      if (targetL === 'Q' && /^(qu|kw)/.test(candWord)) return false;
      // C / K 同音 /k/ 尽量错开
      if ((targetL === 'C' && candFirst === 'K') || (targetL === 'K' && candFirst === 'C')) return false;
    }
    if (targetItem.kind !== 'letter' && it.kind === 'letter') return false;
    return true;
  };

  const preferredPool = poolIds
    .map((id) => LEARNING_ITEMS_BY_ID[id])
    .filter(isCompatibleCandidate);

  const fallbackPool = poolOnly ? [] : CURRICULUM.filter(
    (it) => it.stage <= targetItem.stage && isCompatibleCandidate(it)
  );

  const picked = [];
  const usedVis = new Set([targetVis]);
  const usedWords = new Set([targetWordLower]);

  const tryAdd = (candidates) => {
    for (const c of shuffle(candidates, rng)) {
      if (picked.length >= count) break;
      const vis = getVisualKey(c);
      const w = (c.anchorWord || c.word || '').toLowerCase();
      if ((vis && usedVis.has(vis)) || usedWords.has(w) || picked.some((p) => !canPair(c, p))) continue;
      if (vis) usedVis.add(vis);
      usedWords.add(w);
      picked.push(c);
    }
  };

  // 同类别高相关词优先（如颜色配颜色、数字配数字、方位配方位、动作配动作）
  if (STRICT_CATEGORY_FIRST.has(targetItem.category)) {
    tryAdd(preferredPool.filter((c) => c.category === targetItem.category));
    tryAdd(fallbackPool.filter((c) => c.category === targetItem.category));
  }

  // 同 kind 优先（如 phrase 配 phrase、polite 配 polite）
  if (['phrase', 'polite', 'action', 'qa', 'sentence'].includes(targetItem.kind)) {
    tryAdd(preferredPool.filter((c) => c.kind === targetItem.kind));
    tryAdd(fallbackPool.filter((c) => c.kind === targetItem.kind));
  }

  tryAdd(preferredPool);
  tryAdd(fallbackPool);

  // A small lesson may only introduce one sentence or sound. Fill any empty
  // choice positions with compatible peers from that same stage.
  if (poolOnly && picked.length < count && ['sentence', 'letter'].includes(targetItem.kind)) {
    tryAdd(CURRICULUM.filter((it) => it.stage === targetItem.stage
      && it.kind === targetItem.kind && isCompatibleCandidate(it)));
  }

  return picked.slice(0, count);
}

function usesSpokenReplies(item) {
  return item.roleplayChoices?.length >= 2 || (item.kind !== 'sentence'
    && (item.assessmentMode === 'roleplay' || item.kind === 'polite' || (item.kind === 'qa' && item.stage === 6)));
}

function yesNoFoils(item) {
  if (yesNoFoilsById.has(item.id)) return yesNoFoilsById.get(item.id);
  const foils = CURRICULUM.filter((other) => other.id !== item.id && other.stage <= item.stage
    && other.category === item.category && other.kind === item.kind && other.art
    && getVisualKey(other) !== getVisualKey(item) && other.word.toLowerCase() !== item.word.toLowerCase()
    && (!item.concept || item.concept !== other.concept)
    && !item.excludeDistractorIds?.includes(other.id) && !other.excludeDistractorIds?.includes(item.id)
    && !relatedMeanings.get(item.id)?.has(other.id) && !overlappingBridgeWords(item, other)
    && getYesNoPrompt(other));
  yesNoFoilsById.set(item.id, foils);
  return foils;
}

function bridgeTypesFor(item) {
  if (!BRIDGE_KINDS.has(item.kind) || !item.word?.trim() || !item.zh?.trim()) return [];
  return item.assessmentMode === 'model_only' ? ['say_en'] : BRIDGE_TYPES;
}

export function getApplicableActivityTypes(item) {
  if (!item) return [];
  const bridgeTypes = bridgeTypesFor(item);
  if (item.assessmentMode === 'model_only') return ['discover', 'speak', ...bridgeTypes];
  if (item.kind === 'sentence') return [
    'discover',
    ...(item.sentenceBlocks?.length >= 2 ? ['build_sentence'] : []),
    ...(usesSpokenReplies(item) ? ['reply_choice'] : item.qaQuestion ? ['qa'] : []),
    'speak', ...bridgeTypes,
  ];
  if (usesSpokenReplies(item)) return ['discover', 'reply_choice', 'speak', ...bridgeTypes];
  if (item.contrastOpts?.length) return ['discover', 'spot_contrast', 'speak', ...bridgeTypes];
  if (item.kind === 'story') return ['story'];
  if (item.kind === 'dialogue') return ['discover', 'dialogue', 'speak'];
  if (item.kind === 'letter') return ['discover', 'letter', 'speak'];
  return [
    'discover', 'listen',
    ...(item.sceneId && item.scenePrompt ? ['scene'] : []),
    ...(getYesNoPrompt(item) && yesNoFoils(item).length ? ['yesno'] : []),
    ...(item.qaQuestion ? ['qa'] : []),
    'speak', ...bridgeTypes,
  ];
}

export function getStageActivityMatrix() {
  if (stageActivityMatrix) return stageActivityMatrix;
  const episodes = TEXTBOOK_ACTIVITIES.map((def) => {
    const episode = EPISODE_BY_ID.get(def.lessonId);
    const title = def.browseTitle;
    return { id: def.id, lessonId: def.lessonId, stage: def.stage ?? episode?.stage, episodeTitle: episode?.title,
      word: (typeof title === 'string' ? title : title?.en || title?.zh) || def.id };
  });
  const previousBridgeItems = {};
  stageActivityMatrix = STAGES.map((stage) => {
    const itemsByType = {};
    for (let i = 0; i < episodes.length; i += 1) {
      if (episodes[i].stage !== stage.id) continue;
      (itemsByType[TEXTBOOK_ACTIVITIES[i].type] ||= []).push(episodes[i]);
    }
    for (const item of CURRICULUM) {
      if (item.stage !== stage.id) continue;
      for (const type of getApplicableActivityTypes(item)) (itemsByType[type] ||= []).push(item);
    }
    // The alphabet-only stage still revisits the language learned before it.
    for (const type of BRIDGE_TYPES) {
      if (itemsByType[type]) previousBridgeItems[type] = itemsByType[type];
      else if (previousBridgeItems[type]) itemsByType[type] = [...previousBridgeItems[type]];
    }
    return { stage, stageId: stage.id, types: Object.keys(itemsByType), itemsByType };
  });
  return stageActivityMatrix;
}

function materializeLine(lineId, prefix) {
  const line = lineId && resolveTextbookLine(lineId);
  return line ? {
    [`${prefix}Clip`]: line.enClip, [`${prefix}Text`]: line.en,
    [`${prefix}ZhClip`]: line.zhClip, [`${prefix}ZhText`]: line.zh,
  } : {};
}

export function buildTextbookActivity(def, rng = Math.random) {
  if (!def || !TEXTBOOK_TYPES.includes(def.type)) return null;
  const trackItemIds = [...(def.trackItemIds || [])];
  const act = {
    ...def, isTextbook: true, trackItemIds,
    episode: EPISODE_BY_ID.get(def.lessonId),
    item: CURRICULUM_BY_ID[trackItemIds[0]] || CURRICULUM[0],
    ...materializeLine(def.promptLine, 'prompt'),
    ...materializeLine(def.hintLine, 'hint'),
    ...materializeLine(def.resolveLine, 'resolve'),
    ...materializeLine(def.answerLine || def.resolveLine || def.outroLine, 'answer'),
    ...materializeLine(def.outroLine, 'outro'),
  };
  if (def.pairs) {
    act.pairs = def.pairs.map((pair) => ({
      ...pair, ...materializeLine(pair.leftLine, 'left'), ...materializeLine(pair.rightLine, 'right'),
    }));
    act.rightPairs = shuffle(act.pairs, rng);
  }
  if (def.targets) act.targets = shuffle(def.targets, rng).map((target) => ({ ...target, ...materializeLine(target.labelLine, 'label') }));
  if (def.steps) act.steps = def.steps.map((step) => ({ ...step, ...materializeLine(step.recapLine, 'recap') }));
  if (def.options) act.options = shuffle(def.options, rng).map((opt) => ({ ...opt, ...materializeLine(opt.line, 'label') }));
  if (def.slots) act.slots = [...def.slots];
  if (def.tiles) act.tiles = shuffle(def.tiles, rng).map((tile) => ({ ...tile, ...materializeLine(tile.line, 'sound') }));
  if (def.turns) act.turns = def.turns.map((turn) => ({
    ...turn, ...materializeLine(turn.speakerLine, 'prompt'), ...materializeLine(turn.hintLine, 'hint'),
    replies: shuffle(turn.replies, rng).map((reply) => ({
      ...reply, ...materializeLine(reply.line, 'reply'),
    })),
  }));
  return act;
}

export function buildPreviewActivity(stageId, actType, itemIdx = 0, opts = {}) {
  const matrix = getStageActivityMatrix().find((row) => row.stageId === Number(stageId))?.itemsByType;
  const type = actType === 'qa' && !matrix?.qa ? 'reply_choice' : actType;
  const item = matrix?.[type]?.[itemIdx];
  if (!item) return null;
  // Repeatable for a given fixture, but mix answer positions across items.
  let seed = 5381;
  for (const char of `${item.id}:${type}`) seed = (Math.imul(seed, 33) ^ char.charCodeAt(0)) >>> 0;
  const rng = opts.rng || (() => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  });
  const def = TEXTBOOK_ACT_BY_ID[item.id];
  return def ? buildTextbookActivity(def, rng) : buildActivity(item, type, [], opts.level ?? 2, { ...opts, rng });
}

// These pairs express the same conversational intent without a scene.
export const MEANING_GROUPS = [
  ['p_sorry', 'p_excuse_me'], ['q_water_please', 'sp_s4_water_please', 's7_iwant_water'],
  ['sp_s4_my_name', 'sp_s1_im_milo', 'q_im_milo'], ['p_byebye', 'p_see_you_soon', 'p_see_you_tomorrow', 'p_have_a_nice_day'],
  ['f_sleepy', 'q_im_sleepy', 'sp_s4_sleepy_now', 'f_tired', 'sp_s4_feel_tired'],
  ['f_happy', 'q_im_happy', 'sp_s4_happy_today'], ['p_help_me', 'q_can_you_help'],
  ['sp_s4_three_years_old', 'q_im_three'], ['p_thankyou', 'p_thank_you_very_much'],
  ['p_goodnight', 'p_sweet_dreams'], ['w_mug', 's8_cup'], ['w_coat', 'w_jacket'],
  ['p_your_turn', 'p_after_you'], ['p_full_thank_you', 'q_no_thank_you', 'q_full_now', 'f_full'],
  ['q_yes_please', 'q_want_orange_juice'], ['q_can_swim', 'sp_s3_can_swim', 's7_ican_swim'],
  ['q_shoes_mine', 'q_its_mine'], ['q_whos_grandma', 'sp_s1_this_is_grandma', 'w_grandma', 's11_visit_grandma_phrase'],
  ['q_whos_grandpa', 'sp_s1_this_is_grandpa', 'w_grandpa'], ['w_sea', 's12_ocean'],
  ['a_sleep', 's3_go_sleep'], ['s9_make_bed', 's9_make_the_bed'], ['s8_under', 's8_below'],
  ['s8_in', 's8_inside'], ['s8_nextto', 's8_close_to'], ['sp_s1_its_sweet', 'q_so_sweet'],
  ['s9_time_7', 'sp_s9_seven_oclock'], ['s10_weather_sunny', 'sp_s10_sunny_and_warm'],
  ['q_want_orange_juice', 'sp_s6_pass_orange_juice'], ['s5_wash_face', 'sp_s1_wash_face'],
  ['s8_rug', 's8_mat'], ['w_bike', 's7_ride_bike', 'sp_s3_ride_bike'],
  ['w_ship', 'w_boat'], ['s8_jet', 'w_plane'], ['w_hat', 's8_cap'], ['s8_jam', 'w_jelly'],
  ['s8_circle', 'f_round'], ['s8_gold', 'w_yellow'], ['s8_silver', 's8_gray'],
  ['s10_sunny', 's3_sunny_day'], ['w_rain', 's10_rainy', 's3_rainy_day', 's10_rainy_morning'],
  ['w_wind', 's10_windy'], ['w_snow', 's10_snowy'], ['w_cloud', 's10_cloudy', 's10_cloudy_sky'],
  ['s5_brush_teeth', 's9_brush', 's9_brush_twice', 's9_i_brush_my_teeth_before_bed'],
  ['s9_bath', 's9_take_a_shower'], ['s9_water_the_plants', 's9_he_is_watering_the_green_plants', 's12_water_plants'],
  ['s9_set_table', 's9_i_help_mom_set_the_table'],
  ['c_wash_hands', 'sp_s6_wash_our_hands'], ['s5_pack_bag', 's9_packing'],
  ['s11_fut_visit', 's11_next_week_we_will_visit_grandma', 's11_visit_grandma_phrase'],
  ['s11_take_photos', 's11_dad_took_funny_photos_of_us'], ['s11_bake_cookies', 's11_mom_and_i_baked_sweet_cookies'],
  ['s11_go_camping', 's11_last_weekend_we_went_camping'],
  ['s7_thisis_book', 'sp_s3_my_book'], ['sp_s6_its_ball', 'sp_s3_my_ball'],
  ['s9_ing_read', 'sp_s9_reading_a_book'], ['sp_s9_drawing_a_picture', 's9_drawing', 's5_draw_picture'],
  ['s5_sing_song', 's9_singing'], ['s9_ing_play', 's9_we_are_playing_soccer_outside'],
  ['s3_go_sleep', 's9_go_bed_early', 'q_time_bed'], ['s9_breakfast', 's5_eat_breakfast'],
  ['f_hungry', 'q_im_hungry'], ['f_thirsty', 'q_im_thirsty'], ['s12_careful', 'p_be_careful'],
  ['p_hello', 'p_nice_to_meet_you'], ['s12_helpful', 'p_let_me_help'],
  ['q_i_like_apples', 'sp_s5_favorite_fruit'],
  ['q_color_purple', 'sp_s1_its_purple'], ['s12_dentist', 's7_doctor'], ['w_bedroom', 's7_bed'],
];
const relatedMeanings = new Map();
for (const group of MEANING_GROUPS) {
  for (const id of group) {
    if (!relatedMeanings.has(id)) relatedMeanings.set(id, new Set());
    for (const peer of group) relatedMeanings.get(id).add(peer);
  }
}

// Exclude a word or plural embedded in another answer, such as grandma / visit Grandma.
const bridgeText = text => text.normalize('NFKC').toLowerCase().replace(/[’‘]/g, "'")
  .replace(/[^\p{L}\p{N}']+/gu, ' ').trim();
const bridgeForms = new Map(learningItems.map(item => {
  const english = bridgeText(item.word).split(' ').map(word =>
    word.length > 3 && !word.endsWith('ss') ? word.replace(/ies$/, 'y').replace(/s$/, '') : word
  ).join(' ');
  return [item.id, { en: ' ' + english + ' ', zh: bridgeText(item.zh).replace(/ /g, '') }];
}));
function overlappingBridgeWords(a, b) {
  const left = bridgeForms.get(a.id);
  const right = bridgeForms.get(b.id);
  if (!left || !right) return false;
  return left.en.includes(right.en) || right.en.includes(left.en)
    || left.zh.includes(right.zh) || right.zh.includes(left.zh);
}

function buildBridgeActivity(item, type, knownIds, rng, poolOnly) {
  const model = { answerClip: `${item.id}__word`, answerText: item.word };
  if (type === 'say_en') return {
    item, type, badge: '听中文说英语', ...model,
    promptClip: `${item.id}__zh_say`, promptText: `试着用英语说：“${item.zh}”`, promptLang: 'zh-CN',
  };

  const chineseChoices = type === 'en_to_zh';
  const spokenEnglish = (candidate) => (candidate.kind === 'qa' && candidate.qaAnswer) || candidate.word;
  const asChoice = (candidate) => ({
    id: candidate.id,
    text: chineseChoices ? candidate.zh : spokenEnglish(candidate),
    clipKey: `${candidate.id}__${chineseChoices ? 'zh_meaning' : (candidate.kind === 'qa' && candidate.qaAnswer) ? 'qa_a' : 'word'}`,
    lang: chineseChoices ? 'zh-CN' : 'en-US',
    correct: candidate === item,
  });
  const normalize = (text) => text.normalize('NFKC').toLowerCase().replace(/[\p{P}\p{Z}\s]/gu, '');
  const knownItems = knownIds.map((id) => LEARNING_ITEMS_BY_ID[id]).filter(Boolean);
  const pool = poolOnly ? knownItems : [...new Set([...knownItems, ...CURRICULUM])];
  const similar = (candidate) => Number(candidate.kind === item.kind) * 4
    + Number(candidate.stage === item.stage) * 2 + Number(candidate.category === item.category);
  const selected = [item];
  const maxChoices = item.stage <= 4 ? 2 : 3;
  for (const candidate of shuffle(pool, rng).sort((a, b) => similar(b) - similar(a))) {
    if (candidate.stage > item.stage || !bridgeTypesFor(candidate).includes(type)) continue;
    if (selected.some((other) => other.id === candidate.id
      || relatedMeanings.get(other.id)?.has(candidate.id)
      || overlappingBridgeWords(other, candidate)
      || (other.concept && other.concept === candidate.concept)
      || other.excludeDistractorIds?.includes(candidate.id) || candidate.excludeDistractorIds?.includes(other.id)
      || normalize(spokenEnglish(other)) === normalize(spokenEnglish(candidate))
      || normalize(other.zh) === normalize(candidate.zh))) continue;
    selected.push(candidate);
    if (selected.length >= maxChoices) break;
  }
  if (selected.length < 2) return null;
  return {
    item, type, ...model,
    badge: chineseChoices ? '听英文选意思' : '听中文选英文',
    promptClip: chineseChoices ? model.answerClip : `${item.id}__zh_cue`,
    promptText: chineseChoices ? item.word : `用英语怎么说：“${item.zh}”？`,
    promptLang: chineseChoices ? 'en-US' : 'zh-CN',
    turnStyle: item.stage <= 4 ? 'audio_first' : 'text_first',
    choices: shuffle(selected.map(asChoice), rng),
  };
}

// 构建单道互动题数据结构
export function buildActivity(item, type, knownIds = [], level = 1, opts = {}) {
  if (!item) return null;
  if (['listen', 'scene', 'qa'].includes(type)) {
    if (usesSpokenReplies(item)) type = 'reply_choice';
    else if (item.kind !== 'sentence' && item.contrastOpts?.length) type = 'spot_contrast';
  }
  if (!getApplicableActivityTypes(item).includes(type)) return null;
  const rng = opts.rng || Math.random;
  if (BRIDGE_TYPES.includes(type)) return buildBridgeActivity(item, type, knownIds, rng, opts.poolOnly);
  const distract = (count) => pickDistractors(item, count, knownIds, rng, { poolOnly: opts.poolOnly });
  const shuffled = (items) => shuffle(items, rng);
  const distractorCount =
    type === 'scene'
      ? 2
      : type === 'letter'
      ? 2
      : level <= 1
      ? 1 // 2选1，零压力建立信心
      : level === 2
      ? 2 // 3选1
      : 3; // 4选1（熟练后）

  if (type === 'discover') {
    return {
      type: 'discover',
      item,
      badge: '认识新词',
      promptClip: `${item.id}__intro`,
      promptText: item.introText,
    };
  }

  if (type === 'reply_choice') {
    const answerText = item.qaAnswer || item.word;
    const answerClip = `${item.id}__${item.qaAnswer ? 'qa_a' : 'word'}`;
    const foils = item.roleplayChoices?.length ? [] : pickDistractors(item, 2, knownIds, rng, {
      eligible: (other) => other.kind === item.kind && other.stage <= item.stage,
    });
    const replies = item.roleplayChoices?.length ? item.roleplayChoices : [
      { text: answerText, correct: true, key: answerClip },
      ...foils.map((foil) => ({ text: foil.qaAnswer || foil.word, correct: false, key: `${foil.id}__${foil.qaAnswer ? 'qa_a' : 'word'}` })),
    ];
    if (replies.length < 2) return null;
    return {
      type, item, isReplyChoice: true, turnStyle: 'audio_first', badge: '听听怎么回答',
      promptClip: `${item.id}__${item.qaQuestion ? 'qa_q' : 'ask'}`,
      promptText: item.qaQuestion || item.askText,
      answerClip, answerText,
      choices: shuffled(replies.map((reply, index) => {
        return { ...reply, id: `reply_${index}`, key: reply.key || reply.clip || `${item.id}__rp_${index}` };
      })),
    };
  }

  if (type === 'spot_contrast') {
    return {
      type, item, badge: '仔细比一比',
      options: shuffled(item.contrastOpts),
      promptClip: `${item.id}__${item.askText ? 'ask' : 'qa_q'}`,
      promptText: item.askText || item.qaQuestion,
      answerClip: `${item.id}__word`, answerText: item.word,
    };
  }

  if (type === 'letter' && item.kind === 'letter') {
    const distractors = distract(2);
    return {
      type: 'letter',
      item,
      badge: '字母发音',
      options: shuffled([item, ...distractors]),
      promptClip: `${item.id}__ask`,
      promptText: item.askText,
    };
  }

  if (type === 'scene' && item.sceneId && item.scenePrompt) {
    const distractors = distract(2);
    if (!distractors.length) return null;
    return {
      type: 'scene',
      item,
      sceneId: item.sceneId,
      badge: '生活场景',
      options: shuffled([item, ...distractors]),
      promptClip: `${item.id}__scene`,
      promptText: item.scenePrompt,
    };
  }

  if (type === 'yesno') {
    const ynPrompt = getYesNoPrompt(item);
    if (ynPrompt) {
      const isMatch = opts.forceYesNoMatch ?? (rng() < 0.5);
      const allFoils = yesNoFoils(item);
      const knownFoils = allFoils.filter((foil) => knownIds.includes(foil.id));
      const foils = knownFoils.length || opts.poolOnly ? knownFoils : allFoils;
      if (!foils.length && (opts.poolOnly || !isMatch)) return null;
      const shownItem = isMatch ? item : foils[Math.floor(rng() * foils.length)];
      return {
        type: 'yesno',
        item,
        shownItem,
        expectedYes: isMatch,
        badge: '小熊问你答',
        promptClip: `${item.id}__isthis`,
        promptText: ynPrompt.en,
      };
    }
  }

  if (type === 'qa' && item.qaQuestion) {
    const distractors = distract(2);
    if (!distractors.length) return null;
    return {
      type: 'qa',
      item,
      isSentenceChoice: item.kind === 'sentence',
      badge: '趣味问答',
      options: shuffled([item, ...distractors]),
      promptClip: `${item.id}__qa_q`,
      promptText: item.qaQuestion,
      answerClip: `${item.id}__${item.qaAnswer ? 'qa_a' : 'word'}`,
      answerText: item.qaAnswer || item.word,
    };
  }

  if (type === 'dialogue' && item.kind === 'dialogue') {
    const choices = shuffled([
      { id: 'best', text: item.bestReply, key: `${item.id}__dlg_a`, correct: true },
      ...(item.dialogueDistractors || []).map((d, idx) => ({
        id: `d_${idx}`, key: `${item.id}__dlg_d${idx}`,
        text: d.text,
        correct: false,
      })),
    ]).map((choice, index) => ({ ...choice, marker: String.fromCharCode(65 + index) }));
    return {
      type: 'dialogue',
      item,
      badge: '情景对话',
      miloSays: item.miloSays,
      choices,
      promptClip: `${item.id}__dlg_q`,
      promptText: item.miloSays,
      answerClip: `${item.id}__dlg_a`,
      answerText: item.bestReply,
    };
  }

  if (type === 'story' && item.kind === 'story') {
    const choices = shuffled([
      { id: 'best', text: item.storyAnswer, key: `${item.id}__story_a`, correct: true },
      ...(item.storyWrongChoices || []).map((d, idx) => ({
        id: `w_${idx}`, key: `${item.id}__story_w${idx}`,
        text: d.text,
        correct: false,
      })),
    ]).map((choice, index) => ({ ...choice, marker: String.fromCharCode(65 + index) }));
    return {
      type: 'story',
      item,
      badge: '绘本故事',
      storyText: item.storyText,
      question: item.storyQuestion,
      choices,
      storyClip: `${item.id}__story`,
      promptClip: `${item.id}__story_q`,
      promptText: item.storyQuestion,
      answerClip: `${item.id}__story_a`,
      answerText: item.storyAnswer,
    };
  }

  if (type === 'build_sentence' && item.kind === 'sentence' && Array.isArray(item.sentenceBlocks) && item.sentenceBlocks.length >= 2) {
    const blocks = item.sentenceBlocks.map((text, idx) => ({
      id: `b_${idx}`, text, order: idx, clipKey: `${item.id}__blk_${idx}`,
    }));
    const shuffledBlocks = shuffled(blocks);
    if (shuffledBlocks.every((b, i) => b.text === blocks[i].text)) {
      const other = shuffledBlocks.findIndex((b) => b.text !== blocks[0].text);
      if (other !== -1) [shuffledBlocks[0], shuffledBlocks[other]] = [shuffledBlocks[other], shuffledBlocks[0]];
    }
    return {
      type: 'build_sentence',
      item,
      badge: '点词成句',
      expectedBlocks: blocks,
      shuffledBlocks,
      promptClip: item.buildPrompt ? `${item.id}__build` : 'sys_build_sentence',
      promptText: item.buildPrompt || SENTENCE_INSTRUCTION,
      answerClip: `${item.id}__word`,
      answerText: item.word,
    };
  }

  if (type === 'speak') {
    return {
      type: 'speak',
      item,
      badge: '开口跟读',
      promptClip: `${item.id}__word`,
      promptText: item.speakShort || item.word,
    };
  }

  // Default: listen (听力选图)
  const distractors = distract(distractorCount);
  if (!distractors.length) return null;
  return {
    type: 'listen',
    item,
    badge: '听音选图',
    options: shuffled([item, ...distractors]),
    promptClip: `${item.id}__ask`,
    promptText: item.askText || `Which one is ${item.word}?`,
  };
}

// Recovery is a recognition check, even for mechanics normally built with
// three or four options. Keep exactly one correct answer and one foil.
function buildScaffold(item, poolIds, rng, previous) {
  const applicable = getApplicableActivityTypes(item);
  const types = ['listen', 'yesno', 'reply_choice', 'qa', 'letter', 'spot_contrast',
    'build_sentence', 'dialogue', 'story', 'zh_to_en', 'en_to_zh']
    .filter((type) => applicable.includes(type) && (type !== 'build_sentence' || item.sentenceBlocks.length === 2));
  const sameTarget = previous?.item.id === item.id;
  if (sameTarget && ['zh_to_en', 'en_to_zh'].includes(previous.type)) {
    const reverse = previous.type === 'zh_to_en' ? 'en_to_zh' : 'zh_to_en';
    types.sort((a, b) => Number(b === reverse) - Number(a === reverse));
  } else if (sameTarget) types.sort((a, b) => Number(a === previous.type) - Number(b === previous.type));
  for (const poolOnly of [true, false]) {
    for (const type of types) {
      const forceYesNoMatch = sameTarget && previous.type === 'yesno' ? !previous.expectedYes : undefined;
      const act = buildActivity(item, type, poolIds, 1, { rng, poolOnly, forceYesNoMatch });
      if (!act) continue;
      if (act.type === 'yesno' || act.type === 'build_sentence') return { ...act, level: 1 };
      const field = act.choices ? 'choices' : 'options';
      const choices = act[field] || [];
      const correct = choices.find((option) => option.correct === true || option.id === item.id);
      const foil = choices.find((option) => option !== correct && !option.correct);
      if (!correct || !foil) continue;
      const pair = choices.filter((option) => option === correct || option === foil);
      // Even if only one mechanic is available, don't repeat the same layout.
      if (sameTarget && type === previous.type && pair[0].id === previous[field]?.[0]?.id) pair.reverse();
      return { ...act, level: 1, [field]: pair.map((option, i) => option.marker
        ? { ...option, marker: String.fromCharCode(65 + i) } : option) };
    }
  }
  return null;
}

export function createAdaptiveSession(state, targetMinutes = 10, { rng = Math.random } = {}) {
  const startedAt = Date.now();
  const today = getTodayKey();
  const placementStage = state.placementStage || 1;
  const learnedToday = new Set((state.dailyLogs?.[today]?.newIds || []).filter(id => CURRICULUM_BY_ID[id]?.stage >= placementStage));
  const known = new Set(CURRICULUM.filter((item) => item.stage >= placementStage && state.progress[item.id]?.seen > 0).map((item) => item.id));
  for (const id of known) if (state.progress[id].learnedDate === today) learnedToday.add(id);
  const firstUnseen = CURRICULUM.find((item) => item.stage >= placementStage && !known.has(item.id));
  const stage = firstUnseen?.stage ?? STAGES.at(-1).id;
  const fragile = CURRICULUM.filter((item) => item.stage >= placementStage && item.assessmentMode !== 'model_only' && needsReview(state.progress[item.id], startedAt));
  const baseQuota = Math.max(0, Math.min(NEW_ITEM_QUOTA_BY_MINUTES[targetMinutes] || 3, MAX_NEW_ITEMS_PER_DAY - learnedToday.size));
  // Don't unlock another stage while the previous stage still has shaky items.
  const quota = fragile.length >= 3 || fragile.some((item) => item.stage < stage)
    ? 0 : fragile.length === 2 ? Math.floor(baseQuota / 2) : baseQuota;
  const hasPractice = (item) => {
    const progress = state.progress[item.id];
    return Boolean(progress.spokenCount || progress.listenOnlyCount || progress.lastLevelUpDate || progress.level >= 2);
  };
  const due = CURRICULUM.filter((item) => {
    if (!known.has(item.id)) return false;
    const progress = state.progress[item.id];
    // Return an interrupted model-only lesson to oral practice once, including
    // the listen-only option. It never enters scored remediation.
    if (item.assessmentMode === 'model_only' && (progress.spokenCount || progress.listenOnlyCount)) return false;
    return needsReview(progress, startedAt) || (progress.nextReviewAt || 0) <= startedAt;
  })
    .sort((a, b) => Number(needsReview(state.progress[b.id], startedAt)) - Number(needsReview(state.progress[a.id], startedAt))
      || Number(hasPractice(a)) - Number(hasPractice(b))
      || (state.progress[a.id].nextReviewAt || 0) - (state.progress[b.id].nextReviewAt || 0));
  const queue = [];
  const newIdsSet = new Set();
  const usedEpisodes = new Set();
  const covered = new Set();
  const practicedSet = new Set();
  const reviewedIdsSet = new Set();
  const recentTypes = [];
  let repriseAdded = false;
  let reviewBoundaryAdded = false;

  const append = (act, episode = null, phase = 'episode') => {
    if (!act || (act.adaptation !== 'carryover' && isPictureGrid(act)
      && queue.length >= 2 && queue.slice(-2).every(isPictureGrid))) return false;
    queue.push({ ...act, episode: episode || act.episode, phase });
    recentTypes.push(act.type);
    if (act.type !== 'discover') for (const id of act.trackItemIds ?? [act.item.id]) covered.add(id);
    return true;
  };
  const check = (item, poolIds, episode, phase, exclude = []) => {
    const level = state.progress[item.id]?.level || 1;
    const usedTypes = new Set(queue.filter((act) => act.episode?.id === episode?.id && act.type !== 'discover').map((act) => act.type));
    const applicable = getApplicableActivityTypes(item);
    // Model and build every new sentence even if a prior item used the same mechanic.
    const mustBuild = newIdsSet.has(item.id);
    const types = ['build_sentence', 'spot_contrast', 'reply_choice', 'story', 'dialogue',
      'letter', 'scene', 'yesno', 'qa', 'listen', 'speak']
      .filter((type) => applicable.includes(type) && !exclude.includes(type));
    types.sort((a, b) => (mustBuild ? Number(b === 'build_sentence') - Number(a === 'build_sentence') : 0)
      || Number(usedTypes.has(a)) - Number(usedTypes.has(b))
      || Number(a === queue.at(-1)?.type) - Number(b === queue.at(-1)?.type));
    return types.some((type) => append(buildActivity(item, type, poolIds, level, { rng, poolOnly: Boolean(episode) }), episode, phase));
  };
  const prerequisites = (def) => [...(def.requiresSeen || []), ...(def.trackItemIds || [])];
  const planEpisode = (episode, newItems, progress = state.progress) => {
    if (usedEpisodes.has(episode.id)) return false;
    usedEpisodes.add(episode.id);
    const start = queue.length;
    const ready = new Set(Object.keys(progress).filter((id) => progress[id]?.seen > 0));
    if (newItems.length) {
      // One familiar model can open the same scene without inserting an unrelated review.
      const familiar = episode.coreIds.find((id) => ready.has(id) && CURRICULUM_BY_ID[id]?.kind !== 'story');
      if (familiar) append(buildActivity(CURRICULUM_BY_ID[familiar], 'discover', [], 0, { rng }), episode);
    }
    for (const item of newItems) {
      if (item.kind === 'story' && item.assessmentMode !== 'model_only') continue;
      if (append(buildActivity(item, 'discover', [], 0, { rng }), episode)) ready.add(item.id);
    }
    for (const id of episode.activityIds || []) {
      const def = TEXTBOOK_ACT_BY_ID[id];
      if (def && prerequisites(def).every((itemId) => ready.has(itemId))) append(buildTextbookActivity(def, rng), episode);
    }
    const reserveIds = new Set(newItems.map((item) => item.id));
    const episodeIds = [...new Set([...episode.coreIds, ...reserveIds])];
    const poolIds = episodeIds.filter((id) => ready.has(id));
    const focus = episodeIds.map((id) => CURRICULUM_BY_ID[id]).filter((item) => item &&
      (ready.has(item.id) || reserveIds.has(item.id)));
    for (const item of focus) {
      if (!covered.has(item.id) || reserveIds.has(item.id)) check(item, poolIds, episode);
    }
    // When a short session only unlocks one authored beat, use a different local
    // interaction on a modeled item (e.g. scene delivery or a yes/no check).
    for (const item of focus) {
      const families = new Set(queue.slice(start).filter((act) => isScoredActivity(act.type))
        .map((act) => isPictureGrid(act) ? 'pictures' : act.type));
      if (families.size >= (targetMinutes <= 5 ? 3 : 4)) break;
      const used = queue.slice(start).filter((act) => act.item.id === item.id && !act.isTextbook).map((act) => act.type);
      check(item, poolIds, episode, 'episode', [...used, ...families, 'speak', ...(families.has('pictures') ? ['listen', 'qa'] : [])]);
    }
    return queue.length > start;
  };

  // Clear a few fragile items up front, before an authored episode or a bridge.
  for (const item of due.filter((item) => needsReview(state.progress[item.id], startedAt)).slice(0, 3)) {
    const scaffold = buildScaffold(item, [...known], rng);
    if (scaffold) append({ ...scaffold, adaptation: 'carryover' }, null, 'review');
  }

  // Follow the current stage's authored order; reserve only items we actually
  // intend to introduce. Legacy data without an authored home remains reachable.
  if (quota && firstUnseen) {
    const reviewStart = queue.length;
    for (const episode of EPISODES.filter((entry) => entry.stage === firstUnseen.stage)) {
      if (newIdsSet.size >= quota) break;
      const candidates = episode.coreIds.map((id) => CURRICULUM_BY_ID[id])
        .filter((item) => item?.stage === firstUnseen.stage && !known.has(item.id) && !newIdsSet.has(item.id));
      const newItems = candidates.slice(0, quota - newIdsSet.size);
      if (!newItems.length) continue;
      for (const item of newItems) newIdsSet.add(item.id);
      planEpisode(episode, newItems);
    }
    if (queue.length === reviewStart) {
      const home = EPISODE_BY_ID.get(firstUnseen.lessonId);
      const newItems = CURRICULUM.filter((item) => item.stage === firstUnseen.stage
        && !known.has(item.id) && (home ? item.lessonId === home.id : item.unit === firstUnseen.unit)).slice(0, Math.min(4, quota));
      for (const item of newItems) newIdsSet.add(item.id);
      if (home) planEpisode(home, newItems);
      else {
        for (const item of newItems) append(buildActivity(item, 'discover', [], 0, { rng }));
        for (const item of newItems) check(item, [...newItems.map((entry) => entry.id), ...known]);
      }
    }
  }

  if (!queue.length) {
    const dueEpisode = due.map((item) => EPISODES.find((episode) => episode.coreIds.includes(item.id))).find(Boolean);
    if (dueEpisode) planEpisode(dueEpisode, []);
  }
  const appendBoundary = () => {
    if (reviewBoundaryAdded) return false;
    reviewBoundaryAdded = true;
    let remaining = 2;
    for (const item of due) {
      if (!covered.has(item.id) && check(item, [...known], null, 'review') && !--remaining) break;
    }
    return remaining < 2;
  };
  appendBoundary();

  const mechanics = () => new Set(queue.filter((act) => isScoredActivity(act.type))
    .map((act) => isPictureGrid(act) ? 'pictures' : act.type));
  const appendReprise = (progress) => {
    if (repriseAdded) return false;
    const seen = (id) => progress[id]?.seen > 0;
    const existing = mechanics();
    const reprises = EPISODES.filter((episode) => episode.stage >= placementStage && episode.stage <= stage
      && !usedEpisodes.has(episode.id) && episode.coreIds.length && episode.coreIds.every(seen))
      .map((episode) => ({ episode, variety: new Set(episode.activityIds.map((id) => TEXTBOOK_ACT_BY_ID[id])
        .filter((def) => def && !existing.has(def.type) && prerequisites(def).every(seen)).map((def) => def.type)).size }));
    reprises.sort((a, b) => b.variety - a.variety || b.episode.stage - a.episode.stage);
    for (const { episode } of reprises) {
      if (!planEpisode(episode, [], progress)) continue;
      repriseAdded = true;
      return true;
    }
    return false;
  };
  if (mechanics().size < (targetMinutes <= 5 ? 3 : 4)) appendReprise(state.progress);

  // Interleave at most one bridge per three immersive activities, after the
  // learner has actually met the target and the possible answers.
  if (queue.length >= 3) {
    const immersive = [...queue];
    const ready = new Set(known);
    const recent = new Set();
    const usedItems = new Set();
    const usedTypes = new Set();
    const offset = Math.floor(rng() * BRIDGE_TYPES.length);
    for (const [index, act] of immersive.entries()) {
      if (act.type === 'discover') ready.add(act.item.id);
      for (const id of act.trackItemIds ?? [act.item.id]) {
        if (ready.has(id)) {
          recent.delete(id);
          recent.add(id);
        }
      }
      if (index + 1 < 3 * (usedTypes.size + 1) || usedTypes.size >= 2) continue;

      const poolIds = [...ready];
      const candidates = [...new Set([...recent].reverse().concat(due.map((item) => item.id), [...poolIds].reverse()))]
        .filter((id) => !usedItems.has(id) && id !== act.item.id && id !== immersive[index + 1]?.item.id);
      const types = [...BRIDGE_TYPES.slice(offset), ...BRIDGE_TYPES.slice(0, offset)].filter((type) => !usedTypes.has(type));
      let bridge;
      for (const type of types) {
        for (const id of candidates) {
          const item = CURRICULUM_BY_ID[id];
          if (!item || !bridgeTypesFor(item).includes(type)) continue;
          bridge = buildBridgeActivity(item, type, poolIds, rng, true);
          if (bridge) break;
        }
        if (bridge) break;
      }
      if (!bridge) continue;
      const position = index + 1 + usedTypes.size;
      queue.splice(position, 0, {
        ...bridge, phase: 'review', episode: EPISODE_BY_ID.get(bridge.item.lessonId),
        requiresSeen: bridge.choices?.map((choice) => choice.id) ?? [bridge.item.id],
      });
      recentTypes.splice(position, 0, bridge.type);
      usedTypes.add(bridge.type);
      usedItems.add(bridge.item.id);
    }
  }

  const targetDurationMs = targetMinutes * 60 * 1000;
  const openedEpisodes = new Set();
  const cleanHere = new Set();
  const recentChecks = [];
  let deferred = null;
  let confidenceStreak = 0;
  let injectedReviews = 0;

  const trackedIds = (act) => [...new Set(act.trackItemIds ?? [act.item.id])].filter((id) => CURRICULUM_BY_ID[id]);
  const evidenceFor = (act, details) => trackedIds(act).map((id) => {
    const observed = details.evidenceByItem?.[id];
    const attempt = { ...details, ...observed };
    const modeled = act.purpose === 'model' || CURRICULUM_BY_ID[id].assessmentMode === 'model_only'
      || (observed?.modeled && !observed.wrongAttempts);
    const activityType = !isOralPractice(act.type) && modeled ? 'discover' : act.type;
    return { id, ...attempt, activityType };
  });
  const replaceTail = (cursor, next) => {
    const removed = queue.splice(cursor + 1, queue.length, ...next);
    recentTypes.splice(cursor + 1, recentTypes.length, ...next.map((act) => act.type));
    return removed;
  };
  const asReview = (act, adaptation) => act && { ...act, phase: 'review', adaptation };

  const rebuildConfidence = (session, act, wrongAttempts, missedIds, currentState) => {
    const progress = currentState.progress;
    const now = Date.now();
    const stage = act.episode?.stage ?? act.item.stage;
    const poolIds = CURRICULUM.filter((item) => progress[item.id]?.seen > 0).map((item) => item.id);
    const familiar = poolIds.map((id) => CURRICULUM_BY_ID[id])
      .filter((item) => !missedIds.includes(item.id) && item.id !== act.item.id && !needsReview(progress[item.id], now))
      .sort((a, b) => {
        const confident = (item) => cleanHere.has(item.id) || progress[item.id].level >= 2 || progress[item.id].cleanStreak > 0;
        const relevance = (item) => Number(item.stage === stage) * 2
          + Number(act.episode ? item.lessonId === act.episode.id : item.category === act.item.category);
        return Number(confident(b)) - Number(confident(a)) || relevance(b) - relevance(a)
          || (progress[b.id].cleanStreak || 0) - (progress[a.id].cleanStreak || 0)
          || (progress[b.id].level || 0) - (progress[a.id].level || 0);
      });
    const scaffold = (id, kind) => asReview(buildScaffold(CURRICULUM_BY_ID[id], poolIds, rng, act), kind);
    let booster;
    for (const item of familiar) {
      if (missedIds.length && !(cleanHere.has(item.id) || progress[item.id].level >= 2 || progress[item.id].cleanStreak > 0)) break;
      booster = scaffold(item.id, 'anchor');
      if (booster) break;
    }
    let next;
    if (wrongAttempts > 0) {
      const retries = missedIds.map((id) => scaffold(id, 'retry')).filter(Boolean);
      const target = retries[0]?.item || CURRICULUM_BY_ID[missedIds[0]];
      // The child hears a familiar voice before being asked to try again.
      const model = target && (wrongAttempts >= 2 || !booster)
        ? asReview(buildActivity(target, 'discover', [], 1, { rng }), 'model') : null;
      if (model) model.badge = '一起听听';
      next = [model, booster, ...retries].filter(Boolean);
      const scheduled = new Set(retries.map((retry) => retry.item.id));
      next.push(...queue.slice(session.cursor + 1).filter((entry) => entry.adaptation === 'retry'
        && !scheduled.has(entry.item.id)));
    } else if (session.cursor + 1 === queue.length) {
      // A retry can be the first clean win. Offer one more easy recognition
      // check instead of using a hard queued question to test the second win.
      next = [booster || scaffold(act.item.id, 'practice')].filter(Boolean);
    }
    if (!next?.length) return;
    injectedReviews += next.filter((entry) => !queue.includes(entry)).length;
    replaceTail(session.cursor, next);
  };

  const adaptAfter = (session, act, details, evidence, currentState) => {
    const scored = evidence.filter(({ activityType }) => isScoredActivity(activityType));
    // Some authored games have no per-item score, but playing through them
    // can still reveal frustration. Don't attribute those misses to a word.
    if (!isScoredActivity(act.type) || act.purpose === 'model' || (evidence.length && !scored.length)) return;
    const checkpointMisses = Object.values(details.evidenceByItem || {})
      .reduce((sum, entry) => sum + (entry.wrongAttempts || 0), 0);
    const wrongAttempts = Math.max(details.wrongAttempts || 0, checkpointMisses);
    for (const { id, wrongAttempts: misses, zhAssisted } of scored) {
      if (misses > 0) cleanHere.delete(id);
      else if (!details.skipped && !zhAssisted) cleanHere.add(id);
    }
    const missedIds = scored.filter((entry) => entry.wrongAttempts > 0)
      .sort((a, b) => b.wrongAttempts - a.wrongAttempts || Number(newIdsSet.has(b.id)) - Number(newIdsSet.has(a.id)))
      .map(({ id }) => id);
    if (wrongAttempts > 0 && !missedIds.length && scored.length) missedIds.push(scored[0].id);
    recentChecks.push({ wrongAttempts, missedIds });
    if (recentChecks.length > STRUGGLE_WINDOW) recentChecks.shift();
    if (!deferred) {
      if (wrongAttempts < 2 && recentChecks.filter((check) => check.wrongAttempts > 0).length < 2) return;
      deferred = replaceTail(session.cursor, []);
      confidenceStreak = 0;
      // A recently missed new item gets a second chance even if the latest
      // miss was on a different item.
      const earlierNewMisses = recentChecks.slice(0, -1).flatMap((check) => check.missedIds).filter((id) => newIdsSet.has(id)
        && needsReview(currentState.progress[id], Date.now()));
      rebuildConfidence(session, act, wrongAttempts, [...new Set([...missedIds, ...earlierNewMisses])].slice(0, 2), currentState);
      return;
    }
    confidenceStreak = scored.length && wrongAttempts === 0 && !details.skipped && scored.some((entry) => !entry.zhAssisted) ? confidenceStreak + 1 : 0;
    if (confidenceStreak >= CONFIDENCE_WINS) {
      const remainingRetries = queue.slice(session.cursor + 1).filter((entry) => entry.adaptation === 'retry');
      replaceTail(session.cursor, [...remainingRetries, ...deferred]);
      deferred = null;
      recentChecks.length = 0;
      return;
    }
    rebuildConfidence(session, act, wrongAttempts, missedIds.slice(0, 2), currentState);
  };

  return {
    targetMinutes,
    targetDurationMs,
    startedAt,
    queue,
    cursor: 0,
    completedCursor: -1,
    starsEarned: 0,
    completedCount: 0,
    newIdsSet,
    reviewedIdsSet,
    practicedSet,
    knownIds: [...known, ...newIdsSet],
    recentTypes,
    newItemQuota: quota,

    getAdaptationState() {
      const pausedIds = new Set();
      const pausedEpisodes = new Set();
      for (const act of deferred || []) {
        const ids = [...trackedIds(act), ...(act.requiresSeen ?? [])];
        for (const id of ids) if (!state.progress[id]?.seen) pausedIds.add(id);
        if (act.episode && !openedEpisodes.has(act.episode.id)) pausedEpisodes.add(act.episode.id);
      }
      return {
        mode: deferred ? 'consolidate' : 'normal',
        confidenceStreak, pausedNewItems: pausedIds.size, pausedEpisodes: pausedEpisodes.size, injectedReviews,
      };
    },

    getElapsedMs() {
      return Date.now() - this.startedAt;
    },

    getProgressRatio() {
      return Math.min(1, this.getElapsedMs() / this.targetDurationMs);
    },

    // 核心需求 1：到时间后不打断当前题，当前题答完就结束！
    isTimeUp() {
      return this.getElapsedMs() >= this.targetDurationMs;
    },

    currentActivity() {
      while (true) {
        if (this.cursor >= this.queue.length && (deferred || this.isTimeUp() || !this.appendFunEncore(state))) return undefined;
        const act = this.queue[this.cursor];
        const previous = this.queue[this.completedCursor];
        // Prerequisites can hide intervening entries in the restored queue.
        // Compare with the recovery the learner actually saw.
        if (this.completedCursor < this.cursor && previous?.adaptation && !act.adaptation && !act.isTextbook
          && previous.type === act.type && previous.item.id === act.item.id) {
          this.cursor += 1;
          continue;
        }
        // A planned model is not evidence until the child actually completes it.
        const requiresSeen = act.isTextbook ? prerequisites(act) : act.requiresSeen;
        if (!requiresSeen || requiresSeen.every((id) => state.progress[id]?.seen > 0)) {
          if (act.episode) openedEpisodes.add(act.episode.id);
          return act;
        }
        this.cursor += 1;
      }
    },

    upcomingActivities(count = 2) {
      return this.queue.slice(this.cursor + 1, this.cursor + 1 + count);
    },

    appendFunEncore(currentState) {
      if (this.encoreUsed) return false;
      this.encoreUsed = true;
      const seen = (id) => currentState.progress[id]?.seen > 0;
      if (appendReprise(currentState.progress)) return true;
      if (this.queue.length) return false;
      const familiar = CURRICULUM.find((item) => item.stage >= placementStage && seen(item.id));
      return familiar ? check(familiar, [...known], null, 'review')
        || append(buildActivity(familiar, 'discover', [], 0, { rng }), null, 'review') : false;
    },

    skipCurrent(currentState = state, details = {}) {
      if (this.completedCursor === this.cursor) return;
      const act = this.queue[this.cursor];
      this.completedCursor = this.cursor;
      if (!act) return;
      if (!(details.wrongAttempts > 0)) {
        if (deferred && isScoredActivity(act.type)) confidenceStreak = 0;
        return;
      }
      const evidence = evidenceFor(act, details);
      // A skipped multi-step activity has no reliable per-target result.
      if (evidence.length === 1 && isScoredActivity(evidence[0].activityType)) {
        const { id, ...attempt } = evidence[0];
        recordAttempt(currentState, id, attempt);
      }
      if (!this.isTimeUp()) adaptAfter(this, act, { ...details, skipped: true }, evidence, currentState);
    },

    completeCurrent(currentState, attempt = {}) {
      if (this.completedCursor === this.cursor) return { finished: this.isTimeUp() };
      const act = this.currentActivity();
      if (!act) return { finished: true };
      const details = typeof attempt === 'number' ? { wrongAttempts: attempt } : attempt;
      const evidence = evidenceFor(act, details);
      this.completedCursor = this.cursor;
      for (const { id, ...observed } of evidence) {
        recordAttempt(currentState, id, { ...observed, save: false });
        this.practicedSet.add(id);
        if (!this.newIdsSet.has(id)) this.reviewedIdsSet.add(id);
      }
      if (evidence.length) saveState(currentState);
      this.completedCount += 1;
      this.starsEarned += 1;
      const finished = this.isTimeUp();
      if (!finished) adaptAfter(this, act, details, evidence, currentState);
      return { finished };
    },

    advanceCurrent() {
      if (this.completedCursor === this.cursor) this.cursor += 1;
    },

    buildSummary() {
      const elapsedSec = Math.max(1, Math.round(this.getElapsedMs() / 1000));
      const newIds = Array.from(this.newIdsSet).filter((id) => this.practicedSet.has(id));
      const reviewedIds = Array.from(this.reviewedIdsSet).filter((id) => this.practicedSet.has(id));
      return {
        targetMinutes: this.targetMinutes,
        elapsedSec,
        starsEarned: this.starsEarned,
        completedCount: this.completedCount,
        newIds,
        reviewedIds,
        allPracticedIds: Array.from(this.practicedSet),
      };
    },
  };
}

// Short sessions advance by answered questions. Diagnostic evidence stays local
// to the run until all questions have been answered.
function questionSession(mode, count, queue, nextQuestion) {
  const results = [];
  return {
    mode, queue, results, count, cursor: 0, completedCount: 0, starsEarned: 0,
    currentActivity() { return queue[this.cursor]; },
    upcomingActivities(n) { return queue.slice(this.cursor + 1, this.cursor + 1 + n); },
    getProgressRatio() { return results.length / count; },
    isTimeUp() { return results.length === count; },
    advanceCurrent() { this.cursor = results.length; },
    completeCurrent(state, details = {}) {
      const act = this.currentActivity();
      if (act && results.length === this.cursor) {
        const { wrongAttempts = 0, zhAssisted = false, evidenceByItem, oralParticipation = true, skipped = false } = details;
        const itemIds = act.trackItemIds ?? [act.item.id];
        results.push({ itemId: act.item.id, itemIds, activityId: act.id, type: act.type,
          word: act.browseTitle || act.item.anchorWord || act.item.word, stage: act.bandStage || act.item.stage,
          choices: act.options?.length || act.choices?.length || 2, wrongAttempts, zhAssisted, skipped, evidenceByItem });
        if (mode !== 'assessment' && mode !== 'vocab') {
          for (const id of itemIds) {
            const evidence = evidenceByItem?.[id];
            recordAttempt(state, id, { wrongAttempts, zhAssisted, oralParticipation, ...evidence,
              source: mode, activityType: evidence?.modeled || LEARNING_ITEMS_BY_ID[id]?.assessmentMode === 'model_only'
                ? 'discover' : act.type, save: false });
          }
          saveState(state);
        }
        this.completedCount = results.length;
        this.starsEarned += 1;
        if (nextQuestion && !this.isTimeUp()) queue.push(nextQuestion(results));
      }
      return { finished: this.isTimeUp() };
    },
  };
}

export function createPlazaCategorySession(state, categoryId, { rng = Math.random } = {}) {
  const category = buildPlazaCategories(CURRICULUM, state.progress).find(cat => cat.id === categoryId);
  if (!category) return null;
  const cards = shuffle(category.cards, rng);
  const newCards = cards.filter(card => card.status === 'unseen').slice(0, 3);
  const focus = [...newCards, ...cards.filter(card => card.status !== 'unseen')].slice(0, 5);
  const ids = cards.map(card => card.id);
  const queue = newCards.map(card => buildActivity(card.item, 'discover', ids, 1, { rng }));
  const checks = ['listen', 'zh_to_en', 'yesno', 'en_to_zh', 'say_en'];
  for (let i = 0; queue.length < 8; i++) {
    const { item } = focus[i % focus.length];
    const types = [checks[i % checks.length], 'listen', 'en_to_zh', 'letter', 'say_en'];
    let act;
    for (const type of types) {
      act = buildActivity(item, type, ids, 1 + (i % 2), { rng, poolOnly: true });
      if (act) break;
    }
    queue.push(act || buildActivity(item, 'discover'));
  }
  return Object.assign(questionSession('plaza', 8, queue), { categoryId, title: category.title });
}

export function getWeakItems(state) {
  const candidates = [];
  for (const [id, p] of Object.entries(state.progress || {})) {
    const item = LEARNING_ITEMS_BY_ID[id];
    if (!item || !p || item.assessmentMode === 'model_only') continue;
    if (!p.needsConsolidation && !(p.seen && (!p.cleanStreak || p.level <= 2))) continue;
    const weakness = (p.needsConsolidation ? 100 : 0) + Math.min(8, p.wrongCount || 0) * 2
      + (!p.cleanStreak ? 8 : 0) + 5 - (p.level || 0) - Math.min(5, p.cleanStreak || 0);
    candidates.push({ ...item, weakness });
  }
  return candidates.sort((a, b) => b.weakness - a.weakness || a.id.localeCompare(b.id));
}

export function createWeaknessSession(state, { rng = Math.random } = {}) {
  const items = getWeakItems(state).slice(0, 4).map(item => LEARNING_ITEMS_BY_ID[item.id]);
  if (!items.length) return null;
  const queue = items.slice(0, 2).map(item => buildActivity(item, 'discover', [], 1, { rng })
    || { type: 'discover', item, badge: '再听一遍', promptText: item.storyText, promptClip: item.id + '__story' });
  const ids = items.map(item => item.id);
  const types = ['spot_contrast', 'reply_choice', 'build_sentence', 'listen', 'zh_to_en', 'en_to_zh', 'letter', 'dialogue', 'story'];
  const count = Math.min(8, 5 + items.length);
  for (let i = 0; queue.length < count; i++) {
    const item = items[i % items.length];
    const previous = queue.filter(act => act.item.id === item.id).map(act => act.type);
    const ordered = [...types].sort((a, b) => Number(previous.includes(a)) - Number(previous.includes(b)));
    const level = i < items.length ? 1 : 2;
    const act = ordered.reduce((chosen, type) => chosen || buildActivity(item, type, ids, level, { rng }), null);
    if (!act) throw new Error('No weakness check for ' + item.id);
    queue.push({ ...act, level });
  }
  return Object.assign(questionSession('weakness', count, queue), { title: '弱项特训' });
}

export function createStageAssessment(state, stageId, { rng = Math.random } = {}) {
  const stage = getStageActivityMatrix().find(s => s.stageId === Number(stageId));
  if (!stage) return null;
  const used = new Set();
  const queue = [];
  // Alphabet and conversation stages use their own sound/phrase material.
  const lex = ['listen', 'letter', 'en_to_zh'];
  const contrast = ['spot_contrast', 'phonics_blend'];
  const production = ['build_sentence', 'reply_choice'];
  const comprehension = ['story', 'roleplay_dialogue', 'spot_contrast', 'phonics_blend'];
  for (const family of [lex, contrast, production, lex, comprehension, lex, production, contrast, lex, comprehension]) {
    let act;
    const types = shuffle(family, rng);
    if (family === contrast) types.push('zh_to_en');
    for (const type of types) {
      const entries = shuffle(stage.itemsByType[type] || [], rng);
      for (const entry of entries) {
        if (used.has(entry.id) || entry.stage !== stage.stageId) continue;
        const def = TEXTBOOK_ACT_BY_ID[entry.id];
        if (def && !def.trackItemIds?.length) continue;
        if (family === lex && entry.kind === 'sentence') continue;
        act = def ? buildTextbookActivity(def, rng) : buildActivity(entry, type, [], 2, { rng });
        if (act) { used.add(entry.id); break; }
      }
      if (act) break;
    }
    if (!act) throw new Error('Missing assessment material for stage ' + stage.stageId);
    queue.push(act);
  }
  return Object.assign(questionSession('assessment', 10, queue), { stageId: stage.stageId, title: '第 ' + stage.stageId + ' 阶考核' });
}

const cleanAnswer = result => result.wrongAttempts === 0 && !result.zhAssisted && !result.skipped;

export function evaluateStageAssessment(state, stageId, results) {
  if (!STAGES.some(s => s.id === Number(stageId)) || results?.length !== 10) return null;
  const misses = results.filter(result => !cleanAnswer(result));
  const score = 10 - misses.length;
  const previous = state.stageAssessments?.[stageId];
  const bestScore = Math.max(score, previous?.bestScore || 0);
  const result = { score, total: 10, passed: score >= 8, stars: score === 10 ? 3 : score >= 8 ? 2 : 0,
    bestScore, bestStars: bestScore === 10 ? 3 : bestScore >= 8 ? 2 : 0, testedAt: Date.now(), misses };
  for (const miss of misses) {
    for (const id of miss.itemIds ?? [miss.itemId]) {
      const evidence = miss.evidenceByItem?.[id];
      if (!LEARNING_ITEMS_BY_ID[id] || evidence?.modeled || (evidence && cleanAnswer(evidence))) continue;
      const p = recordAttempt(state, id, { wrongAttempts: evidence?.wrongAttempts ?? miss.wrongAttempts,
        zhAssisted: true, activityType: miss.type, source: 'assessment', save: false });
      p.needsConsolidation = true;
      p.nextReviewAt = Date.now();
    }
  }
  (state.stageAssessments ||= {})[stageId] = result;
  saveState(state);
  return result;
}

export function createAssessmentReview(state, stageId) {
  const misses = state.stageAssessments?.[stageId]?.misses || [];
  const queue = misses.map(miss => miss.activityId && TEXTBOOK_ACT_BY_ID[miss.activityId]
    ? buildTextbookActivity(TEXTBOOK_ACT_BY_ID[miss.activityId]) : buildActivity(LEARNING_ITEMS_BY_ID[miss.itemId], miss.type, [], 1)).filter(Boolean);
  return queue.length ? Object.assign(questionSession('review', queue.length, queue), { title: '错题练习' }) : null;
}

export function applyStagePlacement(state, stageId) {
  const stage = STAGES.find(s => s.id === Number(stageId));
  if (!stage) return false;
  state.placementStage = stage.id;
  saveState(state);
  return true;
}

// Course-local receptive word bands. The likelihood allows guessing on a
// multiple-choice question. These bands are descriptive, not exam norms.
const vocabCeilings = [55, 100, 165, 245, 335, 440, 560, 705, 875, 1060, 1270, 1500];
const roundWords = n => Math.round(n / 5) * 5;

export function computeQuizVocabEstimate(results) {
  if (results?.length !== 12) return null;
  const grid = Array.from({ length: 151 }, (_, i) => i * 10);
  const weights = grid.map(words => results.reduce((weight, r) => {
    const index = r.stage - 1;
    const midpoint = ((vocabCeilings[index - 1] || 0) + vocabCeilings[index]) / 2;
    const chance = 1 / Math.max(2, r.choices || 3);
    const p = chance + (0.98 - chance) / (1 + Math.exp((midpoint - words) / (40 + midpoint * 0.10)));
    return weight * (cleanAnswer(r) ? p : 1 - p);
  }, 1));
  const sum = weights.reduce((a, b) => a + b, 0);
  function quantile(q) {
    let cumulative = 0;
    return grid[weights.findIndex(w => (cumulative += w) >= q * sum)];
  }
  const estimatedWords = quantile(.5);
  return { estimatedWords, rangeLow: quantile(.1), rangeHigh: quantile(.9),
    recommendedStage: Math.min(12, 1 + vocabCeilings.filter(n => n < estimatedWords).length),
    testedAt: Date.now(), bands: vocabCeilings.map((ceiling, i) => {
      const lower = vocabCeilings[i - 1] || 0;
      const width = ceiling - lower;
      // Average the plausible known portion of this band over the posterior.
      const expected = grid.reduce((n, words, j) => n + weights[j] * Math.max(0, Math.min(width, words - lower)), 0) / sum;
      const answers = results.filter(r => r.stage === i + 1);
      return { stage: i + 1, floor: lower, ceiling, estimatedKnown: Math.round(expected),
        asked: answers.length, correct: answers.filter(cleanAnswer).length };
    }) };
}

export function createVocabEstimateQuiz(state, { rng = Math.random } = {}) {
  let stage = 3;
  const used = new Set();
  const next = results => {
    if (results.length) {
      const recent = results.at(-1);
      stage = Math.max(1, Math.min(12, stage + (cleanAnswer(recent) ? (results.length > 1 && cleanAnswer(results.at(-2)) ? 2 : 1) : -1)));
    }
    const pool = CURRICULUM.filter(item => item.stage === stage && !used.has(item.id) &&
      ['word', 'action', 'phrase', 'letter', 'qa', 'polite'].includes(item.kind) && item.assessmentMode !== 'model_only');
    for (const item of shuffle(pool, rng)) {
      // Alphabet cards have a recorded anchor word. Test its meaning, not its initial letter.
      let act;
      if (item.kind === 'letter') {
        const foils = pickDistractors(item, 2, [], rng);
        if (foils.length) act = { type: 'listen', item, options: shuffle([item, ...foils], rng),
          promptClip: item.id + '__word', promptText: item.anchorWord, badge: '听词选图',
          promptZhText: '听英文，选出对应的图片。' };
      } else {
        act = buildActivity(item, 'en_to_zh', [], 2, { rng });
      }
      if (!act) continue;
      used.add(item.id);
      return { ...act, bandStage: stage, turnStyle: 'text_first' };
    }
    throw new Error('No vocabulary prompt for stage ' + stage);
  };
  return Object.assign(questionSession('vocab', 12, [next([])], next), { title: '词汇量小测' });
}

export function estimateVocabulary(state) {
  let verifiedSeen = 0, verifiedMastered = 0, spoken = 0;
  for (const item of learningItems) {
    const p = state.progress?.[item.id];
    if (!p?.seen) continue;
    verifiedSeen++;
    if (p.level >= 5 && !p.needsConsolidation && item.assessmentMode !== 'model_only') verifiedMastered++;
    if (p.spokenCount) spoken++;
  }
  const passed = STAGES.filter(s => state.stageAssessments?.[s.id]?.bestScore >= 8);
  const assessmentFloor = passed.length ? vocabCeilings[passed.at(-1).id - 1] * .75 : 0;
  const observed = Math.max(verifiedMastered, verifiedSeen * .35 + verifiedMastered * .8, assessmentFloor);
  const quiz = state.vocabAssessment;
  const receptive = Math.min(1500, Math.max(Math.round(observed), quiz?.estimatedWords || 0));
  const rangeLow = Math.min(receptive, Math.max(verifiedMastered, roundWords(observed * .63), quiz?.rangeLow || 0));
  const rangeHigh = Math.min(1500, Math.max(receptive, roundWords(observed * 1.48), quiz?.rangeHigh || 0));
  return { verifiedSeen, verifiedMastered, totalItems: learningItems.length,
    estimatedReceptiveVocab: receptive, estimatedExpressiveVocab: Math.min(receptive, Math.round(receptive * .32 + spoken * .35)),
    rangeLow, rangeHigh, confidenceInterval: [rangeLow, rangeHigh] };
}
