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
    emoji: '📅',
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
    ['yesterday', '说说昨天放学后', '📅', 'Yesterday I saw you walking your puppy after school. What did you do before dinner?', '昨天放学后，我看见你牵着你家小狗在外面走。晚饭前你做了什么呀？', 'I took my puppy for a walk.', '我带小狗出去散步了。', 'I gave my puppy a bath.', 'I fed my puppy some dinner.'],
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
    ['bake_cake', 'A Surprise in the Kitchen', '厨房里的小惊喜', '🧺', 'Crack! Ben broke two eggs into a bowl. Then he added flour and milk. After the cake came out of the oven and cooled, he put three strawberries on top for Grandma.', '咔！本往碗里打了两个鸡蛋，然后加了面粉和牛奶。蛋糕出炉放凉后，他在上面摆了三颗草莓，准备送给奶奶。', 'What did Ben add after the cake cooled?', '蛋糕放凉以后，本又加了什么呀？', 'Three strawberries!', '三颗草莓！', 'Two eggs!', 'Some flour and milk!'],
    ['camping', 'Sounds After Dark', '天黑后的声音', '🌙', 'Crackle! The campfire popped while Lena toasted a marshmallow. Later, she set her flashlight near the sleeping bag. When a raccoon rustled the tent, she switched on the light and called for Dad.', '噼啪！莱娜烤棉花糖时，篝火啪地响了一声。后来她把手电筒放到睡袋旁。一只浣熊弄得帐篷沙沙响，她打开灯喊爸爸。', 'What made the tent rustle?', '是什么弄得帐篷沙沙响呀？', 'A raccoon!', '一只浣熊！', 'The campfire!', 'Dad by the tent!'],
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
    ['seven_oclock', ["It's", "seven o'clock."], '现在七点整。', 'ico:🕖', 'seven oclock',
      ['The short hand is on seven. The long hand points straight up. What time is it?', '短针指着七，长针正朝上。现在几点呀？'],
      "It's eight o'clock."],
  ]),
];

const STAGE_10_PATTERNS = [
  ...spokenPatterns(10, '看看天再出门', 'sky', [
    ['sunny_and_warm', ["It's", 'sunny and warm.'], '今天晴朗又暖和。', 'sun', 'sun',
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
  s8_ball_in_box: 'ct_ball_box_in',
  s8_cap: 'hat',
  s8_map: 'board_town_map',
  s9_eraser: 'ico:✏️:#EDF7FF:#BDDFFF',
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

export const ADVANCED_CURRICULUM = [
  ...STAGE_7_WORDS,
  ...STAGE_7_SENTENCES,
  ...STAGE_7_PATTERNS,
  ...STAGE_7_LIVING,
  ...STAGE_8_ITEMS,
  ...STAGE_8_SENTENCES,
  ...STAGE_8_PATTERNS,
  ...STAGE_8_LIVING,
  ...STAGE_9_WORDS,
  ...STAGE_9_SENTENCES,
  ...STAGE_9_PATTERNS,
  ...STAGE_9_LIVING,
  ...STAGE_10_WORDS,
  ...STAGE_10_SENTENCES,
  ...STAGE_10_PATTERNS,
  ...STAGE_10_DIALOGUES,
  ...STAGE_10_LIVING,
  ...STAGE_11_SENTENCES,
  ...STAGE_11_DIALOGUES,
  ...STAGE_11_LIVING,
  ...STAGE_12_WORDS,
  ...STAGE_12_DIALOGUES,
  ...STAGE_12_STORIES,
  ...STAGE_12_LIVING,
].map(revise);
