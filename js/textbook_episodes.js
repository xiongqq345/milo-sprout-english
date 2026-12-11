// Milo Sprout · episode scripts. Every line, target, correct option and foil is
// authored below; the helpers only translate editorial tuples to the UI schema.
export const TEXTBOOK_LINES = {};
export const TEXTBOOK_EPISODES = [];
export const TEXTBOOK_ACTIVITIES = [];

export function lineClipKey(lineId, lang = 'en') {
  return `tb__${lineId}__${lang === 'zh' || lang === 'zh-CN' ? 'zh' : 'en'}`;
}

export function resolveTextbookLine(lineId) {
  const line = Object.hasOwn(TEXTBOOK_LINES, lineId) ? TEXTBOOK_LINES[lineId] : undefined;
  return line && { lineId, ...line, enClip: lineClipKey(lineId), zhClip: lineClipKey(lineId, 'zh') };
}

function line(id, [en, zh], speaker = 'guide') {
  if (Object.hasOwn(TEXTBOOK_LINES, id)) throw new Error(`Duplicate textbook line: ${id}`);
  TEXTBOOK_LINES[id] = Object.freeze({ en, zh, speaker });
  return id;
}

// Shared, answer-free coaching for the bilingual listening mechanic.
export const BRIDGE_LISTEN_HELP = line('bridge_en_to_zh_help', [
  'Listen to the English and pick what it means. Tap the speaker to hear each choice in Mandarin.',
  '听听这句英语是什么意思，点小喇叭可以听中文选项。',
]);

// Reusable object labels for audio preview. Local row IDs are independent of
// canonical curriculum IDs; e.g., bear and ball in the sound hunt teach B only.
const labels = {
  apple: ['apple', '苹果'], banana: ['banana', '香蕉'], orange: ['orange', '橙子'],
  grape: ['grape', '葡萄'], milk: ['milk', '牛奶'], water: ['water', '水'],
  juice: ['juice', '果汁'], bread: ['bread', '面包'], egg: ['egg', '鸡蛋'],
  cake: ['cake', '蛋糕'], dog: ['dog', '小狗'], cat: ['cat', '小猫'],
  duck: ['duck', '鸭子'], cow: ['cow', '奶牛'], pig: ['pig', '小猪'],
  horse: ['horse', '马'], bird: ['bird', '小鸟'], fish: ['fish', '鱼'],
  rabbit: ['rabbit', '兔子'], bear: ['bear', '小熊'], lion: ['lion', '狮子'],
  zebra: ['zebra', '斑马'], red: ['red', '红色'], green: ['green', '绿色'],
  eyes: ['eyes', '眼睛'], nose: ['nose', '鼻子'], mouth: ['mouth', '嘴巴'],
  ears: ['ears', '耳朵'], hands: ['hands', '手'], ball: ['ball', '皮球'],
  bus: ['bus', '公交车'], train: ['train', '火车'], plane: ['plane', '飞机'],
  boat: ['boat', '船'], book: ['book', '书'], kite: ['kite', '风筝'],
  box: ['box', '盒子'], queen: ['queen', '女王'], umbrella: ['umbrella', '雨伞'],
  shoes: ['shoes', '鞋子'], socks: ['socks', '袜子'], hat: ['hat', '帽子'],
  shirt: ['shirt', '上衣'], sun: ['sun', '太阳'], moon: ['moon', '月亮'],
  star: ['star', '星星'], rain: ['rain', '雨'], flower: ['flower', '花'],
  tree: ['tree', '树'], jump: ['jump', '跳'], clap: ['clap', '拍手'],
  hug: ['hug', '拥抱'], sleep: ['sleep', '睡觉'], wave: ['wave', '挥手'],
  run: ['run', '跑'], wash_hands: ['wash your hands', '洗手'],
};

// A representation: [local ID, registered art, optional bilingual caption].
// The caption may differ from the artwork's registration name.
const rep = (id, art = id, caption = labels[id]) => {
  if (!caption) throw new Error(`Missing textbook caption: ${id}`);
  return { id, art, label: caption[0], caption };
};
const bowl = {
  hot: rep('hot_soup', 'ct_soup_hot', ['hot soup', '热汤']),
  cool: rep('cool_soup', 'ct_soup_cool', ['soup that has cooled', '放凉了的汤']),
};
const hands = {
  clean: rep('clean_hands', 'ct_hands_clean', ['clean hands', '干净的手']),
  dirty: rep('dirty_hands', 'ct_hands_dirty', ['dirty hands', '脏手']),
};
const shirts = {
  clean: rep('clean_shirt', 'ct_shirt_clean', ['clean shirt', '干净的上衣']),
  dirty: rep('dirty_shirt', 'ct_shirt_dirty', ['dirty shirt', '脏上衣']),
};
const apples = {
  red: rep('red_apple', 'ct_apple_red', ['red apple', '红苹果']),
  green: rep('green_apple', 'ct_apple_green', ['green apple', '青苹果']),
};
const cars = {
  red: rep('red_car', 'ct_car_red', ['red car', '红色汽车']),
  blue: rep('blue_car', 'ct_car_blue', ['blue car', '蓝色汽车']),
};
const dogs = {
  big: rep('big_dog', 'ct_dog_big', ['big dog', '大狗']),
  little: rep('little_dog', 'ct_dog_little', ['little dog', '小狗']),
};
const feelings = {
  happy: rep('happy', 'ct_milo_happy', ['happy Milo', '开心的米洛']),
  sad: rep('sad', 'ct_milo_sad', ['sad Milo', '难过的米洛']),
  sleepy: rep('sleepy', 'ct_milo_sleepy', ['sleepy Milo', '困困的米洛']),
};
const ducks = {
  one: rep('one', 'ct_duck_one', ['one duck', '一只鸭子']),
  two: rep('two', 'ct_duck_two', ['two ducks', '两只鸭子']),
  three: rep('three', 'ct_duck_three', ['three ducks', '三只鸭子']),
};
const blueBall = {
  in: rep('in', 'ct_ball_box_in', ['in the box', '在盒子里']),
  on: rep('on', 'ct_ball_box_on', ['on the box', '在盒子上']),
  under: rep('under', 'ct_ball_box_under', ['under the box', '在盒子下面']),
};
const tree = {
  behind: rep('behind', 'ct_milo_tree_behind', ['behind the tree', '在树后面']),
  front: rep('front', 'ct_milo_tree_front', ['in front of the tree', '在树前面']),
};
const miloMorning = {
  waking: rep('waking', 'ct_milo_waking', ['wake up', '起床']),
  brushing: rep('brushing', 'ct_milo_brushing', ['brush your teeth', '刷牙']),
};
const mia = {
  read: rep('reading', 'ct_mia_reading', ['reading', '正在看书']),
  sleep: rep('sleeping', 'ct_mia_sleeping', ['sleeping', '正在睡觉']),
  eat: rep('eating', 'ct_mia_eating', ['eating', '正在吃饭']),
};

function option({ id, art, label }, correctIds) {
  return { id, art, label, correct: correctIds.includes(id) };
}

function episode(stage, order, slug, title, enTitle, goal, sceneId, coreIds, author) {
  const id = `ep_s${stage}_${slug}`;
  const activityIds = [];
  function add(name, type, badge, browseTitle, trackItemIds, requiresSeen = trackItemIds) {
    const activityId = `act_s${stage}_${name}`;
    activityIds.push(activityId);
    return { id: activityId, lessonId: id, stage, type, badge, browseTitle, trackItemIds, requiresSeen: [...requiresSeen] };
  }
  const cue = (name, suffix, text, speaker) => line(`s${stage}_${name}_${suffix}`, text, speaker);

  author({
    pair(name, title, mode, prompt, resolve, rows, { seen } = {}) {
      const tracks = rows.map(row => row[1]).filter(Boolean);
      TEXTBOOK_ACTIVITIES.push({
        ...add(name, 'pair_match', '找朋友配对', title, tracks, seen),
        mode, promptLine: cue(name, 'p', prompt), resolveLine: cue(name, 'done', resolve, 'milo'),
        pairs: rows.map(([target, itemId, question, reply], index) => {
          if (mode === 'question_reply') {
            const n = index + 1;
            return { id: `p${n}`, leftLine: cue(name, `q${n}`, question, 'adult'),
              rightLine: cue(name, `a${n}`, reply, 'learner'), rightLabel: reply[0], ...(itemId && { itemId }) };
          }
          return { id: `p_${target.id}`, leftLine: cue(name, target.id, target.caption),
            rightArt: target.art, rightLabel: target.label, ...(itemId && { itemId }) };
        }),
      });
    },
    follow(name, title, prompt, hint, resolve, boardArt, targets, path, tracks, { seen } = {}) {
      const cards = targets.map(({ id, art, label, caption }) => ({ id, art, label, labelLine: cue(name, id, caption) }));
      TEXTBOOK_ACTIVITIES.push({
        ...add(name, 'follow_steps', '听两步指令', title, tracks, seen),
        promptLine: cue(name, 'p', prompt), hintLine: cue(name, 'h', hint), resolveLine: cue(name, 'done', resolve, 'milo'),
        boardArt, targets: cards,
        steps: path.map((targetId, i) => ({ id: `step${i + 1}`, targetId, recapLine: cards.find(card => card.id === targetId).labelLine })),
      });
    },
    contrast(name, title, prompt, hint, answer, targets, key, tracks, { seen } = {}) {
      TEXTBOOK_ACTIVITIES.push({
        ...add(name, 'spot_contrast', '对比看仔细', title, tracks, seen),
        promptLine: cue(name, 'p', prompt), hintLine: cue(name, 'h', hint), answerLine: cue(name, 'a', answer, 'milo'),
        options: targets.map(target => option(target, [key])),
      });
    },
    category(name, title, mode, prompt, hint, answer, destinationArt, targets, keys, tracks = [], { seen } = {}) {
      TEXTBOOK_ACTIVITIES.push({
        ...add(name, 'category_pick', mode === 'collect' ? '分类小篮子' : '找不同', title, tracks, seen),
        mode, promptLine: cue(name, 'p', prompt), hintLine: cue(name, 'h', hint), answerLine: cue(name, 'a', answer, 'milo'),
        destinationArt, options: targets.map(target => option(target, keys)),
      });
    },
    hunt(name, title, letter, itemId, prompt, answer, targets, keys) {
      TEXTBOOK_ACTIVITIES.push({
        ...add(name, 'phonics_blend', '首音双捕手', title, [itemId]),
        mode: 'sound_hunt', letter, promptLine: cue(name, 'p', prompt), answerLine: cue(name, 'a', answer),
        options: targets.map(target => ({ ...option(target, keys), line: cue(name, target.id, target.caption) })),
      });
    },
    blend(name, title, prompt, answer, wordArt, wordText, itemId, slots, graphemes) {
      TEXTBOOK_ACTIVITIES.push({
        ...add(name, 'phonics_blend', '拼读小工坊', title, [itemId], []),
        mode: 'blend', promptLine: cue(name, 'p', prompt), answerLine: cue(name, 'a', answer),
        wordArt, wordText, slots,
        tiles: graphemes.map(grapheme => ({ id: `t_${grapheme}`, grapheme, line: `ph_tile_${grapheme}` })),
      });
    },
    role(name, title, turnStyle, rows, outro, tracks, { seen = [] } = {}) {
      const turns = rows.map(([speakerName, sceneArt, question, hint, replies], i) => {
        const id = `t${i + 1}`;
        return { id, speakerName, sceneArt, speakerLine: cue(name, `${id}_q`, question, 'adult'),
          hintLine: cue(name, `${id}_h`, hint), replies: replies.map(([correct, ...text], j) => ({
            id: `r${j + 1}`, line: cue(name, `${id}_${correct ? 'ok' : `no${j + 1}`}`, text, 'learner'), correct,
          })) };
      });
      TEXTBOOK_ACTIVITIES.push({
        ...add(name, 'roleplay_dialogue', '情景小剧场', title, tracks, seen),
        turnStyle, promptLine: turns[0].speakerLine, outroLine: cue(name, 'outro', outro, 'milo'), turns,
      });
    },
  });
  TEXTBOOK_EPISODES.push({ id, stage, order, title, enTitle, goal, sceneId, coreIds, activityIds });
}

// Stage 1 · name a familiar object, then say a whole sentence about it.
episode(1, 1, 'breakfast', '小熊的阳光早餐', 'Breakfast with Milo', '听懂早餐食品的名称，帮米洛摆好托盘', 'kitchen',
  ['w_milk', 'w_bread'], a => {
    a.pair('breakfast_match', '早餐听音配对', 'audio_picture',
      ['Listen and match the breakfast foods.', '听一听，给早餐食物配对。'], ['There’s our breakfast!', '早餐齐啦！'],
      [[rep('milk'), 'w_milk'], [rep('bread'), 'w_bread'], [rep('egg'), 'w_egg']]);
    a.follow('breakfast_follow', '先牛奶，再面包', ['First, touch the milk. Then touch the bread.', '先点牛奶，再点面包。'],
      ['Listen for what comes first.', '听听要先选哪个。'], ['Milk and bread on the tray. Let’s eat!', '牛奶和面包都在托盘上啦。开饭！'],
      'board_breakfast_tray', [rep('milk'), rep('bread'), rep('egg'), rep('water')], ['milk', 'bread'], ['w_milk', 'w_bread']);
  });

episode(1, 2, 'first_naming', '这是什么？我会用一句话回答', 'What’s This?', '从 milk、apple 和 dog 接到 It’s…，听到问题就用两段话回答', 'kitchen',
  ['sp_s1_its_milk', 'w_apple', 'sp_s1_its_apple', 'w_dog', 'sp_s1_its_dog'], a => {
    a.pair('first_naming_pair', '点心桌的一问一答', 'question_reply',
      ['Listen to each question. Find the reply that fits.', '听听每个问题，找一句合适的回答。'],
      ['You can tell me what each thing is!', '你能告诉我每样东西是什么啦！'], [
        [null, 'sp_s1_its_milk', ["Look in my cup. What's this?", '看看我的杯子里。这是什么呀？'], ["It's milk!", '这是牛奶！']],
        [null, 'sp_s1_its_apple', ["Crunch! What's this?", '咔嚓！这是什么呀？'], ["It's an apple!", '这是一个苹果！']],
      ], { seen: ['w_milk', 'w_apple'] });
    a.role('first_naming_role', '桌上和门外是什么？', 'audio_first', [
      ['Daddy', 'apple', ["What's this?", '这是什么呀？'], ['Look at what Daddy is holding up.', '看看爸爸举起来的东西。'],
        [[true, "It's an apple!", '这是一个苹果！'], [false, "It's a dog!", '这是一只小狗！']]],
      ['Daddy', 'dog', ["Woof, woof! What's this?", '汪汪！这是什么呀？'], ['Look toward the door.', '朝门口看看。'],
        [[false, "It's an apple!", '这是一个苹果！'], [true, "It's a dog!", '这是一只小狗！']]],
    ], ["Now let's say one more together: It's milk!", '我们再一起说一句：这是牛奶！'],
    ['sp_s1_its_apple', 'sp_s1_its_dog'], { seen: ['w_apple', 'w_dog', 'sp_s1_its_milk'] });
  });

episode(1, 3, 'family_names', '这是谁？我是米洛！', 'Who’s This? Who Are You?', '听懂问的是家人还是自己，用 This is… 和 I’m… 回答', 'family',
  ['w_mommy', 'sp_s1_this_is_mommy', 'w_daddy', 'sp_s1_this_is_daddy', 'sp_s1_im_milo'], a => {
    a.role('first_family_role', '翻开全家福', 'audio_first', [
      ['Milo', 'mommy', ['Who is this?', '这是谁呀？'], ['Look at this person in our photo.', '看看全家福里的这个人。'],
        [[false, 'This is Daddy!', '这是爸爸！'], [true, 'This is Mommy!', '这是妈妈！']]],
      ['Milo', 'daddy', ['And who is this?', '那这是谁呀？'], ['Look at the next photo.', '看看下一张照片。'],
        [[true, 'This is Daddy!', '这是爸爸！'], [false, 'This is Mommy!', '这是妈妈！']]],
    ], ['Hi, Mommy! Hi, Daddy!', '妈妈好！爸爸好！'],
    ['sp_s1_this_is_mommy', 'sp_s1_this_is_daddy'], { seen: ['w_mommy', 'w_daddy'] });
    a.pair('first_family_pair', '说的是家人还是自己？', 'question_reply',
      ['Listen. Are they asking about the photo or about you?', '听一听：问的是照片里的人，还是你自己？'],
      ['Nice to meet you, Milo!', '很高兴认识你，米洛！'], [
        [null, 'sp_s1_this_is_mommy', ['Look at her in our photo. Who is this?', '看看照片里的她。这是谁呀？'], ['This is Mommy!', '这是妈妈！']],
        [null, 'sp_s1_im_milo', ['Hi, little bear! Who are you?', '你好呀，小熊！你是谁呀？'], ["I'm Milo!", '我是米洛！']],
      ]);
  });

episode(1, 4, 'snack', '水果野餐篮', 'Pack the Picnic Basket', '听懂水果名称，把水果放进野餐篮', 'kitchen',
  ['w_banana', 'w_orange', 'w_red', 's1_yummy_apple'], a => {
    a.category('fruit_basket', '收好两样水果', 'collect', ['Put both fruits in the basket.', '把两样水果都放进篮子里。'],
      ['Leave the drink and the bread here.', '饮料和面包先留在这儿。'], ['An apple and a banana. Our fruit is packed!', '一个苹果，一根香蕉。水果装好啦！'],
      'board_picnic_basket', [rep('apple'), rep('milk'), rep('banana'), rep('bread')], ['apple', 'banana'],
      [], { seen: ['w_apple', 'w_banana'] });
    a.pair('snack_match', '野餐水果配对', 'audio_picture',
      ['The fruit has rolled away. Find each one!', '水果滚走了。听名字，把它们找回来！'], ['Nothing left under the table!', '桌子底下也找干净啦！'],
      [[rep('orange'), 'w_orange'], [rep('apple'), 'w_apple'], [rep('banana'), 'w_banana']]);
  });

episode(1, 5, 'park_pets', '公园动物朋友', 'Park Pets', '找公园里的动物，把玩具归回玩具箱', 'park',
  ['w_cat', 'w_duck', 'w_cow', 'w_rabbit'], a => {
    a.pair('park_match', '找到动物朋友', 'audio_picture',
      ['Who’s in the park? Listen and match.', '谁在公园里？听一听，配一配。'], ['Here they all are!', '大家都在这儿呢！'],
      [[rep('dog'), 'w_dog'], [rep('cat'), 'w_cat'], [rep('duck'), 'w_duck']]);
    a.category('park_odd', '谁该回到玩具箱？', 'odd_one_out', ['Three are animals. Put the toy away.', '三样是动物。把玩具收好吧。'],
      ['Which one can you play catch with?', '哪一个能用来玩接球游戏呀？'], ['The ball goes in the toy box.', '皮球该放进玩具箱。'],
      'board_toy_box', [rep('duck'), rep('cow'), rep('ball'), rep('dog')], ['ball'], [], { seen: ['w_duck', 'w_dog', 'w_cow'] });
  });

episode(1, 6, 'face_hands', '小脸和小手', 'Face and Hands', '听懂身体部位名称，用手帮米洛做好点心准备', 'family',
  ['w_eyes', 'w_nose', 'w_mouth', 'w_hands'], a => {
    a.follow('face_follow', '先眼睛，再鼻子', ['Touch the eyes first. Then touch the nose.', '先点眼睛，再点鼻子。'],
      ['Listen again. Which part comes first?', '再听一遍。先点哪里呢？'], ['Now make a silly face with me!', '现在跟我做个鬼脸吧！'],
      null, [rep('eyes'), rep('mouth'), rep('nose'), rep('ears')], ['eyes', 'nose'], ['w_eyes', 'w_nose']);
    a.contrast('face_clean', '哪双小手洗干净了？', ['Snack time! Find the clean hands.', '点心时间到！找找洗干净的小手。'],
      ['Look at both sets of fingers.', '仔细看看两双手的手指。'], ['Clean hands. Ready for a snack!', '小手干净啦，可以吃点心了！'],
      [hands.dirty, hands.clean], 'clean_hands', ['s1_clean_hands'], { seen: ['w_hands'] });
  });

episode(1, 7, "rainbow_colors", "给彩虹画架配色", "At the Paint Easel", "听辨三种颜料，按顺序蘸取两种颜色", "sky",
  ["w_pink", "w_purple", "w_white"], a => {
    const cards = [
      rep("w_pink", "pink", ["pink", "粉色"]),
      rep("w_purple", "purple", ["purple", "紫色"]),
      rep("w_white", "white", ["white", "白色"]),
    ];
    a.pair("rainbow_colors_picture",
      "听音选颜料",
      "audio_picture",
      ["Match each color to its paint pot.", "听听每种颜色，找到对应的颜料罐。"],
      ["The paint pots are ready.", "颜料罐摆好啦。"],
      [
        [cards[0], "w_pink"],
        [cards[1], "w_purple"],
        [cards[2], "w_white"]
      ]);
    a.follow("rainbow_colors_follow",
      "给花瓣上色",
      ["Paint one petal pink. Then paint the next one purple.", "先给一片花瓣涂粉色，再给下一片涂紫色。"],
      ["Listen for the first color.", "听听先用哪种颜色。"],
      ["One pink petal and one purple petal!", "一片粉花瓣，一片紫花瓣！"],
      null,
      cards,
      ["w_pink", "w_purple"],
      ["w_pink", "w_purple"]);
  });

episode(1, 8, "farm_barnyard", "农场开门啦", "Open the Barn Door", "听懂农场动物名称，根据外形线索认出绵羊", "park",
  ["w_sheep", "w_horse", "w_donkey"], a => {
    const cards = [
      rep("w_sheep", "ico:🐑:#FFF7E6:#F6D6AA", ["sheep", "绵羊"]),
      rep("w_horse", "ico:🐴:#FFF7E6:#F6D6AA", ["horse", "小马"]),
      rep("w_donkey", "ico:🫏:#FFF7E6:#F6D6AA", ["donkey", "小毛驴"]),
    ];
    a.pair("farm_barnyard_picture",
      "给圈舍挂名牌",
      "audio_picture",
      ["Match each animal with its name.", "听名字，找到圈里的动物。"],
      ["Everyone has a stall.", "每只动物都有自己的栏位啦。"],
      [
        [cards[0], "w_sheep"],
        [cards[1], "w_horse"],
        [cards[2], "w_donkey"]
      ]);
    a.contrast("farm_barnyard_contrast",
      "谁穿着羊毛大衣",
      ["Which animal gives us wool for a sweater?", "哪种动物身上的毛可以用来织羊毛衫？"],
      ["Look for a thick, curly coat.", "找找厚厚的卷毛。"],
      ["The sheep grows wool.", "绵羊身上长着羊毛。"],
      cards,
      "w_sheep",
      ["w_sheep"], { seen: ["w_sheep", "w_horse", "w_donkey"] });
  });

episode(1, 9, "juicy_fruits", "一起开果汁摊", "At the Juice Stand", "辨认水果和果汁，挑出还要榨汁的水果", "kitchen",
  ["w_pear", "w_lemon", "w_apple_juice"], a => {
    const cards = [
      rep("w_pear", "ico:🍐:#FFF3EF:#FFCEC1", ["pear", "梨子"]),
      rep("w_lemon", "ico:🍋:#FFF3EF:#FFCEC1", ["lemon", "柠檬"]),
      rep("w_apple_juice", "ico:🍎+🧃:#FFF3EF:#FFCEC1", ["apple juice", "苹果汁"]),
    ];
    a.pair("juicy_fruits_picture",
      "给摊位贴标签",
      "audio_picture",
      ["Match the names to the things on our counter.", "听名字，给柜台上的东西配对。"],
      ["Our stand is open!", "小摊开张啦！"],
      [
        [cards[0], "w_pear"],
        [cards[1], "w_lemon"],
        [cards[2], "w_apple_juice"]
      ]);
    a.category("juicy_fruits_collect",
      "挑出要榨汁的水果",
      "collect",
      ["Choose both fruits we can squeeze or press.", "选出两种可以用来榨汁的水果。"],
      ["Leave the drink on the counter.", "已经榨好的饮料留在柜台上。"],
      ["A pear and a lemon go into the press.", "把梨和柠檬放进榨汁机。"],
      "juice",
      cards,
      ["w_pear", "w_lemon"],
      ["w_pear", "w_lemon"], { seen: ["w_pear", "w_lemon", "w_apple_juice"] });
  });

episode(1, 10, "head_to_toes", "跟着节拍拍一拍", "Tap to the Beat", "听辨身体部位，按两拍顺序指认", "family",
  ["w_head", "w_feet", "w_tummy"], a => {
    const cards = [
      rep("w_head", "ico:👤+⬆️:#FFF8EE:#F7DDB8", ["head", "头"]),
      rep("w_feet", "ico:🦶+🦶:#FFF8EE:#F7DDB8", ["feet", "小脚"]),
      rep("w_tummy", "ico:🧍+🟠:#FFF8EE:#F7DDB8", ["tummy", "小肚子"]),
    ];
    a.pair("head_to_toes_picture",
      "身体节拍卡",
      "audio_picture",
      ["Match the body parts to their names.", "听听身体部位的名字，找到对应的卡片。"],
      ["Ready for the tapping game?", "准备好玩拍一拍了吗？"],
      [
        [cards[0], "w_head"],
        [cards[1], "w_feet"],
        [cards[2], "w_tummy"]
      ]);
    a.follow("head_to_toes_follow",
      "从头到脚的两拍",
      ["First tap your head. Then tap your feet.", "先拍拍头，再拍拍双脚。"],
      ["Start at the top of your body.", "从身体最上面开始。"],
      ["Head, feet! That was our beat.", "头，脚！这就是我们的节拍。"],
      null,
      cards,
      ["w_head", "w_feet"],
      ["w_head", "w_feet"]);
  });

episode(1, 11, "my_whole_family", "翻开米洛家的相册", "Pages in the Family Album", "听懂家人的称呼，在相册里依次找到两位长辈", "family",
  ["w_grandma", "w_grandpa", "w_brother"], a => {
    const cards = [
      rep("w_grandma", "ico:👵:#FFF4F9:#F1CDE1", ["grandma", "奶奶／外婆"]),
      rep("w_grandpa", "ico:👴:#FFF4F9:#F1CDE1", ["grandpa", "爷爷／外公"]),
      rep("w_brother", "ico:👦+🧩:#FFF4F9:#F1CDE1", ["brother", "哥哥／弟弟"]),
    ];
    a.pair("my_whole_family_picture",
      "听称呼找家人",
      "audio_picture",
      ["Listen to Milo name the people in his album.", "听米洛说称呼，找出相册里的人。"],
      ["Here is my family!", "这就是我的家人！"],
      [
        [cards[0], "w_grandma"],
        [cards[1], "w_grandpa"],
        [cards[2], "w_brother"]
      ]);
    a.follow("my_whole_family_follow",
      "给外公外婆看照片",
      ["Show Grandpa his picture first. Then find Grandma’s picture.", "先把外公的照片给他看，再找到外婆的照片。"],
      ["Whose picture comes first?", "先找谁的照片呢？"],
      ["Grandpa and Grandma both found their photos.", "外公和外婆都看到自己的照片啦。"],
      null,
      cards,
      ["w_grandpa", "w_grandma"],
      ["w_grandpa", "w_grandma"]);
  });

// Stage 2 · spoken exemplars establish the sound. Printed letters identify the
// lesson, but letter names are not used as isolated phoneme audio.
episode(2, 1, 'toy_sounds', '玩具声音盒', 'B, P and M in the Sound Box', '比较 bear、pig、milk 的开头声音', 'playroom',
  ['l_b', 'l_p', 'l_m'], a => {
    a.hunt('hunt_b', '听 bear 的开头', 'B', 'l_b', ['Listen to the start of bear. Which two start that way?', '听听 bear 开头的声音。哪两个词也是这样开头的？'],
      ['Bear and ball start the same way.', 'bear 和 ball 开头的声音一样。'], [rep('cat'), rep('bear'), rep('ball')], ['bear', 'ball']);
    a.hunt('hunt_p', '听 pig 的开头', 'P', 'l_p', ['Hear the start of pig. Find two words with that sound first.', '听听 pig 开头的声音。找两个用这个声音开头的词。'],
      ['Pig and plane. Hear that little puff?', 'pig、plane。听到开头那一小股气了吗？'], [rep('plane'), rep('milk'), rep('pig')], ['pig', 'plane']);
    a.hunt('hunt_m', '听 milk 的开头', 'M', 'l_m', ['Listen: milk. Find two words that start like milk.', '听：milk。找两个和 milk 开头声音一样的词。'],
      ['Milk and moon start with the same humming sound.', 'milk 和 moon 都用同一个轻轻的鼻音开头。'], [rep('milk'), rep('moon'), rep('ball')], ['milk', 'moon']);
  });

episode(2, 2, 'animal_sounds', '动物园的首音', 'C, D and G at the Animal Gate', '比较 cat、duck、goat 的开头声音', 'park',
  ['l_c', 'l_d', 'l_g'], a => {
    a.hunt('hunt_c', '听 cat 的开头', 'C', 'l_c', ['Cat starts with a quick sound. Which two start like cat?', 'cat 开头的声音很短。哪两个词和它开头一样？'],
      ['Cat and cow start alike.', 'cat 和 cow 开头的声音一样。'], [rep('duck'), rep('cow'), rep('cat')], ['cow', 'cat']);
    a.hunt('hunt_d', '听 duck 的开头', 'D', 'l_d', ['Listen to duck. Which two words start with the same sound?', '听 duck。哪两个词的开头声音和它一样？'],
      ['Dog and duck start alike.', 'dog 和 duck 开头的声音一样。'], [rep('dog'), rep('pig'), rep('duck')], ['dog', 'duck']);
    a.hunt('hunt_g', '听 goat 的开头', 'G', 'l_g', ['Listen: goat. Which two start like goat?', '听：goat。哪两个词和 goat 开头一样？'],
      ['Grape and green start like goat.', 'grape 和 green 开头的声音跟 goat 一样。'], [rep('grape'), rep('red'), rep('green')], ['grape', 'green']);
  });

episode(2, 3, 'nature_sounds', '自然里的声音朋友', 'S, F and R Outdoors', '听辨 sun、fish、rain 的开头声音', 'sky',
  ['l_s', 'l_f', 'l_r'], a => {
    a.hunt('hunt_s', '听 sun 的开头', 'S', 'l_s', ['Listen to the start of sun. Find two that start like sun.', '听听 sun 开头的声音。找两个和 sun 开头一样的词。'],
      ['Sun and star. They start with that same hiss.', 'sun 和 star 都用那个嘶嘶的声音开头。'], [rep('moon'), rep('sun'), rep('star')], ['sun', 'star']);
    a.hunt('hunt_f', '听 fish 的开头', 'F', 'l_f', ['Say fish. Which two words start like fish?', '说说 fish。哪两个词跟 fish 的开头声音一样？'],
      ['Fish and flower start alike.', 'fish 和 flower 开头的声音一样。'], [rep('flower'), rep('fish'), rep('rain')], ['flower', 'fish']);
    a.hunt('hunt_r', '听 rain 的开头', 'R', 'l_r', ['Hear the start of rain. Where are its two sound friends?', '听听 rain 开头的声音。它的两个声音朋友在哪儿？'],
      ['Rabbit and rain start the same way.', 'rabbit 和 rain 是用同一个声音开头的。'], [rep('rabbit'), rep('flower'), rep('rain')], ['rabbit', 'rain']);
  });

episode(2, 4, 'x_qu', '听词尾 X，找词头 QU', 'Final X and QU Friends', '分清 box 的结尾声音和 queen 的开头声音', 'playroom',
  ['l_x', 'l_q', 'l_u'], a => {
    a.pair('x_qu_match', '先认识这三个词', 'audio_picture',
      ['Meet three words for our sound game. Listen and match.', '先认识声音游戏里的三个词。听一听，配一配。'],
      ['Box, queen, umbrella. Now we can listen for their sounds.', '盒子、女王、雨伞。接下来听听它们的声音吧。'],
      [[rep('box')], [rep('queen')], [rep('umbrella')]]);
    a.hunt('hunt_x', '听 box 的结尾', 'X', 'l_x', ['Listen to the end of box, not the start. Which two words end that way?', '听 box 的结尾，不是开头。哪两个词也是这样结尾的？'],
      ['Box and six end the same way.', 'box 和 six 结尾的声音一样。'],
      [rep('six', 'num_6', ['six', '六']), rep('book'), rep('box')], ['six', 'box']);
    a.hunt('hunt_qu', '听 queen 的开头', 'QU', 'l_q', ['Listen: queen. Which two start like queen? The duck says quack.', '听：queen。哪两个词跟 queen 开头一样？小鸭的叫声是 quack。'],
      ['Queen and quack start alike. Q and U work together here.', 'queen 和 quack 开头的声音一样。这里 Q 和 U 合在一起发音。'],
      [rep('queen'), rep('cow'), rep('quack', 'duck', ['quack', '嘎嘎叫'])], ['queen', 'quack']);
  });

// Stage 3 · the park has an action game, a toy garage and a bench for dressing.
episode(3, 1, 'park_play', '公园动作接力', 'Park Action Game', '听两个动作并按顺序完成，再给朋友发出指令', 'park',
  ['a_jump', 'a_run', 'a_clap', 'w_ball'], a => {
    a.pair('park_actions', '听动作找图', 'audio_picture',
      ['Listen and match the park moves.', '听一听，给公园里的动作配对。'], ['Now we know the moves for our game.', '游戏要用的动作都认识啦。'],
      [[rep('jump'), 'a_jump'], [rep('run'), 'a_run'], [rep('clap'), 'a_clap']]);
    a.follow('park_jump_run', '先跳，再跑', ['Jump first. Then run!', '先跳，再跑！'],
      ['Listen for the first move.', '听听第一个动作是什么。'], ['One jump, one run. You made it!', '跳一下，跑一跑。你到终点啦！'],
      null, [rep('run'), rep('clap'), rep('jump'), rep('wave')], ['jump', 'run'], ['a_jump', 'a_run']);
    a.follow('park_clap_jump', '先拍手，再跳', ['Clap first. Then jump!', '先拍手，再跳！'],
      ['Wait for both instructions.', '把两个指令都听完。'], ['That’s the end of our park game!', '公园里的游戏玩完啦！'],
      null, [rep('wave'), rep('jump'), rep('run'), rep('clap')], ['clap', 'jump'], ['a_clap', 'a_jump']);
  });

episode(3, 2, 'i_can_play', '我会跳！我们一起玩吧', 'I Can Jump! Let’s Play', '用 I can… 说出会做的动作，用 Let’s… 邀请朋友一起玩', 'park',
  ['sp_s3_can_jump', 'sp_s3_can_run', 'sp_s3_lets_play_ball'], a => {
    a.role('show_and_play', '给朋友看动作，再邀请他玩', 'audio_first', [
      ['Rabbit', 'jump', ['I saw you go up in the air! What can you do?', '我看见你一下子到了半空中！你会做什么呀？'],
        ['Do the move with Milo as you listen.', '边听边跟米洛做这个动作。'],
        [[false, 'I can run!', '我会跑！'], [true, 'I can jump!', '我会跳！']]],
      ['Rabbit', 'rp_park_invite', ['You brought a ball for us. What should we do?', '你带了个皮球来给大家玩。我们做什么呢？'],
        ['Choose an invitation for the two of you.', '选一句邀请小兔一起做的事。'],
        [[true, "Let's play ball!", '我们一起玩球吧！'], [false, "Let's go to sleep!", '我们去睡觉吧！']]],
    ], ["I'm ready. Throw it to me!", '我准备好啦。把球扔给我吧！'],
    ['sp_s3_can_jump', 'sp_s3_lets_play_ball'], { seen: ['a_jump', 'w_ball'] });
    a.pair('can_move_pair', '两个动作，两句回答', 'question_reply',
      ['Match each question to what Milo can do.', '听听问题，配上米洛会做的动作。'],
      ['You can show me both moves!', '两种动作你都能做给我看啦！'], [
        [null, 'sp_s3_can_run', ['What can you do in a race?', '赛跑时你会做什么呀？'], ['I can run!', '我会跑！']],
        [null, 'sp_s3_can_jump', ['What can you do to go up in the air?', '你怎样能一下子到半空中去呀？'], ['I can jump!', '我会跳！']],
      ], { seen: ['a_jump', 'a_run'] });
  });

episode(3, 3, 'toy_garage', '红车和蓝车', 'Red Car, Blue Car', '在玩具车库找对交通工具，听清车的颜色', 'playroom',
  ['w_car', 'w_bus', 'w_train', 'w_plane'], a => {
    a.pair('garage_match', '车库听音配对', 'audio_picture', ['Which toy goes with each word?', '每个词说的是哪个玩具呀？'],
      ['Bus, train, and car. Back in the garage!', '公交车、火车、小汽车，都回车库啦！'],
      [[rep('bus'), 'w_bus'], [rep('train'), 'w_train'], [rep('car', 'ct_car_red', ['car', '小汽车']), 'w_car']]);
    a.contrast('garage_blue', '找找蓝色的小汽车', ['I need the blue car. Which one is it?', '我需要蓝色的小汽车。是哪一辆呀？'],
      ['Both are cars. Look at their color.', '两辆都是小汽车。看看车身是什么颜色。'],
      ['The blue car goes on the track.', '蓝色的小汽车上跑道啦。'], [cars.red, cars.blue], 'blue_car', [], { seen: ['w_car', 'w_blue'] });
    a.contrast('garage_red', '红车也来啦', ['Now find the red car.', '现在找红色的小汽车。'],
      ['The wheels and windows match. Compare the color.', '车轮和车窗都一样。比比车身的颜色。'],
      ['The red car is ready to race!', '红色的小汽车也准备好比赛啦！'], [cars.blue, cars.red], 'red_car', [], { seen: ['w_car', 'w_red'] });
  });

episode(3, 4, 'my_toys', '这是我的皮球！', 'This Is My Toy!', '拿着东西说 This is my…，指一指远处再说 That’s…', 'playroom',
  ['sp_s3_my_ball', 'w_book', 'sp_s3_my_book', 'sp_s3_big_bus'], a => {
    a.role('my_toys_show', '我的东西，远处的车', 'audio_first', [
      ['Daddy', 'ball', ['Can you show me the toy you bounce?', '你能给我看看会弹起来的那个玩具吗？'],
        ['Look at what you can bounce.', '看看哪样东西会弹起来。'],
        [[true, 'This is my ball.', '这是我的皮球。'], [false, 'This is my book.', '这是我的书。']]],
      ['Daddy', 'bus', ["Beep, beep! What's that way over there?", '嘀嘀！远处那个是什么呀？'],
        ['Listen again, and look toward the road.', '再听一遍，朝路上看看。'],
        [[false, "That's a little car!", '那是一辆小汽车！'], [true, "That's a big bus!", '那是一辆大巴士！']]],
    ], ['One thing here, one thing way over there!', '一样就在这里，另一样在远处！'],
    ['sp_s3_my_ball', 'sp_s3_big_bus'], { seen: ['w_ball', 'w_bus'] });
    a.pair('my_toys_pair', '拿来游戏，拿来讲故事', 'question_reply',
      ['Match what you brought to each question.', '听听问题，配上你带来的东西。'],
      ['Thanks for showing me your things!', '谢谢你把你的东西给我看！'], [
        [null, 'sp_s3_my_book', ['What did you bring to story time?', '故事时间到了，你带来了什么呀？'], ['This is my book.', '这是我的书。']],
        [null, 'sp_s3_my_ball', ['What did you bring to play catch?', '你带了什么来玩接球游戏呀？'], ['This is my ball.', '这是我的皮球。']],
      ], { seen: ['w_ball', 'w_book'] });
  });

episode(3, 5, 'get_dressed', '穿好衣服再出门', 'Getting Dressed', '认出衣物，听懂先拿哪一件', 'bedroom',
  ['w_shoes', 'w_socks', 'w_hat', 'w_shirt'], a => {
    a.category('dressed_feet', '脚上穿什么？', 'collect', ['Pack both things we wear on our feet.', '把两样穿在脚上的东西都装好。'],
      ['Think about what goes over your toes.', '想想什么会穿在脚趾外面。'], ['Socks and shoes. Our feet are ready!', '袜子和鞋。小脚准备好啦！'],
      'board_picnic_basket', [rep('hat'), rep('socks'), rep('shirt'), rep('shoes')], ['socks', 'shoes'], [], { seen: ['w_socks', 'w_shoes'] });
    a.follow('dressed_order', '先拿帽子，再拿上衣', ['Get the hat first. Then get the shirt.', '先拿帽子，再拿上衣。'],
      ['One thing for your head, one for your body. Listen to the order.', '一样戴在头上，一样穿在身上。听清楚顺序。'],
      ['Hat and shirt are on the bench.', '帽子和上衣都放在长凳上啦。'],
      null, [rep('shirt'), rep('shoes'), rep('hat'), rep('socks')], ['hat', 'shirt'], ['w_hat', 'w_shirt']);
  });

episode(3, 6, "closet_clothes", "冷天出门穿什么", "Getting Bundled Up", "听懂衣物名称，按顺序穿戴外套与手套", "bedroom",
  ["w_coat", "w_gloves", "w_shorts"], a => {
    const cards = [
      rep("w_coat", "ico:🧥+❄️:#F6F0FF:#DFCFF3", ["coat", "外套"]),
      rep("w_gloves", "ico:🧤:#F6F0FF:#DFCFF3", ["gloves", "手套"]),
      rep("w_shorts", "ico:🩳:#F6F0FF:#DFCFF3", ["shorts", "短裤"]),
    ];
    a.pair("closet_clothes_picture",
      "整理门边的衣物",
      "audio_picture",
      ["Match each name to the clothes by the door.", "听名字，找出门边的衣物。"],
      ["The clothes are sorted.", "衣物整理好了。"],
      [
        [cards[0], "w_coat"],
        [cards[1], "w_gloves"],
        [cards[2], "w_shorts"]
      ]);
    a.follow("closet_clothes_follow",
      "出门前穿戴好",
      ["First put on your coat. Then pull on your gloves.", "先穿上外套，再戴上手套。"],
      ["Which one covers your arms as well as your chest?", "哪件衣服既能遮住胸口，又能盖住胳膊？"],
      ["Coat on, gloves on. Ready for the cold!", "外套穿好，手套戴好。可以去外面啦！"],
      null,
      cards,
      ["w_coat", "w_gloves"],
      ["w_coat", "w_gloves"]);
  });

episode(3, 7, "busy_vehicles", "听，车站来车了", "Rescue Vehicles on Call", "认出道路车辆，找出执行紧急救援的两辆车", "park",
  ["w_fire_truck", "w_ambulance", "w_taxi"], a => {
    const cards = [
      rep("w_fire_truck", "ico:🚒:#EDF7FF:#C0DEF5", ["fire truck", "消防车"]),
      rep("w_ambulance", "ico:🚑:#EDF7FF:#C0DEF5", ["ambulance", "救护车"]),
      rep("w_taxi", "ico:🚕:#EDF7FF:#C0DEF5", ["taxi", "出租车"]),
    ];
    a.pair("busy_vehicles_picture",
      "车库广播",
      "audio_picture",
      ["Listen to the dispatcher and match each vehicle.", "听调度员报名，找出对应的车辆。"],
      ["All three drivers are ready.", "三位司机都准备好了。"],
      [
        [cards[0], "w_fire_truck"],
        [cards[1], "w_ambulance"],
        [cards[2], "w_taxi"]
      ]);
    a.category("busy_vehicles_collect",
      "救援车出动",
      "collect",
      ["Send the two rescue vehicles to help at a fire.", "火场需要救援，派出两辆救援车。"],
      ["People need help with the flames and with injuries.", "有人需要灭火，也有人受伤了。"],
      ["The fire truck and ambulance are on their way.", "消防车和救护车出发了。"],
      "ico:🚨:#FFF2E7:#FFC8B5",
      cards,
      ["w_fire_truck", "w_ambulance"],
      ["w_fire_truck", "w_ambulance"], { seen: ["w_fire_truck", "w_ambulance", "w_taxi"] });
  });

episode(3, 8, "playroom_fun", "玩具店开箱", "Unpacking the Toy Shop", "听懂玩具名称，根据敲击发声的特点选玩具", "playroom",
  ["w_robot", "w_drum", "w_doll"], a => {
    const cards = [
      rep("w_robot", "ico:🤖:#FFF4E7:#F6D7AD", ["robot", "机器人"]),
      rep("w_drum", "ico:🥁:#FFF4E7:#F6D7AD", ["drum", "小鼓"]),
      rep("w_doll", "ico:🪆+🎀:#FFF4E7:#F6D7AD", ["doll", "洋娃娃"]),
    ];
    a.pair("playroom_fun_picture",
      "玩具上架",
      "audio_picture",
      ["Match the new toys to their names.", "听名字，把新玩具对上号。"],
      ["The toy shelf is full.", "玩具架装满啦。"],
      [
        [cards[0], "w_robot"],
        [cards[1], "w_drum"],
        [cards[2], "w_doll"]
      ]);
    a.contrast("playroom_fun_contrast",
      "选一个打节拍的玩具",
      ["Which toy can you tap with sticks to make a beat?", "哪个玩具可以用小棒敲出节拍？"],
      ["Look for a round top you can tap.", "找找有个圆圆的面可以敲的玩具。"],
      ["Tap the drum to start the parade!", "敲响小鼓，游行开始！"],
      cards,
      "w_drum",
      ["w_drum"], { seen: ["w_robot", "w_drum", "w_doll"] });
  });

episode(3, 9, "garden_nature", "雨后的观察簿", "After the Rain", "认出自然物，按先后顺序观察雨后的地面和天空", "park",
  ["w_puddle", "w_cloud", "w_leaf"], a => {
    const cards = [
      rep("w_puddle", "ico:💦+👢:#EFFAF0:#C8E8C7", ["puddle", "小水坑"]),
      rep("w_cloud", "ico:☁️:#EFFAF0:#C8E8C7", ["cloud", "云朵"]),
      rep("w_leaf", "ico:🍃:#EFFAF0:#C8E8C7", ["leaf", "树叶"]),
    ];
    a.pair("garden_nature_picture",
      "观察簿贴图",
      "audio_picture",
      ["Match the things we saw on our walk.", "听一听，找出散步时看到的东西。"],
      ["Three pictures for our field notes.", "观察簿里有三张图了。"],
      [
        [cards[0], "w_puddle"],
        [cards[1], "w_cloud"],
        [cards[2], "w_leaf"]
      ]);
    a.follow("garden_nature_follow",
      "先看地面再看天空",
      ["Find a puddle on the ground. Then look up and find a cloud.", "先找地上的水洼，再抬头找云。"],
      ["Look down before you look up.", "先低头看，再抬头看。"],
      ["Water below and a cloud above!", "下面有水洼，上面有云！"],
      null,
      cards,
      ["w_puddle", "w_cloud"],
      ["w_puddle", "w_cloud"]);
  });

episode(3, 10, "move_and_dance", "跟着指挥动起来", "The Movement Conductor", "听辨动作，依次完成站立和跳舞的指令", "playroom",
  ["a_stand", "a_dance", "a_sit"], a => {
    const cards = [
      rep("a_stand", "ico:🧍+⬆️:#EDF9F3:#BFE5D5", ["stand", "站起来"]),
      rep("a_dance", "ico:💃:#EDF9F3:#BFE5D5", ["dance", "跳舞"]),
      rep("a_sit", "ico:🧘+⬇️:#EDF9F3:#BFE5D5", ["sit", "坐下"]),
    ];
    a.pair("move_and_dance_picture",
      "动作卡排练",
      "audio_picture",
      ["Match the action you hear to a movement card.", "听动作，找到相应的动作卡。"],
      ["Time to move to the music!", "跟着音乐动起来吧！"],
      [
        [cards[0], "a_stand"],
        [cards[1], "a_dance"],
        [cards[2], "a_sit"]
      ]);
    a.follow("move_and_dance_follow",
      "两拍小舞蹈",
      ["First stand up. Then dance to the music.", "先站起来，再跟着音乐跳舞。"],
      ["Get on your feet before you move to the beat.", "先站稳，再随着节拍动起来。"],
      ["We stood up and danced together!", "我们站起来，一起跳了舞！"],
      null,
      cards,
      ["a_stand", "a_dance"],
      ["a_stand", "a_dance"]);
  });

// Stage 4 · reply cards are neutral and every choice is spoken.
episode(4, 1, 'party_cake', '生日蛋糕与道谢', 'Birthday Cake Manners', '收到蛋糕时道谢，尝一口后说出感受', 'kitchen',
  ['p_thankyou', 'p_youre_welcome', 'p_please', 'f_yummy'], a => {
    a.role('party_cake', '先道谢，再说味道', 'audio_first', [
      ['Mommy', 'rp_cake_offer', ['Here’s a piece of cake for you.', '给你一块蛋糕。'],
        ['Mommy just gave you something.', '妈妈刚送你一样东西。'],
        [[true, 'Thank you!', '谢谢！'], [false, 'Good night!', '晚安！']]],
      ['Mommy', 'rp_cake_taste', ['You’re welcome! How does it taste?', '不客气！味道怎么样呀？'],
        ['Tell Mommy about the bite you just took.', '跟妈妈说说刚才那一口的味道。'],
        [[false, 'It’s my turn!', '轮到我啦！'], [true, 'Mmm, it’s yummy!', '嗯，真好吃！']]],
    ], ['I’m saving a little bite for later.', '我留一小口等会儿再吃。'], ['p_thankyou', 'f_yummy']);
    a.role('party_share_cake', '把蛋糕递给朋友', 'audio_first', [
      ['Rabbit', 'rp_cake_offer', ['I’d like a piece of cake, too. Could you pass me a slice?', '我也想吃蛋糕。可以递给我一块吗？'],
        ['You have a slice ready to pass.', '你手里有一块可以递出去的蛋糕。'],
        [[false, 'It’s all gone.', '已经没有了。'], [true, 'Here you go!', '给你！']]],
      ['Rabbit', 'rp_cake_taste', ['Thank you for sharing with me!', '谢谢你分给我吃！'],
        ['Rabbit has the cake now. Listen to what Rabbit says.', '小兔已经接过蛋糕了。听听小兔说了什么。'],
        [[true, 'You’re welcome!', '不客气！'], [false, 'Good morning!', '早上好！']]],
    ], ['Cake tastes even better with a friend.', '和朋友一起吃蛋糕更香。'], ['p_youre_welcome']);
  });

episode(4, 2, 'meet_milo', '你是谁？很高兴见到你！', 'Who Are You? Nice to Meet You!', '说出名字、年龄和自己是谁，回家还可以换成自己的名字和年龄', 'family',
  ['sp_s4_my_name', 'sp_s4_three_years_old', 'sp_s4_little_bear'], a => {
    a.role('meet_milo_role', '小兔第一次认识米洛', 'audio_first', [
      ['Rabbit', 'ct_milo_happy', ["Hi! I'm Rabbit. What's your name?", '你好！我是小兔。你叫什么名字？'],
        ['Rabbit said a name. Listen for what Rabbit asks next.', '小兔说了自己的名字，再听听接下来问了什么。'],
        [[false, 'I am three years old.', '我三岁了。'], [true, 'My name is Milo.', '我叫米洛。']]],
      ['Rabbit', 'rp_birthday_three', ['Happy birthday, Milo! How old are you?', '米洛，生日快乐！你几岁啦？'],
        ['Look at the candles, one for each year.', '看看蜡烛，一根就是一岁。'],
        [[true, 'I am three years old.', '我三岁了。'], [false, 'My name is Milo.', '我叫米洛。']]],
    ], ['Nice to meet you! What is your name?', '很高兴认识你！你叫什么名字呀？'],
    ['sp_s4_my_name', 'sp_s4_three_years_old']);
    a.pair('meet_milo_pair', '名字、年龄，还是谁？', 'question_reply',
      ['Match each question to the reply that fits.', '听听每个问题，选一句合适的回答。'],
      ['Now tell me your own name and age!', '现在轮到你说说自己的名字和年龄啦！'], [
        [null, 'sp_s4_little_bear', ['Milo, what kind of animal are you?', '米洛，你是哪种小动物呀？'], ['I am a little bear.', '我是一只小熊。']],
        [null, 'sp_s4_my_name', ["What's your name?", '你叫什么名字？'], ['My name is Milo.', '我叫米洛。']],
        [null, 'sp_s4_three_years_old', ['How old are you?', '你几岁啦？'], ['I am three years old.', '我三岁了。']],
      ]);
  });

episode(4, 3, 'doorway', '借个路，轮流玩', 'Doorway and Sharing', '在门口礼貌借过，在游戏里把机会让给朋友', 'family',
  ['p_excuse_me', 'p_sorry', 'p_my_turn', 'p_your_turn'], a => {
    a.role('doorway_pass', '怎么请朋友让一让？', 'audio_first', [
      ['Guide', 'rp_door_blocked', ['Milo, Rabbit is in the doorway. You need to get through.', '米洛，小兔站在门口。你要从那里过去。'],
        ['Say something to Rabbit before you pass.', '过去以前，先跟小兔说一声。'],
        [[true, 'Excuse me.', '打扰一下。'], [false, 'Good night.', '晚安。']]],
      ['Rabbit', 'rp_door_clear', ['Oh! There’s room now. Go ahead!', '哦！现在有地方啦。你先过吧！'],
        ['Rabbit made room for you.', '小兔给你让开了。'],
        [[false, 'It’s my turn to roll.', '轮到我掷骰子啦。'], [true, 'Thank you!', '谢谢！']]],
    ], ['We both made it through the door.', '我们都过门啦。'], ['p_excuse_me', 'p_thankyou']);
    a.role('doorway_turns', '撞到朋友后继续轮流玩', 'audio_first', [
      ['Rabbit', 'rp_bump_oops', ['Ow! You bumped my arm when you reached for the dice.', '哎哟！你伸手拿骰子时撞到我的胳膊了。'],
        ['It was an accident. What do you say to Rabbit?', '你不是故意的。你会跟小兔说什么呢？'],
        [[false, 'Good job!', '做得好！'], [true, 'I’m sorry.', '对不起。']]],
      ['Rabbit', 'rp_turn_share', ['I’m okay. You rolled last time. Who rolls now?', '我没事。刚才你掷过了。现在谁来掷？'],
        ['You already had a turn.', '你已经掷过一轮了。'],
        [[true, 'Your turn!', '轮到你啦！'], [false, 'My turn!', '轮到我啦！']]],
    ], ['Rabbit rolls the dice. Our game can go on.', '小兔掷了骰子。游戏可以继续啦。'], ['p_sorry', 'p_your_turn']);
  });

episode(4, 4, 'block_tower', '米洛的三种心情', 'Milo and the Block Tower', '看同一个角色的表情和动作，听懂心情词', 'playroom',
  ['f_happy', 'f_sad', 'f_sleepy'], a => {
    a.contrast('tower_sad', '谁因为积木倒了难过？', ['Milo’s tower fell. Find sad Milo.', '米洛的积木塔倒了。找找难过的米洛。'],
      ['Look at Milo’s eyes and mouth.', '看看米洛的眼睛和嘴巴。'], ['He looks sad. I’ll help him build it again.', '他看起来很难过。我来帮他重新搭。'],
      [feelings.sleepy, feelings.sad, feelings.happy], 'sad', ['f_sad']);
    a.contrast('tower_happy', '找笑起来的米洛', ['The tower is back up! Where is happy Milo?', '积木塔又搭起来了！开心的米洛在哪儿？'],
      ['How does his face change when he smiles?', '他笑起来的时候，脸上有什么变化？'], ['Milo is happy. The tower is standing again!', '米洛真开心。积木塔又站起来啦！'],
      [feelings.sad, feelings.happy, feelings.sleepy], 'happy', ['f_happy']);
    a.contrast('tower_sleepy', '玩累了的米洛', ['Playtime is over. Which Milo looks sleepy?', '玩耍时间结束了。哪个米洛看起来困了？'],
      ['Watch how far his eyes are open.', '看看他的眼睛睁得有多大。'], ['Milo looks sleepy. Let’s put the blocks away for tomorrow.', '米洛看起来困了。把积木收起来，明天再玩吧。'],
      [feelings.sleepy, feelings.happy, feelings.sad], 'sleepy', ['f_sleepy']);
  });

episode(4, 5, 'how_are_you', '你好吗？说说心情和需要', 'How Are You Today?', '用 I’m… 说心情，用 Can I have…, please? 向家人开口要喝的', 'kitchen',
  ['sp_s4_happy_today', 'sp_s4_sleepy_now', 'sp_s4_water_please'], a => {
    a.role('feeling_then_drink', '见到朋友，然后礼貌地要水', 'audio_first', [
      ['Daddy', 'ct_milo_happy', ['Hi, Milo! How are you today?', '嗨，米洛！你今天好吗？'],
        ['Look at how Milo feels when his friend comes to play.', '看看朋友来玩时，米洛是什么表情。'],
        [[true, "I'm happy today!", '我今天很开心！'], [false, "I'm sleepy now.", '我现在有点困了。']]],
      ['Daddy', 'water', ['You pointed to the clear drink. What would you like?', '你指了指透明的那杯。你想喝什么呀？'],
        ['Try a polite request for the drink you want.', '想想怎么礼貌地开口要自己想喝的。'],
        [[false, 'Can I have some milk, please?', '请给我一点牛奶，好吗？'], [true, 'Can I have some water, please?', '请给我一点水，好吗？']]],
    ], ['Of course! Here you go.', '当然可以！给你。'],
    ['sp_s4_happy_today', 'sp_s4_water_please'], { seen: ['w_water'] });
    a.pair('feeling_reply_pair', '听见两种不一样的心情', 'question_reply',
      ['Which reply fits each moment?', '哪一句回答适合眼下的情况？'],
      ['Now how are you feeling?', '那你现在感觉怎么样呀？'], [
        [null, 'sp_s4_sleepy_now', ['You keep yawning. How are you feeling?', '你一直在打哈欠。你感觉怎么样呀？'], ["I'm sleepy now.", '我现在有点困了。']],
        [null, 'sp_s4_happy_today', ['You are smiling at your friend. How are you today?', '你正冲朋友笑。你今天好吗？'], ["I'm happy today!", '我今天很开心！']],
      ]);
  });

episode(4, 6, 'clean_cozy', '洗干净，暖乎乎', 'Clean and Cozy', '对比同一件上衣洗前洗后的变化', 'bedroom',
  ['f_clean', 'f_dirty', 'f_soft', 'f_cold'], a => {
    a.contrast('cozy_dirty', '泥点在哪件衣服上？', ['Find the dirty shirt for the wash.', '找找要洗的那件脏上衣。'],
      ['Compare the fabric, not the shape.', '看看布面，别只看衣服的形状。'], ['The dirty shirt goes in the wash.', '脏上衣拿去洗。'],
      [shirts.clean, shirts.dirty], 'dirty_shirt', ['f_dirty']);
    a.contrast('cozy_clean', '挑件干净上衣', ['We’re going out. Which shirt is clean?', '要出门啦。哪件上衣是干净的？'],
      ['Check both shirts for mud.', '看看两件上衣上有没有泥。'], ['A clean shirt for our walk.', '穿着干净的上衣去散步吧。'],
      [shirts.dirty, shirts.clean], 'clean_shirt', ['f_clean']);
  });

episode(4, 7, "feelings_opposites", "传递小毛巾", "The Towel Experiment", "辨认触感和状态，用生活情境区分干湿", "family",
  ["f_wet", "f_dry", "f_heavy"], a => {
    const cards = [
      rep("f_wet", "ico:🧦+💦:#FFF6E7:#F6D4A0", ["wet", "湿的"]),
      rep("f_dry", "ico:🧺+☀️:#FFF6E7:#F6D4A0", ["dry", "干的"]),
      rep("f_heavy", "ico:📦+🏋️:#FFF6E7:#F6D4A0", ["heavy", "重的"]),
    ];
    a.pair("feelings_opposites_picture",
      "听词找状态",
      "audio_picture",
      ["Match each describing word to its picture.", "听听描述状态的词，找到相应的图。"],
      ["Now try the towel test.", "现在来试试小毛巾。"],
      [
        [cards[0], "f_wet"],
        [cards[1], "f_dry"],
        [cards[2], "f_heavy"]
      ]);
    a.contrast("feelings_opposites_contrast",
      "刚从水里拿出来",
      ["A towel has just fallen into the bath. Which word describes it now?", "毛巾刚掉进浴缸的水里。现在哪个词能形容它？"],
      ["Imagine the drops falling from it.", "想想它往下滴水的样子。"],
      ["The towel is wet. Hang it up to dry.", "毛巾湿了，把它挂起来晾干吧。"],
      cards,
      "f_wet",
      ["f_wet"], { seen: ["f_wet", "f_dry", "f_heavy"] });
  });

episode(4, 8, "kind_manners", "在门口做个好客人", "A Guest at the Door", "听懂见面与进门的情境，轮流请求进门和让行", "family",
  ["p_may_i_come_in", "p_after_you", "p_nice_to_meet_you"], a => {
    a.pair("kind_manners_questions",
      "门边的三句礼貌话",
      "question_reply",
      ["Match the words to what is happening at the door.", "听听门口发生了什么，选出合适的话。"],
      ["A friendly visit starts at the door.", "友好的拜访从门口开始。"],
      [
        [null, "p_may_i_come_in", ["The door is half open and you want to enter. How do you ask first?", "门半开着，你想进去。怎么先问一声呀？"], ["May I come in?", "请问我可以进来吗？"]],
        [null, "p_after_you", ["You’re holding the door and want the other person to go first. What do you say?", "你扶着门，想让另一个人先过去。你会说什么呀？"], ["After you!", "你先请！"]],
        [null, "p_nice_to_meet_you", ["Someone introduces you to a new friend. How can you greet them?", "有人把一位新朋友介绍给你。你可以怎么打招呼呀？"], ["Nice to meet you!", "很高兴见到你！"]]
      ]);
    a.role("kind_manners_role",
      "敲门到进门",
      "audio_first",
      [
        ["Grandma", "ico:🚪+🙋:#FFF4F8:#EFCBDD", ["I hear a knock. What would you like to ask before stepping inside?", "我听见敲门声了。走进来之前，你想先问什么？"], ["Wait for an invitation.", "先等主人邀请。"], [[false, "After you!", "你先请！"], [true, "May I come in?", "请问我可以进来吗？"]]],
        ["Grandma", "ico:🚪+👉:#FFF4F8:#EFCBDD", ["Yes! We are both at the narrow doorway. Let me go first. What could you say?", "请进！我们都走到了窄窄的门口。你想让我先过，可以怎么说？"], ["Give the other person room.", "给别人让出一点空间。"], [[true, "After you!", "你先请！"], [false, "Nice to meet you!", "很高兴见到你！"]]]
      ],
      ["Come in and make yourself at home.", "快进来，把这里当作自己家吧。"],
      ["p_may_i_come_in", "p_after_you"],
      { seen: ["p_may_i_come_in", "p_after_you"] });
  });

// Stage 5 · listen for the modifier, not just the noun.
episode(5, 1, 'my_favorite_things', '我最喜欢的东西！', 'My Favorite Things!', '先听清问的是动物、食物、水果还是颜色，再用 My favorite… 回答', 'playroom',
  ['sp_s5_favorite_animal', 'sp_s5_favorite_color', 'sp_s5_favorite_fruit', 'sp_s5_favorite_food'], a => {
    a.role('favorite_things_role', '小兔问你喜欢的动物和颜色', 'audio_first', [
      ['Rabbit', 'dog', ["What's your favorite animal?", '你最喜欢的动物是什么呀？'],
        ['You picked the pet that goes woof.', '你选的是汪汪叫的那个宠物。'],
        [[false, 'My favorite animal is the cat!', '我最喜欢的动物是小猫！'], [true, 'My favorite animal is the dog!', '我最喜欢的动物是小狗！']]],
      ['Rabbit', 'blue', ["What's your favorite color?", '你最喜欢的颜色是什么呀？'],
        ['Look at the paint you picked for your picture.', '看看你画画时挑的颜料。'],
        [[true, 'My favorite color is blue!', '我最喜欢的颜色是蓝色！'], [false, 'My favorite color is red!', '我最喜欢的颜色是红色！']]],
    ], ['Now ask someone about their favorite animal!', '现在去问问别人最喜欢的动物是什么吧！'],
    ['sp_s5_favorite_animal', 'sp_s5_favorite_color']);
    a.pair('favorite_kinds_pair', '动物、食物、水果', 'question_reply',
      ['Listen for what kind of favorite your friend asks about.', '听听朋友问的是哪一类最喜欢的东西。'],
      ['We can like different things!', '我们喜欢的东西可以不一样！'], [
        [null, 'sp_s5_favorite_food', ["What's your favorite food?", '你最喜欢的食物是什么呀？'], ['My favorite food is pizza!', '我最喜欢的食物是披萨！']],
        [null, 'sp_s5_favorite_fruit', ["What's your favorite fruit?", '你最喜欢的水果是什么呀？'], ['Apples are my favorite fruit!', '我最喜欢的水果是苹果！']],
        [null, 'sp_s5_favorite_animal', ["What's your favorite animal?", '你最喜欢的动物是什么呀？'], ['My favorite animal is the dog!', '我最喜欢的动物是小狗！']],
      ]);
  });

episode(5, 2, 'pond_count', '池塘边数一数', 'Counting at the Pond', '先看清动物，再用英语数同一种动物', 'park',
  ['c_two_ducks', 's5_four_birds', 'c_big_dog', 's5_slow_turtle'], a => {
    a.contrast('two_ducks', '数出两只鸭子', ['Look at the pond! Which picture has two ducks?', '看看池塘！哪一张图里有两只鸭子？'],
      ['Count the ducks in each picture.', '数一数每张图上的鸭子。'], ['Two ducks! Quack, quack!', '两只鸭子！嘎嘎！'],
      [ducks.one, ducks.two, ducks.three], 'two', ['c_two_ducks'], { seen: ['w_duck', 'w_two'] });
    a.follow('pond_order', '先三只，再两只', ['Show me three ducks first. Then show me two ducks.', '先找有三只鸭子的图，再找有两只鸭子的图。'],
      ['Count each group, and listen for the order.', '数一数每群鸭子，再听清顺序。'], ['Three ducks, then two. They swam right past us.', '先是三只鸭子，然后是两只。它们从我们眼前游过去啦。'],
      null, [ducks.two, ducks.one, ducks.three], ['three', 'two'], [], { seen: ['w_one', 'w_two', 'w_three'] });
    a.contrast('pond_big_dog', '池塘边的大狗', ['The big dog can stay beside me. Find the big dog.', '大狗可以待在我身边。找找那只大狗。'],
      ['Check the dogs against the fence.', '对着篱笆比一比两只狗。'], ['The big dog sits by my feet.', '大狗坐在我脚边。'],
      [dogs.little, dogs.big], 'big_dog', ['c_big_dog'], { seen: ['w_dog'] });
  });

episode(5, 3, 'bedtime', '洗漱后的小故事', 'Wash Up, Then a Story', '先把手上的泥洗掉，再用刷牙、看书指令完成日常小任务', 'bedroom',
  ['c_wash_hands', 's5_dirty_hands', 's5_brush_teeth', 'c_read_book'], a => {
    a.contrast('washup_dirty', '找出还要洗的手', ['Which hands are still dirty?', '哪双手还脏着呢？'],
      ['Look for marks on the palms.', '看看手掌上有没有印子。'], ['Those hands still have mud on them. Off to the sink!', '那双手上还有泥。去洗手池吧！'],
      [hands.dirty, hands.clean], 'dirty_hands', ['s5_dirty_hands'], { seen: ['w_hands'] });
    a.pair('washup_match', '洗手、刷牙、看书', 'audio_picture', ['Match each bedtime job to a picture.', '听听睡前要做的事情，给它们配图。'],
      ['We’re ready to finish the day.', '今天的小任务都准备好啦。'],
      [[miloMorning.brushing, 's5_brush_teeth'], [rep('wash_hands'), 'c_wash_hands'],
        [rep('read_book', 'ct_mia_reading', ['read a book', '看书']), 'c_read_book']]);
    a.follow('washup_follow', '先洗手，再刷牙', ['First, wash your hands. Then brush your teeth.', '先洗手，再刷牙。'],
      ['Listen for which job to finish before the next one.', '听一听，要先做完哪件事。'], ['All washed up. Time for our story.', '洗漱好啦。该看故事书了。'],
      null, [miloMorning.brushing, rep('wash_hands'), rep('read_book', 'ct_mia_reading', ['read a book', '看书'])],
      ['wash_hands', 'brushing'], ['c_wash_hands', 's5_brush_teeth']);
  });

episode(5, 4, 'do_you_like', '你喜欢吗？快看那边！', 'Do You Like It? Look Over There!', '听清角色喜欢什么，也用 Look at… 和 It’s… 请朋友看、说物品的特点', 'playroom',
  ['sp_s5_yes_i_do', 'sp_s5_no_i_dont', 'sp_s5_big_red_car', 'sp_s5_look_at_ducks'], a => {
    a.role('like_or_not_role', '喜欢和不喜欢都可以说', 'audio_first', [
      ['Daddy', 'apple', ['You asked for another slice. Do you like apples?', '你主动想再来一片。你喜欢苹果吗？'],
        ['Think about what you want to have again.', '想想你还想再吃哪一样。'],
        [[false, "No, I don't.", '不，我不喜欢。'], [true, 'Yes, I do!', '是的，我喜欢！']]],
      ['Daddy', 'ico:🫛+🍽️', ['You shook your head at these. Do you like peas?', '看到这个你摇了摇头。你喜欢豌豆吗？'],
        ['Think about what you pushed away.', '想想你刚才推开的是哪一样。'],
        [[true, "No, I don't.", '不，我不喜欢。'], [false, 'Yes, I do!', '是的，我喜欢！']]],
    ], ["That's OK. We don't all like the same things.", '没关系，大家喜欢的东西不一定一样。'],
    ['sp_s5_yes_i_do', 'sp_s5_no_i_dont']);
    a.follow('look_then_find', '先看鸭子，再找大红车',
      ['First, look at the ducks! Then find the big red car.', '先看看鸭子！然后找找那辆又大又红的车。'],
      ['Listen for what I ask you to look at first.', '听清楚我先请你看什么。'],
      ["You found it! It's a big red car.", '你找到啦！这是一辆又大又红的车。'], null,
      [cars.blue, ducks.two, rep('big_red_car', 'rp_big_red_car', ['a big red car', '一辆又大又红的车'])],
      ['two', 'big_red_car'], ['sp_s5_look_at_ducks', 'sp_s5_big_red_car']);
  });

episode(5, 5, 'snack_contrast', '点心桌上的小区别', 'Snack Table Contrasts', '听清颜色，观察汤放凉前后的变化', 'kitchen',
  ['c_red_apple', 'c_yellow_banana', 's5_hot_soup', 's5_cold_water'], a => {
    a.contrast('snack_red_apple', '给米洛红苹果', ['Milo asks for the red apple. Put it on his plate.', '米洛想要红苹果。把它放到他的盘子里吧。'],
      ['Check which things are apples. Then listen for the color.', '先看看哪些是苹果，再听颜色。'], ['A red apple for Milo.', '红苹果给米洛。'],
      [apples.green, cars.red, apples.red], 'red_apple', ['c_red_apple'], { seen: ['w_apple', 'w_red'] });
    a.contrast('snack_soup_hot', '哪碗汤还在冒热气？', ['We let one bowl cool. Which soup is still hot?', '我们把一碗汤放凉了。哪碗汤还是热的？'],
      ['Look above the two bowls.', '看看两只碗的上方。'], ['This soup is still steaming. Let’s wait to eat it.', '这碗汤还冒着热气。等一等再喝。'],
      [bowl.cool, bowl.hot], 'hot_soup', ['s5_hot_soup']);
    a.category('snack_drinks', '给野餐带上两样饮料', 'collect', ['Put both drinks by the picnic basket.', '把两样饮料都放到野餐篮旁边。'],
      ['What could you pour into a cup?', '哪些可以倒进杯子里？'], ['Milk and water. Now we have drinks for the picnic.', '牛奶和水。野餐有饮料喝啦。'],
      'board_picnic_basket', [rep('egg'), rep('water'), rep('milk'), rep('cake')], ['water', 'milk'], [], { seen: ['w_water', 'w_milk'] });
  });

episode(5, 6, "yummy_meals", "野餐饮料单", "Picnic Drinks", "分辨饮品和食物，给野餐挑两种饮料", "kitchen",
  ["w_lemonade", "w_milkshake", "w_sandwich"], a => {
    const cards = [
      rep("w_lemonade", "ico:🍋+🥛:#FFF3EF:#FFCEC1", ["lemonade", "柠檬水"]),
      rep("w_milkshake", "ico:🥤+🍦:#FFF3EF:#FFCEC1", ["milkshake", "奶昔"]),
      rep("w_sandwich", "ico:🥪:#FFF3EF:#FFCEC1", ["sandwich", "三明治"]),
    ];
    a.pair("yummy_meals_picture",
      "野餐点单",
      "audio_picture",
      ["Match each order to something on the picnic menu.", "听听点了什么，在野餐菜单上找一找。"],
      ["The picnic orders are in.", "野餐要的东西点好啦。"],
      [
        [cards[0], "w_lemonade"],
        [cards[1], "w_milkshake"],
        [cards[2], "w_sandwich"]
      ]);
    a.category("yummy_meals_collect",
      "装好饮料",
      "collect",
      ["Pack both drinks for the picnic.", "把野餐要喝的两种饮料都装好。"],
      ["Which two could go in cups?", "哪两样可以装进杯子喝？"],
      ["Lemonade and a milkshake go in the cooler.", "把柠檬水和奶昔放进冷藏箱。"],
      "board_picnic_basket",
      cards,
      ["w_lemonade", "w_milkshake"],
      ["w_lemonade", "w_milkshake"], { seen: ["w_lemonade", "w_milkshake", "w_sandwich"] });
  });

episode(5, 7, "cozy_home_rooms", "帮忙摆餐桌", "Setting Places for Dinner", "识别家居用品，找出属于另一个房间的物品", "kitchen",
  ["w_spoon", "w_fork", "w_pillow"], a => {
    const cards = [
      rep("w_spoon", "ico:🥄:#FFF8EE:#ECD5B6", ["spoon", "勺子"]),
      rep("w_fork", "ico:🍴:#FFF8EE:#ECD5B6", ["fork", "叉子"]),
      rep("w_pillow", "ico:🛏️+☁️:#FFF8EE:#ECD5B6", ["pillow", "枕头"]),
    ];
    a.pair("cozy_home_rooms_picture",
      "送回原处",
      "audio_picture",
      ["Listen to the names as we unpack the basket.", "拿出篮子里的东西，听名字找一找。"],
      ["Now decide where each thing belongs.", "现在来看看它们应该放在哪里。"],
      [
        [cards[0], "w_spoon"],
        [cards[1], "w_fork"],
        [cards[2], "w_pillow"]
      ]);
    a.category("cozy_home_rooms_odd",
      "哪一样要送回卧室",
      "odd_one_out",
      ["Which thing belongs on a bed instead of beside a dinner plate?", "哪样东西应该放回床上，其余两样才放在餐盘旁边？"],
      ["Think about what you rest your head on.", "想想你睡觉时把头枕在哪里。"],
      ["The pillow goes back to the bedroom.", "枕头要送回卧室。"],
      "ico:🛏️:#FFF3E8:#EBCDAF",
      cards,
      ["w_pillow"],
      ["w_pillow"], { seen: ["w_spoon", "w_fork", "w_pillow"] });
  });

// Stage 6 · first answer the question, then switch roles and ask it.
episode(6, 1, 'little_question_master', '小小提问高手：这和那', 'Little Question Master', '分清 this 和 that，以及 he 和 she，再换你来问', 'playroom',
  ['sp_s6_its_ball', 'sp_s6_thats_kite', 'sp_s6_hes_my_daddy', 'sp_s6_shes_my_mommy'], a => {
    a.role('this_or_that_role', '问眼前的，再问远处的', 'audio_first', [
      ['Rabbit', 'ball', ["I'm holding it right here. What's this?", '我正拿着它。这个是什么呀？'],
        ['Listen for the word about something close.', '听听哪个词说的是就在身边的东西。'],
        [[false, "That's a kite.", '那是一个风筝。'], [true, "It's a ball.", '这是一个皮球。']]],
      ['Rabbit', 'kite', ["It's flying way over there. What's that?", '它在远处飞。那是什么呀？'],
        ['Look where Rabbit is pointing.', '看看小兔指的地方。'],
        [[true, "That's a kite.", '那是一个风筝。'], [false, "It's a ball.", '这是一个皮球。']]],
    ], ['One was close. The other was far away.', '一个就在身边，另一个远远的。'],
    ['sp_s6_its_ball', 'sp_s6_thats_kite']);
    a.pair('he_or_she_pair', '猜猜照片里的他和她', 'question_reply',
      ['Listen for “he” and “she” as Rabbit looks at your family photos.', '小兔在看你家的照片，听听问的是“他”还是“她”。'],
      ['Thanks for showing me your family photos.', '谢谢你给我看你家的照片。'], [
        [null, 'sp_s6_hes_my_daddy', ['Who is he?', '他是谁呀？'], ["He's my daddy.", '他是我爸爸。']],
        [null, 'sp_s6_shes_my_mommy', ['Who is she?', '她是谁呀？'], ["She's my mommy.", '她是我妈妈。']],
      ]);
    a.role('ask_what_who_role', '换你当提问的人', 'audio_first', [
      ['Guide', 'ball', ['Rabbit is holding something. Ask what it is.', '小兔手里拿着一样东西。问问那是什么吧。'],
        ['Are you asking about a thing or a person?', '你问的是东西，还是人呀？'],
        [[true, "What's this?", '这是什么呀？'], [false, 'Who are you?', '你是谁呀？']]],
      ['Rabbit', 'ct_milo_happy', ["It's a ball! A little bear is coming to say hello. Ask who he is.", '这是一个皮球！有一只小熊过来打招呼。问问他是谁吧。'],
        ['Now you want to get to know a new friend.', '现在你想认识一位新朋友。'],
        [[false, "What's this?", '这是什么呀？'], [true, 'Who are you?', '你是谁呀？']]],
    ], ["I'm Milo! It's nice to meet you.", '我是米洛！很高兴见到你。'],
    [], { seen: ['sp_s6_its_ball', 'sp_s1_im_milo'] });
  });

episode(6, 2, 'ask_a_friend', '换你来问朋友', 'Your Turn to Ask', '轮流问名字、东西、最爱的动物和目的地，听完一句再接一句', 'park',
  ['sp_s6_favorite_toy', 'sp_s6_going_to_park'], a => {
    a.role('toy_then_park_role', '聊喜欢的玩具和要去的地方', 'audio_first', [
      ['Rabbit', 'train', ["You always pick the toy that goes choo-choo. What's your favorite toy?", '你每次都选呜呜叫的那个玩具。你最喜欢的玩具是什么呀？'],
        ['Think of which toy goes on tracks.', '想想哪个玩具是在轨道上跑的。'],
        [[false, 'My favorite toy is my ball.', '我最喜欢的玩具是皮球。'], [true, 'My favorite toy is my train.', '我最喜欢的玩具是我的小火车。']]],
      ['Rabbit', 'rp_park_invite', ['Where are you going?', '你要去哪里呀？'],
        ['Look where you can play outside.', '看看可以在外面玩的地方。'],
        [[true, "I'm going to the park!", '我要去公园啦！'], [false, "I'm going to bed!", '我要去睡觉啦！']]],
    ], ["I'll come with you!", '我和你一起去！'], ['sp_s6_favorite_toy', 'sp_s6_going_to_park']);
    a.pair('core_questions_pair', '东西、名字和最爱的动物', 'question_reply',
      ['Listen to the three questions and match what you hear next.', '听三个问题，给每个问题配上接下来会听到的回答。'],
      ['Ask the same questions when you play at home.', '回家玩的时候也试试问这些问题吧。'], [
        [null, 'sp_s6_its_ball', ["What's this?", '这是什么呀？'], ["It's a ball.", '这是一个皮球。']],
        [null, 'sp_s1_im_milo', ['Who are you?', '你是谁呀？'], ["I'm Milo!", '我是米洛！']],
        [null, 'sp_s5_favorite_animal', ["What's your favorite animal?", '你最喜欢的动物是什么呀？'], ['My favorite animal is the dog!', '我最喜欢的动物是小狗！']],
      ]);
    a.role('ask_favorite_where_role', '问喜好，再问要去哪里', 'audio_first', [
      ['Guide', 'ct_milo_happy', ['Ask Milo about the animal he likes best.', '问问米洛最喜欢哪种动物。'],
        ['Which question asks what Milo likes?', '哪个问题是问米洛喜欢什么的？'],
        [[false, 'Where are you going?', '你要去哪里呀？'], [true, "What's your favorite animal?", '你最喜欢的动物是什么呀？']]],
      ['Milo', 'rp_park_invite', ["My favorite animal is the dog! I'm on my way out. Ask me about my next stop.", '我最喜欢的动物是小狗！我这就要出门啦。问问我下一站去哪儿。'],
        ['Now ask about a place.', '这次问的是地方。'],
        [[true, 'Where are you going?', '你要去哪里呀？'], [false, "What's your favorite animal?", '你最喜欢的动物是什么呀？']]],
    ], ["I'm going to the park!", '我要去公园啦！'],
    [], { seen: ['sp_s5_favorite_animal', 'sp_s6_going_to_park'] });
  });

episode(6, 3, 'lunch_offers', '午餐桌边说两句', 'Lunch for Two', '告诉伙伴自己饿了，在想吃和吃饱时作出不同回应', 'kitchen',
  ['q_im_hungry', 'q_yes_please', 'q_no_thank_you', 'q_water_please'], a => {
    a.role('lunch_hungry', '肚子饿了，想吃一点', 'audio_first', [
      ['Dad', 'rp_lunch_hungry', ['Milo, I heard your tummy growl. Are you okay?', '米洛，我听见你肚子咕咕叫了。你还好吗？'],
        ['Look at his empty plate and listen again.', '看看他的空盘子，再听一遍。'],
        [[false, 'I’m sleepy.', '我困啦。'], [true, 'I’m hungry.', '我饿啦。']]],
      ['Dad', 'rp_lunch_offer', ['You asked for bread. Would you like a piece now?', '你刚才想吃面包。现在要来一块吗？'],
        ['Milo is ready for the bread he asked for.', '米洛已经准备好吃他刚才要的面包了。'],
        [[true, 'Yes, please!', '好啊，谢谢！'], [false, 'No, thank you.', '不用了，谢谢。']]],
    ], ['Here’s the bread you wanted.', '你想吃的面包来啦。'], ['q_im_hungry', 'q_yes_please']);
    a.role('lunch_full', '吃饱了，想喝水', 'audio_first', [
      ['Dad', 'rp_lunch_offer', ['You said you’re full. Would you like another piece of bread anyway?', '你说你已经饱了。还想再来块面包吗？'],
        ['Milo doesn’t want any more bread.', '米洛不想再吃面包了。'],
        [[false, 'More bread, please.', '请再给我一块面包。'], [true, 'No, thank you.', '不用了，谢谢。']]],
      ['Dad', 'rp_lunch_offer', ['You pointed to the water. What would you like to drink?', '你刚指了指水。你想喝什么呀？'],
        ['Listen for the drink Milo pointed to.', '听听米洛刚指的是哪种饮料。'],
        [[true, 'Water, please!', '请给我水！'], [false, 'Milk, please!', '请给我牛奶！']]],
    ], ['A glass of water to finish lunch.', '午饭最后喝杯水。'], ['q_no_thank_you', 'q_water_please']);
  });

episode(6, 4, 'missing_hat', '我的帽子在哪里？', 'Where’s My Hat?', '用问句找帽子，找到后告诉朋友并把东西递过去', 'family',
  ['q_my_hat', 'q_i_found_it', 'q_here_it_is', 'q_its_mine'], a => {
    a.role('hat_search', '请人帮忙找帽子', 'audio_first', [
      ['Dad', 'rp_hat_missing', ['You’re holding your ball, but your head is cold. What are you looking for?', '你拿着皮球，可头上冷冷的。你在找什么呀？'],
        ['What goes on your head?', '什么东西戴在头上呀？'],
        [[true, 'Where is my hat?', '我的帽子在哪里？'], [false, 'Where is my ball?', '我的皮球在哪里？']]],
      ['Dad', 'rp_hat_found', ['Check the bench. Can you see what was left there?', '看看长凳。你能看见什么东西落在那儿了吗？'],
        ['The thing you were looking for is right there.', '你要找的东西就在那儿。'],
        [[false, 'I still can’t find it.', '我还是没找到。'], [true, 'I found it!', '我找到啦！']]],
    ], ['Hat on. Now we can go out.', '帽子戴上了。现在可以出门啦。'], ['q_my_hat', 'q_i_found_it']);
    a.role('hat_handoff', '把找到的帽子递给朋友', 'audio_first', [
      ['Rabbit', 'rp_hat_missing', ['I need my hat for our walk. Will you look on the bench?', '散步要戴帽子。你能帮我看看长凳上有没有吗？'],
        ['Rabbit asked you to look in one place.', '小兔请你去一个地方找找。'],
        [[false, 'I’ll look in the box.', '我去盒子里找。'], [true, 'I’ll look on the bench.', '我去长凳上找。']]],
      ['Rabbit', 'rp_hat_found', ['Oh, you have my hat! Can you pass it to me?', '哦，你拿着我的帽子！能递给我吗？'],
        ['You are holding what Rabbit asked for.', '小兔要的东西就在你手里。'],
        [[true, 'Here it is!', '给你，在这儿呢！'], [false, 'I don’t have it.', '它不在我手里。']]],
    ], ['Rabbit puts the hat on. We’re ready.', '小兔戴上帽子。我们准备好啦。'], ['q_here_it_is']);
  });

episode(6, 5, 'playtime_friends', '开口请朋友一起玩', 'Playtime Friends', '邀请朋友、请对方等等，然后听清对话里的动作线索', 'park',
  ['q_lets_play', 'q_watch_jump', 'q_see_bird', 'q_hear_dog'], a => {
    a.role('friends_play', '用一句话开场，再请朋友看你跳', 'audio_first', [
      ['Rabbit', 'rp_park_invite', ['You brought a ball for us. What shall we do?', '你给我们带了个皮球。我们做什么呢？'],
        ['You brought it to play together.', '你带皮球来是想和小兔一块玩。'],
        [[true, 'Let’s play!', '一起玩吧！'], [false, 'Time for bed!', '该睡觉啦！']]],
      ['Rabbit', 'jump', ['You said you have a jump to show me. What should I watch?', '你说要跳给我看。我要看什么呀？'],
        ['Rabbit is ready to watch your move.', '小兔已经准备好看你的动作了。'],
        [[false, 'Watch me run!', '看我跑！'], [true, 'Watch me jump!', '看我跳！']]],
    ], ['Rabbit claps. Now it’s Rabbit’s turn.', '小兔拍手啦。现在轮到小兔。'], ['q_lets_play', 'q_watch_jump']);
    a.pair('friends_replies', '公园三句问答', 'question_reply',
      ['Match each park question to its reply.', '给公园里的三个问题配上回答。'],
      ['Rabbit heard all the answers.', '小兔听到大家的回答啦。'], [
        [null, 'q_see_bird', ['Tweet, tweet! Something flew onto the fence. What do you see?', '啾啾！有个小东西飞到了篱笆上。你看见了什么？'], ['I see a bird!', '我看见一只鸟！']],
        [null, 'q_hear_dog', ['Woof, woof! What do you hear?', '汪汪！你听到了什么？'], ['I hear a dog!', '我听见狗叫啦！']],
        [null, 'q_can_run_fast', ['What can you do in a race?', '赛跑时，你能怎么跑？'], ['I can run fast!', '我能跑得很快！']],
      ]);
  });

episode(6, 6, 'all_about_me', '米洛的自我介绍', 'All About Milo', '说出米洛的名字和年龄，再回答一声问候', 'family',
  ['q_im_milo', 'q_im_three', 'q_im_fine', 'q_im_happy'], a => {
    a.pair('about_me_pair', '名字、年龄、近况', 'question_reply',
      ['Three friends ask Milo about himself. Match their questions to his answers.', '三位朋友想认识米洛。给他们的问题配上米洛的回答。'],
      ['Now everyone knows a little about Milo.', '现在大家都更了解米洛啦。'], [
        [null, 'q_im_milo', ['What’s your name?', '你叫什么名字？'], ['I’m Milo!', '我是米洛！']],
        [null, 'q_im_three', ['How old are you?', '你几岁啦？'], ['I’m three!', '我三岁啦！']],
        [null, 'q_im_fine', ['How are you today?', '你今天好吗？'], ['I’m fine, thank you!', '我很好，谢谢你！']],
      ]);
    a.role('about_me_party', '做客时说出名字和年龄', 'audio_first', [
      ['Rabbit', 'rp_cake_offer', ['Hi! I’m Rabbit. What’s your name?', '你好！我是小兔。你叫什么名字？'],
        ['Rabbit told you a name and wants to hear yours.', '小兔说了自己的名字，也想知道你的名字。'],
        [[false, 'I’m three!', '我三岁啦！'], [true, 'I’m Milo!', '我是米洛！']]],
      ['Rabbit', 'rp_cake_taste', ['Nice to meet you, Milo! You just turned three, right? How old are you?', '很高兴认识你，米洛！你刚满三岁，对吧？你几岁啦？'],
        ['This question is about age.', '这次问的是年龄。'],
        [[true, 'I’m three!', '我三岁啦！'], [false, 'I’m Milo!', '我是米洛！']]],
    ], ['We can cut the cake now!', '现在可以切蛋糕啦！'], ['q_im_milo', 'q_im_three']);
  });

episode(6, 7, "daily_questions", "泳池边的一问一答", "Questions at the Pool", "听清问的是能力、物品归属还是需要，练习用完整的话回答", "family",
  ["q_can_swim", "q_shoes_mine", "q_need_towel"], a => {
    a.pair("daily_questions_match",
      "泳池边在问什么",
      "question_reply",
      ["Match each poolside question with a reply.", "听泳池边的问题，给每个问题配上回答。"],
      ["Now we know who can swim and what to pack.", "我们知道谁会游泳，也知道该带什么了。"],
      [
        [null, "q_can_swim", ["You just got across the pool on your own. A friend asks, “Can you swim?”", "你刚自己游到了泳池另一边。朋友问：“你会游泳吗？”"], ["Yes, I can swim!", "是呀，我会游泳！"]],
        [null, "q_shoes_mine", ["Your name is on both shoes. “Whose shoes are these?”", "两只鞋上都写着你的名字。大人问：“这是谁的鞋呀？”"], ["They are mine!", "这双鞋是我的！"]],
        [null, "q_need_towel", ["You just climbed out of the pool and need to dry off. “What do you need?”", "你刚从泳池里上来，想把身子擦干。大人问：“你需要什么呀？”"], ["I need a towel!", "我需要一条毛巾！"]]
      ]);
    a.role("daily_questions_role",
      "游完泳，收好东西",
      "audio_first",
      [
        ["Dad", "ico:🧺+🫴:#F0F6FF:#C8D9F4", ["You just climbed out of the water. What do you need to dry off?", "你刚从水里上来。你需要什么来擦干身体？"], ["Think about the wet drops on your arms.", "看看胳膊上的水珠。"], [[false, "They are mine!", "这双鞋是我的！"], [true, "I need a towel!", "我需要一条毛巾！"]]],
        ["Dad", "ico:👟+🏷️:#F0F6FF:#C8D9F4", ["Here you go. These shoes have your name inside. Whose shoes are they?", "给你。这双鞋里写着你的名字。它们是谁的？"], ["Tell Dad who owns both shoes.", "告诉爸爸这双鞋是谁的。"], [[true, "They are mine!", "这双鞋是我的！"], [false, "Yes, I can swim!", "是呀，我会游泳！"]]]
      ],
      ["All dry, shoes on. Time to go home!", "擦干了，穿好鞋。我们回家吧！"],
      ["q_need_towel", "q_shoes_mine"],
      { seen: ["q_need_towel", "q_shoes_mine"] });
  });

// Stage 7 · familiar pictures support new words; jobs and places are heard in
// full, parallel question/reply pairs.
episode(7, 1, 'who_helps', '社区好帮手', 'Who Helps Around Town?', '根据大家做的事情找出合适的帮手', 'family',
  ['s7_teacher', 's7_chef', 's7_farmer', 's7_doctor'], a => {
    a.pair('helpers_jobs', '谁做了这件事？', 'question_reply', ['Match each town job to the person who does it.', '给城里的三件事配上做这件事的人。'],
      ['Three helpers, three different jobs.', '三位好帮手，做的事情各不相同。'], [
        [null, 's7_chef', ['Who cooks the soup at the café?', '谁在小餐馆里煮汤？'], ['The chef cooks it.', '厨师煮的。']],
        [null, 's7_teacher', ['Who helps us learn in the classroom?', '谁在教室里带我们学习？'], ['The teacher helps us.', '老师带我们学。']],
        [null, 's7_farmer', ['Who grows the carrots on the farm?', '谁在农场里种胡萝卜？'], ['The farmer grows them.', '农民种的。']],
      ]);
    a.role('helpers_doctor', '请医生看看，再告诉老师', 'text_audio', [
      ['Doctor', 'rp_doctor_care', ['Your teacher walked you over from class. Who will check your sore arm?', '老师从教室陪你过来了。谁来检查你疼的胳膊？'],
        ['Think of who you came to see about your arm.', '想想你是来找谁看胳膊的。'],
        [[false, 'The chef will check it.', '厨师会检查。'], [true, 'The doctor will check it.', '医生会检查。'], [false, 'The farmer will check it.', '农民会检查。']]],
      ['Doctor', 'classroom', ['Your arm is all checked. Who will take you back to your class?', '你的胳膊已经检查完了。谁带你回班里？'],
        ['Who came over with you from class?', '是谁从教室陪你过来的？'],
        [[true, 'My teacher will take me.', '老师会带我回去。'], [false, 'The farmer will take me.', '农民会带我回去。'], [false, 'The chef will take me.', '厨师会带我回去。']]],
    ], ['Back to class with our teacher.', '跟老师一起回班里吧。'], ['s7_doctor', 's7_teacher']);
  });

episode(7, 2, 'zoo_safari', '小小动物园导游', 'Zoo Safari', '按导游的顺序看动物，再分清水里和陆上的动物', 'park',
  ['s7_elephant', 's7_panda', 's7_giraffe', 's7_like_pandas'], a => {
    a.follow('zoo_stops', '从鸟舍到斑马区', ['Stop at the bird first. Then stop at the zebra.', '先去看小鸟，再去看斑马。'],
      ['There are two stops. Which comes first?', '有两站。先去哪儿呢？'], ['We’ve made it to the stripes!', '我们到有条纹的斑马这儿啦！'],
      null, [rep('zebra'), rep('lion'), rep('duck'), rep('bird')], ['bird', 'zebra'], [], { seen: ['w_bird', 'w_duck'] });
    a.category('zoo_not_animal', '哪一样不是动物？', 'odd_one_out', ['Which one isn’t an animal? Put it with our picnic gear.', '哪一样不是动物？把它放回野餐用品里。'],
      ['Three of these are living things we came to see.', '这里有三样是我们来看望的动物。'], ['The umbrella is ours. The animals stay here.', '雨伞是我们带来的。动物们留在这里。'],
      'board_picnic_basket', [rep('lion'), rep('umbrella'), rep('zebra'), rep('bird')], ['umbrella']);
    a.pair('zoo_guide', '把导游的问答配起来', 'question_reply',
      ['The guide points out three animals. Match the questions and answers.', '导游介绍三种动物。给每个问题配上回答。'],
      ['Our zoo group is ready for the next stop.', '我们可以去动物园的下一站啦。'], [
        [null, 's7_elephant', ['Which animal is spraying water with its trunk?', '哪种动物正用长鼻子喷水？'], ['The elephant is.', '是大象。']],
        [null, 's7_panda', ['Which animal is holding a stick of bamboo?', '哪种动物正捧着一根竹子？'], ['The panda is.', '是大熊猫。']],
        [null, 's7_giraffe', ['Which animal can reach the leaves high above the fence?', '哪种动物能吃到篱笆上方的叶子？'], ['The giraffe can.', '长颈鹿能。']],
      ]);
  });

episode(7, 3, 'animals_and_helpers', '最爱的动物和社区帮手', 'Favorite Animals & Helpers', '聊最喜欢的动物、介绍职业，再用 There are… 报出数到的数量', 'park',
  ['sp_s7_favorite_panda', 'sp_s7_she_is_a_doctor', 'sp_s7_three_ducks'], a => {
    a.role('zoo_share_role', '动物园里说喜好、数鸭子', 'audio_first', [
      ['Rabbit', 'ico:🐼', ["Which animal did you choose to see first? What's your favorite animal?", '你选了先看哪只动物？你最喜欢的动物是什么呀？'],
        ['Look at the animal you chose.', '看看你选的那只动物。'],
        [[false, 'My favorite animal is the elephant.', '我最喜欢的动物是大象。'], [true, 'My favorite animal is the panda.', '我最喜欢的动物是大熊猫。']]],
      ['Rabbit', 'ct_duck_three', ['Now look at the pond. How many ducks are there?', '现在看看池塘。有几只鸭子呀？'],
        ['Point to each duck as you count.', '一边数，一边指着每只鸭子。'],
        [[true, 'There are three ducks.', '这里有三只鸭子。'], [false, 'There are two ducks.', '这里有两只鸭子。']]],
    ], ['That was a fun visit to the zoo!', '这次逛动物园真好玩！'], ['sp_s7_favorite_panda', 'sp_s7_three_ducks']);
    a.pair('zoo_three_questions', '最爱哪只、她是谁、有几只', 'question_reply',
      ['Match the question about a favorite, the question about a person, and the counting question.', '把问最喜欢的、问人的和问数量的各配一句回答。'],
      ['We can use those questions on our next visit, too!', '下次出门也能用这几个问题！'], [
        [null, 'sp_s7_favorite_panda', ["What's your favorite animal?", '你最喜欢的动物是什么呀？'], ['My favorite animal is the panda.', '我最喜欢的动物是大熊猫。']],
        [null, 'sp_s7_she_is_a_doctor', ['She listens to your heartbeat at the clinic. Who is she?', '她在诊所里听听你的心跳。她是谁呀？'], ['She is a doctor.', '她是一位医生。']],
        [null, 'sp_s7_three_ducks', ['How many ducks are there at the pond?', '池塘边有几只鸭子呀？'], ['There are three ducks.', '这里有三只鸭子。']],
      ], { seen: ['s7_panda', 's7_doctor'] });
  });

episode(7, 4, 'cozy_home', '在家读读每周计划', 'A Cozy Home and a Weekly Plan', '认出家里的物品，用星期词说说米洛的安排', 'bedroom',
  ['s7_table', 's7_monday', 's7_friday', 's7_sunday'], a => {
    a.pair('home_places', '家里的三种用途', 'question_reply', ['Match each place at home to what we do there.', '给家里的每件东西配上它的用途。'],
      ['Dinner, stories, sleep. Home is ready for us.', '吃饭、读故事、睡觉。家里都准备好啦。'], [
        [null, 's7_table', ['Where are the plates for dinner?', '晚饭的盘子摆在哪儿？'], ['They’re on the table.', '摆在桌子上。']],
        [null, 's7_sofa', ['Where can we sit together to read?', '我们能一起坐在哪儿看书？'], ['We can sit on the sofa.', '我们可以坐在沙发上。']],
        [null, 's7_bed', ['Where does Milo sleep at night?', '米洛晚上睡在哪儿？'], ['He sleeps in his bed.', '他睡在自己的床上。']],
      ]);
    a.follow('home_calendar', '先星期五，再星期日', ['Open the planner to Friday first. Then find Sunday.', '先把计划本翻到星期五，再找星期日。'],
      ['Listen for the two days. The calendar order isn’t the order I asked for.', '听听是哪两天。按我说的顺序找，不按日历上的顺序找。'],
      ['Friday for a story, Sunday for the park.', '星期五读故事，星期日去公园。'],
      null, [rep('sunday', 'day_sun', ['Sunday', '星期日']), rep('monday', 'day_mon', ['Monday', '星期一']),
        rep('friday', 'day_fri', ['Friday', '星期五'])], ['friday', 'sunday'], ['s7_friday', 's7_sunday']);
    a.role('home_plan', '在家一起定周末安排', 'text_audio', [
      ['Dad', 'book', ['Milo, story night is on Friday and the park trip is on Sunday. When shall we read?', '米洛，星期五晚上读故事，星期日去公园。我们哪天读故事？'],
        ['Match the day to the book, not the park.', '找读书的那一天，不是去公园的那一天。'],
        [[false, 'On Monday.', '星期一。'], [true, 'On Friday.', '星期五。'], [false, 'On Sunday.', '星期日。']]],
      ['Dad', 'rp_park_invite', ['Right. What’s on our plan for Sunday?', '对啦。那星期日我们计划做什么？'],
        ['Listen for what happens after Friday.', '想想星期五之后安排了什么。'],
        [[false, 'We’ll go to class.', '我们要去上课。'], [false, 'We’ll have story night.', '我们晚上要读故事。'], [true, 'We’ll go to the park.', '我们要去公园。']]],
    ], ['Our plan is on the fridge.', '计划贴到冰箱上啦。'], ['s7_friday', 's7_sunday']);
  });

episode(7, 5, "ocean_and_safari", "给动物安排栖息地", "Build a Wildlife Exhibit", "辨认动物，在海洋展区挑选两种合适的动物", "park",
  ["s7_octopus", "s7_dolphin", "s7_zebra"], a => {
    const cards = [
      rep("s7_octopus", "ico:🐙:#FFF7E6:#FFD699", ["octopus", "章鱼"]),
      rep("s7_dolphin", "ico:🐬:#FFF7E6:#FFD699", ["dolphin", "海豚"]),
      rep("s7_zebra", "zebra", ["zebra", "斑马"]),
    ];
    a.pair("ocean_and_safari_picture",
      "动物园语音导览",
      "audio_picture",
      ["Match the guide’s words to the animals in the exhibit.", "听导游报名，找出展区里的动物。"],
      ["Our animal signs are ready.", "动物介绍牌做好了。"],
      [
        [cards[0], "s7_octopus"],
        [cards[1], "s7_dolphin"],
        [cards[2], "s7_zebra"]
      ]);
    a.category("ocean_and_safari_collect",
      "谁住进海洋馆",
      "collect",
      ["Choose both animals for the ocean exhibit.", "为海洋展区选出两种动物。"],
      ["Think about which animals spend their lives in water.", "想想哪两种动物一生都在水中生活。"],
      ["The octopus and the dolphin belong in the ocean exhibit.", "章鱼和海豚都可以放在海洋展区。"],
      "ico:🌊:#E7F8FF:#AEDAF2",
      cards,
      ["s7_octopus", "s7_dolphin"],
      ["s7_octopus", "s7_dolphin"], { seen: ["s7_octopus", "s7_dolphin", "s7_zebra"] });
  });

episode(7, 6, "bugs_and_garden", "花园观察队", "Garden Detectives", "辨认三种小动物，根据足的数量区分蜘蛛和昆虫", "park",
  ["s7_ant", "s7_dragonfly", "s7_spider"], a => {
    const cards = [
      rep("s7_ant", "ico:🐜:#FFF7E6:#FFD699", ["ant", "蚂蚁"]),
      rep("s7_dragonfly", "ico:🪽+🪷:#FFF7E6:#FFD699", ["dragonfly", "蜻蜓"]),
      rep("s7_spider", "ico:🕷️:#FFF7E6:#FFD699", ["spider", "蜘蛛"]),
    ];
    a.pair("bugs_and_garden_picture",
      "微观观察卡",
      "audio_picture",
      ["Match each garden visitor to the name you hear.", "听听名字，找出花园里的小访客。"],
      ["Three little visitors in our notebook.", "观察簿上记下了三个小访客。"],
      [
        [cards[0], "s7_ant"],
        [cards[1], "s7_dragonfly"],
        [cards[2], "s7_spider"]
      ]);
    a.category("bugs_and_garden_odd",
      "谁比昆虫多两条腿",
      "odd_one_out",
      ["Two are insects. Which visitor has eight legs instead of six?", "其中两个是昆虫。哪个小访客有八条腿？"],
      ["Count the legs on each side.", "数一数身体两边各有几条腿。"],
      ["A spider has eight legs. Ants and dragonflies have six.", "蜘蛛有八条腿，蚂蚁和蜻蜓各有六条。"],
      "ico:🔎:#E9FFEC:#BCDFAF",
      cards,
      ["s7_spider"],
      ["s7_spider"], { seen: ["s7_ant", "s7_dragonfly", "s7_spider"] });
  });

episode(7, 7, "counting_calendar", "这周的值日表", "Our Weekly Roster", "认读星期，用前一天和后一天的线索完成值日表", "family",
  ["s7_tuesday", "s7_wednesday", "s7_thursday"], a => {
    const cards = [
      rep("s7_tuesday", "ico:📅+2️⃣:#EFFAF2:#BFEEC7", ["Tuesday", "星期二"]),
      rep("s7_wednesday", "ico:📅+3️⃣:#EFFAF2:#BFEEC7", ["Wednesday", "星期三"]),
      rep("s7_thursday", "ico:📅+4️⃣:#EFFAF2:#BFEEC7", ["Thursday", "星期四"]),
    ];
    a.pair("counting_calendar_picture",
      "给日历贴标签",
      "audio_picture",
      ["Match the days to their places on the calendar.", "听日期，找到日历上相应的一天。"],
      ["The middle of our week is ready.", "一周中间几天的标签贴好了。"],
      [
        [cards[0], "s7_tuesday"],
        [cards[1], "s7_wednesday"],
        [cards[2], "s7_thursday"]
      ]);
    a.follow("counting_calendar_follow",
      "先后两次值日",
      ["Your first turn is the day after Monday. Your next turn is the day after Wednesday. Mark them in order.", "你第一次值日在星期一的后一天，下一次在星期三的后一天。按顺序标出来。"],
      ["Start by counting one day past Monday.", "先从星期一往后数一天。"],
      ["Tuesday first, then Thursday.", "先是星期二，然后是星期四。"],
      null,
      cards,
      ["s7_tuesday", "s7_thursday"],
      ["s7_tuesday", "s7_thursday"]);
  });

// Stage 8 · same-object spatial contrasts; CVC context art is revealed only
// after spelling. The grapheme audio uses a familiar keyword as a model.
for (const [grapheme, en, zh] of [
  ['a', 'Short A, as in apple.', '短音 A，听 apple。'],
  ['b', 'B, as in ball.', '字母 B，听 ball。'],
  ['c', 'C, as in cat.', '字母 C，听 cat。'],
  ['e', 'Short E, as in egg.', '短音 E，听 egg。'],
  ['g', 'G, as in goat.', '字母 G，听 goat。'],
  ['h', 'H, as in hat.', '字母 H，听 hat。'],
  ['i', 'Short I, as in it.', '短音 I，听 it。'],
  ['m', 'M, as in milk.', '字母 M，听 milk。'],
  ['n', 'N, as in nose.', '字母 N，听 nose。'],
  ['p', 'P, as in pig.', '字母 P，听 pig。'],
  ['t', 'T, as in top.', '字母 T，听 top。'],
  ['u', 'Short U, as in up.', '短音 U，听 up。'],
  ['z', 'Z, as in zebra.', '字母 Z，听 zebra。'],
]) line(`ph_tile_${grapheme}`, [en, zh]);

episode(8, 1, 'hide_ball', '蓝皮球藏在哪儿？', 'Where’s the Blue Ball?', '用同一个盒子区分里面、上面和下面，再到树边找米洛', 'playroom',
  ['s8_in', 's8_on', 's8_under', 's8_behind'], a => {
    a.contrast('ball_inside', '蓝皮球在盒子里面', ['Where’s the blue ball? Find the one in the box.', '蓝皮球在哪儿？找在盒子里面的那一张。'],
      ['Look at the ball and the edge of the box.', '看看皮球和盒子的边缘。'], ['The ball is inside the box.', '皮球就在盒子里面。'],
      [blueBall.under, blueBall.in, blueBall.on], 'in', ['s8_in']);
    a.contrast('ball_under', '蓝皮球滚到盒子下面', ['Find the ball under the box.', '找找盒子下面的皮球。'],
      ['Where is it compared with the bottom of the box?', '皮球的位置和盒子底部比起来怎么样？'], ['It rolled under the box.', '它滚到盒子下面去了。'],
      [blueBall.on, blueBall.under, blueBall.in], 'under', ['s8_under']);
    a.follow('ball_where_next', '先到盒子顶上，再到里面', ['The ball goes on the box first. Then it goes in the box.', '皮球先放在盒子上，再放进盒子里。'],
      ['It’s the same blue ball both times. Listen for each place.', '两次都是同一个蓝皮球。认真听它两次分别放在哪儿。'],
      ['Now it’s in the box, ready for next time.', '现在球在盒子里，等下次再玩。'],
      'board_toy_box', [blueBall.in, blueBall.under, blueBall.on], ['on', 'in'], ['s8_on', 's8_in']);
    a.contrast('milo_behind_tree', '米洛躲在树后面', ['Milo is playing hide-and-seek. Find him behind the tree.', '米洛在玩捉迷藏。找到躲在树后面的他。'],
      ['Look at what the tree trunk covers.', '看看树干挡住了什么。'], ['There you are, behind the tree!', '找到你啦，你在树后面！'],
      [tree.behind, tree.front], 'behind', ['s8_behind']);
  });

episode(8, 2, 'at_words', '短 A 的拼读工坊', 'The -at and -ap Word Lab', '用三个位置拼出 bat、mat、cap 和 map', 'playroom',
  ['s8_bat', 's8_mat', 's8_cap', 's8_map'], a => {
    a.blend('blend_bat', '拼出 bat', ['Listen. Build the word from left to right.', '听一听，从左到右拼出这个词。'],
      ['Bat. The bat flies at night.', 'bat。蝙蝠在夜晚飞。'],
      'ico:🦇:#FFFBE6:#FFE599', 'bat', 's8_bat', ['b', 'a', 't'], ['m', 'a', 'b', 't']);
    a.blend('blend_mat', '把 bat 的开头换掉', ['Listen. Fill the three boxes.', '听一听，把字母放进三个格子。'],
      ['Mat. Wipe your feet on the mat.', 'mat。进门前在垫子上蹭蹭鞋底。'],
      'ct_cvc_mat', 'mat', 's8_mat', ['m', 'a', 't'], ['t', 'b', 'm', 'a']);
    a.blend('blend_cap', '拼出 cap', ['Listen for three sounds, then build the word.', '听清三个声音，再拼出这个词。'],
      ['Cap. The cap goes on your head.', 'cap。把有帽檐的帽子戴到头上。'],
      'hat', 'cap', 's8_cap', ['c', 'a', 'p'], ['a', 'p', 't', 'c']);
    a.blend('blend_map', '把 cap 的开头换掉', ['Listen. Make the word in the three boxes.', '仔细听，用三个格子拼出这个词。'],
      ['Map. The map shows where we are.', 'map。地图告诉我们现在在哪儿。'],
      'board_town_map', 'map', 's8_map', ['m', 'a', 'p'], ['a', 'p', 'm', 'c']);
  });

episode(8, 3, 'where_and_whose', '书在哪儿？帽子是谁的？', 'Where’s My Book? Whose Cap Is This?', '用 on/under 回答在哪儿，用 my cap 回答东西是谁的', 'playroom',
  ['sp_s8_book_on_desk', 'sp_s8_book_under_desk', 'sp_s8_whose_cap'], a => {
    a.role('desk_find_book', '书从桌面掉到哪儿了？', 'audio_first', [
      ['Rabbit', 'rp_book_on_desk', ['I was sure I left it next to my pencils. Where is my book?', '我记得把书放在铅笔旁了。我的书在哪儿呀？'],
        ['Look above the legs of the desk.', '看看桌腿上方。'],
        [[false, "It's under the desk.", '它在书桌底下。'], [true, "It's on the desk.", '它在书桌上。']]],
      ['Rabbit', 'rp_book_under_desk', ['Oops, I heard it fall. Where is my book now?', '哎呀，我听见书掉下去了。我的书现在在哪儿？'],
        ['The desk is the same. Where did the book go?', '还是这张书桌。书去哪儿了？'],
        [[true, "It's under the desk.", '它在书桌底下。'], [false, "It's on the desk.", '它在书桌上。']]],
    ], ['Thanks! I can pick it up now.', '谢谢！我现在可以把书捡起来啦。'],
    ['sp_s8_book_on_desk', 'sp_s8_book_under_desk']);
    a.pair('place_owner_pair', '问位置，还是问主人？', 'question_reply',
      ['Listen for “where” and “whose.” Match each question to its reply.', '听听问的是“在哪儿”还是“是谁的”，再配上回答。'],
      ['The book and the cap can go home now.', '书和帽子都可以带回家啦。'], [
        [null, 'sp_s8_book_on_desk', ['Where is my book?', '我的书在哪儿呀？'], ["It's on the desk.", '它在书桌上。']],
        [null, 'sp_s8_whose_cap', ['Whose cap is this?', '这是谁的帽子呀？'], ["It's my cap.", '这是我的帽子。']],
      ]);
  });

episode(8, 4, 'en_ug_ip_words', '三个短元音的拼读工坊', 'The -en, -ug and -ip Word Lab', '听见短元音的差别，把每个词拼进三个格子', 'playroom',
  ['s8_hen', 's8_pen', 's8_bug', 's8_zip'], a => {
    a.blend('blend_hen', '拼出 hen', ['Listen and build the word.', '听一听，把这个词拼出来。'],
      ['Hen. A hen laid this egg.', 'hen。这是母鸡下的蛋。'],
      'egg', 'hen', 's8_hen', ['h', 'e', 'n'], ['n', 'p', 'e', 'h']);
    a.blend('blend_pen', '换个开头拼 pen', ['Listen closely to the ending.', '仔细听这个词的结尾。'],
      ['Pen. Use a pen to write your name in this book.', 'pen。用笔在这本书里写下你的名字。'],
      'book', 'pen', 's8_pen', ['p', 'e', 'n'], ['e', 'h', 'p', 'n']);
    a.blend('blend_bug', '拼出 bug', ['Listen. Which sound goes in the middle?', '听一听，中间格子放哪个声音？'],
      ['Bug. A little bug can hide under this flower’s leaves.', 'bug。小虫可以藏在这朵花的叶子下面。'],
      'flower', 'bug', 's8_bug', ['b', 'u', 'g'], ['g', 'u', 'b', 'e']);
    a.blend('blend_zip', '拼出 zip', ['Build the word from the first sound to the last.', '从第一个声音到最后一个，把这个词拼出来。'],
      ['Zip. Pull a jacket over this shirt and zip it up.', 'zip。在这件上衣外面套件外套，把拉链拉上。'],
      'shirt', 'zip', 's8_zip', ['z', 'i', 'p'], ['i', 'p', 'z', 'e']);
  });

episode(8, 5, "phonics_families", "换一个元音，读两个词", "Change the Middle Sound", "保留首尾音，听辨短 a 与短 i，拼出 pan 和 pin", "playroom",
  ["s8_pan", "s8_pin"], a => {
    a.blend("phonics_families_pan",
      "听音拼出平底锅",
      ["Listen to the word. Build it from its three sounds.", "听单词，把三个音按顺序拼起来。"],
      ["Pan. We cook in a pan.", "Pan，平底锅。我们用它做饭。"],
      "ico:🍳:#FFFBE6:#FFE599",
      "pan",
      "s8_pan",
      ["p", "a", "n"],
      ["i", "p", "n", "a"]);
    a.blend("phonics_families_pin",
      "中间换一个音",
      ["Keep the first and last sounds. Listen for the new middle sound.", "首尾的音不变，听听中间换成了什么音。"],
      ["Pin. A pin holds two pieces of cloth together.", "Pin，别针。别针能把两块布别在一起。"],
      "ico:🧷:#FFFBE6:#FFE599",
      "pin",
      "s8_pin",
      ["p", "i", "n"],
      ["n", "a", "i", "p"]);
  });

// Stage 9 · one actor performing different actions; everyday plans support
// now-versus-usually language without making a picture carry the tense alone.
episode(9, 1, 'read_today', '米娅忙碌的一天', 'Mia’s Busy Day', '先说米娅正在做什么，再用 I am… 说自己正在做的事', 'bedroom',
  ['s9_ing_read', 'sp_s9_reading_a_book', 'sp_s9_drawing_a_picture', 's9_ing_sleep', 's9_eating_lunch', 's9_reads_each_night'], a => {
    a.contrast('mia_reading', '找正在看书的米娅', ['Find Mia when she’s reading.', '找找米娅正在看书的那张图。'],
      ['Look at what she’s doing with her hands.', '看看她的手在做什么。'], ['She’s reading a book.', '她正在看书。'],
      [mia.sleep, mia.read, mia.eat], 'reading', ['s9_ing_read']);
    a.contrast('mia_sleeping', '轻一点，米娅睡着了', ['Shh. Find Mia when she’s sleeping.', '嘘。找找米娅正在睡觉的那张图。'],
      ['The room is the same. Look at Mia’s eyes and body.', '房间都一样。看看米娅的眼睛和姿势。'],
      ['She’s sleeping now. We can come back later.', '她现在睡着了。我们晚点再来吧。'],
      [mia.eat, mia.read, mia.sleep], 'sleeping', ['s9_ing_sleep']);
    a.role('mia_now', '现在在做什么，晚上又做什么？', 'text_audio', [
      ['Rabbit', 'ct_mia_eating', ['It’s lunchtime. What’s Mia doing right now?', '现在是午饭时间。米娅这会儿在做什么？'],
        ['Look at what’s in her hand.', '看看她手里拿着什么。'],
        [[false, 'She’s reading her book.', '她正在看书。'], [true, 'She’s eating lunch.', '她正在吃午饭。'], [false, 'She’s sleeping on the couch.', '她正在沙发上睡觉。']]],
      ['Rabbit', 'ct_mia_reading', ['Mia says she reads before bed every day. What does she do each night?', '米娅说她每天睡前都看书。她每天晚上做什么？'],
        ['We’re talking about what she does every night, not just today.', '问的是她每晚都会做的事，不是只问今天。'],
        [[true, 'She reads a book each night.', '她每晚都看书。'], [false, 'She eats lunch each night.', '她每晚都吃午饭。'], [false, 'She’s reading right now.', '她这会儿正在看书。']]],
    ], ['A story is part of Mia’s bedtime.', '看故事书是米娅睡前的一部分。'], ['s9_eating_lunch', 's9_reads_each_night']);
    a.role('mia_speaks_now', '替米娅说说自己在做什么', 'audio_first', [
      ['Rabbit', 'ct_mia_reading', ['Hi, Mia! What are you doing?', '嗨，米娅！你正在做什么呀？'],
        ['Pretend you are Mia. Look at what’s in her hands.', '假装你是米娅，看看她手里拿着什么。'],
        [[true, 'I am reading a book.', '我正在看书。'], [false, 'I am drawing a picture.', '我正在画画。']]],
      ['Rabbit', 'ico:🖍️+🖼️', ['You put the book down and picked up crayons. What are you doing now?', '你放下书，拿起了蜡笔。现在正在做什么呀？'],
        ['Answer about now, after putting the book down.', '书放下了，要说说现在正在做的事。'],
        [[false, 'I am reading a book.', '我正在看书。'], [true, 'I am drawing a picture.', '我正在画画。']]],
    ], ['What are you doing right now?', '那你现在正在做什么呀？'], ['sp_s9_reading_a_book', 'sp_s9_drawing_a_picture']);
  });

episode(9, 2, 'school_bag', '上学前装书包', 'Pack for School', '读懂上学的准备任务，按顺序找到要带的东西', 'playroom',
  ['s9_backpack', 's9_packing', 's9_school', 's9_classroom'], a => {
    a.follow('school_pack_order', '先图画书，再水杯', ['Put the book in the bag first. Then pack the water.', '先把书放进书包，再把水装进去。'],
      ['Think about what goes in before the water.', '想想在装水之前，要先装什么。'], ['Book and water are packed. Zip up the bag!', '书和水装好啦。拉上书包拉链吧！'],
      null, [rep('water'), rep('ball'), rep('book'), rep('hat')], ['book', 'water'], [], { seen: ['w_book', 'w_water'] });
    a.pair('school_questions', '书包、书和铅笔各有用处', 'question_reply',
      ['Match each school question to its right reply.', '把学校里的三个问题和回答配起来。'], ['The bag is ready for class.', '书包已经收拾好，可以去上课啦。'],
      [
        [null, 's9_backpack', ['What do you carry on your back to hold school things?', '什么东西背在背上，可以装上学用的物品？'], ['I carry a backpack.', '我背书包。']],
        [null, 's9_pencil', ['What do you write your name with?', '你用什么写名字？'], ['I use a pencil.', '我用铅笔。']],
        [null, 's9_ruler', ['What do you use to draw a straight line?', '你用什么画直线？'], ['I use a ruler.', '我用尺子。']],
      ]);
    a.category('school_classroom_only', '哪些东西要带进教室？', 'collect', ['Our teacher asked for something to read and something to drink. Pack both.', '老师要我们带一样能看的东西，再带一样能喝的东西。两样都收好。'],
      ['This is for reading time, not for playing outside.', '这是给阅读时间准备的，不是给户外游戏准备的。'],
      ['We have a book to read and water to drink.', '有书可以看，也有水可以喝啦。'],
      null, [rep('book'), rep('kite'), rep('water'), rep('ball')], ['book', 'water'], [], { seen: ['w_book', 'w_water'] });
  });

episode(9, 3, 'morning_routine', '早晨的两步准备', 'Before the School Bus', '观察米洛早上的动作，并把已经做完的事告诉朋友', 'bedroom',
  ['s9_wakeup', 's9_brush', 'sp_s9_seven_oclock', 's9_breakfast', 's9_go_school'], a => {
    a.follow('school_morning_moves', '先起床，再刷牙', ['Wake up first. Then brush your teeth.', '先起床，再刷牙。'],
      ['One happens in bed; one happens at the sink. Listen to the order.', '一件在床上做，一件在洗手池边做。听听先做哪件。'],
      ['Milo is up and his teeth are clean.', '米洛起床啦，牙齿也刷干净啦。'],
      null, [miloMorning.brushing, rep('sleep'), miloMorning.waking], ['waking', 'brushing'], ['s9_wakeup', 's9_brush']);
    a.role('school_bus_ready', '刷完牙就能出发啦', 'text_audio', [
      ['Dad', 'ct_milo_brushing', ['Milo, I can see you at the sink. What are you doing?', '米洛，我看见你在洗手池边。你正在做什么？'],
        ['Check what Milo is holding.', '看看米洛手上拿着什么。'],
        [[false, 'I’m washing my hands.', '我在洗手。'], [false, 'I’m eating breakfast.', '我在吃早餐。'], [true, 'I’m brushing my teeth.', '我在刷牙。']]],
      ['Dad', 'bus', ['Now breakfast is finished and the bus is here. Where are you going?', '现在早饭吃完了，校车也到了。你要去哪儿？'],
        ['Think about where this bus takes you every school day.', '想想上学的日子，这辆车每天送你到哪儿。'],
        [[true, 'I’m going to school.', '我要去学校。'], [false, 'I’m going back to bed.', '我要回去睡觉。'], [false, 'I’m going to the kitchen.', '我要去厨房。']]],
    ], ['See you after school!', '放学后见！'], ['s9_brush', 's9_go_school']);
    a.pair('clock_and_routine_pair', '现在几点，早上做什么？', 'question_reply',
      ['Listen for the question about the clock and the question about a habit.', '听听一个问时间的问题和一个问习惯的问题。'],
      ['Time to get ready for school!', '该准备去上学啦！'], [
        [null, 'sp_s9_seven_oclock', ['What time is it?', '现在几点呀？'], ["It's seven o'clock.", '现在七点整。']],
        [null, 's9_go_school', ['What do you do every weekday morning?', '上学日的早上你都会做什么呀？'], ['I go to school every day.', '我每天去上学。']],
      ]);
  });

episode(9, 4, "school_art_sports", "给社团分教具", "Supplies for Club Day", "听辨学校用品，给音乐社团挑出乐器", "playroom",
  ["s9_violin", "s9_guitar", "s9_paintbrush"], a => {
    const cards = [
      rep("s9_violin", "ico:🎻:#EDF7FF:#BDDFFF", ["violin", "小提琴"]),
      rep("s9_guitar", "ico:🎸:#EDF7FF:#BDDFFF", ["guitar", "吉他"]),
      rep("s9_paintbrush", "ico:🖌️:#EDF7FF:#BDDFFF", ["paintbrush", "画笔"]),
    ];
    a.pair("school_art_sports_picture",
      "社团领物处",
      "audio_picture",
      ["Listen and match each supply to its label.", "听听名称，为社团用品找标签。"],
      ["All the club supplies have labels.", "社团用品都有标签啦。"],
      [
        [cards[0], "s9_violin"],
        [cards[1], "s9_guitar"],
        [cards[2], "s9_paintbrush"]
      ]);
    a.category("school_art_sports_collect",
      "音乐组领物品",
      "collect",
      ["Music club is starting. Pick both string instruments.", "音乐社团要开始活动了。选出两件弦乐器。"],
      ["Look for the strings that make the sound.", "找找能振动发声的琴弦。"],
      ["The violin and the guitar go to music club.", "小提琴和吉他送到音乐社团。"],
      "ico:🎼:#FFF0FB:#EDC2EC",
      cards,
      ["s9_violin", "s9_guitar"],
      ["s9_violin", "s9_guitar"], { seen: ["s9_violin", "s9_guitar", "s9_paintbrush"] });
  });

episode(9, 5, "chores_and_health", "出门前照顾小家", "Before We Leave Home", "辨认家务，按宠物和植物的需要安排两件事", "bedroom",
  ["s9_water_the_plants", "s9_feed_the_pet", "s9_fold_the_clothes"], a => {
    const cards = [
      rep("s9_water_the_plants", "ico:🪴+💦:#FFF6EB:#FFD9A8", ["water the plants", "给植物浇水"]),
      rep("s9_feed_the_pet", "ico:🐕+🥣:#FFF6EB:#FFD9A8", ["feed the pet", "喂宠物"]),
      rep("s9_fold_the_clothes", "ico:👕+👐:#FFF6EB:#FFD9A8", ["fold the clothes", "叠衣服"]),
    ];
    a.pair("chores_and_health_picture",
      "家务分工卡",
      "audio_picture",
      ["Match each job to its chore card.", "听家务名称，找到相应的分工卡。"],
      ["Check the list before we leave.", "出门前检查一下清单。"],
      [
        [cards[0], "s9_water_the_plants"],
        [cards[1], "s9_feed_the_pet"],
        [cards[2], "s9_fold_the_clothes"]
      ]);
    a.follow("chores_and_health_follow",
      "先喂宠物，再照顾植物",
      ["First fill the pet’s food bowl. Then give the thirsty plants a drink.", "先给宠物的食盆装上食物，再给缺水的植物浇水。"],
      ["Who is hungry, and what needs water?", "谁饿了？什么需要水？"],
      ["The pet has food and the plants have water.", "宠物有吃的，植物也浇过水了。"],
      null,
      cards,
      ["s9_feed_the_pet", "s9_water_the_plants"],
      ["s9_feed_the_pet", "s9_water_the_plants"]);
  });

// Stage 10 · use the forecast and landmarks to decide what to do next.
episode(10, 1, 'rainy_day', '雨天出门带什么？', 'Rainy Day Gear', '看到窗上的雨，备好出门用品，再听清约定', 'sky',
  ['s10_rainy_morning', 's10_bring_umbrella', 's10_warm_sweater', 's10_dlg_raincoat'], a => {
    a.category('rain_gear', '把要带的雨天用品放好', 'collect', ['It’s raining. Pack an umbrella and the shoes by the door.', '下雨了。把雨伞和门边的鞋子收好。'],
      ['Listen for what keeps the rain off and what goes on your feet.', '听听哪样挡雨，哪样穿在脚上。'],
      ['Umbrella and shoes. We’re ready to step out.', '拿好雨伞和鞋子，可以出门啦。'],
      null, [rep('book'), rep('shoes'), rep('umbrella'), rep('kite')], ['umbrella', 'shoes'], [], { seen: ['w_shoes'] });
    a.role('rain_at_door', '边看天气边商量', 'text_audio', [
      ['Dad', 'rp_rain_window', ['Look out the window before we leave. What’s the weather like?', '出门前看看窗外。外面天气怎么样？'],
        ['Check what’s hitting the glass.', '看看落在玻璃上的是什么。'],
        [[false, 'It’s sunny this morning.', '今天早上有太阳。'], [true, 'It’s raining this morning.', '今天早上下雨。'], [false, 'It’s snowing this morning.', '今天早上下雪。']]],
      ['Dad', 'umbrella', ['It’s still coming down. We’re walking to the bus. What should we bring?', '雨还在下。我们要走到公交车站。应该带什么？'],
        ['We need something we can hold above our heads.', '我们需要一样能举到头顶上方的东西。'],
        [[false, 'Let’s bring a kite.', '我们带风筝吧。'], [false, 'Let’s bring a ball.', '我们带皮球吧。'], [true, 'Let’s bring an umbrella.', '我们带把伞吧。']]],
    ], ['We can share the umbrella all the way to the bus.', '我们可以共撑一把伞走到公交车站。'], ['s10_rainy_morning', 's10_bring_umbrella']);
  });

episode(10, 2, 'town_directions', '跟着地图在城里走', 'Around Town Directions', '在同一张地图上听清经过的地点，再帮朋友问路', 'park',
  ['s10_bus_stop', 's10_go_straight', 's10_turnleft', 's10_dlg_way'], a => {
    a.follow('town_school_library', '先到学校，再到图书馆', ['First, go to the school. Then go to the library.', '先去学校，再去图书馆。'],
      ['Listen for the stop before we get to the books.', '听清楚到有书的地方之前要先去哪一站。'], ['We made both stops and picked up our books.', '两个地方都去过啦，书也拿到手了。'],
      'board_town_map', [rep('library', 'book', ['library', '图书馆']), rep('school', 'classroom', ['school', '学校']),
        rep('park', 'tree', ['park', '公园'])], ['school', 'library'], [], { seen: ['s9_school', 's10_library'] });
    a.follow('town_books_park', '先还书，再去公园', ['Go to the library first. Then meet us at the park.', '先去图书馆，然后到公园来找我们。'],
      ['One stop has books. The other is outdoors. Listen to the order.', '一站有书，另一站在户外。听听先去哪里。'],
      ['Book returned. Now we can play.', '书还好了。现在可以去玩。'],
      'board_town_map', [rep('park', 'tree', ['park', '公园']), rep('school', 'classroom', ['school', '学校']),
        rep('library', 'book', ['library', '图书馆'])], ['library', 'park'], [], { seen: ['s10_library'] });
    a.role('town_corner', '告诉朋友怎么到图书馆', 'text_audio', [
      ['Visitor', 'board_town_map', ['We’re at the bottom of the map, facing the crossroads. How do I get to the corner first?', '我们在地图下方，面朝十字路口。我要怎么先走到街角？'],
        ['Stay on the street you’re facing.', '沿着你现在面对的这条街走。'],
        [[true, 'Go straight to the corner.', '一直走到街角。'], [false, 'Cross the street now.', '现在就过街。'], [false, 'Go back to the zoo.', '往回走去动物园。']]],
      ['Visitor', 'board_town_map', ['I’m at the corner. The book sign is on the left. Which way now?', '我到街角了。书本标志在左边。现在往哪边走？'],
        ['Think of the side with the book sign.', '想想书本标志在哪一边。'],
        [[false, 'Turn right here.', '在这里右转。'], [true, 'Turn left here.', '在这里左转。'], [false, 'Go straight past it.', '继续往前走，经过它。']]],
    ], ['The visitor finds the library.', '客人找到图书馆啦。'], ['s10_go_straight', 's10_turnleft']);
  });

episode(10, 3, 'park_forecast', '看天气选公园活动', 'The Park Forecast', '听出天气变化，并说清计划是否要改', 'sky',
  ['s10_windy', 's10_weather_sunny', 's10_dlg_park', 's10_ducks_park'], a => {
    a.pair('forecast_plans', '天气和活动配起来', 'question_reply', ['Match what Milo did to the weather he mentions.', '听听米洛说的天气，配上那时做的事。'],
      ['A different plan for each kind of weather.', '每种天气各有一个安排。'], [
        [null, 's10_windy', ['What did you do when the wind blew your scarf?', '风吹起围巾时，你做了什么？'], ['We flew a kite when it was windy.', '刮风时我们放了风筝。']],
        [null, 's10_rainy_morning', ['What did you do when the rain started?', '刚下雨时，你做了什么？'], ['We went inside when it rained.', '下雨时我们进屋了。']],
        [null, 's10_weather_sunny', ['What did you do when the sun came out?', '太阳出来时，你做了什么？'], ['We had our picnic in the sun.', '我们在阳光下野餐。']],
      ]);
    a.role('forecast_invite', '雨停后重新约公园', 'text_audio', [
      ['Rabbit', 'rp_rain_window', ['It’s raining now. Can we fly the kite outside yet?', '现在还在下雨。我们现在能出去放风筝吗？'],
        ['We agreed to wait until the rain stopped.', '我们说好要等雨停。'],
        [[false, 'Yes, let’s go in the rain.', '能，我们冒雨去吧。'], [true, 'Not yet. Let’s wait inside.', '还不能。我们先在屋里等。'], [false, 'No, the kite is at school.', '不能，风筝在学校。']]],
      ['Rabbit', 'rp_park_invite', ['The rain has stopped. Our kite is by the door. What can we do now?', '雨停了。风筝就在门边。现在我们可以做什么？'],
        ['Think about the plan we were waiting for.', '想想我们刚才在等着做什么。'],
        [[true, 'Let’s take the kite to the park.', '把风筝带到公园去吧。'], [false, 'Let’s wait for the rain to stop.', '我们等雨停吧。'], [false, 'Let’s leave the kite at school.', '把风筝留在学校吧。']]],
    ], ['Off to the park with the kite.', '带着风筝出发去公园！'], ['s10_dlg_park']);
  });

episode(10, 4, 'weather_and_why', '先聊天气，再说为什么', 'Zoo Weather and Why', '出门前两次看看天气，再用 Because… 说喜欢大象的原因', 'sky',
  ['sp_s10_rainy_and_cool', 'sp_s10_sunny_and_warm', 'sp_s10_why_elephants'], a => {
    a.role('zoo_weather_role', '同一天的两种天气', 'audio_first', [
      ['Daddy', 'rp_rain_window', ["Look out the window before breakfast. What's the weather like today?", '吃早饭前看看窗外。今天天气怎么样呀？'],
        ['You can see drops on the glass and feel chilly.', '你看见玻璃上有水珠，感觉有点凉。'],
        [[false, "It's sunny and warm.", '今天晴朗又暖和。'], [true, "It's rainy and cool.", '今天又下雨又有点凉。']]],
      ['Daddy', 'sun', ['The sky changed after lunch. What’s the weather like now?', '午饭后天空变了。现在天气怎么样呀？'],
        ['The drops have stopped and you can take off your jacket.', '雨点停了，你可以脱掉外套了。'],
        [[true, "It's sunny and warm.", '现在晴朗又暖和。'], [false, "It's rainy and cool.", '现在又下雨又有点凉。']]],
    ], ["Now we can go to the zoo!", '现在可以去动物园啦！'], ['sp_s10_rainy_and_cool', 'sp_s10_sunny_and_warm']);
    a.pair('zoo_because_pair', '说现象，说最爱，再说原因', 'question_reply',
      ['Match the weather question, the favorite question, and the why question.', '把问天气、问最喜欢的和问为什么的三种问题各配一句回答。'],
      ['Tell a friend why you like an animal.', '告诉朋友，你为什么喜欢某种动物。'], [
        [null, 'sp_s10_sunny_and_warm', ["What's the weather like now?", '现在天气怎么样呀？'], ["It's sunny and warm.", '现在晴朗又暖和。']],
        [null, 'sp_s7_favorite_panda', ["What's your favorite animal?", '你最喜欢的动物是什么呀？'], ['My favorite animal is the panda.', '我最喜欢的动物是大熊猫。']],
        [null, 'sp_s10_why_elephants', ['Why do you like elephants?', '你为什么喜欢大象呀？'], ['Because they have long noses!', '因为它们有长长的鼻子！']],
      ]);
  });

episode(10, 5, "seasons_months_places", "雨天的两站行程", "Errands on a Rainy Morning", "根据办事目的理解地点名称，按顺序规划行程", "park",
  ["s10_post_office", "s10_bakery", "s10_hotel"], a => {
    const cards = [
      rep("s10_post_office", "ico:🏤:#EEF7FF:#C2E2FF", ["post office", "邮局"]),
      rep("s10_bakery", "ico:🥖+🏪:#EEF7FF:#C2E2FF", ["bakery", "面包店"]),
      rep("s10_hotel", "ico:🏨:#EEF7FF:#C2E2FF", ["hotel", "酒店"]),
    ];
    a.pair("seasons_months_places_picture",
      "街上的招牌",
      "audio_picture",
      ["Listen to the place names and find their signs.", "听地点名称，找出街上的招牌。"],
      ["Three stops on our street map.", "街道地图上有三个地点。"],
      [
        [cards[0], "s10_post_office"],
        [cards[1], "s10_bakery"],
        [cards[2], "s10_hotel"]
      ]);
    a.follow("seasons_months_places_follow",
      "先寄信，再买面包",
      ["Mail this letter first. Then buy a loaf fresh from the oven.", "先寄出这封信，再去买一条刚出炉的面包。"],
      ["Think about what people do at each place.", "想想人们到每个地方做什么。"],
      ["Post office first, bakery second. Let’s head home!", "先到邮局，再到面包店。现在回家吧！"],
      null,
      cards,
      ["s10_post_office", "s10_bakery"],
      ["s10_post_office", "s10_bakery"]);
  });

// Stage 11 · the same action is recalled, underway, or planned. Comparative
// taste is explicitly reported by a character, never inferred from fruit art.
const readingTimeline = [
  rep('done', 'ct_read_done', ['read yesterday', '昨天读了']),
  rep('now', 'ct_read_now', ['reading now', '现在正在读']),
  rep('next', 'ct_read_next', ['will read tomorrow', '明天会读']),
];
episode(11, 1, 'yesterday_tomorrow', '昨天、今天和明天', 'Yesterday, Today, and Tomorrow', '用同一位读者的三张日记图区分已经发生、正在发生和计划发生', 'bedroom',
  ['s11_last_night', 's11_will_read', 's11_next_week', 's11_drew_rainbow'], a => {
    a.contrast('timeline_tomorrow', '读书计划是哪一张？', ['Mia has a photo from yesterday, a book open now, and a plan on her calendar. Which one shows she will read tomorrow?', '米娅有昨天的照片、现在打开的书和日历上的计划。哪一张是她明天要读书的安排？'],
      ['We’re looking for a plan, not something she has already started.', '找的是一项计划，不是已经开始的事。'],
      ['She will read again tomorrow.', '她明天还会读书。'], readingTimeline, 'next', ['s11_will_read']);
    a.contrast('timeline_yesterday', '找已经读完的那一张', ['Look at the reading diary. Which picture is about reading that already happened?', '看看读书日记。哪张图说的是已经读过的事？'],
      ['Look for a record, not a plan.', '找已经发生的记录，不是计划。'], ['She read yesterday. That’s a memory now.', '她昨天读过了。现在这是她的回忆。'],
      readingTimeline, 'done', [], { seen: ['s11_last_night'] });
    a.pair('timeline_replies', '三个时间问题', 'question_reply', ['Match each time question to what Mia says.', '给三个关于时间的问题配上米娅的回答。'],
      ['Past, present, and future all have a place in the diary.', '日记里有过去、现在和将来。'], [
        [null, 's11_drew_rainbow', ['What did you draw yesterday?', '你昨天画了什么？'], ['I drew a rainbow yesterday.', '我昨天画了一道彩虹。']],
        [null, 's9_ing_read', ['What are you doing now?', '你现在正在做什么？'], ['I’m reading a book now.', '我现在正在看书。']],
        [null, 's11_will_read', ['What will you do tomorrow?', '你明天要做什么？'], ['I’ll read another book tomorrow.', '我明天会再看一本书。']],
      ]);
  });

episode(11, 2, 'comparisons', '更大、更快、更甜', 'Bigger, Faster, Sweeter', '用共同的参照物比较大小，用比赛结果和尝过的反馈比较速度与味道', 'park',
  ['s11_cmp_bigger', 's11_cmp_faster', 's11_turtle_slower', 's11_strawberries_sweeter'], a => {
    a.contrast('compare_dogs', '哪只狗比另一只大？', ['Compare the two dogs by the fence. Which dog is bigger?', '对着篱笆比一比两只狗。哪一只更大？'],
      ['Use the fence as a guide to their size.', '可以用篱笆当尺子，比一比大小。'], ['That dog is bigger than the other one.', '这只狗比另一只大。'],
      [dogs.little, dogs.big], 'big_dog', [], { seen: ['s11_cmp_bigger'] });
    a.pair('compare_replies', '看清楚再比较', 'question_reply',
      ['Match the three stories to their comparisons.', '给三件小事配上对应的比较句。'],
      ['The results tell us what we can compare.', '有了结果，我们才能做比较。'], [
        [null, 's11_turtle_slower', ['Rabbit crossed the path first. Turtle came in last. How did Turtle move?', '小兔先穿过小路，乌龟最后到。乌龟走得怎么样？'],
          ['Turtle moved more slowly than Rabbit.', '乌龟比小兔走得慢。']],
        [null, 's11_cmp_faster', ['The bus took an hour. The plane took less time. Which was faster?', '公交车用了一小时。飞机用时更少。哪个更快？'],
          ['The plane was faster than the bus.', '飞机比公交车快。']],
        [null, 's11_strawberries_sweeter', ['Mia tried both snacks and said the berries had more sweetness. How did they taste?', '米娅两种点心都尝过了，说浆果的甜味更足。它们吃起来怎么样？'],
          ['The strawberries tasted sweeter.', '草莓吃起来更甜。']],
      ]);
    a.role('compare_race', '根据比赛结果说谁更快', 'text_audio', [
      ['Guide', 'ct_animal_fast', ['Two runners started together. Rabbit reached the line before Turtle. Who was faster this time?', '两位选手同时出发。小兔比乌龟先到终点。这次谁更快？'],
        ['Compare which runner reached the same line first.', '听听谁先到达同一条终点线。'],
        [[false, 'Turtle ran faster this time.', '这次乌龟跑得更快。'], [true, 'Rabbit ran faster this time.', '这次小兔跑得更快。'], [false, 'They ran at the same speed.', '它们跑得一样快。']]],
      ['Guide', 'ct_animal_slow', ['Turtle wants to finish the race, too. What can the crowd say while Turtle is still coming?', '乌龟也想跑完比赛。乌龟还在往前走，观众可以怎么鼓励它？'],
        ['Turtle has not reached the finish line yet.', '乌龟还没到终点。'],
        [[false, 'You were the first to finish!', '你第一个到终点！'], [false, 'The race hasn’t started!', '比赛还没开始！'], [true, 'Keep going! You’re almost there.', '加油！你就快到了。']]],
    ], ['Everyone cheers when Turtle crosses the line.', '乌龟到了终点，大家都为它欢呼。'], []);
  });

episode(11, 3, 'what_happened', '听一听事情的前因后果', 'What Happened, and Why?', '从两句话听出原因，继续对话说说下一步', 'family',
  ['s11_spilled_juice', 's11_missed_bus', 's11_wore_coat', 's11_dlg_why'], a => {
    a.pair('why_questions', '给三个为什么配上原因', 'question_reply', ['Listen to each “why” question and match its reason.', '听三个“为什么”的问题，给每个问题配上原因。'],
      ['Now we know what happened before each choice.', '现在我们知道每件事前面发生了什么。'], [
        [null, 's11_spilled_juice', ['Why did you wipe the table after lunch?', '午饭后你为什么擦桌子？'], ['Because I spilled my juice.', '因为我把果汁洒了。']],
        [null, 's11_missed_bus', ['Why did you walk to school today?', '你今天为什么走路去上学？'], ['Because I missed the bus.', '因为我没赶上公交车。']],
        [null, 's11_wore_coat', ['Why did you put on a coat before going out?', '你出门前为什么穿上了外套？'], ['Because it was cold outside.', '因为外面很冷。']],
      ]);
    a.role('why_juice', '果汁洒了：先解释，再补救', 'text_audio', [
      ['Dad', 'juice', ['I heard your cup tip over. Why is the table wet?', '我听见杯子倒了。桌子怎么湿了？'],
        ['Think of what came out of the cup.', '想想杯子里流出来的是什么。'],
        [[true, 'I spilled my juice.', '我把果汁洒了。'], [false, 'The window was open.', '窗户开着。'], [false, 'I watered the flowers.', '我给花浇了水。']]],
      ['Dad', 'table', ['Thanks for telling me. Here’s a cloth. What will you do next?', '谢谢你告诉我。给你块抹布。接下来你要做什么？'],
        ['The juice is still on the table.', '果汁还在桌子上。'],
        [[false, 'I’ll pour more on the table.', '我要再倒一点在桌上。'], [true, 'I’ll wipe the table.', '我会把桌子擦干净。'], [false, 'I’ll water the flowers.', '我要给花浇水。']]],
    ], ['The table is dry again.', '桌子又干啦。'], ['s11_spilled_juice']);
  });

episode(11, 4, "adventures_and_feelings", "从营地寄来的明信片", "Postcards from Camp", "从露营对话中区分过去的经历、未来的邀请和原因", "park",
  ["s11_last_weekend_we_went_camping", "s11_will_you_come_to_my_birthday_party", "s11_because_it_gets_dark_in_the_tent", "s11_why_did_you_bring_a_flashlight"], a => {
    a.pair("adventures_and_feelings_questions",
      "给三张明信片配话",
      "question_reply",
      ["Match each message to the postcard that answers it.", "听每条留言，选出能回应它的明信片。"],
      ["A memory, an invitation and a reason!", "一段回忆、一份邀请，还有一个理由！"],
      [
        [null, "s11_last_weekend_we_went_camping", ["Tell me about the tent trip you took on your last days off.", "上次放假，你们带着帐篷出游了。能讲讲那次活动吗？"], ["Last weekend, we went camping.", "上周末，我们去露营了。"]],
        [null, "s11_will_you_come_to_my_birthday_party", ["How can you invite a friend to celebrate the day you were born?", "你想请朋友一起来庆祝你出生的日子，可以怎么邀请？"], ["Will you come to my birthday party?", "你愿意来参加我的生日派对吗？"]],
        [null, "s11_because_it_gets_dark_in_the_tent", ["Why will we need a light inside our shelter after sunset?", "太阳落山以后，为什么我们待在露营的帐篷里会用到灯？"], ["Because it gets dark in the tent!", "因为帐篷里会变暗呀！"]]
      ]);
    a.role("adventures_and_feelings_role",
      "讲讲帐篷里的夜晚",
      "text_audio",
      [
        ["Friend", "ico:🏕️+📆:#FFF2F6:#FFD0DF", ["I saw a tent in your photo. What did you do last weekend?", "我看见照片里有帐篷。你们上周末做了什么？"], ["Tell me about the trip that already happened.", "说说已经结束的那次旅行。"], [[false, "Will you come to my birthday party?", "你愿意来参加我的生日派对吗？"], [true, "Last weekend, we went camping.", "上周末，我们去露营了。"], [false, "Why did you bring a flashlight?", "你为什么带了手电筒？"]]],
        ["Friend", "ico:⛺+🌑:#FFF2F6:#FFD0DF", ["That explains the tent! Why did you take a flashlight inside?", "原来如此！你为什么要把手电筒带进帐篷呢？"], ["Explain what it is like inside after sunset.", "说说太阳下山后帐篷里是什么样。"], [[true, "Because it gets dark in the tent!", "因为帐篷里会变暗呀！"], [false, "Why did you bring a flashlight?", "你为什么带了手电筒？"], [false, "Last weekend, we went camping.", "上周末，我们去露营了。"]]]
      ],
      ["Now I can picture your night at camp.", "现在我能想象你在营地过夜的样子了。"],
      ["s11_last_weekend_we_went_camping", "s11_because_it_gets_dark_in_the_tent"],
      { seen: ["s11_last_weekend_we_went_camping", "s11_because_it_gets_dark_in_the_tent"] });
  });

// Stage 12 · lists, spoken commitments and real handoffs make the final reply
// accountable to a situation, not the learner’s own taste or guess.
episode(12, 1, 'shop_picnic', '水果摊购物', 'Shopping for the Picnic', '看清购物清单上的颜色和数量，开口买水果、装篮', 'kitchen',
  ['s12_dlg_shop', 's12_dlg_cafe', 's12_story_picnic', 's12_work_together'], a => {
    a.role('market_order', '按购物单买水果', 'text_audio', [
      ['Seller', 'rp_market_list', ['Hello! What would you like from your shopping list?', '你好！你想买购物单上的什么东西？'],
        ['Check both the color and the number of apples.', '两件事都要看清：苹果的颜色和数量。'],
        [[false, 'Two red apples, please.', '请给我两个红苹果。'], [true, 'Three red apples, please.', '请给我三个红苹果。'],
          [false, 'Three green apples, please.', '请给我三个青苹果。']]],
      ['Seller', 'rp_market_pack', ['Here are your apples. You brought a basket for the picnic, right? Where should I put them?', '苹果给你。你带了装野餐食物的篮子，对吧？苹果放哪儿？'],
        ['Use the basket you will take to the park.', '用等会儿要带去公园的那个篮子。'],
        [[true, 'In my basket, please.', '请放进我的篮子。'], [false, 'In a paper bag, please.', '请放进纸袋。'], [false, 'Back on the shelf, please.', '请放回架子。']]],
    ], ['The apples are packed for our picnic.', '苹果装好啦，可以带去野餐了。'], ['s12_dlg_shop']);
    a.category('market_apple_colors', '挑红苹果和带橙皮的水果', 'collect',
      ['Find a red apple and a fruit with an orange peel. Pack both.', '找一个红苹果，再找一种有橙色果皮的水果。两样都装好。'],
      ['Check both what it is and what color it is.', '既要看是什么东西，也要看是什么颜色。'],
      ['A red apple and an orange. Our fruit is ready.', '一个红苹果，一个橙子。水果齐啦。'],
      'board_picnic_basket', [apples.red, apples.green, cars.red, rep('orange')], ['red_apple', 'orange']);
    a.follow('market_pack_order', '先放面包，再放水', ['Pack the bread first so it lies flat. Then put in the water.', '先把面包平放进去，再放水。'],
      ['The bread goes in before the drink.', '听听哪样要放在水前面。'], ['Our picnic basket is packed and ready to carry.', '野餐篮装好啦，可以提走啦。'],
      'board_picnic_basket', [rep('water'), rep('banana'), rep('bread'), rep('apple')], ['bread', 'water'], [], { seen: ['w_bread', 'w_water'] });
  });

episode(12, 2, 'library_cafe', '图书馆和小餐馆', 'Library and Café', '轮流练习借书、选饮料和向陌生人求助', 'family',
  ['s12_dlg_library', 's12_dlg_cafe', 's12_dlg_help', 's12_polite'], a => {
    a.role('library_borrow', '先借书，再问什么时候还', 'text_audio', [
      ['Librarian', 'book', ['You chose a book to read at home. What would you like to do with it?', '你挑了一本想在家看的书。你想怎么处理这本书？'],
        ['We’re at the library desk, not a store.', '我们在图书馆柜台，不是在商店。'],
        [[false, 'I’d like to sell this book.', '我想把这本书卖掉。'], [true, 'I’d like to borrow this book.', '我想借这本书。'],
          [false, 'I’d like to return this book.', '我想还这本书。']]],
      ['Librarian', 'day_fri', ['Of course. Bring it back next Friday. When will I see you again?', '当然可以。下周五带回来。我什么时候再见到你？'],
        ['Listen for the day this book is due.', '听清这本书哪一天到期。'],
        [[false, 'I’ll come back tomorrow.', '我明天回来。'], [false, 'I’ll come back next Monday.', '我下周一回来。'],
          [true, 'I’ll come back next Friday.', '我下周五回来。']]],
    ], ['The book can come home with us.', '这本书可以跟我们回家啦。'], ['s12_dlg_library']);
    a.pair('town_polite_replies', '图书馆、餐馆、街口怎么说？', 'question_reply',
      ['Match what each person asks to your reply.', '把每个人问的话和你的回答配起来。'], ['Three places to practice clear, polite replies.', '在三个地方都能练习清楚、有礼貌地回答。'],
      [
        [null, 's12_dlg_library', ['Would you like to take the book home or read it here?', '你想把书带回家，还是在这里读？'], ['I’d like to borrow it, please.', '请问我可以借回家吗？']],
        [null, 's12_dlg_cafe', ['What can I bring you to drink?', '要给你拿什么喝的吗？'], ['I’d like some water, please.', '请给我一些水。']],
        [null, 's12_dlg_help', ['What are you looking for? I know this street.', '你在找什么？我熟悉这条街。'], ['Can you help me find the bus stop?', '你能帮我找找公交车站吗？']],
      ]);
    a.role('cafe_order', '选饮料并说明不给吸管', 'text_audio', [
      ['Server', 'water', ['You filled in the café card with water. What can I get you to drink?', '你在餐单上勾了水。你想喝点什么？'],
        ['Check what you asked for on your card.', '想想你在餐单上选了什么。'],
        [[true, 'I’d like some water, please.', '请给我一些水。'], [false, 'I’d like some juice, please.', '请给我一些果汁。'],
          [false, 'I’d like some milk, please.', '请给我一些牛奶。']]],
      ['Server', 'water', ['Here’s your water. You wrote “no straw.” Is the cup enough?', '水来了。你写了“不用吸管”。只用杯子就行吗？'],
        ['You wanted to drink straight from the cup.', '你打算直接用杯子喝。'],
        [[false, 'Yes, I need two straws.', '是的，我要两根吸管。'], [true, 'Yes, just the cup, please.', '行，只要杯子，谢谢。'],
          [false, 'No, I’d like a new drink.', '不，我想换一种饮料。']]],
    ], ['Just a cup of water. We’re ready to read.', '一杯水就好。现在可以看书啦。'], ['s12_dlg_cafe']);
  });

episode(12, 3, 'earth_heroes', '小小地球帮手', 'Earth Heroes', '先照顾花园，再向伙伴说明已经完成和还要做的事情', 'park',
  ['s12_recycle', 's12_story_earth', 's12_water_plants', 's12_take_care'], a => {
    a.follow('earth_garden_route', '先浇花，再到小树旁', ['First, water the flowers. Then take the rest of the water to the tree.', '先给花浇水，再把剩下的水拿到小树旁。'],
      ['Listen for the first place that needs water.', '听听先给哪一处浇水。'], ['Flowers and tree both got water.', '花和小树都喝到水啦。'],
      null, [rep('tree'), rep('bird'), rep('flower'), rep('park_pond', 'duck', ['pond', '池塘'])], ['flower', 'tree'], [], { seen: ['w_flower', 'w_tree'] });
    a.role('earth_after_gardening', '一起照顾花园，再收好回收物', 'text_audio', [
      ['Teacher', 'flower', ['The flowers are watered, but the tree’s soil is still dry. What should we do next?', '花已经浇过了，但树旁的土还是干的。下一步做什么？'],
        ['Remember which plant hasn’t had water yet.', '想想哪种植物还没浇水。'],
        [[false, 'Water the flowers again.', '再给花浇一次水。'], [true, 'Water the tree.', '给树浇水。'], [false, 'Put all the water away.', '把水都收起来。']]],
      ['Teacher', 'tree', ['The tree has water now. The empty bottles are collected for recycling. Where do they go?', '小树浇好水了。空瓶已经收集起来准备回收。接下来放哪儿？'],
        ['The bottles are not needed for watering anymore.', '空瓶不需要再用来浇水了。'],
        [[true, 'Into the recycling bin.', '放进回收箱。'], [false, 'Under the small tree.', '放到小树底下。'], [false, 'On the flower bed.', '放在花坛上。']]],
    ], ['The plants have water and the garden is tidy.', '花和树浇好啦，花园也整整齐齐。'], ['s12_water_plants', 's12_recycle']);
  });

episode(12, 4, "world_science_dreams", "探索展上的小讲解员", "Young Guides at the Discovery Fair", "回答有关地球、古生物和海洋探索的问题，再用自己的话介绍展台", "playroom",
  ["s12_we_live_on_planet_earth", "s12_dinosaurs_lived_a_long_time_ago", "s12_i_want_to_explore_the_deep_ocean"], a => {
    a.pair("world_science_dreams_questions",
      "给科学展台配讲解词",
      "question_reply",
      ["Listen to the visitors. Match each question to a guide’s reply.", "听参观者提问，给每个问题配上讲解员的回答。"],
      ["Our visitors have a guide for each exhibit.", "参观者在每个展台都听到了讲解。"],
      [
        [null, "s12_we_live_on_planet_earth", ["Which planet in the solar system do we call home?", "在太阳系里，我们的家在哪颗行星上？"], ["We live on Planet Earth.", "我们生活在地球上。"]],
        [null, "s12_dinosaurs_lived_a_long_time_ago", ["When did the dinosaurs whose bones we see in museums live?", "博物馆里那些骨架的主人生活在什么时候？"], ["Dinosaurs lived a long time ago.", "恐龙生活在很久以前。"]],
        [null, "s12_i_want_to_explore_the_deep_ocean", ["If you had a submarine, what adventure would you like to try beneath the waves?", "如果你有一艘潜水艇，你最想去海面下做什么？"], ["I want to explore the deep ocean.", "我想探索深海。"]]
      ]);
    a.role("world_science_dreams_role",
      "从化石馆走向海洋馆",
      "text_audio",
      [
        ["Visitor", "ico:🦖+🦴:#FFF7EE:#FFD8AD", ["This fossil looks like a huge foot. When did the animal that made it live?", "这块化石看起来像一只巨大的脚。留下它的动物生活在什么时候？"], ["Think about time, not the size of the footprint.", "想想它生活的年代。"], [[false, "We live on Planet Earth.", "我们生活在地球上。"], [true, "Dinosaurs lived a long time ago.", "恐龙生活在很久以前。"], [false, "I want to explore the deep ocean.", "我想探索深海。"]]],
        ["Visitor", "ico:🤿+🌊:#FFF7EE:#FFD8AD", ["Our next exhibit is a submarine. Where would you like to explore in it?", "下一个展品是潜水艇。你想坐着它去哪里探索？"], ["Where could a submarine take a young explorer?", "潜水艇可以把小探险家带到哪里？"], [[true, "I want to explore the deep ocean.", "我想探索深海。"], [false, "Dinosaurs lived a long time ago.", "恐龙生活在很久以前。"], [false, "We live on Planet Earth.", "我们生活在地球上。"]]]
      ],
      ["From ancient footprints to the deep sea, there is so much to discover.", "从古老的脚印到深海，有好多东西等着我们去发现。"],
      ["s12_dinosaurs_lived_a_long_time_ago", "s12_i_want_to_explore_the_deep_ocean"],
      { seen: ["s12_dinosaurs_lived_a_long_time_ago", "s12_i_want_to_explore_the_deep_ocean"] });
  });

function freezeTree(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.values(value).forEach(freezeTree);
    Object.freeze(value);
  }
  return value;
}

export const TEXTBOOK_ACT_BY_ID = Object.freeze(Object.fromEntries(TEXTBOOK_ACTIVITIES.map(activity => [activity.id, activity])));
freezeTree(TEXTBOOK_LINES);
freezeTree(TEXTBOOK_EPISODES);
freezeTree(TEXTBOOK_ACTIVITIES);
