// Word Plaza is a view over lesson progress. Importing it never adds items to the lesson queue.
const themes = {
  meadow: ['#E9F6DE', '#92BF75'], forest: ['#E3F3E9', '#71AC92'], sea: ['#DFEFF8', '#79ACCC'],
  sun: ['#FFF3CF', '#D7AE56'], rose: ['#FAE5E4', '#D0938D'], sky: ['#E8EEFA', '#91A6D6'],
  lilac: ['#F1E9FA', '#AA92C5'], clay: ['#F8EBDD', '#BB9875'],
};

const normalize = text => (text || '').trim().toLowerCase().replace(/[‐‑–]/g, '-');
const lexicalWord = item => normalize(item.anchorWord || item.word);
const lexical = item => ['word', 'action', 'letter'].includes(item.kind) ||
  (item.kind === 'phrase' && item.category === 'prep' && item.word === 'in front of');

function category(id, title, enTitle, subtitle, iconArt, palette, words = '', source = '') {
  const vocabulary = new Set(words.split('|').filter(Boolean));
  const sourceCategories = new Set(source.split('|').filter(Boolean));
  const [themeBg, themeRing] = themes[palette];
  return Object.freeze({ id, title, enTitle, subtitle, iconArt, themeBg, themeRing,
    matchPredicate: item => Boolean(item && lexical(item) &&
      (item.plazaCategory === id || vocabulary.has(lexicalWord(item)) || sourceCategories.has(item.category))),
  });
}

export const PLAZA_CATEGORIES = Object.freeze([
  category('pets_farm', '萌宠与农场', 'Farm & Pets', '听听农场里谁在叫', 'cow', 'meadow',
    'dog|cat|duck|pig|cow|rabbit|sheep|horse|goat|chicken|rooster|mouse|hamster|kitten|puppy|donkey|hen'),
  category('wild_animals', '草原与森林动物', 'Wild Animals', '在树林和草原上认足迹', 'lion', 'sun',
    'bear|elephant|monkey|panda|tiger|giraffe|frog|turtle|lion|zebra|wolf|deer|koala|kangaroo|hippo|camel|crocodile|snake|squirrel|hedgehog|bat|fox'),
  category('ocean_animals', '海洋生物', 'Ocean Life', '潜进海里找朋友', 'fish', 'sea',
    'fish|whale|penguin|dolphin|shark|octopus|crab|lobster|starfish|seal|jellyfish|seahorse|shrimp'),
  category('birds', '飞鸟世界', 'Birds', '看看羽毛、翅膀和鸟嘴', 'bird', 'sky',
    'bird|owl|eagle|parrot|swan|peacock|flamingo|rooster|penguin|duck|hen|chicken'),
  category('insects', '昆虫小世界', 'Insects & Bugs', '在叶片下寻找小小生物', 'ico:🐞', 'meadow',
    'butterfly|bee|ant|spider|ladybug|caterpillar|snail|dragonfly|firefly|bug|web'),
  category('plants_flowers', '植物与花草', 'Plants & Nature', '从种子看见一座花园', 'tree', 'forest',
    'tree|flower|grass|leaf|mushroom|log'),
  category('fruits', '新鲜水果', 'Juicy Fruits', '装一篮不同颜色的果实', 'apple', 'rose',
    'apple|banana|orange|grape|pear|peach|lemon|berry|strawberry|watermelon|blueberry|mango|pineapple|coconut|kiwi|plum|papaya|avocado'),
  category('vegetables', '健康蔬菜', 'Vegetables', '去菜园采一份晚餐', 'ico:🥕', 'meadow',
    'carrot|tomato|potato|corn|broccoli|cucumber|pumpkin|onion|cabbage|eggplant|green peas|bell pepper|mushroom'),
  category('meals_snacks', '美味三餐与点心', 'Meals & Snacks', '为小熊布置餐桌', 'bread', 'clay',
    'bread|egg|rice|noodles|sandwich|pizza|burger|dumpling|cake|cookie|cheese|pancake|ice cream|honey|toast|hot dog|salad|french fries|waffle|cereal|oatmeal|bun|meat|roast chicken|beef|sausage|shrimp|chocolate|candy|jelly|popcorn|peanut|nut|jam|breakfast|lunch|dinner|snack time'),
  category('drinks', '好喝饮品', 'Drinks', '为野餐挑一杯饮品', 'milk', 'sea',
    'milk|water|juice|orange juice|apple juice|yogurt|tea|lemonade|hot chocolate|milkshake|soup'),
  category('countries', '世界国家与文化', 'Countries & World', '听线索，在世界地图上旅行', 'ico:◎', 'sky'),
  category('vehicles', '陆地与水上交通', 'Road & Water Vehicles', '从车站出发，到码头靠岸', 'train', 'sun',
    'car|bus|train|truck|fire truck|police car|ambulance|taxi|bike|scooter|boat|ship|subway|van'),
  category('air_space', '飞机与太空探索', 'Sky & Space', '从跑道一路飞向星空', 'plane', 'sky',
    'plane|helicopter|rocket|jet|astronaut|sun|moon|star', 'space'),
  category('dinosaurs_prehistoric', '恐龙与远古动物', 'Dinosaurs', '到化石馆认识远古邻居', 'ico:🦖', 'forest', 'dinosaur'),
  category('colors', '缤纷色彩', 'Colors', '给画板挑一抹颜色', 'rainbow_swatch', 'rose', '', 'color'),
  category('shapes', '几何形状', 'Shapes', '沿着轮廓数边和角', 'shape_triangle', 'lilac',
    'circle|square|triangle|rectangle|heart|oval'),
  category('numbers', '数字王国', 'Numbers', '从零数到一百', 'num_10', 'sun', '', 'number'),
  category('body', '身体部位', 'My Body', '从头到脚指一指', 'hands', 'rose', 'toothache|headache|fever', 'body'),
  category('family', '亲爱的家人', 'Family & Friends', '翻开家人和朋友的相册', 'mommy', 'clay', '', 'family'),
  category('clothes', '四季穿搭', 'Clothes & Accessories', '打开衣柜搭一套衣服', 'shirt', 'lilac', 'cap|wig', 'clothes'),
  category('toys', '玩具总动员', 'Toys & Games', '把喜欢的玩具摆进游戏角', 'ball', 'sun',
    'ball|doll|blocks|puzzle|robot|bear|teddy bear|kite|balloon|yo-yo|skateboard|swing|slide'),
  category('music_art', '乐器与艺术', 'Music & Art', '听乐器，在画纸上留个记号', 'ico:🎻', 'lilac',
    'piano|guitar|violin|drum|crayon|paintbrush|music|art class|sing|draw'),
  category('sports', '快乐运动', 'Sports', '带上球拍去运动场', 'ball', 'meadow',
    'soccer|basketball|tennis|badminton|baseball|skating|swim|run|jump|kick|catch|throw|net'),
  category('rooms_furniture', '房间与家具', 'Rooms & Furniture', '沿着小熊家的房间走一圈', 'table', 'clay',
    'kitchen|bedroom|bathroom|living room|yard|bed|chair|table|sofa|door|window|lamp|clock|fridge|mirror|fan|tub'),
  category('tableware_daily', '餐具与洗漱日用', 'Daily Objects', '看看洗手台和餐桌上有什么', 'umbrella', 'sea',
    'spoon|fork|chopsticks|bowl|plate|cup|mug|bottle|napkin|towel|soap|toothbrush|toothpaste|comb|pillow|blanket|basket|umbrella|key|pot|pan|lid|box|mop|zip|medicine|band-aid|pin|treasure'),
  category('school', '校园与文具', 'School & Supplies', '一起准备上学的书包', 'book', 'sky',
    'school|classroom|backpack|book|pencil|ruler|eraser|scissors|glue|paper|notebook|computer|globe|map|pen|math|music|science|playground|crayon|paintbrush|homework|art class'),
  category('jobs', '职业梦想', 'Jobs & Helpers', '认识身边忙碌的人', 'ico:🩺', 'rose', 'queen', 'job'),
  category('places', '城市与场所', 'Town & Places', '沿着街道找目的地', 'zoo', 'clay',
    'library|hospital|supermarket|zoo|museum|bakery|post office|fire station|train station|movie theater|restaurant|bookstore|bridge|crosswalk|traffic light|hotel|bank|airport|school|ticket'),
  category('weather_seasons', '天气与四季', 'Weather & Seasons', '看窗外，报一报天气', 'rain', 'sea',
    'rainbow|rain|wind|snow|cloud', 'weather'),
  category('nature_landforms', '山川与大自然', 'Earth & Landforms', '顺着小河走过山川', 'tree', 'forest',
    'forest|ocean|river|mountain|desert|island|volcano|waterfall|beach|rock|sand|cloud|sea|puddle'),
  category('calendar_time', '时间与星期', 'Time & Calendar', '把今天圈在日历上', 'day_mon', 'sun', '', 'time'),
  category('actions', '高频动作', 'Action Verbs', '听口令，用身体做动作', 'jump', 'meadow',
    'wake up|brush teeth|take a bath|turn left|turn right|recycle', 'action'),
  category('feelings', '心情与性格', 'Feelings & Character', '说说自己的感受', 'happy', 'rose',
    'happy|sad|angry|scared|shy|surprised|sleepy|excited|proud|brave|curious|polite|friendly|helpful|hungry|thirsty|tired|full|sick|silly|careful|creative'),
  category('opposites_adj', '反义与描述词', 'Adjectives & Opposites', '摸一摸、比一比，说出不同', 'big', 'lilac',
    'big|small|tall|short|fast|slow|hot|cold|warm|cool|clean|dirty|heavy|light|wet|dry|soft|hard|sweet|sour|loud|quiet|new|old|long|round|salty|yummy|healthy|favorite'),
  category('positions', '方位与空间', 'Positions', '帮小熊说出球在哪里', 'prep_under', 'sky', '', 'prep'),
  category('phonics_words', '自然拼读词卡', 'Phonics & A–Z Cards', '从字母画面听到短词的发音', 'ct_cvc_mat', 'lilac',
    'cat|dog|cup|bat|mat|hen|pen|fox|bug|map|pot|jam|rug', 'phonics|letter'),
]);

// Each line pairs a spoken observation with a child-sized guessing question.
const authored = {
  countries: [
    ['China', '中国', 'ico:CN:#FCE9DC:#D29462', 'The Great Wall winds over mountains in China.', '长城蜿蜒在中国的群山之间。', 'Where can you visit the Great Wall?', '你可以在哪个国家参观长城？'],
    ['America', '美国', 'ico:US:#E5EDF8:#8DA8CC', 'The Statue of Liberty stands in New York Harbor in America.', '自由女神像矗立在美国的纽约港。', 'Which country is New York City in?', '纽约市在哪个国家？'],
    ['Canada', '加拿大', 'ico:CA:#FAE9E7:#C88682', 'A red maple leaf sits in the middle of the flag of Canada.', '加拿大国旗正中有一片红色枫叶。', "Which country's flag has one red maple leaf?", '哪个国家的国旗上有一片红枫叶？'],
    ['Britain', '英国', 'ico:GB:#E8EBF7:#9297BE', 'In Britain, you can hear Big Ben ring in London.', '在英国，你可以在伦敦听到大本钟的钟声。', 'Which country is London in?', '伦敦在哪个国家？'],
    ['France', '法国', 'ico:FR:#E8EFFA:#91A9CF', 'The Eiffel Tower rises above Paris in France.', '埃菲尔铁塔高高地耸立在法国巴黎。', 'Where can you visit the Eiffel Tower?', '你可以在哪个国家参观埃菲尔铁塔？'],
    ['Japan', '日本', 'ico:JP:#FFECEF:#CD919C', 'Mount Fuji is a tall mountain in Japan.', '富士山是日本的一座高山。', 'Where would you go to see Mount Fuji?', '你会去哪个国家看富士山？'],
    ['Australia', '澳大利亚', 'ico:AU:#F8F0DC:#C6A56E', 'Wild kangaroos hop across the grass in Australia.', '在澳大利亚，野生袋鼠蹦跳着穿过草地。', 'Which country is home to Sydney and wild kangaroos?', '悉尼和野生袋鼠都在哪个国家？'],
    ['Germany', '德国', 'ico:DE:#FFF1CF:#C3A04D', 'Berlin is the capital of Germany.', '柏林是德国的首都。', 'Which country has a capital called Berlin?', '哪个国家的首都叫柏林？'],
    ['Italy', '意大利', 'ico:IT:#E1F4E8:#8CB899', 'On a map, Italy looks a little like a boot.', '在地图上，意大利的形状有点像一只靴子。', 'Which boot-shaped country is Rome in?', '罗马在哪个形状像靴子的国家？'],
    ['Brazil', '巴西', 'ico:BR:#E8F3D9:#95B876', 'A big part of the Amazon rainforest grows in Brazil.', '亚马孙雨林有很大一部分位于巴西。', 'Which country has the largest part of the Amazon rainforest?', '亚马孙雨林面积最大的部分在哪个国家？'],
    ['Egypt', '埃及', 'ico:EG:#FAF0D7:#C6AA75', 'The pyramids at Giza stand in Egypt.', '吉萨金字塔矗立在埃及。', 'Which country has the pyramids at Giza?', '吉萨金字塔在哪个国家？'],
    ['India', '印度', 'ico:IN:#F7EBDF:#C9976F', 'The white marble Taj Mahal is in India.', '白色大理石建成的泰姬陵位于印度。', 'Where can you visit the Taj Mahal?', '你可以在哪个国家参观泰姬陵？'],
  ],
  plants_flowers: [
    ['rose', '玫瑰', 'ico:🌹', 'A rose opens its soft petals.', '玫瑰舒展开柔软的花瓣。', 'Which flower often has prickles on its stem?', '哪种花的茎上常常有刺？'],
    ['sunflower', '向日葵', 'ico:🌻', 'A sunflower has a large head with seeds in the middle.', '向日葵有个大花盘，种子长在中间。', 'Which tall yellow flower grows sunflower seeds?', '哪种高高的黄色花朵会结出葵花籽？'],
    ['cactus', '仙人掌', 'ico:🌵', 'A cactus stores water in its thick stem.', '仙人掌用粗壮的茎储存水。', 'Which spiny plant can grow in a dry desert?', '哪种带刺的植物能生长在干旱的沙漠里？'],
    ['bamboo', '竹子', 'ico:🎋', 'Bamboo grows in tall, jointed stems.', '竹子的茎长得高高的，一节接一节。', 'Which tall grass do giant pandas eat?', '大熊猫爱吃哪种高高的禾本科植物？'],
    ['lotus', '荷花', 'ico:🪷', 'A lotus flower rises above the water.', '荷花挺立在水面之上。', 'Which pond flower grows from the mud on a long stem?', '哪种池塘里的花从泥中长出，有长长的花茎？'],
    ['pine tree', '松树', 'ico:🌲', 'A pine tree has needles instead of broad leaves.', '松树长着细细的针叶。', 'Which tree has needles and pine cones?', '哪种树有针叶，还结松果？'],
    ['seed', '种子', 'ico:🌱', 'A little seed can grow into a new plant.', '小小的种子能长成一株新植物。', 'What can you plant to grow a sunflower?', '种下什么能长出向日葵？'],
    ['root', '植物的根', 'ico:🌱+↓', 'A root takes up water from the soil.', '根从土壤里吸收水分。', 'Which part usually holds a plant in the soil?', '植物通常靠哪个部分扎在土里？'],
    ['acorn', '橡子', 'ico:🌰', 'An acorn is the nut of an oak tree.', '橡子是橡树结的果实。', 'Which nut wears a little cap?', '哪种坚果像戴着一顶小帽子？'],
  ],
  dinosaurs_prehistoric: [
    ['T-Rex', '霸王龙', 'ico:🦖', 'A T-Rex had powerful jaws and two tiny arms.', '霸王龙有强壮的颚和两只很小的前肢。', 'Which big meat eater had tiny two-fingered arms?', '哪种大型食肉恐龙有短短的双指前肢？'],
    ['triceratops', '三角龙', 'ico:🦕+Ⅲ', 'Triceratops had three horns on its head.', '三角龙的头上长着三只角。', 'Which dinosaur had three horns and a bony frill?', '哪种恐龙有三只角和一圈骨质颈盾？'],
    ['stegosaurus', '剑龙', 'ico:🦕+◆', 'Stegosaurus carried tall plates along its back.', '剑龙的背上排列着高高的骨板。', 'Which dinosaur had back plates and a spiky tail?', '哪种恐龙的背上有骨板、尾巴上有尖刺？'],
    ['brachiosaurus', '腕龙', 'ico:🦕+↑', 'Brachiosaurus stretched its long neck toward treetops.', '腕龙把长脖子伸向树梢。', 'Which long-necked giant had taller front legs?', '哪种长脖子的巨兽有更高的前腿？'],
    ['pterosaur', '翼龙', 'ico:🪽', 'A pterosaur was a flying reptile with broad wings.', '翼龙是一种有宽大翅膀的飞行爬行动物。', 'Which flying reptile lived alongside dinosaurs?', '哪种飞行爬行动物和恐龙生活在同一时代？'],
    ['fossil', '化石', 'ico:🐚+▨', 'A fossil can be a shell or a footprint preserved in rock.', '化石可以是保存在岩石里的贝壳，也可以是脚印。', 'What do we call a trace of ancient life preserved in rock?', '保存在岩石中的古代生命痕迹叫什么？'],
    ['mammoth', '猛犸象', 'ico:🦣', 'A woolly mammoth had a warm coat and long curved tusks.', '长毛猛犸象披着厚毛，还长着弯弯的长牙。', 'Which shaggy animal looked like a giant elephant?', '哪种毛茸茸的远古动物看起来像一头大象？'],
    ['amber', '琥珀', 'ico:🟠+🪰', 'An ancient insect can be trapped inside amber.', '琥珀里有时保存着远古的昆虫。', 'What golden material forms from ancient tree resin?', '古老的树脂会形成哪种金黄色的物质？'],
  ],
  music_art: [
    ['flute', '长笛', 'ico:🪈', 'Blow across a flute to make a clear note.', '对着长笛的吹孔吹气，就会发出清亮的声音。', 'Which silver wind instrument is often held sideways?', '哪种银色的管乐器通常横着拿？'],
    ['trumpet', '小号', 'ico:🎺', 'Press the valves of a trumpet as you blow.', '吹小号时，用手指按下活塞。', 'Which brass instrument has a flared bell and three valves?', '哪种铜管乐器有喇叭口和三个活塞？'],
    ['xylophone', '木琴', 'ico:🎵+▥', 'Tap the wooden bars of a xylophone with mallets.', '用琴槌轻敲木琴的木条。', 'Which instrument has wooden bars of different lengths?', '哪种乐器有长短不同的木条？'],
    ['camera', '照相机', 'ico:📷', 'A camera takes pictures through a lens.', '照相机通过镜头拍下照片。', 'What could you use to photograph a flower?', '你可以用什么给花拍照？'],
    ['harp', '竖琴', 'ico:🪉', 'Pluck the strings of a harp with your fingers.', '用手指拨动竖琴的琴弦。', 'Which instrument has strings stretched across a tall frame?', '哪种乐器的弦绷在高高的琴框上？'],
  ],
  sports: [
    ['skiing', '滑雪', 'ico:🎿', 'When you go skiing, two skis glide over the snow.', '滑雪时，两块滑雪板在雪地上滑行。', 'Which sport uses long skis on snow?', '哪项运动要在雪地上用长长的滑雪板？'],
    ['ping-pong', '乒乓球', 'ico:🏓', 'In ping-pong, a small ball bounces over a low net.', '打乒乓球时，小球越过矮矮的球网弹起来。', 'Which sport uses paddles at a table?', '哪项运动要在球台两边用小球拍打球？'],
    ['yoga', '瑜伽', 'ico:🧘', 'In yoga, you stretch and balance as you breathe.', '练瑜伽时，你会配合呼吸伸展身体、保持平衡。', 'Which exercise has a pose called tree pose?', '哪种运动有一个动作叫树式？'],
    ['cycling', '骑行', 'ico:🚴', 'For cycling, put on a helmet and pedal your bike.', '骑行时，戴好头盔，踩动自行车的脚踏板。', 'Which sport uses a bicycle?', '哪项运动要用自行车？'],
  ],
  shapes: [
    ['diamond', '菱形', 'ico:◇', 'A diamond shape has four sides of equal length.', '菱形有四条一样长的边。', 'Which shape looks like a pointy kite with four equal sides?', '哪种形状像尖尖的风筝，有四条等长的边？'],
    ['crescent', '月牙形', 'ico:☾', 'A crescent looks like a thin, curved moon.', '月牙形看起来像细细弯弯的月亮。', 'Which shape looks like a thin sliver of the moon?', '哪种形状像一弯细细的月亮？'],
    ['cube', '正方体', 'ico:🧊', 'A cube has six square faces.', '正方体有六个正方形的面。', 'Which solid looks like a die?', '哪种立体形状看起来像一颗骰子？'],
  ],
  colors: [
    ['teal', '蓝绿色', 'ico:●:#94D3CB:#27897F', 'Teal mixes blue and green.', '蓝绿色介于蓝与绿之间。', 'Which color mixes blue and green?', '哪种颜色介于蓝与绿之间？'],
  ],
  fruits: [
    ['cherry', '樱桃', 'ico:🍒', 'A cherry has a hard pit in its center.', '樱桃中间有一颗硬硬的果核。', 'Which little red fruit often comes in pairs on stems?', '哪种红色小水果常常两颗连在梗上？'],
  ],
  nature_landforms: [
    ['beach', '海滩', 'ico:🏖️', 'Waves roll onto the beach.', '海浪涌上海滩。', 'Where can you build a sandcastle beside the sea?', '你可以在海边的什么地方堆沙堡？'],
  ],
  toys: [
    ['teddy bear', '玩具熊', 'ico:🧸', 'My teddy bear is soft enough to cuddle.', '我的玩具熊软软的，可以抱在怀里。', 'Which soft toy looks like a bear?', '哪种毛绒玩具的样子像小熊？'],
  ],
  air_space: [
    ['Mars', '火星', 'ico:♂:#F9E8DA:#C88768', 'Mars looks red in the night sky.', '火星在夜空中看起来红红的。', 'Which planet is called the Red Planet?', '哪颗行星被称为红色星球？'],
    ['Saturn', '土星', 'ico:🪐', 'Saturn has bright rings made mostly of pieces of ice.', '土星明亮的光环主要由大小不同的冰块组成。', 'Which planet is famous for its wide, bright rings?', '哪颗行星以宽阔明亮的光环闻名？'],
  ],
  tableware_daily: [
    ['whisk', '打蛋器', 'ico:🥚+↻', 'A whisk has loops of wire to beat eggs.', '打蛋器有好几圈金属丝，用来搅打蛋液。', 'What tool with wire loops can you use to beat eggs?', '你能用哪种带金属丝圈的工具打鸡蛋？'],
    ['hammer', '锤子', 'ico:🔨', 'A grown-up uses a hammer to tap a nail into wood.', '大人用锤子把钉子敲进木头。', 'Which tool taps a nail into wood?', '哪种工具能把钉子敲进木头？'],
  ],
};

const stageByTopic = { countries: 8, dinosaurs_prehistoric: 9, plants_flowers: 5, sports: 6,
  music_art: 7, air_space: 10, tableware_daily: 5, shapes: 4, nature_landforms: 5 };

function wordCard(topic, [word, zh, art, introText, introZh, qaQuestion, qaZh], id) {
  const listen = '请找出“' + zh + '”的词卡。';
  return Object.freeze({
    id: id || 'pz_' + normalize(word).replace(/[^a-z0-9]+/g, '_'),
    word, zh, stage: stageByTopic[topic] ?? 3, kind: 'word', category: topic, plazaCategory: topic,
    art, concept: normalize(word), introText, askText: 'Find the card for ' + word + '.', qaQuestion, qaAnswer: word,
    zhPrompts: Object.freeze({ discover: introZh, listen, qa: qaZh, meaning: zh,
      cue: '用英语怎么说：“' + zh + '”？', say: '试着用英语说：“' + zh + '”' }),
  });
}

export const PLAZA_EXTRA_WORDS = Object.freeze(Object.entries(authored).flatMap(([topic, rows]) =>
  rows.map(row => wordCard(topic, row))));

const units = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const tens = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const zhDigits = '零一二三四五六七八九';
function numberWord(n) {
  if (n === 100) return 'one hundred';
  if (n < 20) return units[n];
  return tens[Math.floor(n / 10)] + (n % 10 ? '-' + units[n % 10] : '');
}
function numberZh(n) {
  if (n === 100) return '一百';
  if (n < 10) return zhDigits[n];
  return (n < 20 ? '' : zhDigits[Math.floor(n / 10)]) + '十' + (n % 10 ? zhDigits[n % 10] : '');
}
const numberCards = Array.from({ length: 101 }, (_, n) => {
  const word = numberWord(n), zh = numberZh(n);
  const hint = n === 0 ? 'What number means none?' : 'Which number comes after ' + numberWord(n - 1) + '?';
  const hintZh = n === 0 ? '什么数字表示一个也没有？' : numberZh(n - 1) + '后面是几？';
  return wordCard('numbers', [word, zh, 'ico:' + n, 'This number is ' + word + '.', '这个数是' + zh + '。', hint, hintZh], 'pz_num_' + n);
});

// Use this same list for the offline audio build. Curriculum number cards keep their existing clip IDs.
export function getPlazaAudioWords(curriculumItems = []) {
  const numbers = new Set(curriculumItems.filter(i => i.category === 'number' && lexical(i)).map(lexicalWord));
  return [...PLAZA_EXTRA_WORDS, ...numberCards.filter(i => !numbers.has(lexicalWord(i)))];
}

export function buildPlazaCategories(curriculumItems = [], progress = {}) {
  const lessonWords = curriculumItems.filter(lexical);
  const extras = getPlazaAudioWords(lessonWords);
  const groups = new Map();
  for (const item of [...lessonWords, ...extras]) {
    const word = lexicalWord(item);
    if (!groups.has(word)) groups.set(word, []);
    groups.get(word).push(item);
  }
  return PLAZA_CATEGORIES.map(category => {
    const cards = [];
    for (const group of groups.values()) {
      const matches = group.filter(category.matchPredicate);
      if (!matches.length) continue;
      // A phonics card uses its recorded letter prompt; a topical card uses its recorded word prompt.
      const preferred = category.id === 'phonics_words' ? matches.find(i => i.kind === 'letter') :
        matches.find(i => i.kind !== 'letter');
      const item = preferred || matches[0];
      const sourceIds = group.map(i => i.id);
      const mastered = sourceIds.some(id => progress?.[id]?.level >= 4);
      const learned = sourceIds.some(id => progress?.[id]?.seen > 0);
      const status = mastered ? 'mastered' : learned ? 'learned' : 'unseen';
      const word = item.anchorWord || item.word;
      const zh = item.kind === 'letter' ? item.zh.replace(/^字母\s+[A-Z]\s*·\s*/, '') : item.zh;
      cards.push({ ...item, word, zh, item, sourceIds, status, mastery: status });
    }
    if (category.id === 'numbers') {
      const order = new Map(numberCards.map((i, index) => [i.word, index]));
      cards.sort((a, b) => order.get(a.word) - order.get(b.word));
    }
    return { ...category, cards };
  });
}
