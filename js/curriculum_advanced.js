// Milo Sprout · Stage 7 - Stage 12 进阶课程体系
// 涵盖：核心进阶词汇、自然拼读 CVC、方位介词、日常作息、时间星期季节、
// 四大核心时态（一般现在/现在进行/一般过去/一般将来）、比较级、多轮情景对话与绘本微故事听力

export const ADVANCED_STAGES = [
  {
    id: 7,
    name: '第七阶 · 缤纷大世界与能力句',
    subtitle: '把喜好、职业和数量说完整：My favorite animal is…、She is a doctor.、There are…',
    badge: '🦁 词汇拓展',
    color: '#20C997',
  },
  {
    id: 8,
    name: '第八阶 · 自然拼读与方位空间',
    subtitle: '边拼读边用整句找东西：Where is my book?、Whose cap is this?',
    badge: '🧩 拼读方位',
    color: '#339AF0',
  },
  {
    id: 9,
    name: '第九阶 · 校园生活与每日作息',
    subtitle: '谈正在做的事、每日习惯和时间：What are you doing?、What time is it?',
    badge: '🎒 小学低段',
    color: '#7950F2',
  },
  {
    id: 10,
    name: '第十阶 · 城市探索与四季天气',
    subtitle: '聊今天天气，问路，再用 Why…? / Because… 说一说原因',
    badge: '🗺️ 情景对话',
    color: '#F06595',
  },
  {
    id: 11,
    name: '第十一阶 · 时光机：过去与未来',
    subtitle: '把问答延伸到昨天和明天，用 because、but 把两件事讲清楚',
    badge: '🚀 时态进阶',
    color: '#FD7E14',
  },
  {
    id: 12,
    name: '第十二阶 · 小学毕业故事与实战',
    subtitle: '把熟悉的句型带进绘本和实战：购物、借书、看医生、主动帮忙',
    badge: '🎓 小学毕业',
    color: '#E64980',
  },
];

// The theme supplies only presentation metadata; scored copy is authored.
const CAT_THEME = {
  animal: { bg: '#FFF7E6', ring: '#FFD699', sceneId: 'park' },
  food: { bg: '#FFF3F0', ring: '#FFC9BD', sceneId: 'kitchen' },
  home: { bg: '#FFF8EC', ring: '#F5D6A7', sceneId: 'bedroom' },
  job: { bg: '#EDF7FF', ring: '#BDE0FF', sceneId: 'family' },
  number: { bg: '#F5F0FF', ring: '#D9C7FF', sceneId: 'playroom' },
  time: { bg: '#EFFAF2', ring: '#BFEEC7', sceneId: 'bedroom' },
  place: { bg: '#EEF7FF', ring: '#C2E2FF', sceneId: 'park' },
  phonics: { bg: '#FFFBE6', ring: '#FFE599', sceneId: 'playroom' },
  prep: { bg: '#F3F0FF', ring: '#D5C7FF', sceneId: 'playroom' },
  school: { bg: '#EDF7FF', ring: '#BDDFFF', sceneId: 'playroom' },
  routine: { bg: '#FFF6EB', ring: '#FFD9A8', sceneId: 'bedroom' },
  weather: { bg: '#ECFAFF', ring: '#BFEAFF', sceneId: 'sky' },
  tense: { bg: '#FFF2F6', ring: '#FFD0DF', sceneId: 'park' },
  compare: { bg: '#F2FCF6', ring: '#BFEEC7', sceneId: 'park' },
  life: { bg: '#FFF7EE', ring: '#FFD8AD', sceneId: 'family' },
  space: { bg: '#EFF0FC', ring: '#C9CEFB', sceneId: 'sky' },
  story: { bg: '#FFF5FA', ring: '#F8CCE0', sceneId: 'sky' },
};

const EXCLUDED_DISTRACTORS = {
  s7_blueberry: ['s7_strawberry'],
  s8_rug: ['s8_mat'],
  s8_inside: ['s8_in'],
  s8_below: ['s8_under'],
  s8_jet: ['w_plane'],
  s9_make_the_bed: ['s9_make_bed'],
  s9_take_a_shower: ['s9_bath'],
  s10_sky_rainbow: ['w_rainbow'],
  s12_ocean: ['w_sea'],
  s7_bed: ['s7_sofa'],
  s7_sofa: ['s7_bed', 's7_chair'],
  s7_chair: ['s7_sofa'],
  s7_tomato: ['s7_strawberry', 'w_apple', 'c_red_apple'],
  s7_corn: ['w_banana', 'c_yellow_banana'],
  s8_cup: ['w_water', 'w_milk', 'c_drink_milk'],
  s8_nextto: ['s8_between'],
  s8_between: ['s8_nextto'],
  s9_school: ['s9_classroom'],
  s9_classroom: ['s9_school'],
  s10_zoo: ['l_l', 's7_panda', 's7_giraffe'],
  s12_airport: ['w_plane'],
};

// Keep variants of the same pictured concept out of choice and foil pools.
const SENTENCE_CONCEPTS = {
  s7_ihave_dog: 'dog',
  s7_iwant_water: 'water',
  s7_thisis_book: 'book',
  s8_cat_on_mat: 'cat',
  s8_ball_in_box: 'ball',
  s8_dog_under_tree: 'dog',
  s8_bear_behind_door: 'bear',
  s9_ing_read: 'book',
  s9_ing_sleep: 'sleep',
  s9_go_school: 'bus',
  s10_there_are: 'book',
  s10_weather_sunny: 'sun',
  s10_often_read: 'moon',
  s11_past_zoo: 'zebra',
  s11_past_ate: 'cake',
  s11_past_saw: 'whale',
  s11_fut_rain: 'rain',
  s11_fut_travel: 'train',
  s11_cmp_bigger: 'elephant',
  s11_cmp_taller: 'giraffe',
  s11_cmp_faster: 'plane',
  s11_but: 'rabbit',
};

function makeWordItem([id, word, zh, stage, unit, category, visual, sentence, qaQuestion, qaAnswerOverride]) {
  const theme = CAT_THEME[category] || CAT_THEME.life;
  const art = visual.startsWith('art:') ? visual.slice(4) : `ico:${visual}:${theme.bg}:${theme.ring}`;
  const qaAnswer = qaAnswerOverride || `${word[0].toUpperCase() + word.slice(1)}!`;
  return {
    id,
    word,
    zh,
    stage,
    unit,
    kind: 'word',
    category,
    art,
    concept: word.toLowerCase(),
    ...(EXCLUDED_DISTRACTORS[id] && { excludeDistractorIds: EXCLUDED_DISTRACTORS[id] }),
    sceneId: theme.sceneId,
    introText: sentence,
    askText: qaQuestion,
    scenePrompt: qaQuestion,
    qaQuestion,
    qaAnswer,
  };
}

function makeSentenceItem([id, sentence, zh, stage, unit, category, emoji, question, blocks]) {
  const theme = CAT_THEME[category] || CAT_THEME.tense;
  const tokens = sentence.split(' ');
  let tokenIndex = 0;
  // Legacy chunks omit punctuation. Keep their boundaries but carry the
  // model's punctuation into the spoken chunks, including interior commas.
  const sentenceBlocks = blocks?.map(block => block.split(' ').map(token => {
    const modelToken = tokens[tokenIndex++];
    return modelToken?.replace(/[.,!?]+$/, '') === token ? modelToken : token;
  }).join(' ')) || tokens;
  return {
    id,
    word: sentence,
    zh,
    stage,
    unit,
    kind: 'sentence',
    category,
    art: `ico:${emoji}:${theme.bg}:${theme.ring}`,
    ...(SENTENCE_CONCEPTS[id] && { concept: SENTENCE_CONCEPTS[id] }),
    sceneId: theme.sceneId,
    introText: sentence,
    askText: question,
    qaQuestion: question,
    qaAnswer: sentence,
    sentenceBlocks,
  };
}

// Shared by the first-sentence and expansion ladders. The model comes from
// the same prosodic chunks the child can hear and put in order.
export function spokenPatterns(stage, unit, sceneId, rows, kind = 'sentence') {
  return rows.map(([slug, sentenceBlocks, zh, art, concept, [qaQuestion, questionZh], ...foils]) => {
    const id = `sp_s${stage}_${slug}`;
    const word = sentenceBlocks.join(' ');
    return {
      id, word, zh, stage, unit, sceneId, kind, category: kind, art, concept,
      introText: word, askText: qaQuestion, qaQuestion, qaAnswer: word,
      ...(kind === 'sentence' && { sentenceBlocks }),
      roleplayChoices: [
        { text: word, correct: true },
        ...foils.map((text, i) => ({ text, correct: false, key: `${id}__rp_${i + 1}` })),
      ],
      zhPrompts: {
        discover: zh,
        ...(kind === 'sentence' && { build_sentence: `试着拼出：${zh}` }),
        qa: questionZh,
        reply_choice: questionZh,
        listen: questionZh,
      },
    };
  });
}

function makeDialogueItem({ id, stage, unit, title, emoji, miloSays, miloZh, bestReply, replyZh, distractors, concept }) {
  const theme = CAT_THEME.place;
  return {
    id,
    word: bestReply,
    zh: `${title} · ${replyZh}`,
    stage,
    unit,
    kind: 'dialogue',
    category: 'dialogue',
    art: `ico:${emoji}:${theme.bg}:${theme.ring}`,
    ...(concept && { concept }),
    ...(miloZh && { zhPrompts: { dialogue: miloZh, discover: `${miloZh} 你可以这样回答：${replyZh}` } }),
    introText: `${miloSays} You can answer: ${bestReply}`,
    askText: miloSays,
    miloSays,
    bestReply,
    replyZh,
    dialogueDistractors: distractors.map(text => ({ text, emoji: '💬' })),
  };
}

function makeStoryItem({ id, stage, unit, title, zh, emoji, storyText, storyZh, question, questionZh, answer, answerZh, wrongChoices }) {
  const theme = CAT_THEME.story;
  return {
    id,
    word: title,
    zh,
    stage,
    unit,
    kind: 'story',
    category: 'story',
    art: `ico:${emoji}:${theme.bg}:${theme.ring}`,
    ...(storyZh && { zhPrompts: { discover: storyZh, story: questionZh } }),
    introText: storyText,
    askText: question,
    storyText,
    storyQuestion: question,
    storyAnswer: answer,
    storyAnswerZh: answerZh,
    storyWrongChoices: wrongChoices.map(text => ({ text, emoji: '💬' })),
  };
}

function additionalChunks(stage, unit, category, rows, kind = 'phrase') {
  const { bg, ring, sceneId } = CAT_THEME[category] || CAT_THEME.life;
  return rows.map(([slug, word, zh, visual, concept, introText, introZh, question, questionZh, ...excludes]) => ({
    id: `s${stage}_${slug}`, word, zh, stage, unit, kind, category,
    art: visual.startsWith('art:') ? visual.slice(4) : `ico:${visual}:${bg}:${ring}`,
    concept, sceneId, introText, qaQuestion: question,
    ...(excludes.length && { excludeDistractorIds: excludes }),
    askText: question,
    scenePrompt: question,
    qaAnswer: `${word[0].toUpperCase()}${word.slice(1)}!`,
    zhPrompts: {
      discover: introZh,
      listen: questionZh,
      scene: questionZh,
      qa: questionZh,
    },
  }));
}

function additionalSentences(stage, unit, category, rows) {
  return rows.map(([slug, word, zh, visual, question, questionZh, blocks, concept, excludeDistractorIds]) => {
    const item = makeSentenceItem([`s${stage}_${slug}`, word, zh, stage, unit, category, visual, question, blocks]);
    return {
      ...item,
      ...(concept && { concept }),
      ...(excludeDistractorIds?.length && { excludeDistractorIds }),
      zhPrompts: { discover: zh, qa: questionZh },
    };
  });
}

function additionalDialogues(stage, rows) {
  return rows.map(([slug, title, emoji, miloSays, miloZh, bestReply, replyZh, ...distractors]) =>
    makeDialogueItem({ id: `s${stage}_dlg_${slug}`, stage, unit: '生活情景微对话', title, emoji, miloSays, miloZh, bestReply, replyZh, distractors }));
}

function additionalStories(stage, rows) {
  return rows.map(([slug, title, zh, emoji, storyText, storyZh, question, questionZh, answer, answerZh, ...wrongChoices]) =>
    makeStoryItem({ id: `s${stage}_story_${slug}`, stage, unit: '绘本微故事听力', title, zh, emoji, storyText, storyZh, question, questionZh, answer, answerZh, wrongChoices }));
}

// ====================================================
// STAGE 7: 缤纷大世界与能力句 (50 items)
// ====================================================
const STAGE_7_WORDS = [
  // 动物园与自然生物
  ['s7_elephant', 'elephant', '大象', 7, '动物园探险', 'animal', '🐘', 'An elephant has a long nose!', 'Which big animal has a long trunk?', 'An elephant!'],
  ['s7_monkey', 'monkey', '小猴子', 7, '动物园探险', 'animal', '🐵', 'The monkey loves yellow bananas!', 'Which playful animal loves yellow bananas?', 'A monkey!'],
  ['s7_panda', 'panda', '大熊猫', 7, '动物园探险', 'animal', '🐼', 'The black and white panda eats bamboo!', 'Which black and white bear eats bamboo?', 'A panda!'],
  ['s7_tiger', 'tiger', '老虎', 7, '动物园探险', 'animal', '🐯', 'The strong tiger has orange stripes!', 'Which strong wild cat has orange stripes?', 'A tiger!'],
  ['s7_giraffe', 'giraffe', '长颈鹿', 7, '动物园探险', 'animal', '🦒', 'A giraffe has a very long neck!', 'Which animal has a very long neck?', 'A giraffe!'],
  ['s7_frog', 'frog', '青蛙', 7, '动物园探险', 'animal', '🐸', 'The green frog can jump high!', 'Which little green animal jumps high by the pond?', 'A frog!'],
  ['s7_turtle', 'turtle', '乌龟', 7, '动物园探险', 'animal', '🐢', 'The little turtle walks slowly!', 'Which animal carries a hard shell and walks slowly?', 'A turtle!'],
  ['s7_butterfly', 'butterfly', '蝴蝶', 7, '动物园探险', 'animal', '🦋', 'Look! A colorful butterfly is flying!', 'Which insect has pretty colorful wings?', 'A butterfly!'],
  ['s7_bee', 'bee', '小蜜蜂', 7, '动物园探险', 'animal', '🐝', 'Buzz! The busy bee makes sweet honey!', 'Who goes buzz and makes sweet honey?', 'A bee!'],
  ['s7_whale', 'whale', '鲸鱼', 7, '动物园探险', 'animal', '🐳', 'The blue whale swims in the ocean!', 'Which giant animal swims in the deep ocean?', 'A whale!'],
  // 蔬果与美食
  ['s7_carrot', 'carrot', '胡萝卜', 7, '健康蔬果', 'food', '🥕', 'Rabbits love crunchy carrots!', 'Which crunchy orange vegetable do rabbits love?', 'A carrot!'],
  ['s7_tomato', 'tomato', '西红柿', 7, '健康蔬果', 'food', '🍅', 'A juicy red tomato is healthy!', 'Which juicy red vegetable grows on a vine?', 'A tomato!'],
  ['s7_potato', 'potato', '土豆', 7, '健康蔬果', 'food', '🥔', 'We can bake a warm potato!', 'Which brown vegetable grows underground?', 'A potato!'],
  ['s7_corn', 'corn', '玉米', 7, '健康蔬果', 'food', '🌽', 'Sweet yellow corn is yummy!', 'Which sweet yellow food grows on a tall cob?', 'Corn!'],
  ['s7_strawberry', 'strawberry', '草莓', 7, '健康蔬果', 'food', '🍓', 'I want a sweet red strawberry!', 'Which sweet red berry has tiny seeds outside?', 'A strawberry!'],
  ['s7_watermelon', 'watermelon', '西瓜', 7, '健康蔬果', 'food', '🍉', 'Cool watermelon is great in summer!', 'Which big summer fruit is green outside and red inside?', 'Watermelon!'],
  ['s7_rice', 'rice', '米饭', 7, '健康蔬果', 'food', '🍚', 'I eat warm rice for dinner!', 'Which warm white grains do we eat in a bowl?', 'Rice!'],
  ['s7_noodles', 'noodles', '面条', 7, '健康蔬果', 'food', '🍜', 'Slurp! Yummy long noodles!', 'Which long yummy food do we slurp from a bowl?', 'Noodles!'],
  ['s7_cheese', 'cheese', '奶酪', 7, '健康蔬果', 'food', '🧀', 'Little mice love yellow cheese!', 'Which yummy yellow dairy food do little mice love?', 'Cheese!'],
  ['s7_cookie', 'cookie', '小饼干', 7, '健康蔬果', 'food', '🍪', 'May I have a sweet cookie, please?', 'Which crunchy baked snack has chocolate chips?', 'A cookie!'],
  // 家具与家里房间
  ['s7_bed', 'bed', '小床', 7, '温馨小家', 'home', '🛏️', 'I sleep in my cozy bed!', 'Where do we lie down and sleep at night?', 'In a bed!'],
  ['s7_chair', 'chair', '椅子', 7, '温馨小家', 'home', '🪑', 'Please sit on the chair!', 'What do we sit on at the desk?', 'A chair!'],
  ['s7_table', 'table', '桌子', 7, '温馨小家', 'home', 'art:table', 'Dinner is on the table!', 'Where do we put plates for family dinner?', 'On the table!'],
  ['s7_door', 'door', '门', 7, '温馨小家', 'home', '🚪', 'Knock, knock! Open the door!', 'What do we knock on and open to enter a room?', 'A door!'],
  ['s7_window', 'window', '窗户', 7, '温馨小家', 'home', '🪟', 'Look outside the sunny window!', 'What glass opening lets sunshine into the room?', 'A window!'],
  ['s7_clock', 'clock', '时钟', 7, '温馨小家', 'home', '⏰', 'Tick-tock! Look at the clock!', 'What goes tick-tock and tells us the time?', 'A clock!'],
  ['s7_lamp', 'lamp', '台灯', 7, '温馨小家', 'home', '💡', 'Turn on the bright lamp!', 'What do we turn on to light up a dark room?', 'A lamp!'],
  ['s7_sofa', 'sofa', '沙发', 7, '温馨小家', 'home', '🛋️', 'We read stories on the soft sofa!', 'What long soft seat in the living room fits the whole family?', 'A sofa!'],
  // 职业与社区帮手
  ['s7_teacher', 'teacher', '老师', 7, '社区好帮手', 'job', '👩‍🏫', 'My teacher helps me learn new things!', 'Who helps kids learn new things at school?', 'A teacher!'],
  ['s7_doctor', 'doctor', '医生', 7, '社区好帮手', 'job', '👨‍⚕️', 'The kind doctor helps us feel better!', 'Who helps sick people feel better at the hospital?', 'A doctor!'],
  ['s7_police', 'police officer', '警察', 7, '社区好帮手', 'job', '👮', 'The police officer keeps us safe!', 'Who wears a badge and keeps our city safe?', 'A police officer!'],
  ['s7_firefighter', 'firefighter', '消防员', 7, '社区好帮手', 'job', '👨‍🚒', 'The brave firefighter drives a red truck!', 'Who drives a red truck and puts out fires?', 'A firefighter!'],
  ['s7_chef', 'chef', '厨师', 7, '社区好帮手', 'job', '👨‍🍳', 'The chef cooks delicious food!', 'Who wears a tall white hat and cooks yummy food?', 'A chef!'],
  ['s7_farmer', 'farmer', '农民', 7, '社区好帮手', 'job', '👩‍🌾', 'The farmer grows fresh vegetables!', 'Who works on a farm and grows fresh vegetables?', 'A farmer!'],
  // 数字 6-20 & 星期
  ['s7_six', 'six', '六', 7, '数字与星期', 'number', 'art:num_6', 'Count up! Number six!', 'What number comes right after five?', 'Six!'],
  ['s7_seven', 'seven', '七', 7, '数字与星期', 'number', 'art:num_7', 'There are seven days in a week!', 'How many days are there in one week?', 'Seven!'],
  ['s7_eight', 'eight', '八', 7, '数字与星期', 'number', 'art:num_8', 'An octopus has eight arms!', 'How many arms does an octopus have?', 'Eight!'],
  ['s7_nine', 'nine', '九', 7, '数字与星期', 'number', 'art:num_9', 'Almost ten! Number nine!', 'What number comes right before ten?', 'Nine!'],
  ['s7_ten', 'ten', '十', 7, '数字与星期', 'number', 'art:num_10', 'Two hands have ten fingers!', 'How many fingers are on two hands?', 'Ten!'],
  ['s7_twelve', 'twelve', '十二', 7, '数字与星期', 'number', 'art:num_12', 'A clock goes up to twelve!', 'What is the biggest number on a clock face?', 'Twelve!'],
  ['s7_twenty', 'twenty', '二十', 7, '数字与星期', 'number', 'art:num_20', 'Ten plus ten is twenty!', 'What is ten plus ten?', 'Twenty!'],
  ['s7_monday', 'Monday', '星期一', 7, '数字与星期', 'time', 'art:day_mon', 'Monday starts a brand new week!', 'Which school day starts a brand new week?', 'Monday!'],
  ['s7_friday', 'Friday', '星期五', 7, '数字与星期', 'time', 'art:day_fri', 'Hooray! Friday is fun day!', 'Which day comes right before the weekend?', 'Friday!'],
  ['s7_sunday', 'Sunday', '星期日', 7, '数字与星期', 'time', 'art:day_sun', 'Sunday is family park day!', 'Which day comes right after Saturday?', 'Sunday!'],
].map(makeWordItem);

const STAGE_7_SENTENCES = [
  ['s7_ican_swim', 'I can swim.', '我会游泳。', 7, '能力与拥有句', 'animal', '🏊', 'Splash! You can get all the way across the pool on your own. What can you do?', ['I', 'can', 'swim']],
  ['s7_ican_draw', 'I can draw.', '我会画画。', 7, '能力与拥有句', 'school', '🎨', 'You can make a picture with only a pencil and paper. What can you do?', ['I', 'can', 'draw']],
  ['s7_ican_sing', 'I can sing.', '我会唱歌。', 7, '能力与拥有句', 'life', '🎵', 'La, la, la! You can make a tune with your voice. What can you do?', ['I', 'can', 'sing']],
  ['s7_ihave_dog', 'I have a dog.', '我有一只小狗。', 7, '能力与拥有句', 'animal', '🐶', 'You have a pet that barks and wags its tail. What can you tell a friend?', ['I', 'have', 'a', 'dog']],
  ['s7_iwant_water', 'I want some water.', '我想喝点水。', 7, '能力与拥有句', 'food', '💧', 'You are thirsty! What do you say?', ['I', 'want', 'some', 'water']],
  ['s7_thisis_book', 'This is my book.', '这是我的书。', 7, '能力与拥有句', 'school', '📖', 'Someone asks who owns the picture book. Your name is inside the cover. What do you say?', ['This', 'is', 'my', 'book']],
].map(makeSentenceItem);

// ====================================================
// STAGE 8: 自然拼读 CVC 词族 & 方位介词 (22 items)
// ====================================================
const STAGE_8_ITEMS = [
  // CVC 词族（帮孩子过渡到见词能读）
  ['s8_bat', 'bat', '蝙蝠', 8, 'CVC 自然拼读 (-at)', 'phonics', '🦇', 'B-A-T, bat! Bat rhymes with cat and hat!', 'Which flying animal rhymes with cat and hat?', 'A bat!'],
  ['s8_mat', 'mat', '地垫', 8, 'CVC 自然拼读 (-at)', 'phonics', '🧶', 'M-A-T, mat! The cat sits on the mat!', 'What soft rug on the floor rhymes with cat?', 'A mat!'],
  ['s8_hen', 'hen', '母鸡', 8, 'CVC 自然拼读 (-en)', 'phonics', '🐔', 'H-E-N, hen! A red hen lays eggs!', 'Which farm bird lays eggs and rhymes with ten?', 'A hen!'],
  ['s8_pen', 'pen', '钢笔', 8, 'CVC 自然拼读 (-en)', 'phonics', '🖊️', 'P-E-N, pen! Write with a blue pen!', 'What writing tool rhymes with hen and ten?', 'A pen!'],
  ['s8_fox', 'fox', '狐狸', 8, 'CVC 自然拼读 (-ox)', 'phonics', '🦊', 'F-O-X, fox! A clever orange fox!', 'Which clever orange animal rhymes with box?', 'A fox!'],
  ['s8_bug', 'bug', '小虫子', 8, 'CVC 自然拼读 (-ug)', 'phonics', '🐞', 'B-U-G, bug! A tiny red ladybug!', 'Which tiny spotted creature rhymes with hug?', 'A bug!'],
  ['s8_cup', 'cup', '杯子', 8, 'CVC 自然拼读 (-up)', 'phonics', '🥤', 'C-U-P, cup! Drink from a clean cup!', 'What do we drink water from that rhymes with up?', 'A cup!'],
  ['s8_map', 'map', '地图', 8, 'CVC 自然拼读 (-ap)', 'phonics', '🗺️', 'M-A-P, map! Let us read the treasure map!', 'What helps us find treasure and rhymes with cap?', 'A map!'],
  ['s8_cap', 'cap', '棒球帽', 8, 'CVC 自然拼读 (-ap)', 'phonics', '🧢', 'C-A-P, cap! Put on your cool cap!', 'Which sporty hat rhymes with map?', 'A cap!'],
  ['s8_net', 'net', '球网', 8, 'CVC 自然拼读 (-et)', 'phonics', '🥅', 'N-E-T, net! Kick the ball into the net!', 'Where do we kick the soccer ball to score?', 'Into the net!'],
  ['s8_zip', 'zip', '拉上拉链', 8, 'CVC 自然拼读 (-ip)', 'phonics', '🧥', 'Z-I-P, zip! Zip up your warm jacket!', 'What do we do to close a jacket with a zipper?', 'Zip!'],
  ['s8_log', 'log', '圆木', 8, 'CVC 自然拼读 (-og)', 'phonics', '🪵', 'L-O-G, log! The frog sits on a log!', 'What wooden piece rhymes with frog and dog?', 'A log!'],
  // 方位介词核心（专用清晰图示）
  ['s8_in', 'in', '在里面', 8, '空间方位小侦探', 'prep', 'art:prep_in', 'The ball is in the box!', 'Which picture shows the ball inside the box?', 'In!'],
  ['s8_on', 'on', '在上面', 8, '空间方位小侦探', 'prep', 'art:prep_on', 'The apple is on the table!', 'Which picture shows the apple on top of the table?', 'On!'],
  ['s8_under', 'under', '在下面', 8, '空间方位小侦探', 'prep', 'art:prep_under', 'The blue ball is under the table!', 'Which picture shows something hiding below the table?', 'Under!'],
  ['s8_behind', 'behind', '在后面', 8, '空间方位小侦探', 'prep', 'art:prep_behind', 'Milo is hiding behind the tree!', 'Which picture shows Milo peeking from the back of the tree?', 'Behind!'],
  ['s8_nextto', 'next to', '在旁边', 8, '空间方位小侦探', 'prep', 'art:prep_nextto', 'The pink ball is next to the box!', 'Which picture shows two things right beside each other?', 'Next to!'],
  ['s8_between', 'between', '在中间', 8, '空间方位小侦探', 'prep', 'art:prep_between', 'The yellow ball is between two blue blocks!', 'Which picture shows something right in the middle of two blocks?', 'Between!'],
].map(makeWordItem);

const STAGE_8_SENTENCES = [
  ['s8_cat_on_mat', 'The cat is on the mat.', '小猫在地垫上面。', 8, '方位拼句', 'prep', '🐱', 'The kitten curled up right where you wipe your shoes. What can you tell Dad about its spot?', ['The cat', 'is', 'on', 'the mat']],
  ['s8_ball_in_box', 'The ball is in the box.', '皮球在盒子里面。', 8, '方位拼句', 'prep', '⚽', 'You lift the lid and see the bouncy toy. How can you tell a friend where to find it?', ['The ball', 'is', 'in', 'the box']],
  ['s8_dog_under_tree', 'The dog is under the tree.', '小狗在大树下面。', 8, '方位拼句', 'prep', '🐶', 'The dog found some shade right by the trunk. How would you describe its spot?', ['The dog', 'is', 'under', 'the tree']],
  ['s8_bear_behind_door', 'Milo is behind the door.', '米洛在门后面。', 8, '方位拼句', 'prep', '🐻', 'Peekaboo! You have to swing the door the other way to see Milo. How would you describe his hiding spot?', ['Milo', 'is', 'behind', 'the door']],
].map(makeSentenceItem);

// ====================================================
// STAGE 9: 校园生活、每日作息与现在进行时 (22 items)
// ====================================================
const STAGE_9_WORDS = [
  ['s9_school', 'school', '学校', 9, '快乐校园', 'school', '🏫', 'I love going to my happy school!', 'Where do kids go to learn with teachers and friends?', 'School!'],
  ['s9_classroom', 'classroom', '教室', 9, '快乐校园', 'school', 'art:classroom', 'Our classroom is bright and clean!', 'Which room at school has desks and a board for lessons?', 'A classroom!'],
  ['s9_backpack', 'backpack', '书包', 9, '快乐校园', 'school', '🎒', 'Pack your books in the backpack!', 'What bag do we carry on our back to school?', 'A backpack!'],
  ['s9_pencil', 'pencil', '铅笔', 9, '快乐校园', 'school', '✏️', 'I draw pictures with my yellow pencil!', 'What yellow wooden tool do we write and draw with?', 'A pencil!'],
  ['s9_ruler', 'ruler', '尺子', 9, '快乐校园', 'school', '📏', 'Use a ruler to draw a straight line!', 'What tool helps us measure and draw a straight line?', 'A ruler!'],
  ['s9_eraser', 'eraser', '橡皮', 9, '快乐校园', 'school', '🧽', 'An eraser helps fix tiny mistakes!', 'What rubs away pencil mistakes on paper?', 'An eraser!'],
  ['s9_math', 'math', '数学', 9, '快乐校园', 'school', '🔢', 'Counting numbers is fun in math class!', 'Which school class is all about numbers and counting?', 'Math!'],
  ['s9_music', 'music', '音乐', 9, '快乐校园', 'school', '🎼', 'We sing songs in music class!', 'Which school class lets us sing songs and play instruments?', 'Music!'],
  ['s9_science', 'science', '科学', 9, '快乐校园', 'school', '🔬', 'Science helps us explore nature!', 'Which class uses a microscope to explore nature?', 'Science!'],
  ['s9_playground', 'playground', '游乐场', 9, '快乐校园', 'school', '🛝', 'We run and slide on the playground!', 'Where at school do kids run, swing, and go down slides?', 'The playground!'],
  // 每日作息
  ['s9_wakeup', 'wake up', '醒来', 9, '每日好习惯', 'routine', '🌅', "I wake up at seven o'clock!", 'What do we do when the morning sun rises and the alarm rings?', 'Wake up!'],
  ['s9_brush', 'brush teeth', '刷牙', 9, '每日好习惯', 'routine', '🪥', 'I brush my teeth every morning and night!', 'What do we do with a toothbrush to keep our smile clean?', 'Brush teeth!'],
  ['s9_breakfast', 'breakfast', '早餐', 9, '每日好习惯', 'routine', '🥞', 'I eat a healthy breakfast at home!', 'What is the very first meal we eat in the morning?', 'Breakfast!'],
  ['s9_lunch', 'lunch', '午餐', 9, '每日好习惯', 'routine', '🍱', 'We eat yummy lunch at noon!', 'Which meal do we eat in the middle of the day at noon?', 'Lunch!'],
  ['s9_homework', 'homework', '作业', 9, '每日好习惯', 'routine', '📝', 'I finish my homework before playing!', 'What school practice do we finish at home after class?', 'Homework!'],
  ['s9_bath', 'take a bath', '洗澡', 9, '每日好习惯', 'routine', '🛁', 'Bubbles! I take a warm bath at night!', 'What do we do in a warm tub with soap bubbles?', 'Take a bath!'],
].map(makeWordItem);

const STAGE_9_SENTENCES = [
  ['s9_ing_read', 'She is reading a book.', '她正在看书。', 9, '现在进行时', 'school', '📚', 'Look! She’s turning pages and saying the words out loud. What is she doing?', ['She', 'is reading', 'a book']],
  ['s9_ing_play', 'He is playing soccer.', '他正在踢足球。', 9, '现在进行时', 'school', '⚽', 'He’s kicking the ball toward the goal. What is he doing?', ['He', 'is playing', 'soccer']],
  ['s9_ing_cook', 'Mommy is cooking dinner.', '妈妈正在做晚饭。', 9, '现在进行时', 'routine', '🍳', 'It’s evening and Mommy is stirring something sizzling on the stove. What is she doing?', ['Mommy', 'is cooking', 'dinner']],
  ['s9_ing_sleep', 'Mia is sleeping now.', '米娅现在正在睡觉。', 9, '现在进行时', 'routine', '😴', 'Shh. Find Mia when she’s sleeping.', ['Mia', 'is sleeping', 'now']],
  ['s9_time_7', "It's seven o'clock.", '现在七点整。', 9, '整点与作息', 'time', '🕖', 'The small hand is on seven and the big hand is straight up. What time is it?', ["It's", 'seven', "o'clock"]],
  ['s9_go_school', 'I go to school every day.', '我每天去上学。', 9, '整点与作息', 'school', '🚌', 'What do you do every weekday morning?', ['I go', 'to school', 'every day']],
].map(makeSentenceItem);

// ====================================================
// STAGE 10: 城市场所、四季天气与多轮情景对话 (20 items)
// ====================================================
const STAGE_10_WORDS = [
  ['s10_spring', 'spring', '春天', 10, '四季与天气', 'weather', '🌸', 'In spring, it gets warm and flowers bloom everywhere!', 'In which warm season do pretty flowers bloom?', 'Spring!'],
  ['s10_summer', 'summer', '夏天', 10, '四季与天气', 'weather', '🏖️', 'In summer, it is hot and we eat ice cream!', 'Which hot sunny season is great for the beach and ice cream?', 'Summer!'],
  ['s10_autumn', 'autumn', '秋天', 10, '四季与天气', 'weather', '🍁', 'In autumn, colorful leaves fall down!', 'In which cool season do colorful maple leaves fall?', 'Autumn!'],
  ['s10_winter', 'winter', '冬天', 10, '四季与天气', 'weather', '⛄', 'In winter, white snow falls and we make snowmen!', 'In which cold season do we build snowmen?', 'Winter!'],
  ['s10_windy', 'windy', '刮风的', 10, '四季与天气', 'weather', '🌬️', 'It is windy! A great day to fly a kite!', 'What kind of breezy weather is best for flying a kite?', 'Windy!'],
  ['s10_snowy', 'snowy', '下雪的', 10, '四季与天气', 'weather', '❄️', 'It is snowy outside! Wear a warm coat!', 'What kind of weather covers the ground in white snowflakes?', 'Snowy!'],
  ['s10_library', 'library', '图书馆', 10, '城市探索', 'place', '🏛️', 'We read quiet storybooks in the library!', 'Which quiet place has shelves full of books to borrow?', 'The library!'],
  ['s10_hospital', 'hospital', '医院', 10, '城市探索', 'place', '🏥', 'Doctors work at the hospital!', 'Where do doctors and nurses care for sick people?', 'The hospital!'],
  ['s10_supermarket', 'supermarket', '超市', 10, '城市探索', 'place', '🛒', 'We buy fresh fruit at the supermarket!', 'Where do families push a cart to buy food and fruit?', 'The supermarket!'],
  ['s10_zoo', 'zoo', '动物园', 10, '城市探索', 'place', 'art:zoo', 'We see pandas and lions at the zoo!', 'Where can we visit pandas, tigers, and lions?', 'The zoo!'],
  ['s10_museum', 'museum', '博物馆', 10, '城市探索', 'place', '🦕', 'Look at the giant dinosaur in the museum!', 'Where can we see giant dinosaur bones and old treasures?', 'The museum!'],
  ['s10_turnleft', 'turn left', '向左转', 10, '城市探索', 'place', '⬅️', 'Walk straight, then turn left at the corner!', 'Which arrow tells you to go to the left side?', 'Turn left!'],
  ['s10_turnright', 'turn right', '向右转', 10, '城市探索', 'place', '➡️', 'Turn right and you will see the park!', 'Which arrow tells you to go to the right side?', 'Turn right!'],
].map(makeWordItem);

const STAGE_10_SENTENCES = [
  ['s10_there_is', 'There is a park near my home.', '我家附近有一个公园。', 10, 'There be 句型', 'place', '🏞️', 'What nice place is near your home?', ['There is', 'a park', 'near my home']],
  ['s10_there_are', 'There are many books here.', '这里有很多书。', 10, 'There be 句型', 'place', '📚', 'What do you see in the library?', ['There are', 'many books', 'here']],
  ['s10_weather_sunny', 'It is sunny and warm today.', '今天晴朗又暖和。', 10, '天气对话', 'weather', '☀️', 'How is the weather today?', ['It is', 'sunny', 'and warm', 'today']],
  ['s10_often_read', 'I often read before bed.', '我经常睡前看书。', 10, '频率副词', 'routine', '🌙', 'How often do you read before bed?', ['I often', 'read', 'before bed']],
].map(makeSentenceItem);

const STAGE_10_DIALOGUES = [
  makeDialogueItem({
    id: 's10_dlg_weather',
    stage: 10,
    unit: '情景微对话',
    title: '聊天气',
    emoji: '🌦️',
    miloSays: "Look at the bright sun! What's the weather like today?",
    bestReply: "It's sunny and warm!",
    replyZh: '今天晴朗又暖和！',
    distractors: [
      "It's snowy and cold!",
      "It's cloudy and rainy!",
    ],
  }),
  makeDialogueItem({
    id: 's10_dlg_way',
    stage: 10,
    unit: '情景微对话',
    title: '礼貌问路',
    emoji: '🗺️',
    miloSays: "The map shows the library on the left at the end of this street. How do I get there?",
    bestReply: 'Go straight and turn left!',
    replyZh: '直走然后向左转！',
    distractors: [
      'Go straight and turn right!',
      'Turn right at this corner!',
    ],
  }),
  makeDialogueItem({
    id: 's10_dlg_season',
    stage: 10,
    unit: '情景微对话',
    title: '最爱的季节',
    emoji: '📅',
    miloSays: 'Mia looks forward to spring flowers in her garden. What does she say when you ask her favorite season?',
    bestReply: 'I like spring because the flowers bloom!',
    replyZh: '我喜欢春天，因为花儿会开放！',
    distractors: [
      'I like autumn because the leaves fall!',
      'I like winter because the snow falls!',
    ],
  }),
];

// ====================================================
// STAGE 11: 时光机：一般过去时、将来时、比较级与因果 (14 items)
// ====================================================
const STAGE_11_SENTENCES = [
  ['s11_past_zoo', 'I went to the zoo yesterday.', '我昨天去了动物园。', 11, '一般过去时', 'tense', '🦓', 'Where did you go yesterday?', ['I went', 'to the zoo', 'yesterday']],
  ['s11_past_ate', 'We ate sweet cake at the party.', '我们在派对上吃了甜蛋糕。', 11, '一般过去时', 'tense', '🎂', 'What did you eat at the party?', ['We ate', 'sweet cake', 'at the party']],
  ['s11_past_saw', 'I saw a giant whale!', '我看见了一头大鲸鱼！', 11, '一般过去时', 'tense', '🐳', 'What amazing animal did you see?', ['I saw', 'a giant', 'whale']],
  ['s11_past_played', 'They played soccer after school.', '他们放学后踢了足球。', 11, '一般过去时', 'tense', '⚽', 'What did they do after school?', ['They played', 'soccer', 'after school']],
  ['s11_fut_visit', 'I am going to visit Grandma.', '我打算去看望奶奶。', 11, '一般将来时', 'tense', '👵', 'What are you going to do this weekend?', ['I am going to', 'visit', 'Grandma']],
  ['s11_fut_rain', 'It will rain tomorrow afternoon.', '明天下午将会下雨。', 11, '一般将来时', 'weather', '🌧️', 'What will the weather be like tomorrow?', ['It will', 'rain', 'tomorrow afternoon']],
  ['s11_fut_travel', 'We will take a train to the beach.', '我们将坐火车去海边。', 11, '一般将来时', 'place', '🚆', 'How will you travel to the beach?', ['We will', 'take a train', 'to the beach']],
  ['s11_cmp_bigger', 'An elephant is bigger than a mouse.', '大象比老鼠大。', 11, '比较级', 'compare', '🐘', 'Which animal is bigger, an elephant or a mouse?', ['An elephant', 'is bigger', 'than a mouse']],
  ['s11_cmp_taller', 'A giraffe is taller than a bear.', '长颈鹿比小熊高。', 11, '比较级', 'compare', '🦒', 'Which animal is taller, a giraffe or a bear?', ['A giraffe', 'is taller', 'than a bear']],
  ['s11_cmp_faster', 'A plane is faster than a bus.', '飞机比公共汽车快。', 11, '比较级', 'compare', '✈️', 'Which one travels faster, a plane or a bus?', ['A plane', 'is faster', 'than a bus']],
  ['s11_because', 'I love winter because I can ski.', '我喜欢冬天，因为我可以滑雪。', 11, '因果连接', 'weather', '⛷️', 'Why do you love winter?', ['I love winter', 'because', 'I can ski']],
  ['s11_but', 'It is small, but it is very fast.', '它很小，但是跑得非常快。', 11, '转折表达', 'compare', '🐇', 'What is the little rabbit like?', ['It is small', 'but', 'it is very fast']],
].map(makeSentenceItem);

const STAGE_11_DIALOGUES = [
  makeDialogueItem({
    id: 's11_dlg_weekend',
    stage: 11,
    unit: '过去与计划对话',
    title: '聊周末做了什么',
    emoji: '🪁+📅',
    miloSays: 'I saw you in the park on Sunday with something flying on a string. What did you do?',
    bestReply: 'I went to the park and flew a kite!',
    replyZh: '我去了公园放风筝！',
    distractors: [
      'I went to the park and rode my bike!',
      'I went to the park and played catch!',
    ],
  }),
  makeDialogueItem({
    id: 's11_dlg_plan',
    stage: 11,
    unit: '过去与计划对话',
    title: '聊假期计划',
    emoji: '🧳',
    miloSays: "You're packing goggles to get in the water at the beach. What are you going to do this summer?",
    bestReply: 'I am going to swim in the ocean!',
    replyZh: '我打算去大海里游泳！',
    distractors: [
      'I am going to swim in a pool!',
      'I am going to walk on the sand!',
    ],
  }),
];

// ====================================================
// STAGE 12: 实战情景与绘本微故事听力
// ====================================================
const STAGE_12_WORDS = [
  ['s12_airport', 'airport', '机场', 12, '旅行与世界', 'place', '🛫', 'We wait for our big plane at the airport!', 'Where do airplanes take off and land?', 'The airport!'],
  ['s12_ticket', 'ticket', '车票', 12, '旅行与世界', 'life', '🎫', 'Please show your train ticket here!', 'What paper pass do you show to ride a train or plane?', 'A ticket!'],
  ['s12_recycle', 'recycle', '回收利用', 12, '爱护地球', 'life', '♻️', 'We recycle paper and bottles to protect Earth!', 'What green action turns old bottles and paper into new things?', 'Recycle!'],
  ['s12_planet', 'planet', '行星', 12, '爱护地球', 'space', '🌍', 'Earth is our green planet! Let us keep it clean!', 'Earth goes around the Sun. What kind of round world is Earth?', 'A planet!'],
  ['s12_astronaut', 'astronaut', '宇航员', 12, '我的梦想', 'job', '👩‍🚀', 'An astronaut flies into space to see the stars!', 'Who wears a spacesuit and flies into space?', 'An astronaut!'],
  ['s12_scientist', 'scientist', '科学家', 12, '我的梦想', 'job', '🧑‍🔬', 'I want to be a scientist and invent cool robots!', 'Who does experiments in a lab to invent new things?', 'A scientist!'],
  ['s12_healthy', 'healthy', '健康的', 12, '健康生活', 'food', '🥗', 'Eating fruit and running keep our bodies healthy!', 'How does a bowl of fresh salad make our body feel?', 'Healthy!'],
  ['s12_favorite', 'favorite', '最喜欢的', 12, '表达观点', 'life', '🏆', 'English is my favorite subject at school!', 'Which word would describe the one you’d pick over all the others?', 'Favorite!'],
].map(makeWordItem);

const STAGE_12_DIALOGUES = [
  makeDialogueItem({
    id: 's12_dlg_shop',
    stage: 12,
    unit: '生活实战对话',
    title: '商店购物',
    emoji: '🛍️',
    miloSays: 'Welcome! Your list shows three red apples. What would you like?',
    bestReply: 'I would like three red apples, please!',
    replyZh: '请给我三个红苹果！',
    distractors: [
      'I would like three green apples, please!',
      'I would like two red apples, please!',
    ],
  }),
  makeDialogueItem({
    id: 's12_dlg_doctor',
    stage: 12,
    unit: '生活实战对话',
    title: '看医生',
    emoji: '🩺',
    miloSays: "I heard you coughing, and you look ready for a nap. What's wrong today?",
    bestReply: 'I have a cough and I feel tired.',
    replyZh: '我有点咳嗽，而且觉得累。',
    distractors: [
      'I have a sore throat and my head hurts.',
      'I have a runny nose and my ears hurt.',
    ],
  }),
  makeDialogueItem({
    id: 's12_dlg_dream',
    stage: 12,
    unit: '生活实战对话',
    title: '长大后的梦想',
    emoji: '💭',
    miloSays: 'You dream of wearing a spacesuit and walking on the moon. What do you want to be when you grow up?',
    bestReply: 'I want to be an astronaut and visit the moon!',
    replyZh: '我想当宇航员去月球看看！',
    distractors: [
      'I want to be a pilot and fly a plane!',
      'I want to be a scientist and build a robot!',
    ],
  }),
];

const STAGE_12_STORIES = [
  makeStoryItem({
    id: 's12_story_picnic',
    stage: 12,
    unit: '绘本微故事听力',
    title: "Milo's Sunny Picnic",
    zh: '小熊的阳光野餐',
    emoji: '🧺',
    storyText:
      'Milo and Rabbit took a picnic to the park. They played catch before lunch and ate strawberries on a blanket. After lunch, they took turns flying a big red kite.',
    question: 'What did Milo and Rabbit do after lunch?',
    answer: 'They flew a big red kite!',
    answerZh: '他们放了一只大红风筝！',
    wrongChoices: [
      'They played catch in the park!',
      'They ate strawberries on a blanket!',
    ],
  }),
  makeStoryItem({
    id: 's12_story_rain',
    stage: 12,
    unit: '绘本微故事听力',
    title: 'Walking Home in the Rain',
    zh: '雨中走回家',
    emoji: '🌧️',
    storyText:
      'Heavy rain started after school. Little Cat had her coat and boots but had left her umbrella at home. She looked worried. Milo shared his purple umbrella on the walk home.',
    question: 'Why did Little Cat look worried?',
    answer: 'Because she forgot her umbrella!',
    answerZh: '因为她忘带雨伞了！',
    wrongChoices: [
      'Because she forgot her coat!',
      'Because she forgot her boots!',
    ],
  }),
  makeStoryItem({
    id: 's12_story_earth',
    stage: 12,
    unit: '绘本微故事听力',
    title: 'Green Planet Heroes',
    zh: '绿色星球小卫士',
    emoji: '🌍',
    storyText:
      'It was Green Day at school! Our class planted five young trees and watered them with three cans of water. Then we took four empty bottles to the recycling bins.',
    question: 'How many young trees did the class plant?',
    answer: 'Five young trees!',
    answerZh: '五棵小树苗！',
    wrongChoices: [
      'Three young trees!',
      'Four young trees!',
    ],
  }),
  makeStoryItem({
    id: 's12_story_space',
    stage: 12,
    unit: '绘本微故事听力',
    title: 'Dreaming of the Stars',
    zh: '星空小梦想',
    emoji: '🌙',
    storyText:
      'Mia reads about pilots and scientists before bed. One night, she saw the bright moon outside her window. She told Mommy, “When I grow up, I want to be an astronaut!”',
    question: 'What does Mia want to become when she grows up?',
    answer: 'An astronaut!',
    answerZh: '一名宇航员！',
    wrongChoices: [
      'A pilot!',
      'A scientist!',
    ],
  }),
];

const STAGE_7_LIVING = [
  ...additionalChunks(7, '动物园里的发现', 'animal', [
    ['long_nose', 'long nose', '长长的鼻子', '🐘+💦', 'elephant', 'Whoa! That elephant can spray water with its long nose!', '哇！那头大象能用长长的鼻子喷水呢！', 'What part of its face can an elephant use like a long hose?', '大象脸上的哪个部位，能当作长长的水管来用呀？', 'w_nose', 's7_elephant'],
    ['long_neck', 'long neck', '长长的脖子', '🦒+🍃', 'giraffe', 'Whoa! That giraffe’s long neck lets it nibble the very top leaves!', '哇！长颈鹿的脖子长长的，能啃到树顶的叶子！', 'What helps a giraffe reach leaves without lifting its feet?', '长颈鹿的脚不用离地，靠什么能够到高处的树叶呀？', 's7_giraffe'],
  ]),
  ...additionalChunks(7, '给熟悉的事物加上细节', 'life', [
    ['crunchy_carrot', 'crunchy carrot', '脆脆的胡萝卜', '🥕+😋', 'carrot', 'Crunch! This crunchy carrot is louder than my chips!', '咔嚓！这根脆脆的胡萝卜，嚼起来比薯片还响！', 'Which orange veggie makes a snapping sound when you bite into it?', '哪种橙色的蔬菜，咬一口就咔嚓响呀？', 's7_carrot'],
    ['cozy_bed', 'cozy bed', '暖和舒服的小床', '🛏️+🌙', 'bed', 'Ahh! I love getting into my cozy bed on a chilly night!', '啊！冷飕飕的晚上，我最喜欢钻进舒服的小床！', 'Where would you snuggle under the covers on a chilly night?', '凉飕飕的晚上，你会钻到哪里盖着被子暖一暖呀？', 's7_bed', 'a_sleep'],
    ['kind_doctor', 'kind doctor', '亲切的医生', '🩺+😊', 'doctor', 'Phew! The kind doctor let me listen to my own heartbeat!', '呼！亲切的医生让我听了听自己的心跳！', 'Who helps a nervous patient by letting them listen with the stethoscope?', '谁会让紧张的小病人试试用听诊器听声音呀？', 's7_doctor'],
    ['fresh_strawberries', 'fresh strawberries', '新鲜的草莓', '🍓+🧺', 'strawberry', 'Look! We just picked these fresh strawberries ourselves!', '快看！这些新鲜的草莓是我们刚亲手摘的！', 'Which small red berries did we just pick straight off the plant?', '我们刚从植株上摘下的，是哪种红色的小浆果呀？', 's7_strawberry'],
    ['comfy_chair', 'comfy chair', '舒服的椅子', '🪑+🛋️', 'chair', 'Ahh! This comfy chair is my favorite spot for story time!', '啊！这把舒服的椅子是我听故事最喜欢坐的地方！', 'Which seat can one person sink into to listen to a story?', '想坐得舒舒服服地听故事，一个人可以坐在什么上面呀？', 's7_chair', 's7_sofa'],
  ]),
  ...additionalSentences(7, '能力、拥有和喜好', 'life', [
    ['ride_bike', 'I can ride a bike.', '我会骑自行车。', '🚲+✅', 'Look, no training wheels! What can you do now?', '快看，辅助轮拆掉啦！你现在会做什么了呀？', ['I can', 'ride', 'a bike'], 'ride bike'],
    ['jump_rope', 'I can jump rope.', '我会跳绳。', '🪢+🤸', 'Boing! The rope swings under your feet, and you keep going. What can you do?', '蹦！绳子从脚底甩过去，你还能接着蹦。你会做什么呀？', ['I can', 'jump rope'], 'jump rope'],
    ['red_backpack', 'She has a red backpack.', '她有一个红色的书包。', '🎒+🔴', 'Look at her shoulders. What bright thing is she carrying to school?', '看看她肩上背着什么。她带了什么亮眼的东西去上学呀？', ['She has', 'a red', 'backpack'], 'backpack'],
    ['likes_strawberries', 'He likes sweet strawberries.', '他喜欢甜甜的草莓。', '🍓+😋', 'His favorite berries are red and have seeds on the outside. What does he like?', '他最爱的浆果红红的，外面有籽。他喜欢吃什么呀？', ['He likes', 'sweet', 'strawberries'], 'strawberry'],
    ['seven_books', 'We have seven books.', '我们有七本书。', '📚+7️⃣', 'Our pile has three books on one side and four on the other. How many do we have altogether?', '一边摆了三本，另一边摆了四本。我们一共有几本书呀？', ['We have', 'seven books'], 'book'],
    ['dad_chef', 'My dad is a good chef.', '我爸爸是个很棒的厨师。', '👨‍🍳+👍', 'Dad runs the kitchen at a restaurant, and people love his food. What can you tell a friend about him?', '爸爸管着一家餐馆的厨房，大家都爱吃他做的菜。你会怎么跟朋友介绍他呀？', ['My dad', 'is a good chef'], 'chef'],
    ['like_pandas', 'Do you like pandas?', '你喜欢大熊猫吗？', '🐼+❔', 'Those black-and-white bears are munching bamboo. How could you ask if your friend likes them?', '黑白相间的熊在嚼竹子。想知道朋友喜不喜欢它们，你会怎么问呀？', ['Do you', 'like', 'pandas'], 'panda'],
    ['has_blue_boots', 'He has blue boots.', '他有一双蓝色的靴子。', '🥾+🔵', 'Splash! What did he put on his feet to jump in puddles?', '扑通！为了跳进水坑，他脚上穿了什么呀？', ['He has', 'blue boots'], 'boots'],
  ]),
  ...additionalDialogues(7, [
    ['wheels', '公园里的两只轮子', '🛝', 'You don’t need training wheels anymore? Wow! What can you do on your own now?', '你现在不用辅助轮啦？哇！你现在能自己做什么呀？', 'I can ride a bike by myself now!', '我现在会自己骑自行车啦！', 'I can skate on my own now!', 'I can ride in the car by myself now!'],
  ]),
  ...additionalStories(7, [
    ['bag', 'A Surprise Before School', '上学前的小惊喜', '🏡', 'Mia packed her lunch and a book for school. At the door, Dad handed her a tiny box. “Open it at lunch,” he said. Inside was a note that said, “You’ve got this!”', '米娅带上了午饭和一本书准备去上学。到了门口，爸爸递给她一个小盒子，说：“午饭时再打开吧。”里面有张纸条，上面写着：“你能行！”', 'What was inside the tiny box?', '小盒子里装了什么呀？', 'A note from Dad!', '爸爸写的小纸条！', 'Her lunch for school!', 'A book to read!'],
  ]),
];

const STAGE_8_LIVING = [
  ...additionalChunks(8, '方位短语小侦探', 'prep', [
    ['in_front_of', 'in front of', '在……前面', 'art:prep_front', 'front position', 'Peekaboo! I’m in front of the house, not behind it!', '找到了！我在房子前面，不在房子后面！', 'The ball is nearer to you than the house, and you can see the whole ball. How would you describe its position?', '球离你比房子更近，而且你能看见整个球。你会怎么形容球的位置呀？', 's8_behind'],
    ['far_from', 'far from', '离……很远', 'art:prep_far', 'far position', 'Whoa! The ball rolled far from the block. It’s way over there!', '哇！球滚得离积木好远，已经跑到那边去啦！', 'There is a big gap between the ball and the block. How can you describe the ball’s position?', '球和积木隔着一大段距离。你会怎么形容球的位置呀？'],
    ['close_to', 'close to', '离……很近', 'art:prep_close', 'near position', 'Look! The ball is so close to the block it’s almost touching!', '快看！球离积木好近，差一点就碰到了！', 'The ball almost touches the block. How can you describe its position?', '球就快碰着积木啦。你会怎么形容球的位置呀？', 's8_nextto', 's8_sit_next_to_me'],
    ['on_desk', 'on the desk', '在书桌上', '✏️+📝', 'desk', 'Aha! My pencil was right on the desk the whole time!', '啊哈！原来铅笔一直就在书桌上！', 'Your pencil is right beside your homework, where you sit to write. What spot is it in?', '铅笔就在作业旁边，是你坐着写字的地方。铅笔在什么位置呀？', 's8_on', 's9_pencil'],
    ['under_bed', 'under the bed', '在床底下', '🛏️+🔎', 'under bed', 'Oh! The dust bunny and my shoe are both under the bed!', '哦！床底下既有一团灰，还有我的鞋呢！', 'You need to lie flat to see below your mattress. What spot are you looking in?', '你要趴下来才能看见床垫下面。你在找哪个地方呀？', 's8_under', 's7_bed'],
    ['in_backpack', 'in the backpack', '在书包里', '🎒+📕', 'backpack', 'Zip! I put the red book in the backpack, safe and sound!', '拉上拉链！红书已经妥妥地装进书包啦！', 'After you undo both straps and unzip the bag, where will you find the red book?', '解开两根带子，再拉开包的拉链，你会在哪儿找到那本红书呀？', 's9_backpack', 's8_in'],
    ['by_window', 'by the window', '在窗户旁', '🪟+🪴', 'window', 'Look! The plant by the window gets the morning sun!', '快看！窗户旁边的植物能晒到早晨的太阳！', 'The plant is beside the glass that lets in sunlight. What spot is it in?', '植物就在那块能让阳光照进来的玻璃旁边。它在什么位置呀？', 's7_window'],
  ]),
  ...additionalSentences(8, '把方位说成整句话', 'prep', [
    ['shoes_under_bed', 'The shoes are under the bed.', '鞋子在床底下。', '🛏️+👟', 'Aha! Those shoes are below the mattress, down on the floor. What can you tell Dad?', '啊哈！鞋子在床垫下面的地板上。你会怎么告诉爸爸呀？', ['The shoes', 'are', 'under the bed'], 'shoes'],
    ['pencil_in_box', 'My pencil is in the box.', '我的铅笔在盒子里。', '📦+✏️', 'Your pencil is hidden until you lift the box lid. What can you tell your friend?', '盒盖没打开的时候，谁都看不到你的铅笔。你会怎么告诉朋友它在哪儿呀？', ['My pencil', 'is', 'in the box'], 'pencil', ['s8_ball_in_box']],
    ['sit_next_to_me', 'Sit next to me, please.', '请坐在我旁边。', '🪑+🤝', 'There’s an empty chair beside you. How do you invite your friend to use it?', '你身旁有把空椅子。你怎么邀请朋友坐过来呀？', ['Sit', 'next to me', 'please'], 'sit'],
    ['tree_in_front', 'The tree is in front of the house.', '大树在房子前面。', '🏠+🌳', 'Look! The tree is between the sidewalk and the front door. How would you describe where it is?', '快看！大树在便道和正门之间。你会怎么形容它的位置呀？', ['The tree', 'is', 'in front of', 'the house'], 'front position'],
    ['cup_on_table', 'Put the cup on the table.', '把杯子放在桌子上。', '🥤+🍽️', 'You want the cup next to the plates before dinner. What can you ask your brother to do?', '晚饭前，你希望杯子和盘子摆在一起。你可以请哥哥做什么呀？', ['Put', 'the cup', 'on the table'], 'cup'],
    ['frog_on_log', 'A frog hops on the log.', '一只青蛙跳到圆木上。', '🐸+🪵', 'Boing! A green pond animal lands on a piece of wood. What just happened?', '蹦！池塘边一只绿色的小动物落在一块木头上。刚刚发生了什么呀？', ['A frog', 'hops', 'on the log'], 'frog'],
    ['ball_by_door', 'The ball is by the door.', '球在门边。', '🚪+⚽', 'Time to leave! Your toy is waiting right where you put on your shoes. Tell Dad where it is.', '该出门啦！玩具就在你穿鞋的地方。告诉爸爸它在哪儿呀。', ['The ball', 'is', 'by the door'], 'ball'],
  ]),
  ...additionalDialogues(8, [
    ['missing_crayon', '美术课前找蜡笔', '🖍️', 'I can’t find my red crayon. It rolled off the desk and stopped right at your feet. Have you seen it?', '我找不到红蜡笔了。它从书桌上滚下来，刚好停在你脚边。你看见了吗？', 'Yes, it’s under the desk, by my feet.', '看见啦，它在桌子底下，就在我脚边。', 'Yes, it’s in my pencil box.', 'Yes, it’s on top of the desk.'],
  ]),
  ...additionalStories(8, [
    ['hide_seek', 'One Last Place to Look', '还有一个地方没找', '🔎', 'Ben and Mia played hide-and-seek. Ben looked under the table and inside the big box. No luck! Then he saw two red sneakers sticking out from behind the curtain. Mia giggled and jumped out.', '本和米娅玩捉迷藏。本找了桌子底下，又看了大盒子里面。还是没找到！接着，他看到窗帘后露出两只红色运动鞋。米娅咯咯一笑，跳了出来。', 'Where was Mia hiding?', '米娅藏在哪儿呀？', 'Behind the curtain!', '在窗帘后面！', 'Under the table!', 'Inside the big box!'],
  ]),
];

const STAGE_9_LIVING = [
  ...additionalChunks(9, '起床到睡觉的日常', 'routine', [
    ['get_dressed', 'get dressed', '穿好衣服', '👕+👖', 'get dressed', 'Rise and shine! I get dressed as soon as I’m out of bed!', '起床啦！我一下床就穿好衣服！', 'Your pajamas are still on, and you have school in a few minutes. What do you do first?', '你还穿着睡衣，可再过几分钟就要去上学了。你要先做什么呀？', 'w_shirt'],
    ['make_bed', 'make my bed', '铺好我的床', '🛏️+✨', 'bed', 'Ta-da! When I make my bed, I smooth the blanket and fluff the pillow!', '当当！整理床铺时，我把毯子铺平，再拍拍枕头！', 'What do you call pulling up the blanket and putting the pillow back in place?', '把毯子拉好、枕头摆回原位，这叫什么呀？', 's7_bed', 's5_soft_pillow'],
    ['wash_dishes', 'wash the dishes', '洗碗', '🍽️+🫧', 'wash dishes', 'Scrub, scrub! Let’s wash the dishes before the food dries on them!', '刷刷刷！趁碗盘上的食物还没干掉，咱们快洗吧！', 'Dinner is over and there are dirty plates in the sink. What can you do to help?', '晚饭结束了，水槽里都是脏盘子。你可以做什么来帮忙呀？', 'c_wash_hands'],
    ['go_bed_early', 'go to bed early', '早点上床睡觉', '🛏️+🕗', 'sleep', 'Yawn! We have an early trip tomorrow, so I’ll go to bed early tonight!', '哈欠！我们明天一早就要出门，所以我今晚早点上床睡觉！', 'You need to get up extra early tomorrow. What could you do tonight to get enough sleep?', '你明天得很早起床。今晚怎么做才能睡够呀？', 'a_sleep', 'q_time_bed'],
    ['set_table', 'set the table', '摆好餐具', '🍽️+🍴', 'set table', 'Dinner’s nearly ready! I’ll set the table with plates and forks!', '晚饭快好啦！我来摆盘子和叉子！', 'What job puts plates and forks in the right spots before dinner?', '晚饭前把盘子和叉子摆到各自的位置上，这叫什么呀？', 's7_table'],
  ]),
  ...additionalChunks(9, '课堂上的小习惯', 'school', [
    ['listen_carefully', 'listen carefully', '认真听', '👂+💬', 'listen', 'Listen carefully! The next clue tells us where to look!', '认真听！下一条线索会告诉我们到哪儿找！', 'You only get to hear the clue once. What should you do with your ears?', '线索只能听一次。你要怎么用好耳朵呀？', 'w_ears'],
    ['raise_hand', 'raise my hand', '举手', '🙋+🏫', 'raise hand', 'Ooh, I know! I’ll raise my hand and wait to be called on!', '哦，我知道！我先举手，等老师点到我！', 'You know the answer in class, but it’s not your turn to speak. What do you do?', '上课时你知道答案，可还没轮到你发言。你要怎么做呀？', 'w_hands', 'p_my_turn'],
    ['take_turns', 'take turns', '轮流来', '🎲+🔄', 'take turns', 'One roll each! We take turns so everyone gets to play!', '一人掷一次！我们轮流来，这样谁都能玩到！', 'There’s one game piece and three players. How can everyone get a fair chance?', '只有一枚棋子，却有三个人想玩。怎样让每个人都有公平的机会呀？', 'p_my_turn', 'p_your_turn', 's5_share_toy'],
  ]),
  ...additionalSentences(9, '正在做的事和每天的习惯', 'routine', [
    ['drawing', 'He is drawing a picture.', '他正在画一幅画。', '🖍️+🖼️', 'Look! He’s making a rainbow with crayons. What is he doing right now?', '快看！他正用蜡笔弄出一道彩虹。他在做什么呀？', ['He', 'is drawing', 'a picture'], 'draw'],
    ['singing', 'They are singing a happy song.', '他们正在唱一首欢快的歌。', '🎤+😊', 'Listen! Everyone is using their voices to make a cheery tune. What are they doing?', '听！大家都用自己的声音发出欢快的曲调。他们在做什么呀？', ['They', 'are singing', 'a happy song'], 'sing'],
    ['packing', 'I am packing my backpack.', '我正在收拾书包。', '🎒+📓', 'Zip! You’re putting notebooks and a lunchbox into your school bag. What are you doing?', '拉开拉链！你正在把笔记本和午餐盒放进上学用的包。你在做什么呀？', ['I am', 'packing', 'my backpack'], 'pack backpack'],
    ['eating_lunch', 'She is eating lunch.', '她正在吃午饭。', '🥪+🤝', 'It’s lunchtime. What’s Mia doing right now?', '午饭时间到了。米娅这会儿在做什么？', ['She', 'is eating', 'lunch'], 'lunch'],
    ['time_8', "It's eight o'clock now.", '现在八点整。', '🕗', 'Tick-tock! The small hand points to eight and the big hand points straight up. What time is it?', '滴答！短针指着八，长针朝着正上方。现在几点呀？', ["It's", "eight o'clock", 'now'], 'eight oclock'],
    ['brush_twice', 'I brush my teeth twice a day.', '我一天刷两次牙。', '🪥+2️⃣', 'You use a toothbrush once in the morning and once at night. What can you say about your routine?', '你早上用一次牙刷，晚上再用一次。你会怎么说自己的习惯呀？', ['I brush my teeth', 'twice', 'a day'], 'brush teeth'],
    ['reads_each_night', 'She reads stories every night.', '她每天晚上都读故事。', '📖+🌙', 'Whenever bedtime comes, she opens a book and reads aloud. What does she do regularly?', '每到睡觉时间，她都会打开一本书读出声。她经常做什么呀？', ['She reads', 'stories', 'every night'], 'book', ['s10_often_read']],
    ['waiting_turn', 'I am waiting for my turn.', '我正在等着轮到我。', '🛝+⏳', 'One child is still using the slide, so you haven’t gone yet. What are you doing?', '还有一个小朋友在滑滑梯，所以你还没滑。你正在做什么呀？', ['I am waiting', 'for', 'my turn'], 'wait for turn'],
  ]),
  ...additionalDialogues(9, [
    ['before_school', '上学前的五分钟', '⏰', 'The bus is coming in five minutes! I see you putting your lunch and books in your school bag. What are you up to?', '校车还有五分钟就到啦！我看你把午餐和书往上学用的包里放。你忙什么呢？', 'I’m packing my backpack.', '我正在收拾书包。', 'I’m eating my lunch.', 'I’m doing my homework.'],
  ]),
  ...additionalStories(9, [
    ['morning', 'A Busy Morning', '忙碌的早晨', '⏰', 'The alarm rang at seven. Milo got dressed and ate toast at home. He packed a banana for school. Just before the bus arrived, he ran back inside to get his backpack.', '闹钟七点响了。小熊在家穿好衣服，吃了烤面包。他还装了一根香蕉要带去学校。校车快到时，他跑回屋里去拿书包。', 'What did Milo go back inside for?', '小熊跑回屋里拿什么呀？', 'His backpack!', '他的书包！', 'His toast!', 'His banana!'],
  ]),
];

const STAGE_10_LIVING = [
  ...additionalChunks(10, '出门先看看天气', 'weather', [
    ['cloudy_sky', 'cloudy sky', '多云的天空', '☁️+🌫️', 'clouds', 'Whoa! Under this cloudy sky, even the sun is playing hide-and-seek!', '哇！天空布满了云，连太阳都在玩捉迷藏！', 'You look up and only see gray clouds, not the sun. What does the sky look like?', '你抬头只看到灰色的云，看不到太阳。天空是什么样的呀？'],
    ['rainy_morning', 'rainy morning', '下雨的早晨', '🌧️+⏰', 'rain', 'Pitter-patter! This rainy morning calls for boots and an umbrella!', '滴答滴答！这个下雨的早晨，得穿上靴子、带把伞！', 'You wake up to raindrops tapping the window. What kind of morning is it?', '你一醒来就听见雨点敲打窗户。这是个怎样的早晨呀？', 'w_rain'],
    ['warm_sweater', 'warm sweater', '暖和的毛衣', '🧶+🧥', 'sweater', 'Brr! I’m glad I brought my warm sweater to the park!', '好冷呀！幸亏我带了件暖和的毛衣来公园！', 'Which knitted layer could you pull on over a shirt when the air gets chilly?', '天气变凉时，可以在衬衫外面套上哪种针织衣服呀？', 'w_shirt', 's10_windy_coat'],
  ]),
  ...additionalChunks(10, '在城里认路', 'place', [
    ['bus_stop', 'bus stop', '公交车站', '🚏', 'bus stop', 'Beep, beep! The bus is almost here. Let’s wait at the bus stop!', '嘀嘀！公交车快来了。咱们在车站等吧！', 'At what marked spot do you wait to board the city bus?', '你想坐市区的公交车，要在哪个有牌子的地方等呀？', 'w_bus'],
    ['go_straight', 'go straight', '一直往前走', '⬆️+🛣️', 'straight ahead', 'Nice, no turns yet! Go straight until you reach the next block!', '好，这儿先别转弯！一直走到下一个街区！', 'You should keep facing the same way, without turning left or right. What is the direction?', '你要朝着同一个方向走，不左转也不右转。这是什么指路说法呀？', 's10_turnleft', 's10_turnright'],
    ['across_from', 'across from', '在……对面', '🏪+↔️', 'across from', 'Look! The bakery is across from the library, on the other side of the street!', '快看！面包店在图书馆对面，要过马路才到！', 'The buildings face each other from opposite sides of the street. How can you describe the location?', '两栋楼隔着一条街，面对面。你会怎么形容这个位置呀？'],
    ['cross_street', 'cross the street', '过马路', '🚸', 'cross street', 'Wait for the walk sign! Then we can cross the street together.', '等人行灯亮了！然后我们就能一起过马路。', 'The walk sign is on and you want to get to the other sidewalk. What do you do now?', '人行灯亮了，你想去另一边的人行道。现在要做什么呀？'],
    ['around_corner', 'around the corner', '就在拐角那边', '🏬+↪️', 'corner', 'We’re almost there! The bakery is right around the corner!', '快到了！面包店就在拐角那边！', 'You can’t quite see the bakery, but it’s just past the bend. What phrase describes where it is?', '你现在还看不到面包店，不过一拐弯就到了。可以用什么短语形容它的位置呀？'],
  ]),
  ...additionalSentences(10, '出门前后聊两句', 'place', [
    ['ducks_park', 'There are ducks in the park.', '公园里有鸭子。', '🏞️+🦆', 'Quack, quack! What can you tell a friend about the little swimmers at the park?', '嘎嘎！看到公园里这些会游泳的小家伙，你会告诉朋友什么呀？', ['There are', 'ducks', 'in the park'], 'duck'],
    ['cloudy_cool', 'It is cloudy and cool today.', '今天多云，还有点凉。', '☁️+🧊', 'The clouds hide the sun and you want a light jacket. How’s the weather today?', '云把太阳遮住了，你想穿件薄外套。今天天气怎么样呀？', ['It is', 'cloudy and cool', 'today'], 'clouds'],
    ['windy_coat', "Put on your coat, it's windy!", '穿上外套吧，外面刮风啦！', '🧥+🌬️', 'Whoosh! The trees are bending in the wind and your friend is about to leave in a T-shirt. What do you say?', '呼！树都被吹弯了，朋友正穿着短袖要出门。你会说什么呀？', ['Put on', 'your coat', "it's windy"], 'coat'],
    ['sometimes_museum', 'We sometimes visit the museum.', '我们有时去博物馆。', '🦕+📅', 'Your family goes to see the dinosaur bones once in a while, but not every week. What can you tell a friend?', '你们家偶尔去看恐龙骨头，但不是每个星期都去。你可以告诉朋友什么呀？', ['We sometimes', 'visit', 'the museum'], 'museum'],
    ['bus_stop_ahead', 'The bus stop is just up ahead.', '公交车站就在前面不远。', '🚏+⬆️', 'You can see the sign for the city bus a short walk farther on. What do you tell your friend?', '再往前走一小段，就能看到公交车的站牌。你怎么告诉朋友呀？', ['The bus stop', 'is', 'just up ahead'], 'bus stop'],
    ['bring_umbrella', 'Take an umbrella with you.', '随身带把伞吧。', '☂️+💧', 'Rain just started and your brother has to walk to school. What can you remind him to bring?', '刚下起雨，你哥哥得走路去上学。你会提醒他带上什么呀？', ['Take', 'an umbrella', 'with you'], 'umbrella'],
  ]),
  ...additionalDialogues(10, [
    ['park', '去公园见朋友', '🗺️', 'Excuse me! The map puts the park across the street from the library. Can you tell me where it is?', '打扰一下！地图上说，公园和图书馆隔着一条街。你能告诉我公园在哪儿吗？', 'Sure! It’s across from the library.', '当然！就在图书馆对面。', 'Sure! It’s behind the library.', 'Sure! It’s next to the library.'],
    ['raincoat', '出门前看看窗外', '🪟', 'We’re walking to school, and the rain is coming down hard. What should I wear over my shirt?', '我们要走路去上学，外面雨下得好大。我该在上衣外面穿什么呀？', 'Put on your raincoat!', '穿上雨衣吧！', 'Wear your sun hat!', 'Take off your jacket!'],
    ['market', '周末逛市场', '🧺', 'Good morning! You need five apples for the picnic, and you already have three. How many more would you like?', '早上好！野餐要五个苹果，你现在已经有三个了。你还想买几个呀？', 'Two more apples, please.', '请再给我两个苹果。', 'Three more apples, please.', 'Five more apples, please.'],
  ]),
  ...additionalStories(10, [
    ['trip', 'The Saturday Trip', '星期六的小旅行', '🗺️', 'The sky turned gray as Leo waited for the bus. He had a sweater but no umbrella. When it started pouring, he dashed into the bakery beside the bus stop and waited by the window.', '利奥等公交车时，天慢慢变灰了。他带了毛衣，却没带伞。大雨哗地下起来，他冲进车站旁的面包店，站在窗边等。', 'Where did Leo go to stay dry?', '利奥去了哪里躲雨呀？', 'Into the bakery!', '进了面包店！', 'Onto the bus!', 'Under the bus stop sign!'],
  ]),
];

const STAGE_11_LIVING = [
  ...additionalChunks(11, '说清楚事情发生的时间', 'time', [
    ['last_night', 'last night', '昨天晚上', '🌙+↩️', 'last night', 'Listen! Last night I heard an owl right outside my window!', '跟你说！昨天晚上，我听见猫头鹰就在我窗外叫！', 'You heard an owl the evening before today. What time phrase would you use?', '你是在今天之前的那个夜里听见猫头鹰叫的。你会用哪个短语来说时间呀？'],
    ['next_week', 'next week', '下周', '📅+➡️', 'next week', 'Yay! Our class goes to the zoo next week!', '耶！我们全班下周要去动物园！', 'You’re looking at the week after this one on your calendar. What do you call it?', '你正看日历上紧接着这一周的那一周。你会怎么称呼它呀？'],
  ]),
  ...additionalSentences(11, '说昨天、明天和为什么', 'tense', [
    ['drew_rainbow', 'She drew a pretty rainbow.', '她画了一道漂亮的彩虹。', '🌈+🖍️', 'Yesterday she used all her crayons to make a colorful arch. What did she make?', '昨天她用上所有蜡笔，画了一个彩色的拱形。她画了什么呀？', ['She drew', 'a pretty rainbow'], 'draw'],
    ['helped_mom', 'I helped Mommy clean the table.', '我帮妈妈擦桌子了。', '🧽+🍽️', 'The table had crumbs on it. You and Mommy used a cloth after dinner. How did you help?', '桌上有面包屑。晚饭后，你和妈妈用上了抹布。你是怎么帮忙的呀？', ['I helped Mommy', 'clean the table'], 'clean table'],
    ['wonderful_day', 'We had a wonderful day!', '我们过了特别开心的一天！', '📷+😊', 'You laughed a lot and want to tell Grandma how much you enjoyed your day. What do you say?', '今天你笑了好多次，想告诉奶奶自己玩得多开心。你会怎么说呀？', ['We had', 'a wonderful day'], 'good day'],
    ['will_read', 'She will read a new book tomorrow.', '她明天要读一本新书。', '📖+✨', 'Mia has a new book on her plan for tomorrow. What will she do?', '米娅的明日计划上画着一本新书。她明天会做什么？', ['She will', 'read a new book', 'tomorrow'], 'book'],
    ['will_basketball', 'They will play basketball tomorrow.', '他们明天要打篮球。', '🏀+📅', 'The team has practice the next day, and there are hoops at the gym. What’s their plan?', '球队第二天有训练，体育馆里装了球篮。他们打算做什么呀？', ['They will', 'play basketball', 'tomorrow'], 'basketball'],
    ['summer_hotter', 'Summer is hotter than fall.', '夏天比秋天更热。', '☀️+🍂', 'Think of beach days and then the season when leaves change. How do the temperatures compare?', '想想能去海边玩的那段日子，再想想树叶变色的季节。两个季节的气温怎么比呀？', ['Summer', 'is hotter', 'than fall'], 'seasons comparison'],
    ['turtle_slower', 'A turtle is slower than a rabbit.', '乌龟比兔子慢。', '🐢+🐇', 'One animal takes tiny steps and the other hops right past. How would you compare them?', '一只动物迈着小步，另一只蹦几下就超过了它。你会怎么比较这两只动物呀？', ['A turtle', 'is slower', 'than a rabbit'], 'animal speed'],
    ['strawberries_sweeter', 'Strawberries are sweeter than lemons.', '草莓比柠檬甜。', '🍓+🍋', 'Try a red berry and then a bite of lemon. How do the flavors compare?', '先尝尝红色的小浆果，再咬一口柠檬。这两样的味道怎么比呀？', ['Strawberries', 'are sweeter', 'than lemons'], 'taste comparison'],
    ['wore_coat', 'I wore a coat because it was cold.', '因为天冷，我穿了外套。', '🧥+❄️', 'Yesterday you were shivering, so you grabbed an extra layer. What did you do, and why?', '昨天你冷得发抖，就拿了一件衣服套在外面。你做了什么，为什么呀？', ['I wore a coat', 'because', 'it was cold'], 'coat'],
    ['tired_so_sleep', 'He was tired, so he went to sleep.', '他累了，就去睡觉了。', '😴+🌙', 'He yawned three times and climbed into bed. How would you connect those two events?', '他打了三个哈欠，然后爬上了床。你怎么把这两件事连起来说呀？', ['He was tired', 'so', 'he went to sleep'], 'sleep'],
    ['missed_bus', 'We missed the bus, but Dad drove us.', '我们没赶上公交车，不过爸爸开车送了我们。', '🚍+🚗', 'The bus pulled away without you, but your dad got the car keys. How did you get there in the end?', '公交车没等你们就开走了，不过爸爸拿起了车钥匙。最后你们是怎么到的呀？', ['We missed the bus', 'but', 'Dad drove us'], 'bus'],
    ['spilled_juice', 'I spilled my juice, so I wiped it up.', '我把果汁洒了，就把它擦干净了。', '🧃+🧻', 'Your glass tipped over. You grabbed a paper towel. How can you tell what happened and what you did next?', '你的杯子倒了。你赶紧拿了一张纸巾。怎么把事情和接下来的做法一起说出来呀？', ['I spilled my juice', 'so', 'I wiped it up'], 'spill'],
    ['walk_together', 'We will walk home together.', '我们会一起走回家。', '🚶+🏠', 'After school you and a friend aren’t taking the bus. You’re both heading home on foot. What can you tell the teacher?', '放学后，你和朋友不坐公交车，要两个人一块儿走回家。你可以怎么告诉老师呀？', ['We will', 'walk home', 'together'], 'walk home'],
    ['cup_lighter', 'The empty cup is lighter than the full one.', '空杯子比装满的杯子轻。', '🥛+⚖️', 'You pick up a cup with nothing inside, then one filled with water. How does their weight compare?', '你先拿起一只什么都没装的杯子，再拿起一只装满水的杯子。这两只杯子的重量怎么比呀？', ['The empty cup', 'is lighter', 'than the full one'], 'cup comparison'],
  ]),
  ...additionalDialogues(11, [
    ['yesterday', '说说昨天放学后', '🐕+📅', 'Yesterday I saw you walking your puppy after school. What did you do before dinner?', '昨天放学后，我看见你牵着你家小狗在外面走。晚饭前你做了什么呀？', 'I took my puppy for a walk.', '我带小狗出去散步了。', 'I gave my puppy a bath.', 'I fed my puppy some dinner.'],
    ['compare', '选一条上学的路', '🚶', 'The path by the park takes ten minutes. The path by the store takes fifteen. Which one is quicker?', '走公园旁边的小路要十分钟，走商店旁边的小路要十五分钟。哪一条更快呀？', 'The path by the park is quicker.', '公园旁边的小路更快。', 'The path by the store is quicker.', 'Both paths take the same time.'],
    ['why', '为什么要换一双鞋', '🥾', 'It rained all morning, and the grass is soaking wet. Why did you put on boots?', '雨下了一早上，草地湿透了。你为什么穿靴子呀？', 'I put on boots because the grass was wet.', '因为草地很湿，我就穿了靴子。', 'I put on boots because it was snowing.', 'I put on boots because I was going skating.'],
  ]),
  ...additionalStories(11, [
    ['race', 'A Different Kind of Race', '不一样的赛跑', '🏁', 'Kai wanted to run a race, but his shoe came untied. Ava stopped to help him. They missed the finish, so they made their own race later. This time, they crossed the line together.', '凯想参加赛跑，鞋带却散开了。艾娃停下来帮他。他们没赶上比赛结束，就自己又办了一场。后来那一场，他们一起跑过了终点线。', 'Why did Ava stop during the first race?', '第一场比赛中，艾娃为什么停下来了呀？', 'Kai’s shoe came untied.', '凯的鞋带散开了。', 'She had already crossed the finish line.', 'She wanted to make a new race right then.'],
  ]),
];

const STAGE_12_LIVING = [
  ...additionalChunks(12, '说出更丰富的感受和品质', 'feeling', [
    ['excited', 'excited', '兴奋的', '🤩+🎟️', 'excited', 'Yay! I’m so excited about the show I can hardly sit still!', '耶！想到演出我就兴奋得坐不住！', 'You can hardly sit still while you wait for a show you’ve been looking forward to. How do you feel?', '等一场盼了好久的演出时，你都有点坐不住了。你是什么心情呀？', 'f_happy'],
    ['curious', 'curious', '好奇的', '🧐+🔍', 'curious', 'Hmm! I’m curious about what made those tiny tracks!', '嗯！我很好奇，那些小脚印是谁留下的！', 'You spot tiny tracks and can’t stop asking what made them. How are you feeling?', '你发现了小脚印，忍不住一直想问是谁留下的。你是什么心情呀？'],
    ['proud', 'proud', '自豪的', '😊+🏅', 'proud', 'Look! I’m proud of this drawing because I didn’t give up!', '快看！这幅画让我觉得很自豪，因为我坚持画完了！', 'You worked hard and want to show what you finished. How do you feel about your work?', '你花了很多心思，想把做完的作品给别人看。你对自己的作品是什么感觉呀？', 's12_be_proud'],
    ['helpful', 'helpful', '有帮助的', '🤝+📚', 'helpful', 'That was helpful! You picked up my books when I dropped them!', '你真是帮大忙了！我的书掉了，你帮我捡起来！', 'A friend sees you drop your books and picks them up for you. How would you describe what they did?', '朋友看见你的书掉了，就帮你捡起来。你会怎么形容朋友的做法呀？', 's12_friendly'],
    ['careful', 'careful', '小心的', '🫗+⚠️', 'careful', 'Slowly now… Be careful with that full glass!', '慢一点……杯子装满了，小心拿！', 'You move slowly so the full glass won’t spill. How are you being?', '你慢慢移动，不让满杯的水洒出来。你表现得怎么样呀？', 'p_be_careful'],
    ['creative', 'creative', '有创意的', '🎨+💡', 'creative', 'Whoa, a robot made of egg cartons? What a creative idea!', '哇，用鸡蛋盒做的机器人？这个点子真有创意！', 'You thought of a new way to turn an egg carton into a robot. What kind of idea was it?', '你想出了用鸡蛋盒做机器人的新办法。这是个怎样的点子呀？'],
    ['polite', 'polite', '有礼貌的', '🙂+💬', 'polite', 'That was polite! You waited and said, “Excuse me.”', '真有礼貌！你等了一会儿，还说了声“打扰一下”。', 'You wait for the other person to finish and then say “Excuse me.” How are you being?', '你等对方把话讲完，再说“打扰一下”。你表现得怎么样呀？', 's12_friendly', 'p_excuse_me'],
    ['friendly', 'friendly', '友善的', '👋+😊', 'friendly', 'Aww, that was friendly! You smiled and asked the new kid to play!', '呀，你真友善！你笑着邀请新来的小朋友一起玩！', 'Someone smiles and asks a new kid to join their game. How would you describe the welcome?', '有人笑着邀请新来的小朋友一起玩。你会怎么形容这种欢迎呀？', 's12_helpful', 's12_polite', 'p_hello'],
  ], 'word'),
  ...additionalChunks(12, '相处时用得上的搭配', 'life', [
    ['work_together', 'work together', '一起合作', '🤝+🧩', 'teamwork', 'We did it! When we work together, this puzzle goes much faster!', '我们成功啦！大家一起合作，拼图拼得快多了！', 'What could classmates do to finish a big puzzle as a team?', '同学们想合力拼完一大幅拼图，可以怎么做呀？'],
    ['take_care', 'take care of', '照顾', '🐶+🫶', 'care for', 'Aww! I’ll take care of your puppy while you’re away!', '呀，好可爱！你出门时我来照顾你的小狗！', 'What do we call feeding, walking, and looking after someone’s puppy?', '帮人给小狗喂食、遛狗，还留意它过得好不好，这叫什么呀？'],
    ['make_wish', 'make a wish', '许个愿', '🎂+🌟', 'wish', 'Shhh… Make a wish before you blow the candles out!', '嘘……吹蜡烛前，先许个愿吧！', 'Think of something you hope will come true before blowing out the candles. What are you doing?', '吹灭蜡烛前，先在心里想一件希望成真的事。你在做什么呀？', 's1_birthday_cake'],
    ['be_proud', 'be proud of', '为……感到自豪', '🏆+❤️', 'proud', 'Look how far you’ve come! You can be proud of all that practice!', '看看你进步了多少！你可以为那么用心地练习感到自豪！', 'What phrase describes feeling good about something you’ve worked hard to achieve?', '有件事你费了很大劲才做成，心里特别高兴。哪个短语形容这种感觉呀？', 's12_proud'],
  ]),
  ...additionalSentences(12, '把感受和做法说完整', 'life', [
    ['friend_join', 'Let’s invite the new kid to play.', '我们邀请新来的小朋友一起玩吧。', '🛝+👋', 'Someone new is watching your game from the side. What could you suggest to help them feel welcome?', '新来的小朋友在一旁看你们玩。你会提什么建议，让对方觉得受欢迎呀？', ['Let’s invite', 'the new kid', 'to play'], 'invite'],
    ['water_plants', 'I’ll water the plants while you’re away.', '你出门时，我会帮忙给植物浇水。', '🪴+💧', 'Your neighbor is leaving for a few days and asks you to look after the plants. What can you promise?', '邻居要出门几天，请你帮忙照看植物。你可以答应帮什么忙呀？', ['I’ll water', 'the plants', 'while you’re away'], 'care for plants'],
  ]),
  ...additionalDialogues(12, [
    ['library', '借书和还书', '📚', 'You can borrow that book today. The sign says it’s due next Friday. What do you want to check with me?', '这本书今天可以借。牌子上写着下星期五到期。你有什么想跟我确认的吗？', 'Do I need to bring it back by next Friday?', '我需要在下星期五之前还回来吗？', 'Do I need to pay for it before I borrow it?', 'Can I pick up my new library card at the café?'],
    ['cafe', '在咖啡馆点单', '☕', 'Hi! Your friend asked for a chocolate muffin, and you’d like a small apple juice. What can I get for you both?', '你好！你朋友想要一个巧克力玛芬，你想喝一小杯苹果汁。两位一共点些什么呀？', 'A chocolate muffin and a small apple juice, please.', '请给我一个巧克力玛芬和一小杯苹果汁。', 'A blueberry muffin and a small apple juice, please.', 'A chocolate muffin and a large orange juice, please.'],
    ['help', '主动问要不要帮忙', '🛍️', 'Oh no, these grocery bags are heavy! I’ve got two and only one free hand. What could you say to offer help?', '哎呀，这两袋东西可真重！我得拿两袋，却只有一只手空着。你可以怎么主动帮忙呀？', 'Would you like me to carry one bag?', '要我帮你拿一袋吗？', 'Would you like me to open one bag?', 'Could you carry my bag too?'],
  ]),
  ...additionalStories(12, [
    ['garden', 'Something New on Saturday', '星期六的新鲜事', '🧤', 'Plop! Mia dropped three seeds into the garden. She set the watering can beside the shovel and marked the spot with a stick. A week later, two little leaves pushed through the dirt.', '啪！米娅把三颗种子放进园子里的土里。她把浇水壶放在铲子旁边，用一根小棍标出位置。一个星期后，两片小叶子顶破泥土冒了出来。', 'What did Mia use to mark the spot?', '米娅用什么标出了那个位置呀？', 'A stick!', '一根小棍！', 'A shovel!', 'A watering can!'],
    ['lost_puppy', 'A Noise in the Park', '公园里的动静', '🏞️', 'Whimper, whimper! Ava heard a noise by the swings. A puppy with a blue collar was hiding under a bench. She called the number on its tag and waited by the gate for its owner.', '呜呜！艾娃听见秋千旁有动静。一只戴蓝项圈的小狗躲在长凳底下。她拨了吊牌上的号码，然后到大门旁等小狗的主人。', 'Where was the puppy hiding?', '小狗藏在哪儿呀？', 'Under a bench!', '在长凳下面！', 'By the gate!', 'Under the swings!'],
    ['bake_cake', 'A Surprise in the Kitchen', '厨房里的小惊喜', '🍰+🍓', 'Crack! Ben broke two eggs into a bowl. Then he added flour and milk. After the cake came out of the oven and cooled, he put three strawberries on top for Grandma.', '咔！本往碗里打了两个鸡蛋，然后加了面粉和牛奶。蛋糕出炉放凉后，他在上面摆了三颗草莓，准备送给奶奶。', 'What did Ben add after the cake cooled?', '蛋糕放凉以后，本又加了什么呀？', 'Three strawberries!', '三颗草莓！', 'Two eggs!', 'Some flour and milk!'],
    ['camping', 'Sounds After Dark', '天黑后的声音', '⛺+🦝', 'Crackle! The campfire popped while Lena toasted a marshmallow. Later, she set her flashlight near the sleeping bag. When a raccoon rustled the tent, she switched on the light and called for Dad.', '噼啪！莱娜烤棉花糖时，篝火啪地响了一声。后来她把手电筒放到睡袋旁。一只浣熊弄得帐篷沙沙响，她打开灯喊爸爸。', 'What made the tent rustle?', '是什么弄得帐篷沙沙响呀？', 'A raccoon!', '一只浣熊！', 'The campfire!', 'Dad by the tent!'],
  ]),
];

const STAGE_7_PATTERNS = [
  ...spokenPatterns(7, '动物园里聊一聊', 'park', [
    ['favorite_panda', ['My favorite animal', 'is the panda.'], '我最喜欢的动物是大熊猫。', 'ico:🐼', 'panda',
      ["You always visit the black-and-white bear first. What's your favorite animal?", '你每次都先去看那只黑白相间的熊。你最喜欢的动物是什么呀？'],
      'My favorite animal is the elephant.'],
    ['three_ducks', ['There are', 'three ducks.'], '这里有三只鸭子。', 'ct_duck_three', 'count ducks',
      ['One duck is by the reeds and two are in the pond. How many ducks are there?', '芦苇旁有一只，池塘里有两只。一共有几只鸭子呀？'], 'There are two ducks.'],
  ]),
  ...spokenPatterns(7, '介绍社区帮手', 'family', [
    ['she_is_a_doctor', ['She is', 'a doctor.'], '她是一位医生。', 'rp_doctor_care', 'doctor',
      ['She listens to your heartbeat when you feel sick. Who is she?', '你不舒服的时候，她会听听你的心跳。她是谁呀？'],
      'She is a teacher.'],
  ]),
];

const STAGE_8_PATTERNS = spokenPatterns(8, '在哪儿，是谁的', 'playroom', [
  ['book_on_desk', ["It's", 'on the desk.'], '它在书桌上。', 'rp_book_on_desk', 'on desk',
    ['I can see the book right by my homework. Where is my book?', '我看到书就在作业旁边。我的书在哪儿呀？'], "It's under the desk."],
  ['book_under_desk', ["It's", 'under the desk.'], '它在书桌底下。', 'rp_book_under_desk', 'under desk',
    ['The book fell and landed between the desk legs. Where is my book?', '书掉了，落在两条桌腿之间。我的书在哪儿呀？'], "It's on the desk."],
  ['whose_cap', ["It's", 'my cap.'], '这是我的棒球帽。', 'rp_hat_found', 'cap ownership',
    ['I found a cap with your name inside it. Whose cap is this?', '我找到一顶帽子，里面写着你的名字。这是谁的帽子呀？'], "It's your cap."],
]);

const STAGE_9_PATTERNS = [
  ...spokenPatterns(9, '我正在做什么', 'playroom', [
    ['reading_a_book', ['I am', 'reading a book.'], '我正在看书。', 'ct_mia_reading', 'read',
      ['I see you turning pages. What are you doing?', '我看见你在翻书页。你正在做什么呀？'], 'I am drawing a picture.'],
    ['drawing_a_picture', ['I am', 'drawing a picture.'], '我正在画画。', 'ico:🖍️+🖼️', 'draw',
      ['I see you making a rainbow with crayons. What are you doing?', '我看见你在用蜡笔画彩虹。你正在做什么呀？'], 'I am reading a book.'],
  ]),
  ...spokenPatterns(9, '看钟说时间', 'bedroom', [
    ['seven_oclock', ["It's already", "seven o'clock."], '已经七点整了。', 'ico:🕖', 'seven oclock',
      ['The short hand is on seven. The long hand points straight up. What time is it?', '短针指着七，长针正朝上。现在几点呀？'],
      "It's eight o'clock."],
  ]),
];

const STAGE_10_PATTERNS = [
  ...spokenPatterns(10, '看看天再出门', 'sky', [
    ['sunny_and_warm', ["It's", 'warm and sunny now.'], '现在天气暖和，阳光明媚。', 'sun', 'sun',
      ["The sun is out and I don't need a jacket. What's the weather like today?", '太阳出来了，我不用穿外套。今天天气怎么样呀？'],
      "It's rainy and cool."],
    ['rainy_and_cool', ["It's", 'rainy and cool.'], '今天又下雨又有点凉。', 'rp_rain_window', 'rain',
      ["I hear drops on the window and I need a light jacket. What's the weather like today?", '我听到雨点打在窗上，还得穿件薄外套。今天天气怎么样呀？'],
      "It's sunny and warm."],
  ]),
  ...spokenPatterns(10, '说说喜欢的原因', 'park', [
    ['why_elephants', ['Because they have', 'long noses!'], '因为它们有长长的鼻子！', 'ico:🐘+💦', 'elephant',
      ['You love watching elephants spray water. Why do you like elephants?', '你喜欢看大象喷水。你为什么喜欢大象呀？'],
      'Because they have long necks!'],
  ]),
];

// New copy is stored as exact English/Mandarin pairs. A prompt may name the
// target when the job is listening for it; Mandarin never supplies a new clue.
const WORD_MODELS = {
  s7_elephant: ['An elephant is at the water’s edge. It lifts its trunk.', '一头大象在水边抬起了长鼻子。', 'We’re at the zoo gate. Can you find the elephant?', '我们到动物园门口了。能找到大象吗？'],
  s7_tomato: ['I slice a tomato for lunch.', '我切了一个西红柿做午饭。', 'Could you pass the tomato for our sandwich?', '咱们要做三明治。能把西红柿递给我吗？'],
  s7_six: ['Six. This is room six.', '六。这是六号房。', 'Room six is ready. Find its number.', '六号房准备好了。找找它的号码。'],
  s7_seven: ['Seven. This bag has a seven on it.', '七。这个包上有个数字七。', 'Which bag number is seven?', '袋子上的号码哪个是七？'],
  s7_eight: ['We need a card with the number eight.', '我们需要一张有数字八的卡片。', 'Find the eight for our number line.', '给我们的数字排队游戏找数字八。'],
  s7_nine: ['Nine comes just before ten.', '九紧挨着十，在十前面。', 'The game is on table nine. Which number do we need?', '我们在九号桌玩游戏。要找几号？'],
  s7_ten: ['Ten. We made it to number ten!', '十。我们数到十啦！', 'Keep the number ten on the card.', '把数字十留在卡片上。'],
  s7_twelve: ['The bus has the number twelve on the front.', '公交车前面标着十二号。', 'Our bus is number twelve. Find the right number.', '我们要坐十二路公交车。找对号码吧。'],
  s7_twenty: ['Twenty. Put this number on the box for me.', '二十。帮我把这个数字贴在盒子上。', 'The box says twenty. Find the label that matches it.', '盒子上写着二十。找找一样的标签。'],
  s7_monday: ['On Monday, Milo takes a book to school.', '星期一，米洛带了本书去上学。', 'Find Monday on Milo’s weekly plan.', '在米洛的每周计划上找星期一。'],
  s7_friday: ['Friday is story night at Milo’s house.', '米洛家星期五晚上一起读故事。', 'Put our story sticker on Friday.', '把我们读故事的贴纸贴在星期五。'],
  s7_sunday: ['On Sunday, Milo and Rabbit go to the park.', '星期日，米洛和小兔去公园。', 'Find Sunday for the park trip.', '找到星期日，好安排去公园。'],
  s8_bat: ['Bat. The bat flies at night.', 'bat，蝙蝠。蝙蝠晚上飞出来。', 'Listen: bat. Say bat with me.', '听：bat。跟我一起说 bat。'],
  s8_mat: ['Mat. Wipe your shoes on the mat.', 'mat，地垫。进屋前在垫子上蹭蹭鞋底。', 'Listen: mat. Say mat with me.', '听：mat。跟我一起说 mat。'],
  s8_hen: ['Hen. The hen laid an egg.', 'hen，母鸡。母鸡下了个蛋。', 'Listen: hen. Can you say it?', '听：hen。你也能说说吗？'],
  s8_pen: ['Pen. Write your name with a pen.', 'pen，笔。用笔写下你的名字。', 'Listen to pen, then try it yourself.', '听听 pen，再自己说一说。'],
  s8_fox: ['Fox. Box and fox end with the same two sounds.', 'fox，狐狸。box 和 fox 的最后两个声音相同。', 'Listen to the end of fox.', '听听 fox 的结尾。'],
  s8_bug: ['Bug. Look at the bug on this leaf.', 'bug，小虫。看看这片叶子上的小虫。', 'Listen: bug. Say it with me.', '听：bug。跟我一起说。'],
  s8_cup: ['Cup. Pour the water into a cup.', 'cup，杯子。把水倒进杯子里。', 'Listen: cup. Can you say it?', '听：cup。你也能说说吗？'],
  s8_map: ['Map. The map shows where we are.', 'map，地图。地图告诉我们现在在哪儿。', 'Listen: map. Say map with me.', '听：map。跟我一起说 map。'],
  s8_cap: ['Cap. The cap goes on your head.', 'cap，有帽檐的帽子。把帽子戴到头上。', 'Listen to cap, then try it yourself.', '听听 cap，再自己说一说。'],
  s8_net: ['Net. The ball hit the net.', 'net，球网。球撞到了网上。', 'Listen: net. Say it with me.', '听：net。跟我一起说。'],
  s8_zip: ['Zip. Zip up your jacket before we go.', 'zip，拉拉链。出门前把外套的拉链拉上。', 'Listen to zip. Can you say it?', '听听 zip。你也能说说吗？'],
  s8_log: ['Log. The frog rests on a log.', 'log，圆木。青蛙在圆木上休息。', 'Listen to log, then try it yourself.', '听听 log，再自己说一说。'],
  s8_in: ['The blue ball is in the box.', '蓝皮球在盒子里。'],
  s8_on: ['The blue ball is on the box.', '蓝皮球在盒子上。'],
  s8_under: ['The blue ball is under the box.', '蓝皮球在盒子下面。'],
  s8_behind: ['Milo is hiding behind the tree.', '米洛躲在树后面。'],
  s8_in_front_of: ['Here I am, in front of the tree!', '我在这儿，就在树前面！'],
  s9_wakeup: ['Good morning! Milo is waking up.', '早上好！米洛醒来了。'],
  s9_brush: ['Milo brushes his teeth at the sink.', '米洛在洗手池边刷牙。'],
  s9_breakfast: ['Milo sits down for breakfast before school.', '上学前，米洛坐下来吃早饭。', 'Which meal is on the table at the start of Milo’s day?', '米洛刚开始一天时，桌上摆的是哪一顿饭？'],
  s9_lunch: ['Mia opens her lunchbox at noon.', '中午，米娅打开了午餐盒。', 'Which meal are we having at lunchtime?', '午饭时间，我们吃的是哪一顿饭？'],
  s10_turnleft: ['Face the crossroads. Now turn left toward the book sign.', '朝着十字路口站好。现在朝书本标志那边左转。', 'The book sign is on your left. Which way do you turn to reach it?', '书本标志在你左边。要朝哪边转才能到那儿？'],
  s10_turnright: ['Face the crossroads. Now turn right toward the park.', '朝着十字路口站好。现在朝公园那边右转。', 'The park is on your right. Which way do you turn to reach it?', '公园在你右边。要朝哪边转才能到那儿？'],
  s10_rainy_morning: ['Raindrops hit the window when Milo wakes up.', '米洛一醒来，就听见雨点敲打窗户。', 'Milo checks the window before breakfast. How does he describe the morning?', '吃早饭前，米洛看看窗外。他会怎么形容这个早晨？'],
  s12_healthy: ['Moving, resting, and eating a variety of foods help us stay healthy.', '活动、休息、吃多种食物，都能帮我们保持健康。', 'What word describes taking care of how our body feels and works?', '关注身体的状态、照顾好身体，可以用哪个词来形容？'],
  s12_favorite: ['Mia says the space book is her favorite. It’s the one she likes best.', '米娅说太空故事书是她的最爱。那是她最喜欢的一本。', 'What does Mia mean when she says the space book is her favorite?', '米娅说太空故事书是她的最爱，她是什么意思？'],
};

const BOX = [['ct_ball_box_in', 'in the box'], ['ct_ball_box_on', 'on the box'], ['ct_ball_box_under', 'under the box']];
const TREE = [['ct_milo_tree_behind', 'behind the tree'], ['ct_milo_tree_front', 'in front of the tree']];
const ROUTINE = [['ct_milo_waking', 'waking up'], ['ct_milo_brushing', 'brushing teeth']];
const MIA = [['ct_mia_reading', 'Mia is reading.'], ['ct_mia_sleeping', 'Mia is sleeping.'], ['ct_mia_eating', 'Mia is eating.']];
const CONTRASTS = {
  s8_in: [BOX, 0, 'Where’s the blue ball? Find the ball inside the box.', '蓝皮球在哪儿？找在盒子里面的皮球。'],
  s8_on: [BOX, 1, 'Which blue ball is on top of the box?', '哪个蓝皮球在盒子上面？'],
  s8_under: [BOX, 2, 'The blue ball rolled under the box. Find it.', '蓝皮球滚到盒子下面了。找到它吧。'],
  s8_behind: [TREE, 0, 'Find Milo hiding behind the tree.', '找找藏在树后面的米洛。'],
  s8_in_front_of: [TREE, 1, 'Find Milo in front of the tree.', '找找站在树前面的米洛。'],
  s9_wakeup: [ROUTINE, 0, 'Good morning! Where is Milo waking up?', '早上好！哪张图里的米洛刚醒来？'],
  s9_brush: [ROUTINE, 1, 'Which Milo is brushing his teeth?', '哪个米洛正在刷牙？'],
  s9_ing_read: [MIA, 0, 'Find Mia when she’s reading.', '找找米娅正在看书的那张图。'],
  s9_ing_sleep: [MIA, 1, 'Shh. Find Mia when she’s sleeping.', '嘘。找找米娅正在睡觉的那张图。'],
  s9_eating_lunch: [MIA, 2, 'It’s lunchtime. Find Mia eating her lunch.', '午饭时间到了。找找米娅正在吃午饭的那张图。'],
};

// These expressions need a narrated situation or audio instruction. In the
// legacy card path they are models; episodic scripts supply contextual play.
const MODEL_ONLY = new Set([
  's7_crunchy_carrot', 's7_cozy_bed', 's7_kind_doctor', 's7_fresh_strawberries', 's7_comfy_chair',
  's8_nextto', 's8_between', 's8_far_from', 's8_close_to', 's8_on_desk', 's8_under_bed', 's8_in_backpack', 's8_by_window',
  's9_eraser', 's9_bath', 's9_math', 's9_music', 's9_science', 's9_homework',
  's10_turnleft', 's10_turnright', 's10_go_straight', 's10_cross_street', 's10_across_from', 's10_around_corner', 's10_warm_sweater',
  's11_last_night', 's11_next_week', 's12_healthy', 's12_favorite', 's12_helpful', 's12_creative', 's12_polite', 's12_friendly',
]);

const ART_OVERRIDES = {
  s7_doctor: 'rp_doctor_care',
  s8_mat: 'ct_cvc_mat',
  s8_ball_in_box: 'prep_in',
  s8_cap: 'hat',
  s8_map: 'board_town_map',
  s10_rainy_morning: 'rp_rain_window',
  s10_dlg_way: 'board_town_map',
  s11_will_read: 'ct_read_next',
  s12_dlg_shop: 'rp_market_list',
};

function revise(item) {
  const { id } = item;
  const art = ART_OVERRIDES[id];
  const model = WORD_MODELS[id];
  const contrast = CONTRASTS[id];
  const result = { ...item, ...(art && { art }) };
  if (MODEL_ONLY.has(id) || item.category === 'phonics') result.assessmentMode = 'model_only';
  if (model || contrast) {
    result.zhPrompts = { ...item.zhPrompts };
    if (model) {
      [result.introText, result.zhPrompts.discover] = model;
    }
    const [en, zh] = contrast ? contrast.slice(2) : model.slice(2);
    result.askText = result.qaQuestion = en;
    if (item.scenePrompt) result.scenePrompt = en;
    Object.assign(result.zhPrompts, { listen: zh, qa: zh, ...(item.scenePrompt && { scene: zh }) });
    if (contrast) {
      const [cards, correct] = contrast;
      result.art = cards[correct][0];
      result.contrastOpts = cards.map(([art, word], index) => ({ id: art, art, word, correct: index === correct }));
    }
  }
  return result;
}

// Each episode supplies the home lesson once. Its rows carry the bilingual
// discovery model and the question used by the listening and picture games.
function elementaryEpisode(stage, lessonId, unit, groups) {
  return groups.flatMap(([kind, category, rows]) => rows.map(row => {
    let item;
    if (kind === 'sentence') {
      const [id, blocks, zh, visual, question, questionZh] = row;
      const word = blocks.join(' ');
      item = makeSentenceItem([id, word, zh, stage, unit, category, visual, question, blocks]);
      item.concept = word.toLowerCase();
      item.zhPrompts = {
        discover: zh, qa: questionZh, listen: questionZh, scene: questionZh,
        reply_choice: questionZh, build_sentence: '听一听，把短句按顺序拼好。',
      };
    } else {
      const [id, word, zh, visual, example, exampleZh, question, questionZh] = row;
      item = makeWordItem([id, word, zh, stage, unit, category, visual, example, question]);
      item.kind = kind;
      item.zhPrompts = { discover: exampleZh, listen: questionZh, scene: questionZh, qa: questionZh };
    }
    return { ...item, lessonId };
  }));
}

const YEAR_TWO_OCEAN_AND_SAFARI = elementaryEpisode(7, 'ep_s7_ocean_and_safari', '草原、森林与海洋', [
  ['word', 'animal', [
    ["s7_lion", "lion", "狮子", "art:lion", "A male lion has a shaggy mane.", "雄狮脖子上长着蓬松的鬃毛。", "Which big cat has a mane?", "哪种大猫的脖子上长着一圈鬃毛？"],
    ["s7_zebra", "zebra", "斑马", "art:zebra", "Each zebra has its own stripe pattern.", "每匹斑马身上的条纹都不一样。", "Which animal looks like a horse in black and white stripes?", "哪种动物长得像马，浑身有黑白条纹？"],
    ["s7_wolf", "wolf", "狼", "🐺", "A wolf howls to call its pack.", "狼用长嚎呼唤同伴。", "Which wild cousin of a dog howls to its pack?", "狗的哪种野生亲戚会长嚎着呼唤同伴？"],
    ["s7_deer", "deer", "小鹿", "🦌", "A deer steps quietly through the woods.", "小鹿轻轻地穿过树林。", "Which woodland animal can grow branching antlers?", "林子里的哪种动物会长出树枝一样的角？"],
    ["s7_koala", "koala", "考拉", "🐨", "The koala naps in a eucalyptus tree.", "考拉在桉树上打盹。", "Who hugs a tree and eats eucalyptus leaves?", "谁抱着树干吃桉树叶？"],
    ["s7_kangaroo", "kangaroo", "袋鼠", "🦘", "The kangaroo carries her baby in a pouch.", "袋鼠妈妈把宝宝装在育儿袋里。", "Who hops on strong back legs with a baby in a pouch?", "谁用有力的后腿跳跃，还用肚皮上的袋子装宝宝？"],
    ["s7_hippo", "hippo", "河马", "🦛", "The hippo peeks out of the river.", "河马从河水里探出头。", "Which huge river animal opens its mouth very wide and has little round ears?", "河里哪个圆耳朵的大块头能把嘴张得特别大？"],
    ["s7_camel", "camel", "骆驼", "🐪", "A camel leaves tracks in the desert.", "骆驼在沙漠里留下脚印。", "Which desert animal has a hump on its back?", "哪种沙漠动物的背上鼓着峰？"],
    ["s7_crocodile", "crocodile", "鳄鱼", "🐊", "The crocodile floats like a log.", "鳄鱼漂在水上，像根木头。", "Who has scaly skin, a long tail, and toothy jaws by the river?", "谁趴在河边，身上有鳞甲，尾巴很长，嘴里满是尖牙？"],
    ["s7_snake", "snake", "蛇", "🐍", "A snake slips through the grass.", "蛇从草丛里滑过。", "Which long reptile flicks its tongue and moves without legs?", "哪种长长的爬行动物会吐信子，没有腿也能移动？"],
    ["s7_penguin", "penguin", "企鹅", "🐧", "A penguin dives for fish.", "企鹅潜到水里捉鱼。", "Which black-and-white bird uses its wings like flippers?", "哪种黑白相间的鸟把翅膀当作鳍来游泳？"],
    ["s7_dolphin", "dolphin", "海豚", "🐬", "A dolphin leaps beside the boat.", "海豚在船边跃出水面。", "Which sea mammal clicks to find fish and has a beaklike nose?", "哪种海里的哺乳动物鼻子像鸟嘴，会发出咔嗒声寻找鱼群？"],
    ["s7_shark", "shark", "鲨鱼", "🦈", "The shark swims past the reef.", "鲨鱼游过礁石。", "Which fish has rows of sharp teeth that keep growing back?", "哪种鱼有好几排尖牙，掉了还能长出新的？"],
    ["s7_octopus", "octopus", "章鱼", "🐙", "An octopus feels the rocks with its arms.", "章鱼伸出腕足摸石头。", "Who has eight arms with suckers underneath?", "谁有八条腕足，每条下面都长着吸盘？"],
    ["s7_crab", "crab", "螃蟹", "🦀", "The crab scuttles sideways into a hole.", "螃蟹横着爬进了洞里。", "Which little beach animal walks sideways with two claws?", "沙滩上哪个小家伙举着两只钳子横着走？"],
    ["s7_lobster", "lobster", "龙虾", "🦞", "The lobster waves its long feelers.", "龙虾摆动着长长的触须。", "Which shellfish has big claws and a long tail that curls under its body?", "哪种带壳的海洋动物有大钳子，长尾巴还能卷到身体下面？"],
    ["s7_starfish", "starfish", "海星", "⭐+🌊", "We spotted a starfish in a tide pool.", "我们在潮池里发现了一只海星。", "Which sea animal looks like a star on the sand?", "沙地上的哪种海洋动物像一颗星星？"],
    ["s7_seal", "seal", "海豹", "🦭", "A seal rests on the shore.", "海豹趴在岸边休息。", "Which whiskered swimmer slides onto the shore on its belly?", "哪个长胡须的游泳能手用肚皮滑上岸？"],
    ["s7_jellyfish", "jellyfish", "水母", "🪼", "The jellyfish drifts with the current.", "水母随着水流漂动。", "Who drifts like a soft umbrella with tentacles underneath?", "谁像一把软软的小伞在水里漂，下面垂着触手？"],
    ["s7_seahorse", "seahorse", "海马", "🐴+🪸", "The seahorse wraps its tail around sea grass.", "海马用尾巴缠住海草。", "Which tiny fish swims upright and holds on with a curly tail?", "哪种小鱼直着身子游泳，还能用卷尾巴抓住海草？"],
    ["s7_owl", "owl", "猫头鹰", "🦉", "The owl listens for a rustle in the dark.", "猫头鹰在夜色里听着草丛的动静。", "Which bird has big front-facing eyes and calls hoo-hoo at night?", "哪种鸟的两只大眼睛都朝前看，夜里还会呜呜地叫？"],
    ["s7_eagle", "eagle", "老鹰", "🦅", "An eagle soars above the cliffs.", "老鹰在山崖上方盘旋。", "Which large hunting bird has a hooked beak and powerful talons?", "哪种猛禽有弯钩一样的嘴和有力的爪子？"],
    ["s7_parrot", "parrot", "鹦鹉", "🦜", "The parrot copies my whistle.", "鹦鹉模仿我吹口哨的声音。", "Which colorful bird can copy a person's voice?", "哪种羽毛鲜艳的鸟能模仿人说话？"],
    ["s7_swan", "swan", "天鹅", "🦢", "A swan glides across the lake.", "天鹅轻轻游过湖面。", "Which white lake bird glides along with a long curved neck?", "哪种白色水鸟有长长的弯脖子，能轻轻游过湖面？"],
    ["s7_peacock", "peacock", "孔雀", "🦚", "A peacock spreads its tail like a fan.", "孔雀把尾羽展开，像一把大扇子。", "Which bird fans out feathers with eyespots?", "哪种鸟能把带有眼状斑纹的羽毛展开成扇形？"],
    ["s7_squirrel", "squirrel", "松鼠", "🐿️", "The squirrel hides an acorn.", "松鼠藏起了一颗橡子。", "Who runs along branches carrying nuts and has a bushy tail?", "谁拖着蓬松的大尾巴，带着坚果在树枝上跑？"],
    ["s7_hedgehog", "hedgehog", "刺猬", "🦔", "The hedgehog curls up among the leaves.", "刺猬在树叶间蜷成一团。", "Which little animal rolls into a prickly ball?", "哪种小动物会把自己卷成一个带刺的球？"],
    ["s7_flamingo", "flamingo", "火烈鸟", "🦩", "The flamingo balances on one leg.", "火烈鸟单脚站得稳稳的。", "Which pink wading bird often stands on one long leg?", "哪种粉红色的涉水鸟常用一条长腿站着？"],
  ]],
  ['sentence', 'animal', [
    ["s7_dolphins_can_swim_very_fast", ["Dolphins","can swim","very fast."], "海豚能游得很快。", "🐬+💨", "The dolphins race alongside our boat. What can you say about how they swim?", "海豚跟着我们的船飞快地往前游。你会怎样形容它们的本领？"],
    ["s7_the_giraffe_is_taller_than_the_zebra", ["The giraffe","is taller","than the zebra."], "这只长颈鹿比那匹斑马高。", "🦒+🦓", "One animal reaches the leaves above the striped animal's head. How do their heights compare?", "一只动物能吃到另一只条纹动物头顶上方的树叶。两者的身高怎么比？"],
    ["s7_penguins_live_on_the_ice", ["Penguins","live","on the ice."], "企鹅生活在冰面上。", "🐧+🧊", "In this Antarctic picture, where do the penguins live?", "在这幅南极图里，企鹅生活在哪儿？"],
    ["s7_look_at_the_colorful_parrot", ["Look","at the colorful","parrot!"], "快看那只色彩鲜艳的鹦鹉！", "🦜+🌈", "A bird with bright red, blue, and yellow feathers lands beside us. How can you point it out?", "一只红蓝黄三色羽毛的小鸟落在身边。你怎么叫朋友也来看看？"],
  ]],
]);

const YEAR_TWO_BUGS_AND_GARDEN = elementaryEpisode(7, 'ep_s7_bugs_and_garden', '花园里的虫子和蔬果', [
  ['word', 'animal', [
    ["s7_ant", "ant", "蚂蚁", "🐜", "An ant carries a crumb back to its nest.", "蚂蚁把面包屑搬回巢里。", "Which tiny insects march in a line carrying crumbs?", "哪些小虫排着队搬面包屑？"],
    ["s7_spider", "spider", "蜘蛛", "🕷️", "A spider spins silk between two stems.", "蜘蛛在两根茎之间吐丝。", "Which eight-legged garden visitor spins silk?", "花园里哪个八条腿的小家伙会吐丝？"],
    ["s7_ladybug", "ladybug", "瓢虫", "🐞", "A ladybug crawls along a stem.", "瓢虫顺着茎往上爬。", "Which little beetle often has red wing covers with black spots?", "哪种小甲虫的红色翅鞘上常有黑点？"],
    ["s7_caterpillar", "caterpillar", "毛毛虫", "🐛", "The caterpillar chews a hole in the leaf.", "毛毛虫把叶子啃出了一个洞。", "Who munches leaves before turning into a butterfly or moth?", "谁小时候啃叶子，长大后会变成蝴蝶或飞蛾？"],
    ["s7_snail", "snail", "蜗牛", "🐌", "The snail leaves a shiny trail.", "蜗牛爬过，留下一条亮亮的痕迹。", "Who glides across a leaf carrying a spiral shell?", "谁背着螺旋形的壳在叶子上缓缓移动？"],
    ["s7_dragonfly", "dragonfly", "蜻蜓", "🪽+🪷", "A dragonfly hovers over the pond.", "蜻蜓悬停在池塘上方。", "Which long-bodied insect hovers over ponds on four clear wings?", "哪种细长的小虫用四片透明的翅膀悬停在池塘上方？"],
    ["s7_firefly", "firefly", "萤火虫", "🪲+✨", "A firefly flashes in the dark garden.", "萤火虫在昏暗的花园里闪着光。", "Which insect flashes a tiny light on summer nights?", "夏夜里，哪种小虫会发出一闪一闪的光？"],
  ]],
  ['word', 'food', [
    ["s7_blueberry", "blueberry", "蓝莓", "🫐", "A blueberry rolls off my spoon.", "一颗蓝莓从我的勺子上滚了下来。", "Which small round berry has dark blue skin?", "哪种小浆果圆滚滚的，果皮是深蓝色的？"],
    ["s7_mango", "mango", "芒果", "🥭", "We slice the mango around its flat pit.", "我们沿着扁扁的果核切开芒果。", "Which tropical fruit has golden flesh around one large flat pit?", "哪种热带水果有金色果肉，中间包着一颗扁扁的大核？"],
    ["s7_pineapple", "pineapple", "菠萝", "🍍", "The pineapple has a spiky crown.", "菠萝顶上长着一簇尖叶。", "Which fruit has a rough diamond-patterned skin and a leafy crown?", "哪种水果的粗糙外皮上有菱形花纹，顶上还长着一簇叶子？"],
    ["s7_coconut", "coconut", "椰子", "🥥", "We hear water splash inside the coconut.", "我们听见椰子里的水在晃动。", "Which fruit has a hairy brown shell and water inside?", "哪种水果有毛茸茸的棕色硬壳，里面装着水？"],
    ["s7_kiwi", "kiwi", "猕猴桃", "🥝", "Cut the kiwi to see a ring of tiny seeds.", "切开猕猴桃，能看见一圈小籽。", "Which fuzzy brown fruit often has green flesh and tiny black seeds?", "哪种棕色绒皮水果常有绿色果肉和小黑籽？"],
    ["s7_plum", "plum", "李子", "🟣+🌳", "The ripe plum has smooth purple skin.", "这颗熟透的李子有光滑的紫色果皮。", "Which small purple stone fruit can be dried to make a prune?", "哪种紫色小核果晒干后可以做成西梅干？"],
    ["s7_papaya", "papaya", "木瓜", "🍈+⚫", "The papaya has a hollow center full of seeds.", "木瓜中间的空腔里装着许多籽。", "Which long tropical fruit has orange flesh around a hollow full of black seeds?", "哪种长长的热带水果有橙色果肉，中间的空腔里装满黑籽？"],
    ["s7_avocado", "avocado", "牛油果", "🥑", "I spread avocado on toast.", "我把牛油果抹在吐司上。", "Which creamy green fruit has one large round pit?", "哪种水果的绿色果肉绵软，中间有一颗大圆核？"],
    ["s7_cucumber", "cucumber", "黄瓜", "🥒", "The cucumber slices crunch when I bite them.", "黄瓜片咬起来脆脆的。", "Which long green vegetable is pale and watery inside and can become a pickle?", "哪种长条绿色蔬菜里面颜色浅、水分多，还能腌成酸瓜？"],
    ["s7_broccoli", "broccoli", "西兰花", "🥦", "A piece of broccoli looks like a tiny tree.", "一小块西兰花像一棵小树。", "Which green vegetable has clusters that look like little treetops?", "哪种绿色蔬菜长着一簇簇像小树冠的花球？"],
    ["s7_mushroom", "mushroom", "蘑菇", "🍄", "We slice a mushroom for our soup.", "我们切了一朵蘑菇放进汤里。", "Which food grows a little cap on a stalk?", "哪种食材长着一把伞似的小帽子？"],
    ["s7_onion", "onion", "洋葱", "🧅", "Dad peels the onion one layer at a time.", "爸爸一层一层地剥洋葱。", "Which round bulb has layers and can make your eyes water when cut?", "哪种圆球状的菜一层包一层，切的时候会让人流眼泪？"],
    ["s7_pumpkin", "pumpkin", "南瓜", "🎃", "We scoop seeds out of the pumpkin.", "我们把南瓜籽舀出来。", "Which big orange squash can become a Halloween lantern?", "哪种大大的橙色瓜可以做成万圣节灯笼？"],
    ["s7_cabbage", "cabbage", "卷心菜", "🥬+⚪", "We peel a leaf off the cabbage.", "我们从卷心菜上掰下一片叶子。", "Which vegetable forms a tight round head of overlapping leaves?", "哪种蔬菜的叶片层层抱在一起，长成一个紧紧的圆球？"],
    ["s7_eggplant", "eggplant", "茄子", "🍆", "We roast slices of eggplant.", "我们把茄子切片烤熟。", "Which glossy purple vegetable often has a green cap?", "哪种蔬菜常穿着亮紫色的外衣，顶上戴着绿帽子？"],
    ["s7_bell_pepper", "bell pepper", "彩椒", "🫑", "The bell pepper is hollow and crunchy.", "彩椒里面是空的，吃起来脆脆的。", "Which hollow, bell-shaped vegetable tastes sweet instead of spicy?", "哪种蔬菜中间是空的，形状像小铃铛，吃起来甜甜的？"],
    ["s7_green_peas", "green peas", "青豆", "🫛", "Green peas roll out of the open pod.", "青豆从打开的豆荚里滚出来。", "Which little round vegetables sit in a row inside a pod?", "哪种圆圆的小蔬菜在豆荚里排成一行？"],
    ["s7_peanut", "peanut", "花生", "🥜", "A peanut grows in a pod underground.", "花生长在地下的果壳里。", "What grows underground in a bumpy shell and can be ground into a sandwich spread?", "什么长在地下，壳上凹凸不平，磨成酱可以抹在三明治上？"],
  ]],
  ['sentence', 'food', [
    ["s7_broccoli_is_good_for_you", ["Broccoli","is good","for you."], "西兰花对身体有好处。", "🥦+💪", "Why might we put those little green florets on our plates?", "我们为什么可以在餐盘里加一些树冠模样的绿菜？"],
    ["s7_i_picked_sweet_blueberries", ["I picked","sweet","blueberries."], "我摘了甜甜的蓝莓。", "🫐+🧺", "You filled your basket at the berry patch. What did you pick, and how did it taste?", "你在果园里装满了篮子。你摘了什么，味道怎么样？"],
  ]],
]);

const YEAR_TWO_COUNTING_CALENDAR = elementaryEpisode(7, 'ep_s7_counting_calendar', '数珠子与看日历', [
  ['word', 'number', [
    ["s7_zero", "zero", "数字 0", "art:num_0", "There are zero shells in my empty bucket.", "我的桶里一枚贝壳也没有。", "How many shells are in an empty bucket?", "空桶里有几枚贝壳？"],
    ["s7_eleven", "eleven", "数字 11", "art:num_11", "We counted eleven beads.", "我们数了 11 颗珠子。", "Which number comes just after 10?", "从 10 再往后数一个，是多少？"],
    ["s7_thirteen", "thirteen", "数字 13", "art:num_13", "We counted thirteen beads.", "我们数了 13 颗珠子。", "Which number comes just after 12?", "从 12 再往后数一个，是多少？"],
    ["s7_fourteen", "fourteen", "数字 14", "art:num_14", "We counted fourteen beads.", "我们数了 14 颗珠子。", "Which number comes just after 13?", "从 13 再往后数一个，是多少？"],
    ["s7_fifteen", "fifteen", "数字 15", "art:num_15", "We counted fifteen beads.", "我们数了 15 颗珠子。", "Which number comes just after 14?", "从 14 再往后数一个，是多少？"],
    ["s7_sixteen", "sixteen", "数字 16", "art:num_16", "We counted sixteen beads.", "我们数了 16 颗珠子。", "Which number comes just after 15?", "从 15 再往后数一个，是多少？"],
    ["s7_seventeen", "seventeen", "数字 17", "art:num_17", "We counted seventeen beads.", "我们数了 17 颗珠子。", "Which number comes just after 16?", "从 16 再往后数一个，是多少？"],
    ["s7_eighteen", "eighteen", "数字 18", "art:num_18", "We counted eighteen beads.", "我们数了 18 颗珠子。", "Which number comes just after 17?", "从 17 再往后数一个，是多少？"],
    ["s7_nineteen", "nineteen", "数字 19", "art:num_19", "We counted nineteen beads.", "我们数了 19 颗珠子。", "Which number comes just after 18?", "从 18 再往后数一个，是多少？"],
    ["s7_thirty", "thirty", "数字 30", "art:num_30", "We counted thirty beads.", "我们数了 30 颗珠子。", "Which number is three groups of ten?", "每组十颗珠子，3 组一共有几颗？"],
    ["s7_forty", "forty", "数字 40", "art:num_40", "We counted forty beads.", "我们数了 40 颗珠子。", "Which number is four groups of ten?", "每组十颗珠子，4 组一共有几颗？"],
    ["s7_fifty", "fifty", "数字 50", "art:num_50", "We counted fifty beads.", "我们数了 50 颗珠子。", "Which number is five groups of ten?", "每组十颗珠子，5 组一共有几颗？"],
    ["s7_sixty", "sixty", "数字 60", "art:num_60", "We counted sixty beads.", "我们数了 60 颗珠子。", "Which number is six groups of ten?", "每组十颗珠子，6 组一共有几颗？"],
    ["s7_one_hundred", "one hundred", "数字 100", "art:num_100", "We counted one hundred beads.", "我们数了 100 颗珠子。", "Which number is ten groups of ten?", "每组十颗珠子，10 组一共有几颗？"],
  ]],
  ['word', 'time', [
    ["s7_tuesday", "Tuesday", "星期二", "📅+2️⃣", "We have art on Tuesday.", "我们星期二上美术课。", "Which day comes right after Monday?", "星期一的后一天是哪天？"],
    ["s7_wednesday", "Wednesday", "星期三", "📅+3️⃣", "We swim on Wednesday.", "我们星期三去游泳。", "Which day comes between Tuesday and Thursday?", "星期二和星期四之间是哪天？"],
    ["s7_thursday", "Thursday", "星期四", "📅+4️⃣", "Our class visits the library on Thursday.", "我们班星期四去图书馆。", "Which day comes right before Friday?", "星期五的前一天是哪天？"],
    ["s7_saturday", "Saturday", "星期六", "📅+6️⃣", "We go to the market on Saturday.", "我们星期六去赶集。", "Which day comes between Friday and Sunday?", "星期五和星期日之间是哪天？"],
    ["s7_weekend", "weekend", "周末", "📅+🎈", "We have two days off each weekend.", "每个周末我们休息两天。", "What do we call Saturday and Sunday together?", "星期六和星期天合在一起怎么说？"],
    ["s7_today", "today", "今天", "📅+📍", "Today is the day of our picnic.", "今天是我们野餐的日子。", "What do you call the day we are in right now?", "我们正在过的这一天叫什么？"],
    ["s7_tomorrow", "tomorrow", "明天", "🌅+➡️", "We leave tomorrow, after one more sleep.", "再睡一晚，我们明天就出发。", "What do we call the day following today?", "今天过完，紧接着的那一天叫什么？"],
    ["s7_yesterday", "yesterday", "昨天", "🌇+⬅️", "I drew this picture yesterday.", "这幅画是我昨天画的。", "What do we call the day just before today?", "今天之前的那一天叫什么？"],
  ]],
  ['sentence', 'time', [
    ["s7_there_are_seven_days_in_a_week", ["There are","seven days","in a week."], "一周有七天。", "📆+7️⃣", "From Monday through Sunday, how many days do we count altogether?", "从星期一数到星期日，我们一共数了几天？"],
  ]],
]);

const YEAR_TWO_PHONICS_FAMILIES = elementaryEpisode(8, 'ep_s8_phonics_families', '形状、拼读与空间', [
  ['word', 'color', [
    ["s8_gray", "gray", "灰色", "art:gray", "Mix black and white paint to make gray.", "把黑色颜料和白色颜料调在一起，就能调出灰色。", "Which color do you get when you mix only black and white paint?", "只用黑白两种颜料可以调出什么颜色？"],
    ["s8_gold", "gold", "金色", "art:gold", "My medal shines gold in the sun.", "我的奖牌在阳光下闪着金光。", "Which warm metallic color do you see on a first-place medal?", "冠军奖牌上常能看到哪种暖暖的金属色？"],
    ["s8_silver", "silver", "银色", "art:silver", "Her bracelet shines silver.", "她的手链闪着银光。", "Which cool metallic color looks like a shiny new spoon?", "哪种冷调的金属色像一把亮闪闪的新勺子？"],
    ["s8_light_blue", "light blue", "浅蓝色", "art:light_blue", "Add white to blue to make light blue.", "给蓝色加点白色，就变成了浅蓝色。", "Which color looks like blue paint mixed with plenty of white?", "蓝颜料加了很多白颜料，会变成什么颜色？"],
    ["s8_dark_green", "dark green", "深绿色", "art:dark_green", "The pine needles are dark green.", "松针是深绿色的。", "Which shade looks like green paint with a little black mixed in?", "绿色颜料里掺入一点黑色，颜色会变成什么样？"],
  ]],
  ['word', 'school', [
    ["s8_circle", "circle", "圆形", "art:shape_circle", "Draw a circle around the coin.", "沿着硬币画一个圆形。", "Which shape is round like the face of a coin?", "哪种图形像硬币的正面一样圆？"],
    ["s8_square", "square", "正方形", "art:shape_square", "Fold a square in half.", "把一张正方形的纸对折。", "Which shape has four equal straight sides and four right angles?", "哪种图形有四条一样长的直边和四个直角？"],
    ["s8_triangle", "triangle", "三角形", "art:shape_triangle", "Three sticks can make a triangle.", "三根小棍可以摆成一个三角形。", "Which shape has exactly three straight sides?", "哪种图形刚好有三条直边？"],
    ["s8_rectangle", "rectangle", "长方形", "art:shape_rectangle", "The cover of my notebook is a rectangle.", "我的笔记本封面是长方形的。", "Which shape on the card has four square corners, two long sides, and two short sides?", "哪张图上的图形有四个直角、两条长边和两条短边？"],
    ["s8_heart", "heart", "爱心形", "art:shape_heart", "I cut out a paper heart for Dad.", "我剪了一个纸爱心送给爸爸。", "Which shape has two bumps at the top and a point at the bottom?", "哪种图形上面有两个圆弧，下面收成一个尖？"],
    ["s8_oval", "oval", "椭圆形", "art:shape_oval", "I drew an oval for the rabbit's body.", "我画了一个椭圆形当兔子的身体。", "Which curved shape looks like a circle stretched sideways?", "哪个图形像是把圆往两边拉长了？"],
  ]],
  ['word', 'phonics', [
    ["s8_pot", "pot", "小锅", "🍲", "The soup bubbles in the pot.", "汤在小锅里咕嘟咕嘟地冒泡。", "What rhymes with hot and holds soup on the stove?", "哪个词和 hot 押韵，指炉子上用来煮汤的东西？"],
    ["s8_jam", "jam", "果酱", "🫙+🍓", "Spread jam on the bread.", "把果酱抹在面包上。", "What rhymes with ham and is a sweet fruit spread?", "哪个词和 ham 押韵，指用水果做的甜抹酱？"],
    ["s8_van", "van", "面包车", "art:van", "Our bags fit in the van.", "我们的包都放得进面包车。", "What rhymes with man and has room for passengers and their bags?", "哪个词和 man 押韵，指能载人也能放行李的车？"],
    ["s8_rug", "rug", "地毯", "🟫+🏠", "My feet feel warm on the rug.", "我的脚踩在地毯上很暖和。", "What rhymes with hug and covers part of a floor?", "哪个词和 hug 押韵，指铺在地板上的一块织物？"],
    ["s8_lid", "lid", "盖子", "🫙+⬇️", "The lid fits on the jar.", "盖子正好盖住罐口。", "What rhymes with kid and covers a jar?", "哪个词和 kid 押韵，指罐口上用来封住罐子的东西？"],
    ["s8_pin", "pin", "别针", "🧷", "A pin holds the ribbon in place.", "一枚别针把丝带固定住了。", "What rhymes with win and fastens a ribbon to a coat?", "哪个词和 win 押韵，指能把丝带别在外套上的小物件？"],
    ["s8_mop", "mop", "拖把", "🪣+💧", "I dip the mop in the bucket.", "我把拖把伸进桶里蘸水。", "What rhymes with hop and wipes a wet floor?", "哪个词和 hop 押韵，指擦湿地板的长柄工具？"],
    ["s8_tub", "tub", "浴缸", "🛁", "Bubbles fill the tub.", "浴缸里全是泡泡。", "What rhymes with cub and holds your bathwater?", "哪个词和 cub 押韵，指可以盛水让人泡澡的东西？"],
    ["s8_web", "web", "蜘蛛网", "🕸️", "Dew shines on the web.", "露珠在蜘蛛网上闪闪发光。", "What rhymes with Deb and is spun from a spider's silk?", "哪个词和人名 Deb 押韵，指小蜘蛛用丝织成的捕虫工具？"],
    ["s8_jet", "jet", "喷气飞机", "🛩️", "The jet takes off with a roar.", "喷气飞机轰鸣着起飞了。", "What rhymes with pet and flies with powerful engines?", "哪个词和 pet 押韵，指靠喷气发动机飞行的交通工具？"],
    ["s8_wig", "wig", "假发", "🎭+💇", "The actor puts on a curly wig.", "演员戴上卷卷的假发。", "What rhymes with pig and gives an actor a different hairstyle in seconds?", "哪个词和 pig 押韵，指演员戴上就能换发型的东西？"],
    ["s8_nut", "nut", "坚果", "🌰", "We crack a nut and open its shell.", "我们敲开一颗坚果的壳。", "What rhymes with cut and can have a hard shell around an edible kernel?", "哪个词和 cut 押韵，指硬壳里包着可食用果仁的东西？"],
    ["s8_fan", "fan", "风扇", "🌀+🔌", "The fan blows air across my face.", "风扇吹出的风拂过我的脸。", "What rhymes with can and spins to move the air?", "哪个词和 can 押韵，指转起来能吹风的电器？"],
    ["s8_pan", "pan", "平底锅", "🍳", "The egg sizzles in the pan.", "鸡蛋在平底锅里滋滋作响。", "What rhymes with can and has a flat base for frying eggs?", "哪个词和 can 押韵，指用来煎蛋的平底炊具？"],
  ]],
  ['word', 'prep', [
    ["s8_above", "above", "在……上方", "🎈+⬆️", "The balloon floats above my head.", "气球飘在我的头顶上方。", "A balloon floats higher than your head without touching it. Where is it?", "气球比你的头高，也没碰到你。它在你头的什么位置？"],
    ["s8_below", "below", "在……下方", "🐟+⬇️", "The fish swims below the boat.", "鱼在船的下方游动。", "You look straight down from the boat to see a fish. Where is the fish?", "你从船上直直地往下看见一条鱼。鱼在船的什么位置？"],
    ["s8_inside", "inside", "在内部", "⛺+🧸", "The bear stays inside the tent.", "小熊待在帐篷里面。", "You zipped the tent shut around your bear. Where is the bear?", "你把小熊放进帐篷，又拉好了拉链。它现在在哪儿？"],
    ["s8_outside", "outside", "在外面", "🏡+🚶", "We play outside in the yard.", "我们在屋外的院子里玩。", "You stepped through the front door into the yard. Where are you now?", "你从家门走到了院子里。现在你在屋子的哪一边？"],
  ]],
  ['sentence', 'prep', [
    ["s8_the_clock_is_on_the_wall", ["The clock","is","on the wall."], "钟挂在墙上。", "🕰️+🧱", "Look up from the desk. Where is the clock hanging?", "从书桌前抬头看，钟挂在哪里？"],
    ["s8_the_rug_is_on_the_floor", ["The rug","is","on the floor."], "地毯铺在地板上。", "🟫+🦶", "You feel the rug under your feet. Where is it spread out?", "你的脚踩在柔软的毯子上。毯子铺在哪儿？"],
    ["s8_a_spider_is_on_the_web", ["A spider","is","on the web."], "一只蜘蛛趴在网上。", "🕷️+🕸️", "Who is waiting on the silky threads between the branches?", "树枝间细细的丝线上，是谁在等待？"],
    ["s8_put_the_lid_on_the_pot", ["Put","the lid","on the pot."], "把盖子盖到锅上。", "🍲+⬇️", "The soup is ready and we want to keep it warm. What can we do with the lid?", "汤煮好了，我们想给它保温。拿着盖子可以怎么做？"],
    ["s8_the_van_is_by_the_gate", ["The van","is","by the gate."], "面包车停在大门旁。", "🚐+🚪", "You see our ride beside the entrance. Where is it parked?", "你在入口旁看到了接我们的车。车停在哪儿？"],
  ]],
]);

const YEAR_TWO_SCHOOL_ART_SPORTS = elementaryEpisode(9, 'ep_s9_school_art_sports', '学校里的艺术和运动', [
  ['word', 'school', [
    ["s9_crayon", "crayon", "蜡笔", "🖍️", "My crayon leaves a waxy blue line.", "我的蜡笔画出一道带蜡光的蓝线。", "Which coloring stick is made of wax?", "哪种用来涂色的笔是用蜡做的？"],
    ["s9_scissors", "scissors", "剪刀", "✂️", "The scissors cut through paper.", "剪刀咔嚓一下剪开了纸。", "What has two blades and two finger holes for cutting paper?", "什么工具有两片刀刃和两个指孔，可以剪纸？"],
    ["s9_glue", "glue", "胶水", "🧴+📄", "A drop of glue holds the paper in place.", "一滴胶水就把纸粘住了。", "What sticky liquid joins two pieces of paper?", "哪种黏黏的液体可以把两张纸粘在一起？"],
    ["s9_paper", "paper", "纸", "📄", "We fold paper into boats.", "我们把纸折成小船。", "What thin material can you write on and fold into a boat?", "什么材料薄薄的，既能在上面写字，又能折成小船？"],
    ["s9_notebook", "notebook", "笔记本", "📓", "I keep my drawings in a notebook.", "我把画都留在笔记本里。", "Which book has blank or lined pages for your own notes?", "哪种本子有空白页或横线页，可以用来记东西？"],
    ["s9_computer", "computer", "电脑", "💻", "I type my name on the computer.", "我在电脑上打出自己的名字。", "Which machine lets you type on a keyboard and see your work on a screen?", "哪种机器让你用键盘打字，还能把字显示在屏幕上？"],
    ["s9_globe", "globe", "地球仪", "🌐", "We spin the globe to find Brazil.", "我们转动地球仪找巴西。", "Which classroom model is a round map you can spin?", "教室里的哪种模型是一张能转动的球形地图？"],
    ["s9_paintbrush", "paintbrush", "画笔", "🖌️", "I dip the paintbrush in red paint.", "我用画笔蘸了一点红颜料。", "Which art tool has bristles for spreading paint?", "哪种美术工具带着一簇刷毛，可以蘸颜料涂画？"],
    ["s9_art_class", "art class", "美术课", "🎨+🏫", "We mix colors in art class.", "我们在美术课上调颜色。", "Which school lesson lets you paint, draw, and make clay animals?", "哪门课上能涂色、画画，还能用黏土做小动物？"],
    ["s9_piano", "piano", "钢琴", "🎹", "She plays a tune on the piano.", "她用钢琴弹了一支曲子。", "Which instrument has black and white keys and pedals below?", "哪种乐器有黑白琴键，下面还有踏板？"],
    ["s9_guitar", "guitar", "吉他", "🎸", "I strum the guitar with a pick.", "我用拨片弹吉他。", "Which instrument usually has six strings you can strum?", "哪种乐器通常有六根弦，可以用手扫弦？"],
    ["s9_violin", "violin", "小提琴", "🎻", "The violin rests under my chin.", "我用下巴轻轻夹住小提琴。", "Which instrument do you tuck under your chin and play with a bow?", "哪种乐器要夹在下巴下，用弓来拉？"],
    ["s9_soccer", "soccer", "足球", "⚽+🥅", "We play soccer on the field.", "我们在场地上踢足球。", "In which sport do players kick a ball into a big net?", "哪项运动要用脚把球踢进大球门？"],
    ["s9_basketball", "basketball", "篮球", "🏀", "We play basketball after lunch.", "我们午饭后打篮球。", "In which sport do you dribble and shoot into a high hoop?", "哪项运动要运球，还要把球投进高高的篮筐？"],
    ["s9_tennis", "tennis", "网球", "🎾", "We play tennis on a court.", "我们在球场上打网球。", "Which racket sport uses a fuzzy ball that can bounce once?", "哪项球拍运动用绒面小球，球可以先落地弹一次？"],
    ["s9_badminton", "badminton", "羽毛球", "🏸", "In badminton, the shuttle flies over the net.", "打羽毛球时，小小的羽球飞过球网。", "Which racket sport uses a shuttlecock?", "哪项运动要用拍子击打带羽裙的小球？"],
    ["s9_baseball", "baseball", "棒球", "⚾", "We take turns batting in baseball.", "打棒球时我们轮流击球。", "Which sport has a batter and four bases?", "哪项运动有击球手，还设有四个垒位？"],
    ["s9_skating", "skating", "滑冰", "⛸️", "We go skating on the ice rink.", "我们到冰场滑冰。", "What activity lets you glide on ice with blades on your boots?", "哪项活动要穿着底下带冰刀的鞋在冰面上滑行？"],
  ]],
  ['sentence', 'school', [
    ["s9_she_is_playing_the_piano", ["She is","playing","the piano."], "她正在弹钢琴。", "👧+🎹", "Her fingers move across the black and white keys. What is she doing?", "她的手指在黑白琴键上跳动。她在做什么？"],
    ["s9_we_are_playing_soccer_outside", ["We are","playing soccer","outside."], "我们正在外面踢足球。", "⚽+🌳", "Our team is kicking a ball on the field. What can we tell a friend on the phone?", "我们队在露天球场上把球踢来踢去。接电话时可以怎么说？"],
    ["s9_can_i_borrow_your_scissors", ["Can I","borrow","your scissors?"], "我可以借用你的剪刀吗？", "✂️+🤲", "You need to cut paper and your friend has a tool with two blades. What could you ask?", "你要剪纸，朋友手里有合适的工具。你能怎样开口借？"],
    ["s9_i_draw_with_colorful_crayons", ["I draw","with colorful","crayons."], "我用彩色蜡笔画画。", "🖍️+🌈", "Your picture has waxy lines in lots of bright colors. What do you use to draw it?", "画上有好多鲜艳的蜡质线条。你怎么介绍自己的画画工具？"],
  ]],
]);

const YEAR_TWO_CHORES_AND_HEALTH = elementaryEpisode(9, 'ep_s9_chores_and_health', '家务与身体照护', [
  ['phrase', 'routine', [
    ["s9_make_the_bed", "make the bed", "整理床铺", "🛏️+👐", "After I get up, I make the bed.", "起床后，我把床铺整理好。", "What job means straightening the sheets and fluffing the pillows?", "把床单铺平、把枕头拍松，这项家务怎么说？"],
    ["s9_feed_the_pet", "feed the pet", "喂宠物", "🐕+🥣", "I feed the pet before school.", "我上学前给宠物喂食。", "Your puppy is hungry and its bowl is empty. What job can you do?", "小狗肚子饿了，食盆也空了。你可以做哪件家务？"],
    ["s9_water_the_plants", "water the plants", "给植物浇水", "🪴+💦", "We water the plants when the soil is dry.", "土干了，我们就给植物浇水。", "The soil in your flowerpots is dry. What should you do?", "花盆里的土干了。你可以做什么？"],
    ["s9_sweep_the_floor", "sweep the floor", "扫地", "🧹", "I sweep the floor after we make crafts.", "我们做完手工，我来扫地。", "What do you do with a broom when crumbs cover the tiles?", "瓷砖上都是碎屑，你拿着扫帚会做什么？"],
    ["s9_fold_the_clothes", "fold the clothes", "叠衣服", "👕+👐", "We fold the clothes before putting them away.", "我们先把衣服叠好，再收进柜子。", "How do you make clean shirts into neat stacks?", "怎样把干净的衬衫收成整齐的一摞？"],
    ["s9_take_a_shower", "take a shower", "淋浴", "🚿", "I take a shower after soccer practice.", "踢完球我去冲个澡。", "How can you wash by standing under a spray of water?", "站在喷头下面用水冲洗身体，这怎么说？"],
  ]],
  ['word', 'routine', [
    ["s9_dinner", "dinner", "晚餐", "🍽️+🌇", "We eat dinner together in the evening.", "我们傍晚一起吃晚餐。", "What do we call our main evening meal?", "晚上吃的那顿正餐叫什么？"],
    ["s9_snack_time", "snack time", "点心时间", "🍪+🕒", "At snack time we share apple slices.", "到了点心时间，我们分着吃苹果片。", "Which break between meals is for a small bite to eat?", "两顿正餐之间，可以吃点东西的休息时间叫什么？"],
    ["s9_toothache", "toothache", "牙疼", "🦷+⚡", "I tell the dentist about my toothache.", "我告诉牙医，我牙疼。", "What do we call a pain in a tooth?", "嘴里有一颗牙痛起来了，这种不舒服用英语怎么说？"],
    ["s9_headache", "headache", "头疼", "🤕", "I tell Dad when I have a headache.", "我头疼时会告诉爸爸。", "What do you call a pain across your forehead?", "额头一带隐隐作痛，这种不舒服用英语怎么说？"],
    ["s9_fever", "fever", "发烧", "🤒", "Mom checks my temperature when I have a fever.", "我发烧时，妈妈帮我量体温。", "What do we call a body temperature that is higher than normal when you are ill?", "生病时体温比平常高，这种情况叫什么？"],
    ["s9_medicine", "medicine", "药", "💊", "The pharmacist fills a bottle with medicine.", "药剂师把药装进瓶子里。", "What might a doctor prescribe to help a sick person get better?", "医生可能会开什么来帮助病人康复？"],
    ["s9_band_aid", "band-aid", "创可贴", "🩹", "A band-aid covers the little scrape.", "一张创可贴盖住了小擦伤。", "Which little sticky strip has a soft pad to cover a scrape?", "哪种有黏性的小贴条中间有软垫，可以盖住擦伤？"],
  ]],
  ['sentence', 'routine', [
    ["s9_i_help_mom_set_the_table", ["I help","Mom","set the table."], "我帮妈妈摆餐具。", "🍽️+👩", "Dinner is almost ready. How do you help Mom with the plates and forks?", "快开饭了。你怎么帮妈妈把盘子和叉子准备好？"],
    ["s9_he_is_watering_the_green_plants", ["He","is watering","the green plants."], "他正在给绿色植物浇水。", "👦+🪴", "A boy tips a watering can over the pots. What is he doing?", "男孩把水壶倾向花盆。他正在做什么？"],
    ["s9_i_brush_my_teeth_before_bed", ["I brush","my teeth","before bed."], "我睡前刷牙。", "🪥+🛏️", "How do you clean your teeth at the end of the day?", "一天快结束了，你睡觉前怎么清洁牙齿？"],
    ["s9_drink_warm_water_and_rest", ["Drink","warm water","and rest."], "喝点温水，休息一下。", "🥛+🛏️", "Your friend feels worn out and thirsty. What gentle advice can you give?", "朋友感觉又累又渴。你可以给一句怎样的温馨建议？"],
  ]],
]);

const YEAR_TWO_SEASONS_MONTHS_PLACES = elementaryEpisode(10, 'ep_s10_seasons_months_places', '天气、月份与街区', [
  ['word', 'weather', [
    ["s10_sunny", "sunny", "晴朗的", "☀️+🕶️", "It is sunny enough to see my shadow.", "阳光很好，我能看见自己的影子。", "Which weather word fits a clear sky full of sunshine?", "天空清澈、阳光充足，可以用哪个词形容？"],
    ["s10_cloudy", "cloudy", "多云的", "☁️+☁️", "It is cloudy over the playground.", "操场上空布满了云。", "Which word describes a sky covered with clouds but no falling rain?", "天空被云层遮住，却没落雨，可以怎样形容这样的天气？"],
    ["s10_rainy", "rainy", "下雨的", "🌧️+☂️", "On rainy days, drops tap the windows.", "雨天，雨点啪嗒啪嗒地敲着窗户。", "Which word fits a day with drops falling into puddles?", "水滴不停地落进水洼里，可以怎么形容这样的天气？"],
    ["s10_foggy", "foggy", "有雾的", "🌫️", "On a foggy day, the far end of our street disappears.", "起雾时，街道的另一头都看不见了。", "Which weather word fits a street hidden in a low white mist?", "整条街被一层低低的白气笼住了，可以怎样形容这种天气？"],
    ["s10_stormy", "stormy", "暴风雨的", "⛈️", "The wind rattles our windows on stormy nights.", "暴风雨的夜里，风把窗户吹得咯咯响。", "Which word describes weather with strong wind, heavy rain, and lightning?", "又刮大风又下大雨，还闪着电，可以怎么形容这种天气？"],
    ["s10_sky_rainbow", "bright rainbow", "雨后彩虹", "art:rainbow_swatch", "A bright rainbow arches over the wet field.", "一道明亮的彩虹挂在雨后的田野上。", "What colorful arch sometimes appears when sunshine meets raindrops?", "阳光碰上雨滴时，天上有时会出现哪种彩色的拱形景象？"],
    ["s10_snowflake", "snowflake", "雪花", "❄️+🧤", "A snowflake lands on my sleeve.", "一片雪花落在我的袖口。", "Which tiny ice crystal falls from a cloud and often has six branches?", "哪种小冰晶会从云里飘下来，常常伸着六个枝杈？"],
    ["s10_thunder", "thunder", "雷声", "⛈️+👂", "Thunder rumbles after the lightning flashes.", "一道闪电过后，雷声隆隆响起。", "What loud sound can you hear after a flash of lightning?", "闪电之后常能听见什么轰隆隆的响声？"],
    ["s10_temperature", "temperature", "温度", "🌡️", "We check the temperature before going outside.", "出门前我们看看温度。", "What does a thermometer measure in degrees?", "看天气预报时，度数告诉我们空气的哪种变化？"],
  ]],
  ['word', 'time', [
    ["s10_morning", "morning", "早晨", "🌄+🐦", "We hear birds in the morning.", "早晨我们听见鸟儿鸣叫。", "What part of the day comes after dawn and before noon?", "天亮后到中午之前是一天中的什么时候？"],
    ["s10_afternoon", "afternoon", "下午", "🌤️+🕒", "We play outside in the afternoon.", "我们下午到外面玩。", "Which part of the day includes three hours after noon?", "从中午再过三个小时，已经到了一天中的哪个时段？"],
    ["s10_evening", "evening", "傍晚", "🌇+🏡", "We walk home in the evening.", "我们傍晚步行回家。", "What time of day is it when the sun goes down and dinner is nearly ready?", "太阳快落山、晚饭快做好时，是一天中的什么时候？"],
    ["s10_night", "night", "夜晚", "🌃", "At night, we can see stars.", "夜晚，我们能看到星星。", "Which part of the day is dark and comes after evening?", "傍晚过后，天完全黑下来的那段时间叫什么？"],
    ["s10_january", "January", "一月", "📆+1️⃣", "January starts the new year.", "一月是新一年的开始。", "Which month starts a new calendar year?", "新的一年从哪个月开始？"],
    ["s10_december", "December", "十二月", "📆+🎄", "December ends the year.", "十二月是一年中的最后一个月。", "Which month comes right after November?", "十一月过完，接下来是哪个月？"],
  ]],
  ['word', 'place', [
    ["s10_bakery", "bakery", "面包店", "🥖+🏪", "At the bakery, warm rolls cool on racks.", "面包店里，刚烤好的小面包放在架子上晾着。", "Which shop bakes loaves and rolls to sell?", "哪种店会烤出一条条、一只只面包来卖？"],
    ["s10_post_office", "post office", "邮局", "🏤", "I mail a parcel at the post office.", "我在邮局寄包裹。", "Where can you buy stamps and mail a parcel?", "可以到哪里买邮票、寄包裹？"],
    ["s10_fire_station", "fire station", "消防站", "🚒+🏠", "The crew parks its truck inside the fire station.", "队员们把消防车停进消防站。", "Where do firefighters keep their engines between calls?", "没有出警时，消防员把消防车停在哪里？"],
    ["s10_train_station", "train station", "火车站", "🚉", "We wait on a platform at the train station.", "我们在火车站的站台上等车。", "Where do passengers wait beside railway tracks to board?", "乘客到哪个地方，在铁轨旁的站台等着上车？"],
    ["s10_movie_theater", "movie theater", "电影院", "🎬+🍿", "The lights dim in the movie theater.", "电影院里的灯暗了下来。", "Where do rows of seats face a huge screen for films?", "什么地方有一排排座位，可以看大银幕上放的影片？"],
    ["s10_restaurant", "restaurant", "餐厅", "🍽️+🧑‍🍳", "We order noodles at the restaurant.", "我们在餐厅点了面条。", "Where can you sit at a table and order a meal from a menu?", "你可以到哪里坐下来，照着菜单点一顿饭？"],
    ["s10_bookstore", "bookstore", "书店", "📚+🏪", "I buy a picture book at the bookstore.", "我在书店买了一本图画书。", "Which shop sells books for you to keep?", "哪家店可以买到带回家收藏的书？"],
    ["s10_bridge", "bridge", "大桥", "🌉", "The bridge connects the two riverbanks.", "大桥连接着河的两岸。", "What lets cars cross from one riverbank to the other above the water?", "车子靠什么建筑从水面上方开到河对岸？"],
    ["s10_crosswalk", "crosswalk", "斑马线", "🚶+🛣️", "We use the crosswalk to cross the street.", "我们走斑马线过街。", "Which marked part of the road shows people where to cross?", "路上哪一片条纹标记提示行人从这里过街？"],
    ["s10_traffic_light", "traffic light", "红绿灯", "🚦", "The traffic light turns green.", "红绿灯变绿了。", "What changes colors to tell drivers when to stop or go?", "路口的什么装置会变换颜色，告诉司机什么时候停、什么时候走？"],
    ["s10_hotel", "hotel", "酒店", "🏨", "We stay in a hotel for two nights.", "我们在酒店住了两个晚上。", "Where can travelers pay to stay in a room overnight?", "旅行的人可以付钱到哪里住一晚？"],
    ["s10_bank", "bank", "银行", "🏦", "I put my savings in the bank.", "我把积蓄存进银行。", "Where can you open a savings account and deposit money?", "可以到哪里开户，把攒下的钱存进去？"],
  ]],
  ['sentence', 'place', [
    ["s10_the_bakery_smells_like_fresh_bread", ["The bakery","smells like","fresh bread."], "面包店里飘着刚出炉的面包香。", "🥖+👃", "What smell greets us when we pass the baker's open door?", "烤炉旁的店门开着，我们走过时闻到了什么香味？"],
    ["s10_wait_for_the_green_traffic_light", ["Wait","for the green","traffic light."], "等交通信号灯变绿。", "🚦+🖐️", "The signal is red. What should we do before driving ahead?", "现在亮着红灯。开车往前走之前，要先做什么？"],
    ["s10_is_the_bookstore_across_from_the_cafe", ["Is the bookstore","across from","the café?"], "书店在咖啡馆对面吗？", "📚+☕", "You know where the café is. How can you check whether the bookshop is on the other side of the street?", "你知道咖啡馆在哪儿。想确认卖书的店是不是在街对面，可以怎么问？"],
  ]],
  ['sentence', 'weather', [
    ["s10_it_is_foggy_this_morning", ["It","is foggy","this morning."], "今天早晨雾蒙蒙的。", "🌫️+🌅", "It's early and a white mist hides the houses. How would you describe the weather?", "天刚亮，远处的房子笼在白茫茫的一片里。你会怎么说天气？"],
  ]],
]);

const YEAR_TWO_ADVENTURES_AND_FEELINGS = elementaryEpisode(11, 'ep_s11_adventures_and_feelings', '比较、冒险与计划', [
  ['phrase', 'compare', [
    ["s11_bigger_than", "bigger than", "比……更大", "🐘+🐁", "Our tent is bigger than our picnic blanket.", "我们的帐篷比野餐毯更大。", "Which comparison fits a beach ball beside a marble when you talk about size?", "要说沙滩球和玻璃弹珠的大小，形容前者可以用哪个比较短语？"],
    ["s11_smaller_than", "smaller than", "比……更小", "🐁+🐘", "My mitten is smaller than Dad's.", "我的连指手套比爸爸的更小。", "Which comparison fits a marble beside a beach ball when you talk about size?", "要说玻璃弹珠和沙滩球的大小，形容前者可以用哪个比较短语？"],
    ["s11_faster_than", "faster than", "比……更快", "🐇+🐢", "A rabbit runs faster than a turtle.", "兔子比乌龟跑得更快。", "How do you compare the speed of a racing bike with a walking snail?", "要比较赛车自行车和爬行的蜗牛的速度，形容自行车可以用哪个短语？"],
    ["s11_taller_than", "taller than", "比……更高", "🦒+🐐", "A giraffe is taller than a goat.", "长颈鹿比山羊高。", "How do you compare a grown tree with a seedling when you talk about height?", "说到长成的大树和小树苗的高度，形容大树可以用哪个短语？"],
    ["s11_longer_than", "longer than", "比……更长", "📏+🧵", "This ribbon is longer than my arm.", "这条丝带比我的胳膊长。", "One ribbon reaches farther along the ruler. How does its length compare with the other ribbon's?", "两条丝带一端对齐，一条沿尺子伸得更远。怎样比较它们的长度？"],
    ["s11_the_biggest", "the biggest", "最大的", "🐘+🏆", "Of the three bowls, this one is the biggest.", "三个碗里，这个最大。", "Which size phrase fits the one suitcase that is bigger than all the others?", "一只行李箱比其余每只都大，可以用哪个短语形容它？"],
    ["s11_the_fastest", "the fastest", "最快的", "🏎️+🏆", "Of the four runners, Jo is the fastest.", "四名跑步者中，乔跑得最快。", "One runner covers the same distance in less time than everyone else. Which speed phrase fits?", "跑同样的路程，有个人比其他人用时都短。怎样形容这个人的速度？"],
  ]],
  ['phrase', 'tense', [
    ["s11_last_weekend", "last weekend", "上周末", "📆+⬅️", "We made a kite last weekend.", "上周末我们做了个风筝。", "It's Monday. Which phrase means the Saturday and Sunday that just ended?", "今天是星期一。刚刚过去的星期六和星期日合起来怎么说？"],
    ["s11_go_camping", "go camping", "去露营", "🏕️+🎒", "We go camping by the lake.", "我们去湖边露营。", "What trip involves sleeping outdoors in a tent?", "哪种出游活动要在野外搭帐篷过夜？"],
    ["s11_take_photos", "take photos", "拍照", "📸+🙂", "We take photos of the birds.", "我们给鸟儿拍照。", "What can you do with a camera to save the view?", "想把眼前的景色留下来，可以用相机做什么？"],
    ["s11_climb_a_hill", "climb a hill", "爬小山", "🥾+⛰️", "We climb a hill to see the lake.", "我们爬上小山去看湖。", "The lookout is on a low hilltop. What must you do to reach it from the bottom?", "观景台在小山顶上。你从山脚出发，要做什么才能到那儿？"],
    ["s11_bake_cookies", "bake cookies", "烤饼干", "🍪+🔥", "We bake cookies on a tray.", "我们用烤盘烤饼干。", "What do you do with little rounds of cookie dough in an oven?", "把一小块一小块的饼干面团放进烤箱，是要做什么？"],
    ["s11_visit_grandma_phrase", "visit Grandma", "看望奶奶", "👵+🏡", "We visit Grandma and play cards with her.", "我们去看望奶奶，还和她一起玩纸牌。", "Dad's mother lives nearby. What can we do to spend an afternoon with her?", "爸爸的妈妈就住在附近。我们想和她一起过个下午，可以去做什么？"],
  ]],
  ['sentence', 'compare', [
    ["s11_an_elephant_is_bigger_than_a_wolf", ["An elephant","is bigger than","a wolf."], "大象比狼大。", "🐘+🐺", "How can you compare an elephant's size with a wolf's?", "你会怎样比较大象和狼的体型？"],
    ["s11_a_plane_is_faster_than_a_train", ["A plane","is faster than","a train."], "飞机比火车快。", "✈️+🚆", "How would you compare these two vehicles on a long trip if you mean speed?", "长途旅行时，要比较飞机和火车的速度，你会怎么说？"],
    ["s11_which_animal_is_the_tallest", ["Which animal","is","the tallest?"], "哪种动物最高？", "🦒+❔", "You want to find out who reaches highest in the zoo. How can you ask?", "想知道动物园里谁的头顶离地面最远，你会怎么问？"],
  ]],
  ['sentence', 'tense', [
    ["s11_last_weekend_we_went_camping", ["Last weekend,","we went","camping."], "上周末，我们去露营了。", "🏕️+📆", "Tell me about the tent trip you took on your last days off.", "上次放假，你们带着帐篷出游了。能讲讲那次活动吗？"],
    ["s11_dad_took_funny_photos_of_us", ["Dad took","funny photos","of us."], "爸爸给我们拍了好玩的照片。", "👨+📸", "Dad had a camera when we made silly faces. What did he do?", "我们扮鬼脸时，爸爸手里拿着相机。他做了什么？"],
    ["s11_mom_and_i_baked_sweet_cookies", ["Mom and I","baked","sweet cookies."], "妈妈和我一起烤了甜饼干。", "👩+🍪", "What came out of the oven after you and Mom shaped the sweet dough?", "你和妈妈把甜面团捏好放进烤箱。后来你们做出了什么？"],
    ["s11_we_saw_dolphins_at_the_aquarium", ["We saw","dolphins","at the aquarium."], "我们在水族馆看到了海豚。", "🐬+🎟️", "What did you see leaping through the water on your aquarium trip?", "参观水族馆时，你们看到什么动物跃出了水面？"],
    ["s11_next_week_we_will_visit_grandma", ["Next week,","we will","visit Grandma."], "下周我们要去看望奶奶。", "📅+👵", "What family visit is marked on your calendar for the week after this one?", "日历上写着过了这一周要去看一位长辈。你会怎么说这个计划？"],
    ["s11_i_am_going_to_pack_my_suitcase", ["I am going to","pack","my suitcase."], "我打算收拾行李箱。", "🧳+👕", "Your trip is tomorrow and your suitcase is empty. What are you planning to do?", "明天就要出发，行李箱还是空的。你打算先做什么？"],
    ["s11_will_you_come_to_my_birthday_party", ["Will you","come","to my birthday party?"], "你愿意来参加我的生日派对吗？", "🎂+💌", "How can you invite a friend to celebrate the day you were born?", "你想请朋友一起来庆祝你出生的日子，可以怎么邀请？"],
    ["s11_why_did_you_bring_a_flashlight", ["Why did you","bring","a flashlight?"], "你为什么带了手电筒？", "🔦+❔", "You notice an extra light in my camping bag. How can you ask my reason for packing it?", "你发现我的露营包里多带了一件照明工具。想知道原因可以怎样问？"],
    ["s11_because_it_gets_dark_in_the_tent", ["Because","it gets dark","in the tent!"], "因为帐篷里会变暗呀！", "⛺+🌑", "Why will we need a light inside our shelter after sunset?", "太阳落山以后，为什么我们待在露营的帐篷里会用到灯？"],
  ]],
]);

const YEAR_TWO_WORLD_SCIENCE_DREAMS = elementaryEpisode(12, 'ep_s12_world_science_dreams', '职业与科学探索', [
  ['word', 'job', [
    ["s12_pilot", "pilot", "飞行员", "🧑‍✈️", "The pilot guides the airplane through the clouds.", "飞行员驾驶飞机穿过云层。", "Who sits in the cockpit and flies a passenger airplane?", "谁坐在驾驶舱里驾驶客机？"],
    ["s12_nurse", "nurse", "护士", "🧑‍⚕️+🩺", "The nurse checks my pulse.", "护士帮我测脉搏。", "Who helps care for patients on the ward and gives the medicine their doctor orders?", "谁在病房里照顾病人，按照医嘱给药？"],
    ["s12_artist", "artist", "艺术家", "🧑‍🎨", "The artist paints a harbor at sunrise.", "艺术家画下日出时的港口。", "Who makes paintings and sculptures for a gallery?", "谁为美术馆创作绘画和雕塑？"],
    ["s12_musician", "musician", "音乐家", "🎶+🎻", "The musician practices a new tune.", "音乐家在练习一支新曲子。", "Who practices tunes and plays an instrument at concerts?", "谁练曲子，还在音乐会上演奏乐器？"],
    ["s12_vet", "vet", "兽医", "🩺+🐈", "The vet listens to our kitten's heartbeat.", "兽医听了听我们小猫的心跳。", "Who examines sick pets at an animal clinic?", "谁在动物诊所给生病的宠物看病？"],
    ["s12_bus_driver", "bus driver", "公交司机", "🚌+🧑‍✈️", "The bus driver stops to pick up passengers.", "公交司机停车接乘客上车。", "Who steers a city bus from stop to stop?", "谁驾驶市区公交车，一站一站地接送乘客？"],
    ["s12_builder", "builder", "建筑工人", "👷+🧱", "The builder lays bricks for a new wall.", "建筑工人用砖砌起一堵新墙。", "Who works on a construction site putting up walls and houses?", "谁在工地上砌墙、盖房子？"],
    ["s12_baker", "baker", "面包师", "🧑‍🍳+🥖", "The baker kneads dough before sunrise.", "天还没亮，面包师就开始揉面了。", "Who kneads dough and bakes fresh loaves for a shop?", "谁揉面团，为店里烤出新鲜的面包？"],
    ["s12_dentist", "dentist", "牙医", "🧑‍⚕️+🦷", "The dentist checks for tiny holes in my teeth.", "牙医检查我的牙齿有没有小洞。", "Who checks your teeth and fills cavities?", "谁帮你检查牙齿，还能补蛀牙？"],
    ["s12_photographer", "photographer", "摄影师", "📷+🧑", "The photographer waits for the right light.", "摄影师等待着合适的光线。", "Who uses a camera to make portraits for a living?", "谁以用相机给人拍肖像为职业？"],
  ]],
  ['word', 'space', [
    ["s12_earth", "Earth", "地球", "🌍+☀️", "Earth travels around the sun.", "地球绕着太阳转。", "Which planet is our home, third from the sun?", "我们住在哪颗行星上？按离太阳由近到远数，它排第三。"],
    ["s12_moonlight", "moonlight", "月光", "🌕+✨", "Moonlight shines on the path.", "月光照在小路上。", "What light reaches our path from the moon at night?", "夜里从月亮那里照到小路上的光叫什么？"],
    ["s12_spaceship", "spaceship", "宇宙飞船", "🚀+🪐", "The spaceship carries a crew beyond Earth.", "宇宙飞船带着乘员飞向地球以外的空间。", "What kind of craft carries a crew through space?", "哪种飞行器可以载着乘员在太空中航行？"],
    ["s12_telescope", "telescope", "望远镜", "🔭", "We look through a telescope at the moon.", "我们透过望远镜看月亮。", "Which instrument gathers light to help you see distant stars?", "哪种仪器能收集光，让你看见远方的星星？"],
  ]],
  ['word', 'life', [
    ["s12_dinosaur", "dinosaur", "恐龙", "🦕", "The dinosaur left a footprint in the mud.", "恐龙在泥里留下一个脚印。", "What kind of animal was a Triceratops?", "三角龙属于哪一大类史前动物？"],
    ["s12_volcano", "volcano", "火山", "🌋", "Lava flows down the volcano.", "熔岩沿着火山流下来。", "Which mountain can erupt and send lava down its sides?", "哪种山会喷发，让熔岩从山坡上流下来？"],
    ["s12_forest", "forest", "森林", "🌲+🌳", "The forest path winds between tall trees.", "森林里的小路从高高的树木间蜿蜒穿过。", "What do you call a large area covered with trees?", "一大片长满树木的地方叫什么？"],
    ["s12_desert", "desert", "沙漠", "🏜️", "The desert gets very little rain.", "沙漠里很少下雨。", "Which very dry landscape sometimes has wide fields of sand dunes?", "哪种非常干旱的地貌有时能看到大片沙丘？"],
    ["s12_island", "island", "岛屿", "🏝️", "We paddle all the way around the island.", "我们划船绕岛屿转了一圈。", "What do we call land with water all the way around it?", "四周都被水围住的一块陆地叫什么？"],
    ["s12_ocean", "ocean", "海洋", "🌊+🌍", "The ocean stretches beyond the horizon.", "海洋一直延伸到地平线以外。", "What enormous body of salt water lies between continents?", "大陆之间辽阔的咸水水域叫什么？"],
    ["s12_waterfall", "waterfall", "瀑布", "💧+⛰️", "Mist rises from the foot of the waterfall.", "瀑布底下腾起了一片水雾。", "What forms where a stream pours over a high ledge?", "溪流从高高的岩壁边缘倾泻下来，会形成什么？"],
    ["s12_treasure", "treasure", "宝藏", "🧰+💎", "The map leads us to buried treasure.", "地图指引我们找到埋藏的宝藏。", "What do adventure stories call the hidden riches people search for?", "冒险故事里，人们四处寻找的隐秘财宝叫什么？"],
  ]],
  ['sentence', 'job', [
    ["s12_a_vet_takes_care_of_sick_animals", ["A vet","takes care of","sick animals."], "兽医照顾生病的动物。", "🩺+🐕", "What work does the doctor at an animal clinic do?", "在动物诊所工作的医生是做什么的？"],
  ]],
  ['sentence', 'space', [
    ["s12_we_live_on_planet_earth", ["We","live","on Planet Earth."], "我们生活在地球上。", "🌍+🏠", "Which planet in the solar system do we call home?", "在太阳系里，我们的家在哪颗行星上？"],
  ]],
  ['sentence', 'life', [
    ["s12_dinosaurs_lived_a_long_time_ago", ["Dinosaurs","lived","a long time ago."], "恐龙生活在很久以前。", "🦖+🦴", "When did the dinosaurs whose bones we see in museums live?", "博物馆里那些骨架的主人生活在什么时候？"],
    ["s12_i_want_to_explore_the_deep_ocean", ["I want","to explore","the deep ocean."], "我想探索深海。", "🤿+🌊", "If you had a submarine, what adventure would you like to try beneath the waves?", "如果你有一艘潜水艇，你最想去海面下做什么？"],
  ]],
]);

export const ADVANCED_CURRICULUM = [
  ...STAGE_7_WORDS,
  ...STAGE_7_SENTENCES,
  ...STAGE_7_PATTERNS,
  ...STAGE_7_LIVING,
  ...YEAR_TWO_OCEAN_AND_SAFARI,
  ...YEAR_TWO_BUGS_AND_GARDEN,
  ...YEAR_TWO_COUNTING_CALENDAR,
  ...STAGE_8_ITEMS,
  ...STAGE_8_SENTENCES,
  ...STAGE_8_PATTERNS,
  ...STAGE_8_LIVING,
  ...YEAR_TWO_PHONICS_FAMILIES,
  ...STAGE_9_WORDS,
  ...STAGE_9_SENTENCES,
  ...STAGE_9_PATTERNS,
  ...STAGE_9_LIVING,
  ...YEAR_TWO_SCHOOL_ART_SPORTS,
  ...YEAR_TWO_CHORES_AND_HEALTH,
  ...STAGE_10_WORDS,
  ...STAGE_10_SENTENCES,
  ...STAGE_10_PATTERNS,
  ...STAGE_10_DIALOGUES,
  ...STAGE_10_LIVING,
  ...YEAR_TWO_SEASONS_MONTHS_PLACES,
  ...additionalDialogues(10, [
    ["parcel", "寄包裹", "📦+✉️", "I need to mail this parcel. Which building should I look for?", "我想寄这个包裹，应该找哪栋楼？", "Look for the post office beside the bank.", "找银行旁边的邮局。", "Look for the bakery beside the bank.", "Look for the hotel beside the bank."],
    ["mist", "雾中的车站", "🌫️+🚉", "The street looks white this morning. I hear the station bell, but I can hardly see the sign. Why?", "早晨街上白茫茫的。我听得见车站的铃声，却几乎看不见牌子。这是为什么？", "The fog is hiding the station sign.", "雾把车站的牌子遮住了。", "The station has taken down its sign.", "The station lights are too bright."],
  ]).map(item => ({ ...item, concept: item.word.toLowerCase(), lessonId: 'ep_s10_seasons_months_places' })),
  ...STAGE_11_SENTENCES,
  ...STAGE_11_DIALOGUES,
  ...STAGE_11_LIVING,
  ...YEAR_TWO_ADVENTURES_AND_FEELINGS,
  ...additionalDialogues(11, [
    ["tent_pegs", "帐篷和风", "⛺+🌬️", "The wind kept pulling at our tent. How did you keep it in place?", "风不停地扯着帐篷。你们是怎么把它固定住的？", "We pushed the tent pegs deeper into the ground.", "我们把帐篷钉往地里多插了一截。", "We folded the map and put it away.", "We filled our bottles at the stream."],
    ["picnic_plan", "雨天的野餐计划", "🧺+🌧️", "Rain is coming on Saturday. Where will we have our picnic so we stay dry?", "星期六会下雨。我们要去哪儿野餐才能避雨？", "We will spread our blanket on the living room floor.", "我们会把野餐毯铺在客厅的地板上。", "We will spread our blanket on the open lawn.", "We will spread our blanket beside the uncovered pool."],
  ]).map(item => ({ ...item, concept: item.word.toLowerCase(), lessonId: 'ep_s11_adventures_and_feelings' })),
  ...STAGE_12_WORDS,
  ...STAGE_12_DIALOGUES,
  ...STAGE_12_STORIES,
  ...STAGE_12_LIVING,
  ...YEAR_TWO_WORLD_SCIENCE_DREAMS,
  ...additionalDialogues(12, [
    ["moon_craters", "月面的秘密", "🔭+🌕", "The moon looks smooth from here. What could we use to see its craters?", "从这儿看月亮似乎很光滑。我们可以用什么看清上面的环形山？", "Let’s point our telescope at the moon.", "我们把望远镜对准月亮吧。", "Let’s shine a flashlight at the moon.", "Let’s measure the sky with a ruler."],
    ["bird_photo", "鸟儿的照片", "📷+🐦", "I want a photo of the nesting bird without scaring it. What could I do?", "我想给巢里的小鸟拍照，又不想惊吓它。我可以怎么做？", "Stay back and zoom in with your camera.", "站远些，用相机把画面拉近。", "Stand by the nest and clap your hands.", "Shake the branch so the bird looks up."],
  ]).map(item => ({ ...item, concept: item.word.toLowerCase(), lessonId: 'ep_s12_world_science_dreams' })),
  ...additionalStories(12, [
    ["tide_pool", "A Window in the Rocks", "岩石间的小窗", "🪸+🔍", "When the tide went out, Eva found a pool between two rocks. A tiny crab hid under a shell. Eva sat still. Soon the crab crept out and picked at the sand. Eva drew it before the sea covered the pool again.", "退潮后，伊娃在岩石间发现一个潮池。她坐着静静观察，把看到的小动物画进了本子。", "What did Eva do that let her see the hidden crab?", "伊娃做了什么，才看到了先前躲起来的小螃蟹？", "She sat still beside the pool.", "她安静地坐在潮池边。", "She lifted the shell out of the pool.", "She poured sand into the pool."],
    ["shadow_marks", "Two Chalk Marks", "两道粉笔印", "🖍️+☀️", "In the morning, Leo stood a stick in the schoolyard. He marked the tip of its shadow with chalk. After lunch, the stick was still in place, but the shadow ended at a new spot. Leo made a second mark and called his teacher over.", "利奥在校园里立了一根木棍。他早上和午饭后各观察了一次影子，还用粉笔留下了记录。", "Why did Leo make a second chalk mark?", "利奥为什么又画了一道粉笔印？", "The tip of the shadow had moved.", "影子的末端换了位置。", "Someone had moved the stick.", "Rain had washed away the first mark."],
  ]).map(item => ({ ...item, concept: item.word.toLowerCase(), lessonId: 'ep_s12_world_science_dreams' })),
].map(revise);
