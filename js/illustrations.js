// Milo Sprout · 内置儿童绘本风矢量插画库 (100% 本地 SVG，0 毫秒加载，任意放大高清)
// 核心词插画、教材对照图与情景图，以及小熊 Milo 吉祥物和互动场景背景

let gradSeq = 0;

function wrap(inner, bg = '#FFF9EE', ring = '#FFE7BE') {
  const gid = 'g_soft_' + (++gradSeq);
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="art-svg" aria-hidden="true">
    <defs>
      <radialGradient id="${gid}" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.7"/>
        <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect x="8" y="8" width="184" height="184" rx="42" fill="${bg}" stroke="${ring}" stroke-width="5"/>
    <circle cx="70" cy="58" r="56" fill="url(#${gid})"/>
    ${inner}
  </svg>`;
}

// 吉祥物小熊 Milo（多种情绪，支持动画）
export function renderMilo(mood = 'happy', extraClass = '') {
  const eyes =
    mood === 'celebrate' || mood === 'highfive'
      ? `<path d="M72 95 Q80 84 88 95" fill="none" stroke="#4A2E1B" stroke-width="5.5" stroke-linecap="round"/>
         <path d="M112 95 Q120 84 128 95" fill="none" stroke="#4A2E1B" stroke-width="5.5" stroke-linecap="round"/>`
      : mood === 'sleep'
      ? `<path d="M72 96 Q80 103 88 96" fill="none" stroke="#4A2E1B" stroke-width="5" stroke-linecap="round"/>
         <path d="M112 96 Q120 103 128 96" fill="none" stroke="#4A2E1B" stroke-width="5" stroke-linecap="round"/>`
      : `<circle cx="80" cy="94" r="7.5" fill="#4A2E1B"/>
         <circle cx="82.5" cy="91.5" r="2.6" fill="#FFF"/>
         <circle cx="120" cy="94" r="7.5" fill="#4A2E1B"/>
         <circle cx="122.5" cy="91.5" r="2.6" fill="#FFF"/>`;

  const mouth =
    mood === 'celebrate' || mood === 'highfive'
      ? `<path d="M88 117 Q100 133 112 117 Z" fill="#FF7B7B" stroke="#4A2E1B" stroke-width="4" stroke-linejoin="round"/>`
      : mood === 'think'
      ? `<circle cx="104" cy="121" r="5.5" fill="#FF8A80" stroke="#4A2E1B" stroke-width="3.5"/>`
      : mood === 'listen'
      ? `<path d="M90 119 Q100 127 110 119" fill="none" stroke="#4A2E1B" stroke-width="4.5" stroke-linecap="round"/>`
      : `<path d="M88 117 Q100 128 112 117" fill="none" stroke="#4A2E1B" stroke-width="4.8" stroke-linecap="round"/>`;

  const paws =
    mood === 'celebrate'
      ? `<ellipse cx="42" cy="126" rx="18" ry="15" transform="rotate(-35 42 126)" fill="#C68446" stroke="#8C5423" stroke-width="4"/>
         <ellipse cx="158" cy="126" rx="18" ry="15" transform="rotate(35 158 126)" fill="#C68446" stroke="#8C5423" stroke-width="4"/>
         <text x="22" y="72" font-size="24">✨</text><text x="158" y="68" font-size="24">🌟</text>`
      : mood === 'highfive'
      ? `<ellipse cx="48" cy="154" rx="17" ry="14" fill="#C68446" stroke="#8C5423" stroke-width="4"/>
         <g class="milo-highfive-paw">
           <circle cx="158" cy="108" r="23" fill="#D59556" stroke="#8C5423" stroke-width="4"/>
           <circle cx="158" cy="111" r="10" fill="#FFE0B5"/>
           <circle cx="147" cy="96" r="4.5" fill="#FFE0B5"/>
           <circle cx="158" cy="93" r="4.5" fill="#FFE0B5"/>
           <circle cx="169" cy="96" r="4.5" fill="#FFE0B5"/>
         </g>`
      : mood === 'listen'
      ? `<ellipse cx="48" cy="156" rx="17" ry="13" fill="#C68446" stroke="#8C5423" stroke-width="4"/>
         <ellipse cx="152" cy="144" rx="17" ry="13" transform="rotate(-25 152 144)" fill="#C68446" stroke="#8C5423" stroke-width="4"/>
         <path d="M164 84 Q176 96 164 108" fill="none" stroke="#58C496" stroke-width="5" stroke-linecap="round"/>
         <path d="M174 76 Q190 96 174 116" fill="none" stroke="#58C496" stroke-width="5" stroke-linecap="round" opacity="0.65"/>`
      : `<ellipse cx="52" cy="158" rx="18" ry="13" fill="#C68446" stroke="#8C5423" stroke-width="4"/>
         <ellipse cx="148" cy="158" rx="18" ry="13" fill="#C68446" stroke="#8C5423" stroke-width="4"/>`;

  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="milo-svg ${extraClass}" aria-label="Milo the Bear">
    <!-- Ears -->
    <circle cx="52" cy="54" r="24" fill="#C68446" stroke="#8C5423" stroke-width="4.5"/>
    <circle cx="52" cy="54" r="13" fill="#FFD9A8"/>
    <circle cx="148" cy="54" r="24" fill="#C68446" stroke="#8C5423" stroke-width="4.5"/>
    <circle cx="148" cy="54" r="13" fill="#FFD9A8"/>
    <!-- Body / Overalls -->
    <ellipse cx="100" cy="166" rx="48" ry="34" fill="#C68446" stroke="#8C5423" stroke-width="4.5"/>
    <path d="M62 154 Q100 144 138 154 L132 192 Q100 198 68 192 Z" fill="#52C49A" stroke="#2D8B6A" stroke-width="4"/>
    <circle cx="100" cy="170" r="8" fill="#FFE066"/>
    <!-- Head -->
    <ellipse cx="100" cy="100" rx="58" ry="52" fill="#D59556" stroke="#8C5423" stroke-width="4.5"/>
    <!-- Sprout leaf on top of Milo's head -->
    <path d="M100 48 Q98 30 112 22 Q118 38 100 48 Z" fill="#58C496" stroke="#2D8B6A" stroke-width="3.5"/>
    <path d="M100 48 Q94 34 80 30 Q82 44 100 48 Z" fill="#82DF9B" stroke="#2D8B6A" stroke-width="3.5"/>
    <!-- Snout -->
    <ellipse cx="100" cy="113" rx="25" ry="19" fill="#FFF0D4"/>
    <ellipse cx="100" cy="105" rx="10" ry="7.5" fill="#4A2E1B"/>
    <ellipse cx="97" cy="103" rx="3" ry="2" fill="#8E674C"/>
    <!-- Rosy Cheeks -->
    <ellipse cx="64" cy="110" rx="10" ry="6.5" fill="#FF9AA2" opacity="0.65"/>
    <ellipse cx="136" cy="110" rx="10" ry="6.5" fill="#FF9AA2" opacity="0.65"/>
    ${eyes}
    ${mouth}
    ${paws}
  </svg>`;
}

function paintSwatch(fill, stroke, metallic = false) {
  const shine = metallic ? `<path d="M130 68 l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z M65 119 l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#FFF9E9"/>` : '';
  return wrap(`
    <path d="M66 51 C80 44 89 66 103 63 C117 60 128 43 139 54 C151 65 134 76 144 87 C153 98 174 95 171 111 C168 127 147 115 138 128 C128 142 142 157 125 162 C111 167 105 145 91 146 C77 147 62 165 51 152 C41 139 58 128 51 115 C44 103 26 104 31 90 C36 76 54 88 61 74 C66 64 54 57 66 51 Z"
      fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="45" cy="57" r="6" fill="${fill}"/>
    <circle cx="158" cy="142" r="7" fill="${fill}"/>
    <path d="M74 101 Q83 83 105 83" fill="none" stroke="#FFF" stroke-opacity=".72" stroke-width="6" stroke-linecap="round"/>
    ${shine}
  `, '#FFF9EE', '#EFDFC5');
}

const openHand = `
  <path d="M15 94 Q12 90 12 82 L5 58 Q3 51 8 49 Q13 47 17 53 L23 62 L20 27 Q20 21 25 21 Q30 21 31 27 L34 45 L34 16 Q34 10 39 10 Q44 10 44 16 L46 43 L49 21 Q50 16 55 17 Q59 18 59 23 L57 47 L62 34 Q64 29 69 31 Q73 33 71 38 L66 66 Q64 83 54 93 Z" fill="#FFE0BD" stroke="#A6673E" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M24 64 Q39 58 46 72" fill="none" stroke="#CE9165" stroke-width="3" stroke-linecap="round"/>
`;

function childFace(cx, cy, r) {
  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#F2C394" stroke="#99603F" stroke-width="4"/>
    <path d="M${cx - r} ${cy - 2} Q${cx - r} ${cy - r - 10} ${cx + 8} ${cy - r + 1} Q${cx + r} ${cy - r + 2} ${cx + r} ${cy - 2} Q${cx + 8} ${cy - 16} ${cx - r} ${cy - 2} Z" fill="#624036"/>
    <circle cx="${cx - 9}" cy="${cy + 1}" r="3" fill="#402C31"/><circle cx="${cx + 9}" cy="${cy + 1}" r="3" fill="#402C31"/>
    <path d="M${cx - 6} ${cy + 10} q6 5 12 0" fill="none" stroke="#9D4F55" stroke-width="3" stroke-linecap="round"/>
  `;
}

function openBook(cx, cy) {
  return `<g transform="translate(${cx} ${cy})">
    <path d="M-44 -17 Q-22 -30 0 -12 Q22 -30 44 -17 V21 Q22 14 0 29 Q-22 14 -44 21 Z" fill="#F8E8AB" stroke="#42638F" stroke-width="4" stroke-linejoin="round"/>
    <path d="M0 -12 V29 M-34 -8 Q-20 -13 -10 -4 M-34 2 Q-20 -3 -10 6 M10 -4 Q22 -13 34 -8 M10 6 Q22 -3 34 2" fill="none" stroke="#A48B60" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

const ear = `
  <path d="M74 56 C48 50 32 70 35 99 C38 124 54 130 58 143 C62 157 80 153 85 140 C89 130 77 118 78 106 C79 94 93 86 91 73 C89 64 83 58 74 56 Z" fill="#FFE0BD" stroke="#BB7847" stroke-width="4.5"/>
  <path d="M71 75 C52 70 47 85 52 102 Q56 115 65 116 M67 98 Q73 91 76 94" fill="none" stroke="#D18F63" stroke-width="4" stroke-linecap="round"/>
`;

const shoe = `
  <path d="M3 43 L3 10 Q18 6 29 25 L56 26 Q75 28 79 42 L79 51 L3 51 Z" fill="#4DABF7" stroke="#1C68AF" stroke-width="4" stroke-linejoin="round"/>
  <rect x="2" y="46" width="79" height="10" rx="5" fill="#FFF" stroke="#1C68AF" stroke-width="3.5"/>
  <path d="M32 27 L39 21 M43 29 L50 23" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>
`;

const sock = `
  <path d="M4 5 L38 5 L38 57 L60 74 Q71 83 58 96 Q43 106 26 92 L4 73 Z" fill="#FF8787" stroke="#B83E4D" stroke-width="4" stroke-linejoin="round"/>
  <path d="M4 5 H38 V19 H4 Z M49 67 L60 74 Q71 83 58 96 Q51 101 42 100 Q38 83 49 67 Z" fill="#FFD43B" stroke="#B83E4D" stroke-width="3"/>
`;

const openBoxBack = `
  <path d="M42 96 L67 69 L133 69 L158 96 L148 151 L52 151 Z" fill="#A56535" stroke="#804C29" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M42 96 L67 69 L49 56 L23 80 Z M158 96 L133 69 L151 56 L177 80 Z" fill="#EAB77F" stroke="#804C29" stroke-width="4.5" stroke-linejoin="round"/>
`;
const openBoxFront = `
  <path d="M42 96 L100 111 L158 96 L150 149 L100 166 L50 149 Z" fill="#D99C62" stroke="#804C29" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M100 111 V164" stroke="#A56535" stroke-width="4"/>
  <path d="M42 96 L100 111 L91 132 L32 117 Z M100 111 L158 96 L168 117 L109 132 Z" fill="#F2C895" stroke="#804C29" stroke-width="4" stroke-linejoin="round"/>
`;

const dogDrawing = `
    <ellipse cx="52" cy="98" rx="18" ry="34" transform="rotate(15 52 98)" fill="#A66B3B" stroke="#6E411D" stroke-width="4.5"/>
    <ellipse cx="148" cy="98" rx="18" ry="34" transform="rotate(-15 148 98)" fill="#A66B3B" stroke="#6E411D" stroke-width="4.5"/>
    <ellipse cx="100" cy="108" rx="52" ry="48" fill="#E6AE73" stroke="#8C5423" stroke-width="4.5"/>
    <ellipse cx="100" cy="124" rx="28" ry="22" fill="#FFF3DC"/>
    <ellipse cx="100" cy="114" rx="11" ry="8" fill="#4A2E1B"/>
    <path d="M90 128 Q100 138 110 128" fill="none" stroke="#4A2E1B" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M95 133 Q100 146 105 133 Z" fill="#FF7B89" stroke="#C94555" stroke-width="3"/>
    <circle cx="80" cy="96" r="7" fill="#4A2E1B"/><circle cx="82" cy="94" r="2.5" fill="#FFF"/>
    <circle cx="120" cy="96" r="7" fill="#4A2E1B"/><circle cx="122" cy="94" r="2.5" fill="#FFF"/>
`;

const catDrawing = `
    <polygon points="50,86 58,42 90,68" fill="#FFB86C" stroke="#B86B22" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="150,86 142,42 110,68" fill="#FFB86C" stroke="#B86B22" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="58,78 63,54 80,68" fill="#FFADC6"/>
    <polygon points="142,78 137,54 120,68" fill="#FFADC6"/>
    <ellipse cx="100" cy="112" rx="54" ry="46" fill="#FFC582" stroke="#B86B22" stroke-width="4.5"/>
    <circle cx="80" cy="106" r="6.5" fill="#4A2E1B"/><circle cx="120" cy="106" r="6.5" fill="#4A2E1B"/>
    <polygon points="94,118 106,118 100,125" fill="#FF7B89"/>
    <path d="M90 128 Q95 134 100 128 Q105 134 110 128" fill="none" stroke="#4A2E1B" stroke-width="4" stroke-linecap="round"/>
    <line x1="42" y1="112" x2="66" y2="115" stroke="#8C5423" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="42" y1="124" x2="66" y2="122" stroke="#8C5423" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="158" y1="112" x2="134" y2="115" stroke="#8C5423" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="158" y1="124" x2="134" y2="122" stroke="#8C5423" stroke-width="3.5" stroke-linecap="round"/>
`;

// Core vocabulary and activity illustrations.
function blockTower(height) {
  const colors = ['#7DD9B2', '#72B9FF', '#FFAE70', '#BAA4FA'];
  return wrap(`
    <path d="M37 158 H163" stroke="#BCACDE" stroke-width="4" stroke-linecap="round"/>
    ${[0, 1, 2, 3].slice(0, height).map((i) =>
      `<rect x="${72 + (i % 2) * 5}" y="${130 - i * 27}" width="51" height="27" rx="6" fill="${colors[i]}" stroke="#554075" stroke-width="3"/>`).join('')}
  `, '#F5F0FF', '#D9C7FF');
}

function diceTurn(toRight) {
  return wrap(`
    <circle cx="54" cy="106" r="31" fill="#FFC48B" stroke="#A95837" stroke-width="3"/>
    <circle cx="146" cy="106" r="31" fill="#B4E4FF" stroke="#417DA6" stroke-width="3"/>
    <path d="M59 60 Q100 23 141 60 ${toRight ? 'M129 58 L141 60 L140 48' : 'M60 48 L59 60 L71 58'}"
      fill="none" stroke="#6246AA" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="54" y="115" text-anchor="middle" font-size="29">🙂</text>
    <text x="146" y="115" text-anchor="middle" font-size="29">🙂</text>
    <text x="${toRight ? 146 : 54}" y="161" text-anchor="middle" font-size="34">🎲</text>
  `, '#F5F0FF', '#D9C7FF');
}

function distanceArt(near) {
  return wrap(`
    <rect x="114" y="78" width="47" height="61" rx="8" fill="#F6CA83" stroke="#925B38" stroke-width="4"/>
    <circle cx="${near ? 93 : 48}" cy="120" r="15" fill="#F989AD" stroke="#A63C68" stroke-width="4"/>
    <path d="M${near ? 93 : 48} 152 H136" stroke="#6747B8" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 7"/>
  `, '#F3F0FF', '#D5C7FF');
}

// Textbook art is composed from fragments, not nested cards. Each family
// shares the same frame and props unless a prop must move with the action.
const panelPaper = ['#FAF6F0', '#E6DDD0'];
const panelGarden = ['#F3F7ED', '#DCE6D1'];
const panelHome = ['#FBF3EE', '#EEDBD0'];

function artAt(x, y, scale, inner) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">${inner}</g>`;
}

function drawApple(peel) {
  return `
    <path d="M0 -43 Q-2 -60 7 -67" fill="none" stroke="#744932" stroke-width="5" stroke-linecap="round"/>
    <path d="M3 -53 Q14 -71 33 -63 Q26 -47 3 -53Z" fill="#7EB56A" stroke="#47794B" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M0 -45 C-33 -59 -52 -35 -47 -8 C-42 20 -23 36 -7 33 Q0 30 7 33 C25 38 44 17 48 -8 C54 -37 32 -58 0 -45Z" fill="${peel}" stroke="#4E331F" stroke-opacity=".28" stroke-width="3.5"/>
    <path d="M-34 -20 Q-30 -36 -15 -37" fill="none" stroke="#FFF" stroke-opacity=".57" stroke-width="5" stroke-linecap="round"/>
    <path d="M37 -4 Q31 17 18 24" fill="none" stroke="#4E331F" stroke-opacity=".13" stroke-width="4" stroke-linecap="round"/>
  `;
}

const tabletop = `
  <rect x="19" y="133" width="162" height="41" rx="13" fill="#EED9BE"/>
  <path d="M20 149 H180 M37 161 H74 M133 160 H160" fill="none" stroke="#DBBD9B" stroke-width="2" stroke-linecap="round"/>
`;

function appleContrast(peel) {
  return wrap(`${tabletop}
    <ellipse cx="100" cy="147" rx="47" ry="7" fill="#805C3F" opacity=".17"/>
    ${artAt(100, 110, 1.08, drawApple(peel))}
  `, ...panelPaper);
}

const gardenGround = `
  <path d="M23 148 Q45 141 67 147 Q102 154 133 146 Q157 141 177 147 V162 Q177 178 161 178 H39 Q23 178 23 162Z" fill="#D6E8BD"/>
  <path d="M26 161 Q66 155 102 161 T174 161 M34 151 l-3 -5 m4 5 l3 -7 M163 160 l-3 -5 m4 5 l4 -7"
    fill="none" stroke="#8AAB67" stroke-width="2.4" stroke-linecap="round"/>
`;

const seatedPuppy = `
  <path d="M-28 -21 Q-50 -19 -46 -40 Q-44 -47 -39 -37 Q-35 -32 -28 -38" fill="#BA794F" stroke="#784D3D" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M-20 -56 Q12 -68 24 -34 Q33 -17 23 -4 Q16 2 -12 -3 Q-39 -2 -36 -20 Q-35 -36 -20 -56Z" fill="#DDA372" stroke="#784D3D" stroke-width="3.5"/>
  <path d="M-28 -8 Q-30 -26 -12 -32 Q0 -33 5 -19 M15 -32 Q17 -20 16 -14 Q31 -17 30 -5 Q29 0 15 0 H10 Q5 -1 5 -8" fill="#F3C697" stroke="#784D3D" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M-16 -57 Q3 -46 23 -52 L24 -42 Q4 -37 -17 -47Z" fill="#599C91" stroke="#406F65" stroke-width="3.1"/>
  <circle cx="19" cy="-42" r="5" fill="#F9D568" stroke="#8D6943" stroke-width="2"/>
  <path d="M-15 -79 Q-5 -104 20 -98 Q40 -95 40 -71 Q55 -64 41 -52 Q25 -41 5 -51 Q-15 -51 -15 -79Z" fill="#E7AC79" stroke="#784D3D" stroke-width="3.5"/>
  <path d="M-8 -94 Q-26 -97 -29 -69 Q-32 -54 -19 -51 Q-6 -48 -5 -64 Q3 -81 -8 -94Z" fill="#AF704F" stroke="#784D3D" stroke-width="3.2"/>
  <path d="M23 -67 Q32 -75 42 -71 Q55 -65 41 -54 Q30 -47 20 -55 Q14 -61 23 -67Z" fill="#FFF2DC"/>
  <ellipse cx="43" cy="-67" rx="6" ry="4.3" fill="#513631"/>
  <path d="M42 -58 Q37 -53 31 -57" fill="none" stroke="#784D3D" stroke-width="2.5" stroke-linecap="round"/>
  <ellipse cx="24" cy="-78" rx="3.4" ry="4.5" fill="#513631"/>
  <circle cx="25" cy="-80" r="1.25" fill="#FFF"/>
`;

function dogContrast(scale) {
  return wrap(`${gardenGround}
    <path d="M147 158 V101 Q154 89 161 101 V158Z" fill="#D8AC7D" stroke="#98684C" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M153 108 V126 M155 137 V150" stroke="#A47558" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="91" cy="161" rx="${44 * scale}" ry="5" fill="#597B4A" opacity=".20"/>
    ${artAt(93, 159, scale, seatedPuppy)}
  `, ...panelGarden);
}

const pondDuck = `
  <path d="M-19 -3 Q-20 -19 -10 -23 Q2 -28 6 -14 Q8 -8 6 -3 Q15 1 24 -8 Q27 10 14 15 Q-10 22 -21 10 Q-25 5 -19 -3Z" fill="#FFD35B" stroke="#A46A29" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M-18 -14 Q-27 -17 -29 -11 Q-27 -6 -18 -7Z" fill="#F59350" stroke="#A46A29" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M-3 5 Q6 2 15 6 Q7 15 -3 9" fill="#F7AD42" stroke="#C3832D" stroke-width="1.8" stroke-linecap="round"/>
  <circle cx="-10" cy="-14" r="2.4" fill="#4B3A33"/>
`;

function ducksContrast(positions) {
  return wrap(`
    <path d="M21 112 Q25 83 63 77 Q85 72 109 79 Q129 73 153 85 Q179 98 179 126 Q177 157 136 166 Q100 177 59 165 Q22 154 21 123Z"
      fill="#A9DFE5" stroke="#79BAC9" stroke-width="3"/>
    <path d="M30 143 Q50 150 66 147 M84 155 Q105 159 122 153 M145 139 q14 1 22 -6 M37 97 Q63 83 110 88"
      fill="none" stroke="#E4F6F5" stroke-width="3" stroke-linecap="round"/>
    ${positions.map((x) => artAt(x, 118, .88, pondDuck)).join('')}
  `, '#F8F8EE', '#E2E7D7');
}

// Separate scene primitive: no nested SVG and no emoji from the legacy mascot.
function storyMiloHead(mood = 'happy') {
  const eyes = {
    happy: 'M-24 -3 Q-17 -12 -10 -3 M10 -3 Q17 -12 24 -3',
    sad: 'M-23 -1 Q-17 4 -11 -1 M11 -1 Q17 4 23 -1',
    sleepy: 'M-24 -1 Q-17 2 -10 -1 M10 -1 Q17 2 24 -1',
    delight: 'M-23 -3 Q-17 -11 -11 -3 M11 -3 Q17 -11 23 -3',
    tired: 'M-24 0 Q-17 3 -10 0 M10 0 Q17 3 24 0',
  }[mood];
  const mouth = {
    happy: '<path d="M-14 16 Q0 23 14 16 Q8 29 0 29 Q-8 29 -14 16Z" fill="#7D4442" stroke="#654035" stroke-width="2.5" stroke-linejoin="round"/><path d="M-5 25 Q0 21 6 25 Q0 29 -5 25Z" fill="#EC9290"/>',
    sad: '<path d="M-10 25 Q0 15 10 25" fill="none" stroke="#654035" stroke-width="3.4" stroke-linecap="round"/>',
    sleepy: '<ellipse cx="0" cy="23" rx="8" ry="8.5" fill="#72403D"/><path d="M-4 26 Q0 23 4 26 Q1 29 -4 26Z" fill="#E89B91"/>',
    delight: '<path d="M-11 17 Q0 24 11 17 Q10 26 0 28 Q-10 27 -11 17Z" fill="#75423D" stroke="#654035" stroke-width="2.5"/><path d="M1 22 Q10 21 11 25 Q8 31 1 26Z" fill="#E98994"/>',
    puzzled: '<path d="M-4 23 Q2 18 8 21" fill="none" stroke="#654035" stroke-width="3" stroke-linecap="round"/>',
    oops: '<ellipse cx="2" cy="23" rx="4.5" ry="5.5" fill="#75423D"/>',
    brush: '<path d="M-12 17 Q0 20 12 16 V21 Q2 28 -12 21Z" fill="#FFF8EC" stroke="#654035" stroke-width="2.8" stroke-linejoin="round"/>',
    tired: '<path d="M-6 22 Q0 20 6 22" fill="none" stroke="#654035" stroke-width="3" stroke-linecap="round"/>',
  }[mood] || '<path d="M-9 19 Q0 26 9 19" fill="none" stroke="#654035" stroke-width="3" stroke-linecap="round"/>';
  return `
    <g stroke="#8C583B" stroke-width="3.3">
      <circle cx="-36" cy="-25" r="14" fill="#CB8858"/><circle cx="36" cy="-25" r="14" fill="#CB8858"/>
      <circle cx="-36" cy="-25" r="7" fill="#F2BD8D" stroke="none"/><circle cx="36" cy="-25" r="7" fill="#F2BD8D" stroke="none"/>
      <ellipse cx="0" cy="0" rx="43" ry="36" fill="#DFA16C"/>
    </g>
    <path d="M0 -34 Q-4 -46 11 -56 Q16 -40 0 -34Z M0 -34 Q-5 -46 -18 -45 Q-15 -34 0 -34Z" fill="#74B989" stroke="#427F66" stroke-width="2.8" stroke-linejoin="round"/>
    <ellipse cx="0" cy="14" rx="21" ry="16" fill="#FFF0D7"/>
    <ellipse cx="-29" cy="${mood === 'happy' ? 8 : 10}" rx="7.5" ry="4.5" fill="#F09788"/>
    <ellipse cx="29" cy="${mood === 'happy' ? 8 : 10}" rx="7.5" ry="4.5" fill="#F09788"/>
    ${mood === 'sad' ? '<path d="M-25 -9 Q-19 -10 -13 -14 M13 -14 Q19 -10 25 -9" fill="none" stroke="#825237" stroke-width="3" stroke-linecap="round"/><path d="M25 5 Q32 14 27 17 Q20 19 22 13Z" fill="#A8E3F3" stroke="#4D99B6" stroke-width="1.7"/>' : ''}
    ${mood === 'puzzled' || mood === 'oops' ? '<path d="M-25 -12 Q-20 -17 -14 -15 M12 -13 Q18 -16 24 -11" fill="none" stroke="#825237" stroke-width="2.7" stroke-linecap="round"/>' : ''}
    ${mood === 'sleepy' || mood === 'tired' ? '<path d="M-25 -2 Q-19 -13 -10 -5 L-10 0Z M10 0 V-5 Q19 -13 25 -2Z" fill="#BC7F55"/><ellipse cx="-17" cy="1" rx="2.5" ry="2" fill="#51342E"/><ellipse cx="17" cy="1" rx="2.5" ry="2" fill="#51342E"/>' : ''}
    ${eyes ? `<path d="${eyes}" fill="none" stroke="#51342E" stroke-width="3.5" stroke-linecap="round"/>`
      : '<ellipse cx="-17" cy="-2" rx="4" ry="5" fill="#51342E"/><ellipse cx="17" cy="-2" rx="4" ry="5" fill="#51342E"/><circle cx="-16" cy="-4" r="1.3" fill="#FFF"/><circle cx="18" cy="-4" r="1.3" fill="#FFF"/>'}
    <ellipse cx="0" cy="8" rx="7.2" ry="5" fill="#51342E"/>
    <ellipse cx="-2" cy="6.8" rx="2.2" ry="1.2" fill="#AB7856"/>
    ${mouth}
  `;
}

function furArms(d) {
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${d}" stroke="#8C583B" stroke-width="17"/>
    <path d="${d}" stroke="#D59A67" stroke-width="11"/>
  </g>`;
}

const miloShoulders = `
  <path d="M-36 57 Q-33 30 0 29 Q33 30 36 57 V67 Q0 81 -36 67Z" fill="#D59A67" stroke="#8C583B" stroke-width="3.5"/>
  <path d="M-24 39 L-16 37 L-13 51 H13 L16 37 L24 39 L27 71 Q0 79 -27 71Z" fill="#60B99C" stroke="#387E68" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="0" cy="62" r="4.2" fill="#FFDA76" stroke="#52876C" stroke-width="1.4"/>
`;

function storyMilo(mood, arms = 'M-28 48 Q-34 60 -34 71 M28 48 Q34 60 34 71') {
  return `
    <path d="M-25 65 H25 L25 82 Q24 91 17 93 H-17 Q-24 91 -25 83Z" fill="#58A88F" stroke="#387E68" stroke-width="3.5"/>
    <ellipse cx="-17" cy="93" rx="13" ry="8" fill="#CB8858" stroke="#8C583B" stroke-width="3.5"/>
    <ellipse cx="17" cy="93" rx="13" ry="8" fill="#CB8858" stroke="#8C583B" stroke-width="3.5"/>
    <path d="M0 81 V93" stroke="#387E68" stroke-width="2.5" stroke-linecap="round"/>
    ${miloShoulders}${furArms(arms)}${storyMiloHead(mood)}
  `;
}

function miloEmotion(mood) {
  return wrap(`
    <ellipse cx="100" cy="160" rx="52" ry="8" fill="#E5D8C8"/>
    ${artAt(100, 79, 1.19, `${miloShoulders}
      <g transform="rotate(${mood === 'sleepy' ? 8 : 0} 0 18)">${storyMiloHead(mood)}</g>`)}
  `, ...panelPaper);
}

function drawBall(x, y) {
  return artAt(x, y, 1, `
    <circle r="15" fill="#59B3EB" stroke="#326D96" stroke-width="3"/>
    <path d="M-12 6 Q0 15 11 6 M-13 2 Q-4 7 3 6" fill="none" stroke="#3B91CC" stroke-width="2" stroke-linecap="round"/>
    <path d="M-9 -5 Q-7 -10 -2 -10" fill="none" stroke="#D8F4FB" stroke-width="3" stroke-linecap="round"/>
  `);
}

const chestFeet = `
  <path d="M141 112 H153 V142 Q146 149 141 144Z" fill="#A66D46" stroke="#86553B" stroke-width="3" stroke-linejoin="round"/>
  <path d="M46 123 H58 V161 Q52 166 46 163Z M116 125 H128 V162 Q122 168 116 164Z" fill="#B98355" stroke="#86553B" stroke-width="3" stroke-linejoin="round"/>
`;
const chestOpening = `
  <path d="M39 102 L66 79 H161 L132 103Z" fill="#E1AE79" stroke="#86553B" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M53 100 L70 85 H148 L129 100Z" fill="#906043" stroke="#86553B" stroke-width="2" stroke-linejoin="round"/>
`;
const chestFront = `
  <path d="M132 103 L161 79 V113 L132 136Z" fill="#B97E51" stroke="#86553B" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M39 102 L132 103 V136 H43Z" fill="#D7A673" stroke="#86553B" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M49 111 H122 M49 127 H74 M102 128 H121 M140 115 l15 -13" fill="none" stroke="#B5825E" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M79 115 Q86 119 93 115" fill="none" stroke="#86553B" stroke-width="3.7" stroke-linecap="round"/>
`;

function ballBoxContrast(position) {
  return wrap(`
    <path d="M25 167 H175" stroke="#D9C6B0" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="100" cy="166" rx="64" ry="8" fill="#E9D9C6"/>
    ${chestFeet}
    ${position === 'under' ? drawBall(85, 151) : ''}
    ${chestOpening}
    ${position === 'in' ? drawBall(89, 96) : ''}
    ${chestFront}
    ${position === 'on' ? `<path d="M36 99 L65 74 H164 V81 L134 106 H36Z" fill="#E6B983" stroke="#86553B" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M43 98 H132 L158 78 M55 94 H121 M100 80 H146" fill="none" stroke="#BD8A63" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="94" cy="89" rx="15" ry="3" fill="#9B6E52" opacity=".32"/>${drawBall(94, 74)}` : ''}
  `, ...panelPaper);
}

const parkTree = `
  <path d="M73 158 Q82 148 82 114 L77 83 L101 81 L104 105 L116 89 L126 94 L118 118 Q117 143 130 157 Q110 164 73 158Z"
    fill="#BD8863" stroke="#875B48" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M91 111 Q95 132 91 147 M110 141 Q112 152 116 155" fill="none" stroke="#986A52" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M44 92 Q24 88 27 70 Q30 55 47 54 Q48 32 70 32 Q80 17 96 24 Q109 27 112 39 Q134 38 139 55 Q154 61 149 77 Q147 93 127 95 Q116 109 98 103 Q87 112 72 105 Q54 107 44 92Z"
    fill="#8CC488" stroke="#507F5A" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M43 73 Q47 63 58 63 M65 51 Q72 40 83 42 M107 58 Q121 52 128 62 M54 88 Q64 94 74 87" fill="none" stroke="#B6DB9F" stroke-width="4" stroke-linecap="round"/>
`;

function miloTreeContrast(inFront) {
  const milo = artAt(120, 110, .55, storyMilo('happy'));
  return wrap(`${gardenGround}
    <ellipse cx="107" cy="164" rx="47" ry="6" fill="#6C9558" opacity=".2"/>
    ${inFront ? parkTree + milo : milo + parkTree}
  `, ...panelGarden);
}

function storyWindow(rainy = false) {
  return `
    <rect x="0" y="0" width="57" height="57" rx="7" fill="${rainy ? '#ADCDDD' : '#C9E6EC'}" stroke="#AB826B" stroke-width="3"/>
    ${rainy ? `<path d="M5 19 Q9 10 17 13 Q24 4 33 11 Q39 9 44 17 Q51 16 53 24 H5Z" fill="#859EAE"/>
      <path d="M14 21 l-4 8 M23 29 l-4 8 M14 41 l-4 8 M42 23 l-4 8 M50 32 l-4 8 M40 42 l-4 8" stroke="#508BAA" stroke-width="2.6" stroke-linecap="round"/>`
      : `<circle cx="43" cy="16" r="8" fill="#FFD47C"/>
      <path d="M2 42 Q15 34 29 44 Q39 35 55 38 V53 H2Z" fill="#A2C991"/>
      <path d="M5 19 Q12 11 19 18 Q24 17 26 21 H5Z" fill="#F7FCFB"/>`}
    <path d="M28.5 2 V55 M2 28.5 H55 M-3 57 H60" stroke="#AB826B" stroke-width="3" stroke-linecap="round"/>
  `;
}

function miaHead(expression = 'smile') {
  return `
    <path d="M-26 8 Q-31 -28 -6 -32 Q22 -37 28 -12 Q33 1 25 21 L19 26 Q-4 33 -27 22Z" fill="#593C3A" stroke="#49312F" stroke-width="2.8"/>
    <ellipse cx="0" cy="1" rx="21" ry="24" fill="#D99873" stroke="#98604C" stroke-width="2.7"/>
    <path d="M-21 -2 Q-25 -22 -12 -27 Q8 -37 22 -21 Q26 -16 23 -4 Q13 -7 5 -19 Q-3 -8 -21 -2Z" fill="#593C3A"/>
    <path d="M-17 -15 Q-12 -24 -2 -24" fill="none" stroke="#82584E" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 -17 l7 5" stroke="#F7C35C" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="-13" cy="9" rx="4" ry="2.6" fill="#E78179"/><ellipse cx="13" cy="9" rx="4" ry="2.6" fill="#E78179"/>
    ${expression === 'sleep' ? '<path d="M-13 2 q4 4 8 0 M5 2 q4 4 8 0" fill="none" stroke="#49312F" stroke-width="2.7" stroke-linecap="round"/>'
      : `<ellipse cx="-8" cy="${expression === 'read' ? 3 : 1}" rx="2.7" ry="3.1" fill="#49312F"/><ellipse cx="8" cy="${expression === 'read' ? 3 : 1}" rx="2.7" ry="3.1" fill="#49312F"/>`}
    ${expression === 'eat' ? '<ellipse cx="4" cy="14" rx="4.7" ry="4" fill="#8A453F"/>'
      : '<path d="M-4 13 Q0 17 4 13" fill="none" stroke="#8A453F" stroke-width="2.7" stroke-linecap="round"/>'}
  `;
}

const miaSweater = `
  <path d="M-24 53 Q-26 23 -12 20 Q0 27 12 20 Q26 23 24 53 Q0 60 -24 53Z" fill="#CE7061" stroke="#93524A" stroke-width="3"/>
  <path d="M-17 53 H17 L19 62 H-19Z" fill="#7694B3" stroke="#546C8A" stroke-width="2.8"/>
`;

function drawClosedStorybook() {
  return `
    <path d="M-23 -7 L-14 -14 H23 L16 5 H-23Z" fill="#6883B6" stroke="#415B8C" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M-23 -4 H17 V4 H-23 Q-28 1 -23 -4Z" fill="#FFF1D8" stroke="#415B8C" stroke-width="2.5"/>
    <path d="M-2 -7 Q-5 -13 8 -11 Q7 -7 -2 -7Z" fill="#F4CE77"/>
  `;
}

const openStorybook = `
  <path d="M-31 -12 Q-14 -21 0 -10 Q14 -21 31 -12 V14 Q15 8 0 20 Q-15 8 -31 14Z" fill="#FFF2DA" stroke="#526E9E" stroke-width="3" stroke-linejoin="round"/>
  <path d="M0 -10 V19" fill="none" stroke="#AB9B85" stroke-width="2"/>
  <path d="M-26 6 L-19 -5 L-12 5 L-8 0 L-5 8Z" fill="#83B28D"/>
  <path d="M7 6 Q16 -5 25 2 Q16 10 7 6Z" fill="#D88669"/>
  <circle cx="-11" cy="-6" r="2.8" fill="#EAB95C"/>
`;

const littleBowl = `
  <path d="M-18 -3 Q-17 12 0 13 Q17 12 18 -3Z" fill="#87BDB4" stroke="#51847E" stroke-width="2.6"/>
  <ellipse cx="0" cy="-3" rx="18" ry="5" fill="#FAE5B2" stroke="#51847E" stroke-width="2.4"/>
`;

function spoonAt(x, y, angle, scale = 1) {
  return artAt(x, y, scale, `<g transform="rotate(${angle})">
    <path d="M3 0 H25" stroke="#647889" stroke-width="3.8" stroke-linecap="round"/>
    <ellipse cx="0" cy="0" rx="6" ry="4.5" fill="#B7CCD4" stroke="#647889" stroke-width="2.2"/>
  </g>`);
}

const cozyRoom = `
  ${artAt(35, 29, .79, storyWindow())}
  <path d="M23 145 H177 V164 Q177 178 162 178 H38 Q23 178 23 164Z" fill="#F0DBBE"/>
  <path d="M28 148 H172" stroke="#D3B390" stroke-width="2.5"/>
  <ellipse cx="92" cy="160" rx="62" ry="12" fill="#E5BD9F"/>
  <path d="M35 139 V111 Q35 95 51 95 H106 Q121 95 121 111 V141Z" fill="#B5C9B5" stroke="#7C9B89" stroke-width="3"/>
  <path d="M40 143 V152 M112 143 V152" stroke="#8C694F" stroke-width="5" stroke-linecap="round"/>
  <rect x="28" y="120" width="100" height="25" rx="9" fill="#B5C9B5" stroke="#7C9B89" stroke-width="3"/>
  <path d="M36 129 H119" stroke="#D8E5CD" stroke-width="3" stroke-linecap="round"/>
  <rect x="93" y="110" width="24" height="17" rx="5" transform="rotate(10 105 121)" fill="#F2D79F" stroke="#BE9B6A" stroke-width="2.5"/>
  <path d="M125 124 V153 M164 124 V153 M125 144 H164" fill="none" stroke="#AD7955" stroke-width="4" stroke-linecap="round"/>
  <rect x="118" y="117" width="53" height="10" rx="5" fill="#DDAE81" stroke="#AD7955" stroke-width="2.7"/>
`;

function drawMiaReading() {
  return `
    ${miaSweater}${miaHead('read')}
    ${artAt(0, 40, .78, openStorybook)}
    <g fill="#D99873" stroke="#98604C" stroke-width="2">
      <circle cx="-24" cy="40" r="5.5"/><circle cx="24" cy="40" r="5.5"/>
    </g>
  `;
}

function miaAction(action) {
  const restingSpoon = action === 'eating' ? '' : spoonAt(147, 112, -30, .67);
  const spareBook = action === 'reading' ? '' : artAt(146, 141, .53, drawClosedStorybook());
  const figure = action === 'sleeping' ? `
    <path d="M53 119 Q69 108 88 122 L86 135 H48Z" fill="#CE7061" stroke="#93524A" stroke-width="3"/>
    <path d="M51 119 Q39 118 36 133 H53 L62 126Z" fill="#7694B3" stroke="#546C8A" stroke-width="2.7"/>
    ${artAt(96, 116, .67, `<g transform="rotate(18)">${miaHead('sleep')}</g>`)}
    <path d="M64 129 Q75 133 87 130" fill="none" stroke="#D99873" stroke-width="6" stroke-linecap="round"/>
  ` : action === 'eating' ? artAt(78, 91, .82, `
    ${miaSweater}${miaHead('eat')}
    <path d="M17 44 Q36 35 31 26" fill="none" stroke="#98604C" stroke-width="10" stroke-linecap="round"/>
    <path d="M17 44 Q36 35 31 26" fill="none" stroke="#D99873" stroke-width="7" stroke-linecap="round"/>
    ${spoonAt(8, 15, 25, 1.03)}
  `) : artAt(78, 91, .82, drawMiaReading());
  return wrap(`${cozyRoom}${spareBook}${figure}
    ${artAt(143, 111, .83, littleBowl)}${restingSpoon}
  `, ...panelHome);
}

function shirtContrast(dirty) {
  return wrap(`
    <path d="M100 48 V45 C100 36 111 36 109 28 C106 20 94 23 94 30 M100 47 L59 70 H141Z"
      fill="none" stroke="#A28069" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M70 56 H83 Q86 69 100 69 Q114 69 117 56 H130 L161 79 L146 103 L132 94 V151 Q100 158 68 151 V94 L54 103 L39 79Z"
      fill="#A2CFBC" stroke="#578776" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M82 58 Q85 74 100 74 Q115 74 118 58 M73 145 Q100 151 127 145 M43 80 L55 96 M157 80 L145 96" fill="none" stroke="#6DA695" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M112 87 L115 93 L122 94 L117 99 L118 106 L112 103 L106 106 L107 99 L102 94 L109 93Z" fill="#F7D476" stroke="#9A8254" stroke-width="1.7" stroke-linejoin="round"/>
    ${dirty ? `<path d="M78 119 Q71 108 79 105 Q86 105 88 114 Q93 106 98 111 Q104 117 95 123 Q103 130 98 136 Q93 141 87 133 Q80 142 75 136 Q70 131 78 124 Q66 123 67 117 Q69 112 78 119Z" fill="#966344"/>
      <path d="M129 100 Q122 94 128 90 Q134 90 134 96 Q140 91 143 96 Q144 102 137 103 Q139 111 134 111 Q128 111 129 104 Q123 106 122 103Z" fill="#9E6B49"/>
      <ellipse cx="114" cy="128" rx="4.8" ry="3.7" fill="#A87350"/><ellipse cx="62" cy="87" rx="4" ry="2.8" fill="#A87350"/>` : ''}
  `, ...panelPaper);
}

function soupContrast(hot) {
  return wrap(`${tabletop}
    <ellipse cx="100" cy="147" rx="58" ry="10" fill="#9B6F4E" opacity=".18"/>
    <path d="M41 113 Q48 150 100 153 Q152 150 159 113Z" fill="#CE8272" stroke="#8D564B" stroke-width="3.5"/>
    <path d="M49 130 Q100 151 151 130" fill="none" stroke="#F0B39A" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="100" cy="113" rx="59" ry="16" fill="#FFE5B5" stroke="#8D564B" stroke-width="3.5"/>
    <ellipse cx="100" cy="114" rx="51" ry="10" fill="#E8A258"/>
    ${hot ? `<ellipse cx="95" cy="110" rx="37" ry="5" fill="#FFD77A" opacity=".65"/>
      <path d="M76 90 C85 79 66 74 75 61 M98 86 C109 73 87 63 98 48 M122 90 C131 79 111 73 121 59"
        fill="none" stroke="#CE8262" stroke-width="4.3" stroke-linecap="round"/>` : ''}
    <path d="M64 114 l9 -2 M87 117 l8 -3 M108 110 l8 1" stroke="#F7CF86" stroke-width="3" stroke-linecap="round"/>
    ${spoonAt(127, 114, -35, 1.17)}
  `, ...panelPaper);
}

const morningRoom = `
  <rect x="103" y="27" width="73" height="123" rx="9" fill="#E7EFEC"/>
  <path d="M106 111 H174 M106 126 H174 M123 111 V126 M148 111 V126 M135 126 V143 M161 126 V143" fill="none" stroke="#CEDFDA" stroke-width="2"/>
  ${artAt(31, 31, .75, storyWindow())}
  <rect x="23" y="144" width="154" height="32" rx="12" fill="#ECDCC5"/>
  <path d="M29 159 H169" stroke="#D6C1A9" stroke-width="2" stroke-linecap="round"/>
  <path d="M28 122 V159 M90 136 V159" fill="none" stroke="#A87858" stroke-width="5.5" stroke-linecap="round"/>
  <rect x="29" y="130" width="63" height="18" rx="7" fill="#FCF2D9" stroke="#B59776" stroke-width="2.4"/>
  <rect x="32" y="122" width="25" height="11" rx="5.5" fill="#FFFAEC" stroke="#B59776" stroke-width="2.3"/>
`;
const wakingQuilt = `
  <path d="M48 132 Q72 126 95 132 V153 H48Z" fill="#8FAED1" stroke="#667FA5" stroke-width="2.7"/>
  <path d="M52 139 H91 M52 146 H91" stroke="#BED0E2" stroke-width="2" stroke-linecap="round"/>
`;
const morningSink = `
  <path d="M146 126 L143 160 H158 L156 126Z" fill="#DCEBE6" stroke="#799A99" stroke-width="2.8"/>
  <path d="M122 120 H174 Q174 136 148 136 Q126 136 122 120Z" fill="#FBF8EC" stroke="#799A99" stroke-width="3"/>
  <path d="M145 119 V114 Q145 107 151 107 Q156 107 156 112" fill="none" stroke="#7B9C9D" stroke-width="3.5" stroke-linecap="round"/>
  <ellipse cx="148" cy="120" rx="26" ry="4" fill="#D9EDE7" stroke="#799A99" stroke-width="2.5"/>
`;

function miloRoutine(brushing) {
  return wrap(`${morningRoom}
    ${brushing ? artAt(131, 92, .68, storyMilo('brush', 'M-28 48 Q-34 60 -34 71 M26 46 Q41 39 34 26'))
      : artAt(64, 101, .68, `${miloShoulders}${furArms('M-28 48 Q-51 25 -49 -10 M28 48 Q51 25 49 -10')}${storyMiloHead('sleepy')}`)}
    ${wakingQuilt}${morningSink}
    ${brushing ? `
      <path d="M130 105 L155 110" stroke="#548C79" stroke-width="4" stroke-linecap="round"/>
      <g fill="#FFFEF7" stroke="#8DBDC5" stroke-width="1.4">
        <circle cx="132" cy="103" r="4.3"/><circle cx="136" cy="101" r="3.1"/><circle cx="128" cy="100" r="2.3"/>
      </g>` : ''}
  `, ...panelHome);
}

function calendarPage(state) {
  return `
    <rect x="-18" y="-17" width="36" height="33" rx="5" fill="#FFF9ED" stroke="#A78875" stroke-width="2.5"/>
    <path d="M-17 -9 H17" stroke="#C78072" stroke-width="5"/>
    <path d="M-9 -18 V-13 M9 -18 V-13" stroke="#A78875" stroke-width="2.7" stroke-linecap="round"/>
    ${state === 'done' ? '<path d="M-8 4 l5 5 l10 -12" fill="none" stroke="#558673" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
      : `<path d="M-9 0 H-6 M-1 0 H2 M7 0 H10 M-9 7 H-6 M-1 7 H2 M7 7 H10" stroke="#D3BDA8" stroke-width="2" stroke-linecap="round"/>
        ${state === 'next' ? '<circle cx="8.5" cy="7" r="4.1" fill="none" stroke="#607D9F" stroke-width="1.9"/>' : ''}`}
  `;
}

function readingTimeline(state) {
  const active = ['done', 'now', 'next'].indexOf(state);
  return wrap(`
    <rect x="24" y="24" width="152" height="125" rx="15" fill="#F9EBDA" stroke="#DCC2A8" stroke-width="3"/>
    <path d="M28 125 H172 Q171 145 158 145 H42 Q29 145 28 125Z" fill="#EAD1B5"/>
    <rect x="41" y="48" width="47" height="42" rx="5" fill="#D7E8DE" stroke="#AA8D79" stroke-width="2.5"/>
    <path d="M43 69 H86 M64 50 V88" stroke="#AA8D79" stroke-width="2.3"/>
    <rect x="102" y="86" width="60" height="7" rx="3.5" fill="#C99470"/>
    <path d="M113 118 V139 M153 118 V139" stroke="#AD7656" stroke-width="4" stroke-linecap="round"/>
    <rect x="107" y="112" width="53" height="8" rx="4" fill="#D7A77D" stroke="#AD7656" stroke-width="2.5"/>
    ${artAt(137, 55, 1, calendarPage(state))}
    ${artAt(73, 99, .66, state === 'now' ? drawMiaReading() : `${miaSweater}${miaHead()}
      <path d="M-18 33 Q-13 47 -7 47 M18 33 Q13 47 7 47" fill="none" stroke="#D99873" stroke-width="7" stroke-linecap="round"/>`)}
    ${state === 'done' ? artAt(130, 82, .76, drawClosedStorybook()) : ''}
    ${state === 'next' ? `${artAt(132, 108, .76, drawClosedStorybook())}
      <path d="M154 71 Q170 82 153 101 M152 93 L153 101 L161 99" fill="none" stroke="#607D9F" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
    <path d="M58 166 H142" stroke="#B0ADA5" stroke-width="3" stroke-linecap="round"/>
    ${[58, 100, 142].map((x, i) => `<circle cx="${x}" cy="166" r="6" fill="${i === active ? '#6785A7' : '#FAF6F0'}" stroke="#6785A7" stroke-width="2.5"/>`).join('')}
  `, ...panelPaper);
}

function drawToyCar(bodyColor, strokeColor) {
  return `
    <path d="M49 104 L65 76 Q70 66 80 66 H119 Q129 66 135 76 L152 104Z" fill="${bodyColor}" stroke="${strokeColor}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M70 81 Q74 74 82 74 H96 V98 H60Z M104 74 H118 Q126 74 131 83 L141 98 H104Z" fill="#DCECEE" stroke="#6A899B" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M77 80 L67 94 M116 80 L127 80" stroke="#FFF" stroke-opacity=".79" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M38 102 Q75 95 145 98 Q165 100 169 118 V135 Q146 141 104 141 H42 Q29 138 29 126 V113 Q29 105 38 102Z"
      fill="${bodyColor}" stroke="${strokeColor}" stroke-width="3.6"/>
    <path d="M42 110 Q74 104 104 106" fill="none" stroke="#FFF" stroke-opacity=".45" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M112 112 H121" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round"/>
    <path d="M30 127 H45 M155 130 H168" stroke="#E8E2D9" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="157" cy="114" rx="7" ry="5" fill="#FFE4A6" stroke="#9C7D55" stroke-width="2"/>
    <g fill="#454958" stroke="#323740" stroke-width="3"><circle cx="62" cy="139" r="15"/><circle cx="137" cy="139" r="15"/></g>
    <g fill="#DCE6E8" stroke="#80919B" stroke-width="2"><circle cx="62" cy="139" r="6.4"/><circle cx="137" cy="139" r="6.4"/></g>
  `;
}

function carContrast(bodyColor, strokeColor) {
  return wrap(`
    <rect x="20" y="127" width="160" height="44" rx="14" fill="#D9D7D1"/>
    <ellipse cx="101" cy="153" rx="62" ry="6" fill="#575963" opacity=".22"/>
    <path d="M28 162 H56 M71 162 H113 M129 162 H172" stroke="#FBF7EC" stroke-width="2.7" stroke-linecap="round"/>
    ${drawToyCar(bodyColor, strokeColor)}
  `, '#F7F5F0', '#E4DDD2');
}

function bigRedCar() {
  return wrap(`
    <path d="M23 162 H176 M111 82 H176" stroke="#D8D1C8" stroke-width="4" stroke-linecap="round"/>
    ${artAt(2, 20, .92, drawToyCar('#DC5958', '#A44848'))}
    ${artAt(101, 12, .43, drawToyCar('#61A2D8', '#4576A5'))}
  `, ...panelPaper);
}

function wovenMat() {
  return wrap(`
    <ellipse cx="100" cy="145" rx="70" ry="10" fill="#DFC9B7" opacity=".62"/>
    <path d="M28 138 L48 73 H152 L172 138 L167 146 H33Z" fill="#B98D65" stroke="#8C634D" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M28 138 L48 73 H152 L172 138Z" fill="#D4AB7C" stroke="#8C634D" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M39 130 L54 81 H146 L161 130Z" fill="#E2BE92" stroke="#B0825F" stroke-width="4" stroke-linejoin="round"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${55 - i * 2} ${87 + i * 7} H${145 + i * 2}" stroke="#B68964" stroke-width="2.3" stroke-linecap="round" stroke-dasharray="3 5" stroke-dashoffset="${i % 2 * 4}"/>`).join('')}
    <path d="M32 137 H168 M44 134 H157" stroke="#F3D0A4" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="2 4"/>
  `, ...panelPaper);
}

function handsContrast(dirty) {
  const palm = openHand + (dirty ? `
    <path d="M36 58 Q31 50 36 47 Q41 47 42 53 Q49 47 53 51 Q55 55 48 59 Q57 66 51 70 Q47 72 42 66 Q37 75 32 71 Q27 67 34 63 Q26 64 26 59 Q26 54 36 58Z" fill="#A16E4D"/>
    <path d="M37 24 Q42 20 43 27 L42 34 Q37 37 37 29Z" fill="#A16E4D"/>
    <ellipse cx="48" cy="78" rx="4.7" ry="3.5" fill="#A16E4D"/>
  ` : '');
  return wrap(`
    <ellipse cx="100" cy="151" rx="64" ry="7" fill="#E8D8C7"/>
    <g transform="translate(93 44) scale(-.91 .98) rotate(9 40 52)">${palm}</g>
    <g transform="translate(107 44) scale(.91 .98) rotate(9 40 52)">${palm}</g>
  `, ...panelPaper);
}

function rabbitHead() {
  return `
    <ellipse cx="-12" cy="-33" rx="8" ry="23" transform="rotate(-17 -12 -33)" fill="#FFF6F0" stroke="#937D87" stroke-width="3"/>
    <ellipse cx="10" cy="-33" rx="8" ry="23" transform="rotate(13 10 -33)" fill="#FFF6F0" stroke="#937D87" stroke-width="3"/>
    <ellipse cx="-12" cy="-35" rx="3.2" ry="14" transform="rotate(-17 -12 -35)" fill="#EAAEB6"/>
    <ellipse cx="10" cy="-35" rx="3.2" ry="14" transform="rotate(13 10 -35)" fill="#EAAEB6"/>
    <ellipse rx="25" ry="21" fill="#FFF6F0" stroke="#937D87" stroke-width="3"/>
    <ellipse cx="-9" cy="-1" rx="3" ry="3.8" fill="#57424B"/><ellipse cx="9" cy="-1" rx="3" ry="3.8" fill="#57424B"/>
    <ellipse cx="-16" cy="6" rx="4" ry="2.7" fill="#F2BFBE"/><ellipse cx="16" cy="6" rx="4" ry="2.7" fill="#F2BFBE"/>
    <path d="M-4 6 Q0 4 4 6 L0 10Z" fill="#B76E78"/>
    <path d="M-6 12 Q0 17 6 12" fill="none" stroke="#74606B" stroke-width="2.2" stroke-linecap="round"/>
  `;
}

const sprintingRabbit = `
  <path d="M-19 0 Q-38 11 -52 5 Q-59 2 -56 -3 Q-51 -8 -43 -3 L-28 -10" fill="#EEDFD8" stroke="#937D87" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M13 -8 L26 0 Q38 -1 39 4 Q39 11 28 10 L8 3" fill="#F9EDE9" stroke="#937D87" stroke-width="3.4" stroke-linecap="round"/>
  <circle cx="-37" cy="-16" r="9" fill="#FFF6F0" stroke="#937D87" stroke-width="3"/>
  <ellipse cy="-19" rx="35" ry="17" transform="rotate(-12)" fill="#FFF6F0" stroke="#937D87" stroke-width="3.4"/>
  ${artAt(23, -38, .85, `<g transform="rotate(17)">${rabbitHead()}</g>`)}
`;
const walkingTurtle = `
  <path d="M-37 -13 L-48 -8 L-40 -20Z" fill="#97B984" stroke="#5B805C" stroke-width="3.3" stroke-linejoin="round"/>
  <path d="M-28 -4 Q-33 10 -24 10 H-15 Q-10 10 -10 -3 M7 -6 Q4 10 12 10 H20 Q26 9 23 1"
    fill="#9BBB7E" stroke="#5B805C" stroke-width="3.2"/>
  <path d="M19 -12 Q23 -26 29 -33 Q35 -43 45 -37 Q54 -32 51 -23 Q49 -16 40 -16 L31 -4Z" fill="#A6C886" stroke="#5B805C" stroke-width="3.3"/>
  <path d="M-39 -8 Q-40 -40 -11 -46 Q18 -51 28 -26 Q33 -16 30 -8 Q-3 1 -39 -8Z" fill="#78A274" stroke="#507752" stroke-width="3.5"/>
  <path d="M-37 -11 Q-6 -4 29 -11 M-34 -21 L-21 -26 L-15 -39 L2 -39 L12 -30 L25 -25 M-21 -26 L-11 -15 L6 -16 L12 -30 M-11 -15 L-14 -9 M6 -16 L9 -9"
    fill="none" stroke="#537E55" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="43" cy="-31" r="2.6" fill="#475A4A"/>
  <path d="M49 -23 Q44 -20 40 -23" fill="none" stroke="#567953" stroke-width="2" stroke-linecap="round"/>
`;

function animalSpeed(fast) {
  return wrap(`
    <path d="M24 128 Q58 112 90 124 Q129 139 176 122 V154 Q155 174 114 157 Q66 141 24 160Z" fill="#E7D7AE"/>
    <path d="M30 144 Q56 135 78 138 M145 145 Q160 144 172 138" stroke="#BFAB83" stroke-width="2.3" fill="none" stroke-linecap="round"/>
    <path d="M44 120 l-4 -8 m4 8 l4 -11 M158 117 l-4 -6 m4 6 l3 -10" stroke="#87A167" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="105" cy="138" rx="47" ry="6.5" fill="#AB9A75" opacity=".24"/>
    ${fast ? `<path d="M29 83 H57 M22 97 H43 M40 111 H57" stroke="#97ACA1" stroke-width="4" stroke-linecap="round"/>
      ${artAt(107, 114, 1.02, sprintingRabbit)}` : artAt(105, 127, 1.03, walkingTurtle)}
  `, ...panelGarden);
}

// Roleplay panels show the moment the line is needed (or its immediate result).
const roomFloor = `
  <rect x="22" y="139" width="156" height="39" rx="13" fill="#ECDBC6"/>
  <path d="M28 148 H172 M35 164 H63 M139 164 H165" stroke="#D3B99C" stroke-width="2.4" stroke-linecap="round"/>
`;

function bunnyArms(d) {
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${d}" stroke="#937D87" stroke-width="13"/>
    <path d="${d}" stroke="#FFF6F0" stroke-width="8"/>
  </g>`;
}

function storyRabbit(arms = 'M-17 33 Q-28 45 -25 55 M17 33 Q28 45 25 55') {
  return `
    <path d="M-17 54 H17 V72 Q0 81 -17 72Z" fill="#748AB2" stroke="#546D93" stroke-width="3"/>
    <ellipse cx="-11" cy="73" rx="10" ry="6" fill="#F7E5DF" stroke="#937D87" stroke-width="3"/>
    <ellipse cx="11" cy="73" rx="10" ry="6" fill="#F7E5DF" stroke="#937D87" stroke-width="3"/>
    <path d="M0 64 V74" stroke="#546D93" stroke-width="2.4" stroke-linecap="round"/>
    ${bunnyArms(arms)}
    <path d="M-17 26 Q0 15 17 26 L21 54 Q0 62 -21 54Z" fill="#D98979" stroke="#A35F62" stroke-width="3"/>
    <path d="M-7 32 Q0 37 7 32" fill="none" stroke="#F0B3A0" stroke-width="2.7" stroke-linecap="round"/>
    ${rabbitHead()}
  `;
}

function cakeSlice(bitten) {
  const top = bitten
    ? 'M-25 -5 L-19 -16 Q-12 -13 -10 -20 Q-3 -18 -3 -25 Q3 -22 6 -27 L24 -20 L13 -5Z'
    : 'M-25 -5 L-7 -33 L24 -20 L13 -5Z';
  return `
    <path d="M-25 -6 H13 L24 -20 V-1 L13 14 H-25Z" fill="#F4CA88" stroke="#A26A57" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-24 5 H12 L23 -10" fill="none" stroke="#E29082" stroke-width="4" stroke-linejoin="round"/>
    <path d="${top}" fill="#E899A6" stroke="#A26A57" stroke-width="3" stroke-linejoin="round"/>
    <path d="M13 -5 V14" stroke="#A26A57" stroke-width="2.4"/>
    <path d="M-16 -8 L-12 -11 M-2 -10 L1 -13 M11 -10 L15 -14" stroke="#FBE8CB" stroke-width="2.6" stroke-linecap="round"/>
    ${bitten ? '' : `<path d="M1 -20 V-34" stroke="#6D9BBE" stroke-width="5" stroke-linecap="round"/>
      <path d="M1 -46 Q10 -35 1 -34 Q-7 -35 1 -46Z" fill="#FFD47C" stroke="#D69054" stroke-width="2"/>`}
  `;
}

const birthdayBunting = `
  <path d="M25 35 Q98 74 175 35" fill="none" stroke="#BE9B88" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M41 43 L59 48 L48 61Z" fill="#D88C94"/>
  <path d="M73 53 L92 56 L80 69Z" fill="#E5BD6E"/>
  <path d="M108 55 L127 53 L121 68Z" fill="#8DB5A1"/>
  <path d="M143 49 L161 42 L156 59Z" fill="#8EA8CC"/>
`;

function cakeRoleplay(tasting) {
  return wrap(`${birthdayBunting}${roomFloor}
    ${tasting ? `${artAt(91, 98, .83, storyMilo('delight', 'M-28 48 Q-34 51 -36 38 M26 46 Q42 47 45 32'))}
      ${artAt(131, 122, .76, cakeSlice(true))}
      <ellipse cx="131" cy="132" rx="7.5" ry="6.1" fill="#D59A67" stroke="#8C583B" stroke-width="2.5"/>
      <circle cx="108" cy="113" r="2" fill="#B77457"/><circle cx="110" cy="118" r="1.5" fill="#B77457"/>`
      : `${artAt(61, 110, .63, storyMilo('happy', 'M-28 47 Q-30 58 -25 64 M25 48 Q41 47 46 32'))}
      <path d="M178 130 Q165 124 149 129 L145 137 Q162 144 178 143 M178 155 Q161 153 145 148 L131 139 Q125 135 121 141 Q117 147 125 153 Q150 168 178 169"
        fill="#E6AD87" stroke="#A67360" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M173 127 H179 V146 L171 145Z M173 153 H179 V171 H172Z" fill="#8EADBE"/>
      <ellipse cx="126" cy="137" rx="38" ry="8" fill="#FFFBEE" stroke="#8295A1" stroke-width="3"/>
      ${artAt(125, 125, .83, cakeSlice(false))}
      <path d="M127 139 L117 134 Q113 131 111 135 Q109 140 119 144 L126 146" fill="#E6AD87" stroke="#A67360" stroke-width="2.5" stroke-linecap="round"/>`}
  `, '#FBF1EE', '#EBD8D5');
}

function thirdBirthday() {
  return wrap(`${birthdayBunting}${roomFloor}
    ${artAt(60, 106, .68, storyMilo('happy'))}
    <ellipse cx="131" cy="151" rx="42" ry="9" fill="#FFF8EC" stroke="#8295A1" stroke-width="3"/>
    <rect x="95" y="117" width="72" height="32" rx="12" fill="#F4CA88" stroke="#A26A57" stroke-width="3"/>
    <path d="M96 136 H166" stroke="#E29082" stroke-width="4"/>
    <ellipse cx="131" cy="119" rx="36" ry="10" fill="#E899A6" stroke="#A26A57" stroke-width="3"/>
    ${[108, 131, 154].map((x, i) => `
      <path d="M${x} 117 V98" stroke="${['#6D9BBE', '#8DB5A1', '#BB7DAB'][i]}" stroke-width="6" stroke-linecap="round"/>
      <path d="M${x} 82 q12 12 0 15 q-10-2 0-15Z" fill="#FFD47C" stroke="#D69054" stroke-width="2.4"/>
    `).join('')}
  `, ...panelHome);
}

function bookByDesk(under) {
  return wrap(`${roomFloor}
    <rect x="37" y="102" width="12" height="57" rx="3" fill="#BE8F63" stroke="#8C634D" stroke-width="3"/>
    <rect x="150" y="102" width="12" height="57" rx="3" fill="#BE8F63" stroke="#8C634D" stroke-width="3"/>
    <rect x="30" y="90" width="140" height="14" rx="4" fill="#DAAD82" stroke="#8C634D" stroke-width="3"/>
    <g transform="rotate(-9 142 83)" stroke="#816052" stroke-width="2">
      <rect x="130" y="77" width="26" height="13" rx="3" fill="#FFF5DC"/>
      <path d="M130 82 H154 M130 86 H149" stroke="#C9B89D" stroke-width="1.25"/>
      <path d="M137 79 L156 68 159 73 140 83 134 84Z" fill="#EBC671" stroke-linejoin="round"/>
    </g>
    ${artAt(92, under ? 143 : 76, .83, openStorybook)}
  `, ...panelHome);
}

const openDoorway = `
  ${roomFloor}
  <rect x="88" y="38" width="66" height="114" rx="4" fill="#C5E5E5" stroke="#A9826A" stroke-width="4"/>
  <path d="M90 105 Q112 84 150 102 V150 H90Z" fill="#A4C69A"/>
  <path d="M102 151 L113 116 H133 L149 151Z" fill="#E7D1AB"/>
  <path d="M85 155 H156" stroke="#A9826A" stroke-width="4" stroke-linecap="round"/>
  <path d="M154 38 L174 53 V148 L154 153Z" fill="#D4AB83" stroke="#9D755E" stroke-width="3" stroke-linejoin="round"/>
  <path d="M161 57 L169 62 V133 L161 137Z" fill="#E8C299"/>
  <circle cx="162" cy="106" r="3" fill="#89654E"/>
`;

function doorwayRoleplay(clear) {
  return wrap(`${openDoorway}
    ${artAt(52, 110, .65, storyMilo('listen', 'M-27 46 Q-33 60 -34 71 M27 47 Q37 49 40 56'))}
    ${clear ? artAt(153, 113, .69, storyRabbit('M-16 33 Q-38 29 -41 19 M17 33 Q32 25 29 10'))
      : artAt(119, 105, .78, storyRabbit())}
  `, ...panelHome);
}

function toyBlock(color, side) {
  return `
    <path d="M-11 -5 L-3 -12 H15 L8 -5Z" fill="${side}" stroke="#8C6C66" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M8 -5 L15 -12 V6 L8 13Z" fill="${side}" stroke="#8C6C66" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M-11 -5 H8 V13 H-11Z" fill="${color}" stroke="#8C6C66" stroke-width="2.3" stroke-linejoin="round"/>
  `;
}

function bumpRoleplay() {
  return wrap(`${roomFloor}
    <ellipse cx="101" cy="155" rx="70" ry="20" fill="#D8CFDF"/>
    ${artAt(63, 101, .72, `<g transform="rotate(-8)">${storyMilo('oops', 'M-27 46 Q-41 47 -44 33 M26 46 Q43 50 51 41')}</g>`)}
    ${artAt(108, 158, .86, `<g transform="rotate(-19)">${toyBlock('#E2AE83', '#EACCA2')}</g>`)}
    ${artAt(143, 148, .9, toyBlock('#8DB69A', '#B4C7A7'))}
    ${artAt(131, 117, .9, `<g transform="rotate(22)">${toyBlock('#8EACCC', '#AEC5D5')}</g>`)}
    <path d="M112 112 l-5 -5 M147 109 l6 -5 M151 122 l9 2" stroke="#BB826F" stroke-width="2.8" stroke-linecap="round"/>
  `, '#F7F1F4', '#E6D9E5');
}

function shareRoleplay() {
  return wrap(`${roomFloor}
    <ellipse cx="101" cy="154" rx="67" ry="18" fill="#D8CFDF"/>
    ${artAt(59, 99, .68, storyMilo('happy', 'M-28 48 Q-32 58 -34 67 M24 46 Q42 44 49 36'))}
    ${artAt(145, 110, .73, storyRabbit('M-16 32 Q-35 33 -44 26 M17 33 Q25 46 24 53'))}
    <circle cx="102" cy="121" r="14" fill="#F4C861" stroke="#927058" stroke-width="3"/>
    <path d="M91 115 Q103 111 111 129" fill="none" stroke="#769DB7" stroke-width="4.3" stroke-linecap="round"/>
    <path d="M102 108 Q114 112 115 120" fill="none" stroke="#D98A78" stroke-width="3.3" stroke-linecap="round"/>
  `, '#F7F1F4', '#E6D9E5');
}

const coatHook = `
  <rect x="30" y="49" width="57" height="11" rx="4.5" fill="#D5AD87" stroke="#AD8366" stroke-width="2.7"/>
  <path d="M46 55 V64 Q46 71 52 67 M68 55 V64 Q68 71 74 67" stroke="#8E6D58" stroke-width="2.8" fill="none" stroke-linecap="round"/>
`;

const storySunhat = `
  <ellipse cy="10" rx="31" ry="9" fill="#F3C65A" stroke="#AC793D" stroke-width="3"/>
  <path d="M-18 7 Q-16 -15 0 -15 Q16 -15 18 7 Q0 16 -18 7Z" fill="#F8D477" stroke="#AC793D" stroke-width="3"/>
  <path d="M-17 3 Q0 11 17 3 L18 7 Q0 16 -18 7Z" fill="#D67F73" stroke="#BA6C65" stroke-width="1.3"/>
  <path d="M-10 -5 Q-7 -10 -3 -10" fill="none" stroke="#FFEDB1" stroke-width="2.6" stroke-linecap="round"/>
`;

function hatRoleplay(found) {
  return wrap(`${roomFloor}${coatHook}
    <ellipse cx="106" cy="154" rx="64" ry="14" fill="#DBE1CC"/>
    ${found ? `${artAt(59, 108, .62, storyMilo('happy', 'M-27 47 Q-32 60 -34 68 M27 46 Q43 45 52 38'))}
      ${artAt(147, 110, .69, storyRabbit('M-18 32 Q-36 32 -48 25 M17 33 Q25 42 25 51'))}
      ${artAt(109, 125, .81, storySunhat)}`
      : `<path d="M33 114 H63 V151 H33Z" fill="#D9B18B" stroke="#AA8167" stroke-width="3" stroke-linejoin="round"/>
      <path d="M30 114 H64 M44 125 H54" stroke="#AA8167" stroke-width="3" stroke-linecap="round"/>
      ${artAt(111, 103, .71, `<g transform="rotate(-8)">${storyMilo('puzzled', 'M-27 46 Q-44 34 -43 13 M26 46 Q38 53 42 65')}</g>`)}`}
  `, ...panelHome);
}

const kitchenWall = `
  ${artAt(107, 30, .85, storyWindow())}
  <path d="M25 124 H175 M25 112 H175 M43 113 V124 M72 113 V124 M103 113 V124 M134 113 V124 M162 113 V124" stroke="#E8D0BA" stroke-width="2"/>
`;

function lunchRoleplay(offering) {
  return wrap(`${kitchenWall}${roomFloor}
    ${artAt(56, 97, .72, storyMilo(offering ? 'happy' : 'puzzled', offering
      ? 'M-28 47 Q-34 58 -29 70 M27 47 Q44 43 47 34'
      : 'M-28 47 Q-33 66 -5 71 M27 47 Q34 60 17 70'))}
    <path d="M101 134 H172 Q178 134 178 140 V165 Q177 173 167 173 H102 Q94 173 94 165 V142 Q95 134 101 134Z" fill="#EED9BE" stroke="#DBBD9B" stroke-width="2.5"/>
    <path d="M95 158 H177 M107 165 H125" stroke="#DBBD9B" stroke-width="2.3" stroke-linecap="round"/>
    ${offering ? `
      <path d="M177 145 Q159 139 143 149 Q132 154 126 152 L118 149 Q113 147 111 152 Q112 158 130 163 H178Z" fill="#E6AD87" stroke="#A67360" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M169 143 L178 145 V164 H169Z" fill="#8EADBE"/>
      <path d="M92 137 Q94 156 115 157 Q136 156 138 137Z" fill="#7EAAA4" stroke="#517C79" stroke-width="3"/>
      <ellipse cx="115" cy="137" rx="23" ry="7" fill="#FAE5B2" stroke="#517C79" stroke-width="2.5"/>
      <path d="M96 137 Q101 127 107 130 Q114 121 122 131 Q129 127 133 136 Q120 143 96 137Z" fill="#FFF6DE"/>
      <path d="M104 137 l3 -4 m7 2 l3 -6 m4 8 l4 -4" stroke="#EFE0BC" stroke-width="2" stroke-linecap="round"/>
      <path d="M128 134 Q133 128 137 129 Q137 134 132 137Z" fill="#D87F69"/>
      <path d="M145 117 L148 143 Q156 148 165 143 L168 117Z" fill="#E4F2EF" stroke="#6D97AB" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M148 127 Q155 130 166 127 L164 142 Q156 146 150 142Z" fill="#9FD0DE"/>
      <ellipse cx="156.5" cy="117" rx="11.5" ry="3.3" fill="#F7FAF1" stroke="#6D97AB" stroke-width="2.4"/>
    ` : `
      <ellipse cx="135" cy="149" rx="29" ry="10" fill="#F9F4E7" stroke="#909BA9" stroke-width="3"/>
      <ellipse cx="135" cy="148" rx="20" ry="5.9" fill="none" stroke="#C2CBD0" stroke-width="2"/>
    `}
  `, ...panelHome);
}

function rainyRoleplay() {
  return wrap(`${roomFloor}
    ${artAt(30, 43, 1.16, storyWindow(true))}
    <rect x="123" y="37" width="49" height="117" rx="6" fill="#C8B2AB" stroke="#997F79" stroke-width="3"/>
    <rect x="130" y="45" width="36" height="100" rx="4" fill="#DFCCC0"/>
    <circle cx="162" cy="100" r="3.4" fill="#95766D"/>
    <path d="M144 63 V57 Q144 53 148 54" fill="none" stroke="#8F7268" stroke-width="2.7" stroke-linecap="round"/>
    <path d="M134 77 Q129 64 144 61 Q157 62 153 76 L162 100 L156 104 L150 95 L150 117 H136 V94 L130 104 L124 100Z" fill="#F1C15D" stroke="#A7804B" stroke-width="2.7" stroke-linejoin="round"/>
    <path d="M134 74 Q145 83 153 74 M144 79 V116" fill="none" stroke="#B98D51" stroke-width="2.1"/>
    <path d="M163 134 L166 120 Q168 111 174 114 Q180 116 176 122 M158 156 L155 169" fill="none" stroke="#6F6C84" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M163 127 Q169 125 172 132 L168 143 Q163 158 156 165 Q153 150 155 140Z" fill="#8FA2C4" stroke="#6B7E9F" stroke-width="2.6"/>
    <path d="M164 131 Q159 148 156 162 M156 142 L168 145" fill="none" stroke="#DCE2E7" stroke-width="2.2" stroke-linecap="round"/>
    ${artAt(63, 121, .57, `
      ${miloShoulders}
      <g fill="#CB8858" stroke="#8C583B" stroke-width="3.2"><circle cx="-36" cy="-25" r="14"/><circle cx="36" cy="-25" r="14"/></g>
      <path d="M0 -34 Q-5 -46 -18 -45 Q-15 -34 0 -34Z" fill="#74B989" stroke="#427F66" stroke-width="2.8"/>
      <ellipse rx="43" ry="36" fill="#DFA16C" stroke="#8C583B" stroke-width="3.3"/>
      <path d="M-25 -13 Q-20 -22 -12 -24" fill="none" stroke="#EFB37E" stroke-width="3.2" stroke-linecap="round"/>
    `)}
  `, '#F0F5F6', '#D6E4E9');
}

function parkRoleplay() {
  return wrap(`${gardenGround}
    <circle cx="43" cy="53" r="15" fill="#F7D786"/>
    <path d="M76 58 Q83 48 92 55 Q98 48 108 58Z" fill="#FFFDF2"/>
    <path d="M46 147 V102 Q100 58 154 102 V147 M46 115 H62 M137 115 H154"
      fill="none" stroke="#A48067" stroke-width="6" stroke-linecap="round"/>
    <path d="M41 147 H51 M149 147 H159" stroke="#A48067" stroke-width="4" stroke-linecap="round"/>
    <path d="M127 101 Q150 88 146 72" fill="none" stroke="#9C7D75" stroke-width="2"/>
    <path d="M151 38 L169 54 L152 77 L135 58Z" fill="#DC8A8D" stroke="#8D697A" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M151 39 L152 75 L136 58Z" fill="#8EB4CC"/>
    <path d="M136 58 L168 54" stroke="#F8E2BF" stroke-width="2"/>
    ${artAt(102, 106, .79, storyRabbit('M-17 31 Q-35 22 -36 9 M17 33 Q33 35 33 18'))}
    <circle cx="124" cy="126" r="12" fill="#FCF4E4" stroke="#687485" stroke-width="2.5"/>
    <path d="M123 120 L130 123 L129 129 L122 131 L118 125Z M114 122 L118 125 M124 114 L123 120 M135 129 L129 129 M122 131 L121 138"
      fill="#687485" stroke="#687485" stroke-width="1.8" stroke-linejoin="round"/>
  `, '#F2F7E9', '#DCE8CA');
}

function wovenBasket(open) {
  return `
    <ellipse cy="22" rx="55" ry="9" fill="#A08067" opacity=".17"/>
    ${open ? '' : `<path d="M-38 -6 Q-36 -51 0 -52 Q36 -51 38 -6" fill="none" stroke="#927050" stroke-width="12" stroke-linecap="round"/>
      <path d="M-38 -8 Q-35 -51 0 -51 Q35 -51 38 -8" fill="none" stroke="#D6AC73" stroke-width="6" stroke-linecap="round"/>`}
    ${open ? `<path d="M-51 -9 Q-57 -33 -28 -44 Q0 -53 28 -44 Q57 -33 51 -9Z" fill="#DDB984" stroke="#927050" stroke-width="3.4"/>
      <path d="M-44 -11 Q-47 -28 -25 -36 Q0 -44 25 -36 Q47 -28 44 -11Z" fill="#9E7251" stroke="#927050" stroke-width="2.4"/>
      <path d="M-41 -17 Q0 -33 41 -17" fill="none" stroke="#BB8B5C" stroke-width="2.4"/>` : ''}
    <path d="M-54 -12 Q0 -23 54 -12 L46 15 Q43 25 32 26 H-32 Q-43 25 -46 15Z" fill="#D6AB73" stroke="#927050" stroke-width="3.4"/>
    <path d="M-49 -1 Q0 -9 49 -1 M-46 9 Q0 2 46 9 M-42 17 Q0 12 42 17"
      fill="none" stroke="#AF865B" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M-38 -9 l5 26 m7 -28 l4 32 m9 -34 l2 35 m11 -36 v36 m12 -35 l-2 35 m13 -33 l-3 32 m14 -29 l-4 26"
      fill="none" stroke="#ECD1A0" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M-53 -12 Q0 -21 53 -12" fill="none" stroke="#9E7554" stroke-width="5" stroke-linecap="round"/>
  `;
}

function marketListRoleplay() {
  return wrap(`${tabletop}
    ${artAt(67, 133, .78, wovenBasket(false))}
    <g transform="rotate(9 135 105)">
      <rect x="101" y="62" width="67" height="87" rx="8" fill="#F3D8B1" stroke="#A58263" stroke-width="3"/>
      <rect x="107" y="69" width="55" height="74" rx="5" fill="#FFF9E7"/>
      <rect x="121" y="57" width="28" height="14" rx="6" fill="#8AA8AF" stroke="#628292" stroke-width="2.5"/>
      ${[[123, 99], [147, 99], [135, 125]].map(([x, y]) => artAt(x, y, .21, drawApple('#EF4E4E'))).join('')}
    </g>
  `, ...panelPaper);
}

function marketPackRoleplay() {
  return wrap(`
    <path d="M26 50 Q26 37 39 37 H161 Q174 37 174 50 V65 H26Z" fill="#EEC194" stroke="#BF9474" stroke-width="3"/>
    <path d="M51 40 L44 65 M81 40 L78 65 M111 40 L113 65 M141 40 L147 65" stroke="#CE8A83" stroke-width="12"/>
    <path d="M35 64 V123 M165 64 V123" stroke="#C2A386" stroke-width="4.5"/>
    <path d="M37 103 H162 L151 124 H48Z" fill="#D5A479" stroke="#A88268" stroke-width="3" stroke-linejoin="round"/>
    ${[[55, 102, '#EF4E4E'], [77, 97, '#EF4E4E'], [98, 102, '#58B957'], [121, 97, '#EF4E4E'], [142, 102, '#58B957']]
      .map(([x, y, color]) => artAt(x, y, .207, drawApple(color))).join('')}
    <path d="M45 109 H154 L151 123 H48Z" fill="#DBAE82" stroke="#A88268" stroke-width="2.7"/>
    ${tabletop}
    ${artAt(64, 149, .6, wovenBasket(false))}
    <path d="M127 119 L136 112 H159 L169 123 L165 159 L153 166 L126 161Z" fill="#C59264" stroke="#8E694F" stroke-width="3" stroke-linejoin="round"/>
    <path d="M127 119 L151 123 L159 113 L136 112Z" fill="#8E694F"/>
    <path d="M127 120 L153 124 V164 L126 161Z" fill="#E3BB87" stroke="#8E694F" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M159 128 L159 152 L165 159" fill="none" stroke="#A97752" stroke-width="2.2" stroke-linecap="round"/>
  `, ...panelPaper);
}

function doctorRoleplay() {
  return wrap(`${roomFloor}
    <rect x="31" y="37" width="42" height="42" rx="9" fill="#DCEAE4" stroke="#A1B8AF" stroke-width="3"/>
    <path d="M52 48 V68 M42 58 H62" stroke="#7CA69D" stroke-width="6" stroke-linecap="round"/>
    <path d="M84 136 H171 V151 H84Z M95 150 V163 M159 150 V163" fill="#8FADC6" stroke="#688AA9" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${artAt(131, 104, .66, `${miloShoulders}${storyMiloHead('tired')}`)}
    <path d="M28 158 Q27 117 47 109 H71 Q88 111 98 157Z" fill="#FFF6E7" stroke="#8F9DA0" stroke-width="3.3"/>
    <path d="M49 111 L61 129 L74 111 L74 156 H49Z" fill="#82AAA7"/>
    <path d="M47 111 L61 129 L75 111" fill="none" stroke="#8F9DA0" stroke-width="2.6"/>
    <path d="M35 91 Q27 65 47 61 Q64 48 78 68 Q90 74 83 94Z" fill="#654A50" stroke="#554047" stroke-width="3"/>
    <path d="M40 89 Q60 84 66 73 Q70 81 80 86 V96 Q76 114 60 115 Q41 113 40 97Z" fill="#C98B71" stroke="#986556" stroke-width="2.6"/>
    <circle cx="54" cy="92" r="3" fill="#503941"/><circle cx="69" cy="91" r="3" fill="#503941"/>
    <path d="M57 102 Q63 107 70 101" fill="none" stroke="#8E5558" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M43 99 Q32 118 46 130 Q60 144 71 125 C77 109 88 114 87 129 Q85 148 106 142"
      fill="none" stroke="#597889" stroke-width="3" stroke-linecap="round"/>
    <path d="M79 124 Q89 142 110 139" fill="none" stroke="#8F9DA0" stroke-width="13" stroke-linecap="round"/>
    <path d="M79 124 Q89 142 110 139" fill="none" stroke="#FFF6E7" stroke-width="8" stroke-linecap="round"/>
    <circle cx="113" cy="138" r="5.3" fill="#C98B71" stroke="#986556" stroke-width="2.4"/>
    <circle cx="118" cy="137" r="4.6" fill="#A8C3C9" stroke="#597889" stroke-width="2.5"/>
  `, '#EFF6F3', '#D9E9E1');
}

function breakfastTrayBoard() {
  return wrap(`
    <ellipse cx="100" cy="154" rx="72" ry="11" fill="#D1B89A" opacity=".5"/>
    <path d="M26 67 Q23 58 34 58 H166 Q177 58 174 67 L166 136 Q164 151 151 151 H49 Q36 151 34 136Z"
      fill="#C68E5F" stroke="#8E664C" stroke-width="4" stroke-linejoin="round"/>
    <rect x="26" y="55" width="148" height="85" rx="18" fill="#E0B483" stroke="#8E664C" stroke-width="3.5"/>
    <rect x="39" y="67" width="122" height="61" rx="10" fill="#EDD0A4" stroke="#BB8D66" stroke-width="2.8"/>
    <path d="M66 81 Q91 76 109 79 M59 110 Q78 115 99 111" fill="none" stroke="#D4AA82" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M29 91 H41 M159 91 H171" stroke="#8E664C" stroke-width="7" stroke-linecap="round"/>
    <path d="M116 80 L147 84 L142 119 L111 115Z" fill="#A3C5C6" stroke="#73969E" stroke-width="2.7" stroke-linejoin="round"/>
    <path d="M116 80 L133 97 L147 84 M129 103 L141 105 M127 109 L139 111" fill="none" stroke="#73969E" stroke-width="2.2" stroke-linecap="round"/>
  `, ...panelPaper);
}

function picnicBasketBoard() {
  return wrap(artAt(100, 114, 1.28, wovenBasket(true)), ...panelGarden);
}

function toyChestBoard() {
  return wrap(`
    <ellipse cx="102" cy="167" rx="66" ry="8" fill="#E9D9C6"/>
    ${chestFeet}
    <path d="M66 79 L47 47 H143 L161 79Z" fill="#CB9569" stroke="#86553B" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M63 53 H137 L148 73 H75Z" fill="#DFB285" stroke="#A97853" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M79 60 H126 M89 67 H134" stroke="#C7966F" stroke-width="2.4" stroke-linecap="round"/>
    ${chestOpening}${chestFront}
  `, ...panelPaper);
}

function townMapBoard() {
  return wrap(`
    <rect x="23" y="25" width="154" height="150" rx="16" fill="#DCE8CA" stroke="#A6BA9E" stroke-width="3"/>
    <path d="M25 100 H175 M99 27 V173" stroke="#AAADA5" stroke-width="23"/>
    <path d="M25 100 H81 M116 100 H175 M99 28 V83 M99 117 V172"
      stroke="#F9F4E4" stroke-width="2.4" stroke-dasharray="7 5"/>
    <path d="M55 68 V86 H79 V61 L58 50 L37 61 V86 H51 V68Z" fill="#DBAA81" stroke="#9E7D68" stroke-width="2.7" stroke-linejoin="round"/>
    <path d="M32 63 L58 45 L83 63Z" fill="#A589A4" stroke="#7D6884" stroke-width="2.7" stroke-linejoin="round"/>
    <path d="M37 79 H79 M43 66 V78 M70 66 V78" stroke="#FFF2D6" stroke-width="3" stroke-linecap="round"/>
    <path d="M53 56 Q57 54 59 57 Q62 54 66 56 V61 Q62 60 59 63 Q56 60 53 61Z" fill="#FFF2D6"/>
    <path d="M147 78 V59" stroke="#9A7657" stroke-width="5" stroke-linecap="round"/>
    <path d="M136 63 Q127 63 130 53 Q131 47 137 47 Q137 38 146 39 Q151 39 155 45 Q165 46 163 54 Q167 64 155 64Z"
      fill="#85AE7A" stroke="#618939" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M123 75 H142 M125 80 H141 M127 80 V85 M139 80 V85" stroke="#9D744E" stroke-width="2.7" stroke-linecap="round"/>
    <path d="M120 144 L141 124 L162 144 V162 H120Z" fill="#DEAE86" stroke="#9B715E" stroke-width="2.7" stroke-linejoin="round"/>
    <path d="M114 144 L141 123 L168 144" fill="none" stroke="#A46E79" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M136 162 V151 H146 V162 M125 151 H131 M151 151 H157" stroke="#708AA5" stroke-width="3" stroke-linecap="round"/>
    <path d="M141 124 V114 L151 118 L141 122" fill="#DA8E70" stroke="#A46E79" stroke-width="2" stroke-linejoin="round"/>
    <path d="M36 140 Q43 122 63 126 Q81 130 78 147 Q72 164 51 160 Q33 157 36 140Z" fill="#BDD5A9"/>
    <path d="M46 146 Q49 134 62 133 M63 152 Q67 151 70 147" fill="none" stroke="#8FAE86" stroke-width="3" stroke-linecap="round"/>
  `, ...panelGarden);
}

// Rounded numeral strokes keep counting cards independent of installed fonts.
const NUMERAL_PATHS = [
  'M20 5 C0 5 0 55 20 55 S40 5 20 5 Z',
  'M8 16 L21 5 V55 M10 55 H32',
  'M5 17 Q7 4 21 5 Q38 6 33 22 Q30 30 5 55 H35',
  'M6 11 Q30 -4 33 13 Q36 25 19 29 Q37 29 34 43 Q31 61 5 51',
  'M29 55 V5 L3 39 H37',
  'M34 6 H9 L6 29 Q20 19 31 29 Q44 47 26 54 Q15 59 5 50',
  'M30 6 Q7 9 5 36 C3 61 36 61 35 39 C34 19 10 20 5 36',
  'M4 6 H36 L14 55',
  'M20 29 C-1 24 2 4 20 5 C39 4 41 23 20 29 C-3 35 2 57 20 55 C40 57 43 36 20 29 Z',
  'M10 55 Q32 48 34 23 C36 -2 4 -1 5 21 C6 40 29 39 34 23',
];

function numberBadge(value, fill, stroke) {
  const digits = String(value).split('');
  const scale = digits.length === 3 ? 0.78 : digits.length === 2 ? 1.12 : 1.48;
  const width = 40 + (digits.length - 1) * 47;
  const strokes = digits.map((digit, index) =>
    `<path transform="translate(${index * 47} 0)" d="${NUMERAL_PATHS[digit]}"/>`).join('');
  return wrap(`<circle cx="100" cy="100" r="64" fill="${fill}" stroke="${stroke}" stroke-width="5"/>
    <g transform="translate(100 100) scale(${scale}) translate(${-width / 2} -30)"
      fill="none" stroke="#FFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${strokes}</g>`,
    '#FFF9EE', '#EFDFC5');
}

function rainbowSwatch() {
  const arcs = ['#EB595F', '#F79343', '#F8CE4E', '#5DBB73', '#53A9DB', '#926ACA'].map((color, i) => {
    const r = 72 - i * 9;
    return `<path d="M${100-r} 138 a${r} ${r} 0 0 1 ${2*r} 0" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round"/>`;
  });
  return wrap(arcs.join(''), '#EFFAFF', '#C6E3EF');
}

const ART = {
  pink: () => paintSwatch('#FF96BB', '#BE517E'),
  purple: () => paintSwatch('#9C63CF', '#633B92'),
  orange_color: () => paintSwatch('#FF963B', '#BF601E'),
  brown: () => paintSwatch('#995F3C', '#643E29'),
  black: () => paintSwatch('#252931', '#14161B'),
  white: () => paintSwatch('#FFFFFF', '#778592'),
  gray: () => paintSwatch('#868B92', '#555B63'),
  gold: () => paintSwatch('#DBAA29', '#A87913', true),
  silver: () => paintSwatch('#C3CCD5', '#778798', true),
  light_blue: () => paintSwatch('#9AD9F8', '#60A6CB'),
  dark_green: () => paintSwatch('#22643E', '#17472D'),
  rainbow_swatch: rainbowSwatch,
  num_0: () => numberBadge(0, '#447EC1', '#315F92'),
  num_11: () => numberBadge(11, '#179278', '#176D61'),
  num_13: () => numberBadge(13, '#9460B5', '#684683'),
  num_14: () => numberBadge(14, '#447EC1', '#315F92'),
  num_15: () => numberBadge(15, '#179278', '#176D61'),
  num_16: () => numberBadge(16, '#9460B5', '#684683'),
  num_17: () => numberBadge(17, '#447EC1', '#315F92'),
  num_18: () => numberBadge(18, '#179278', '#176D61'),
  num_19: () => numberBadge(19, '#9460B5', '#684683'),
  num_30: () => numberBadge(30, '#447EC1', '#315F92'),
  num_40: () => numberBadge(40, '#179278', '#176D61'),
  num_50: () => numberBadge(50, '#9460B5', '#684683'),
  num_60: () => numberBadge(60, '#447EC1', '#315F92'),
  num_100: () => numberBadge(100, '#179278', '#176D61'),
  shape_circle: () => wrap('<circle cx="100" cy="100" r="57" fill="#7FCAC4" stroke="#327D79" stroke-width="5" stroke-linejoin="round"/>'),
  shape_square: () => wrap('<rect x="45" y="45" width="110" height="110" rx="2" fill="#7FCAC4" stroke="#327D79" stroke-width="5" stroke-linejoin="round"/>'),
  shape_triangle: () => wrap('<path d="M100 40 L165 151 H35 Z" fill="#7FCAC4" stroke="#327D79" stroke-width="5" stroke-linejoin="round"/>'),
  shape_rectangle: () => wrap('<rect x="32" y="62" width="136" height="76" rx="2" fill="#7FCAC4" stroke="#327D79" stroke-width="5" stroke-linejoin="round"/>'),
  shape_heart: () => wrap('<path d="M100 157 Q33 111 37 77 C40 40 83 40 100 69 C119 40 161 40 164 77 Q168 111 100 157 Z" fill="#F58A94" stroke="#AD5565" stroke-width="5" stroke-linejoin="round"/>'),
  shape_oval: () => wrap('<ellipse cx="100" cy="100" rx="68" ry="44" fill="#7FCAC4" stroke="#327D79" stroke-width="5" stroke-linejoin="round"/>'),
  __proto__: null,
  height_tall: () => blockTower(4),
  height_short: () => blockTower(1),
  turn_my: () => diceTurn(false),
  turn_your: () => diceTurn(true),
  four_birds: () => wrap(`
    <path d="M27 122 H173 M38 136 H162 M47 92 V158 M78 92 V158 M112 92 V158 M148 92 V158"
      fill="none" stroke="#B3774F" stroke-width="8" stroke-linecap="round"/>
    ${[42, 80, 120, 157].map(x => `<text x="${x}" y="100" text-anchor="middle" font-size="31">🐦</text>`).join('')}
  `, '#ECFAFF', '#BFEAFF'),
  prep_front: () => wrap(`
    <rect x="60" y="71" width="80" height="68" rx="10" fill="#FFCD83" stroke="#9D633E" stroke-width="4"/>
    <path d="M54 82 L100 43 L146 82 Z" fill="#B46ED7" stroke="#664080" stroke-width="4"/>
    <circle cx="108" cy="133" r="28" fill="#FF87A9" stroke="#AA3A62" stroke-width="4"/>
    <ellipse cx="108" cy="164" rx="34" ry="5" fill="#CAB4F3"/>
  `, '#F3F0FF', '#D5C7FF'),
  prep_far: () => distanceArt(false),
  prep_close: () => distanceArt(true),
  // === 水果与食物 ===
  apple: () => wrap(`
    <path d="M100 58 Q103 34 118 28" fill="none" stroke="#7A4B2A" stroke-width="7" stroke-linecap="round"/>
    <path d="M105 46 Q128 30 140 46 Q124 62 105 46 Z" fill="#58C472" stroke="#2E8547" stroke-width="4"/>
    <path d="M100 62 C70 50, 40 76, 46 116 C52 154, 78 168, 100 158 C122 168, 148 154, 154 116 C160 76, 130 50, 100 62 Z" fill="#FF5A5F" stroke="#C8343B" stroke-width="5"/>
    <ellipse cx="74" cy="96" rx="10" ry="18" transform="rotate(-18 74 96)" fill="#FF9A9E" opacity="0.7"/>
    <circle cx="84" cy="112" r="5" fill="#4A2511"/><circle cx="116" cy="112" r="5" fill="#4A2511"/>
    <path d="M92 124 Q100 132 108 124" fill="none" stroke="#4A2511" stroke-width="4.5" stroke-linecap="round"/>
  `, '#FFF3F2', '#FFD4D4'),

  banana: () => wrap(`
    <path d="M52 138 C76 168, 146 156, 154 78 C156 60, 148 48, 138 46 C134 62, 126 108, 72 126 C58 130, 48 132, 52 138 Z" fill="#FFD93D" stroke="#D4A017" stroke-width="5" stroke-linejoin="round"/>
    <path d="M138 46 L146 36" stroke="#7A4B2A" stroke-width="7" stroke-linecap="round"/>
    <path d="M84 136 Q120 128 138 86" fill="none" stroke="#FFF4B8" stroke-width="6" stroke-linecap="round"/>
    <circle cx="102" cy="120" r="4.5" fill="#4A2E1B"/><circle cx="122" cy="112" r="4.5" fill="#4A2E1B"/>
    <path d="M108 126 Q116 131 122 123" fill="none" stroke="#4A2E1B" stroke-width="4" stroke-linecap="round"/>
  `, '#FFFBE6', '#FFE89E'),

  orange: () => wrap(`
    <circle cx="100" cy="112" r="54" fill="#FF922B" stroke="#D96B0B" stroke-width="5"/>
    <path d="M100 58 Q118 36 142 46 Q128 66 100 58 Z" fill="#58C472" stroke="#2E8547" stroke-width="4"/>
    <circle cx="76" cy="88" r="7" fill="#FFC078" opacity="0.8"/>
    <circle cx="128" cy="134" r="3" fill="#E87A14"/><circle cx="136" cy="122" r="3" fill="#E87A14"/>
    <circle cx="84" cy="110" r="5" fill="#4A2E1B"/><circle cx="116" cy="110" r="5" fill="#4A2E1B"/>
    <path d="M92 124 Q100 132 108 124" fill="none" stroke="#4A2E1B" stroke-width="4.5" stroke-linecap="round"/>
  `, '#FFF5E8', '#FFD8AD'),

  grape: () => wrap(`
    <path d="M100 42 Q110 26 126 30" fill="none" stroke="#7A4B2A" stroke-width="6" stroke-linecap="round"/>
    <path d="M98 46 Q74 34 68 52 Q84 62 98 46 Z" fill="#58C472" stroke="#2E8547" stroke-width="3.5"/>
    <circle cx="76" cy="78" r="20" fill="#9B6BFF" stroke="#6B3FD6" stroke-width="4"/>
    <circle cx="100" cy="74" r="20" fill="#A97FFF" stroke="#6B3FD6" stroke-width="4"/>
    <circle cx="124" cy="78" r="20" fill="#9B6BFF" stroke="#6B3FD6" stroke-width="4"/>
    <circle cx="84" cy="106" r="20" fill="#8C59F5" stroke="#6B3FD6" stroke-width="4"/>
    <circle cx="116" cy="106" r="20" fill="#8C59F5" stroke="#6B3FD6" stroke-width="4"/>
    <circle cx="100" cy="134" r="21" fill="#A97FFF" stroke="#6B3FD6" stroke-width="4"/>
    <circle cx="94" cy="131" r="3.5" fill="#3B1D73"/><circle cx="106" cy="131" r="3.5" fill="#3B1D73"/>
    <path d="M96 140 Q100 144 104 140" fill="none" stroke="#3B1D73" stroke-width="3" stroke-linecap="round"/>
  `, '#F7F2FF', '#DFCEFF'),

  milk: () => wrap(`
    <path d="M33 72 L48 44 H93 L105 72 Z" fill="#74C0FC" stroke="#3678A8" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M48 44 H93 V54 H48 Z" fill="#4DABF7" stroke="#3678A8" stroke-width="4"/>
    <rect x="33" y="72" width="72" height="86" rx="10" fill="#FFF" stroke="#3678A8" stroke-width="4.5"/>
    <rect x="36" y="94" width="66" height="33" fill="#A5D8FF"/>
    <circle cx="57" cy="108" r="4.5" fill="#23486A"/><circle cx="81" cy="108" r="4.5" fill="#23486A"/>
    <path d="M63 116 Q69 123 75 116" fill="none" stroke="#23486A" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M116 101 L121 151 Q140 161 159 151 L165 101 Z" fill="#DFF5FF"/>
    <path d="M118 118 Q140 124 163 118 L159 151 Q140 161 121 151 Z" fill="#FFF"/>
    <ellipse cx="140" cy="118" rx="22" ry="5" fill="#FFF" stroke="#C1DDEA" stroke-width="2"/>
    <path d="M116 101 L121 151 Q140 161 159 151 L165 101" fill="none" stroke="#4382AA" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="140.5" cy="101" rx="24.5" ry="6" fill="none" stroke="#4382AA" stroke-width="3.5"/>
  `, '#EFF8FF', '#C7E4FF'),

  water: () => wrap(`
    <path d="M62 66 L72 156 Q100 166 128 156 L138 66 Z" fill="#E3F6FF" stroke="#4AA8D8" stroke-width="5" stroke-linejoin="round"/>
    <path d="M67 96 Q84 86 100 96 T133 96 L128 154 Q100 164 72 154 Z" fill="#5BC8F5"/>
    <ellipse cx="100" cy="66" rx="38" ry="10" fill="#FFFFFF" stroke="#4AA8D8" stroke-width="4.5"/>
    <circle cx="88" cy="122" r="6" fill="#B8ECFF"/><circle cx="114" cy="134" r="4.5" fill="#B8ECFF"/>
    <path d="M148 44 Q162 66 148 76 Q134 66 148 44 Z" fill="#4CC3F7" stroke="#2A8FBD" stroke-width="3.5"/>
  `, '#ECFAFF', '#BFEAFF'),

  juice: () => wrap(`
    <path d="M116 40 L106 78" stroke="#FF6B6B" stroke-width="8" stroke-linecap="round"/>
    <path d="M116 40 L138 34" stroke="#FF6B6B" stroke-width="8" stroke-linecap="round"/>
    <path d="M64 72 L74 158 Q100 166 126 158 L136 72 Z" fill="#FFF2CC" stroke="#E09119" stroke-width="5"/>
    <path d="M68 92 L74 156 Q100 164 126 156 L132 92 Z" fill="#FFA94D"/>
    <circle cx="136" cy="72" r="20" fill="#FF922B" stroke="#D96B0B" stroke-width="4"/>
    <circle cx="136" cy="72" r="13" fill="#FFD8A8"/>
    <circle cx="88" cy="124" r="4.5" fill="#5A3000"/><circle cx="112" cy="124" r="4.5" fill="#5A3000"/>
    <path d="M94 134 Q100 140 106 134" fill="none" stroke="#5A3000" stroke-width="4" stroke-linecap="round"/>
  `, '#FFF6E5', '#FFE0A3'),

  egg: () => wrap(`
    <path d="M100 42 C66 42, 48 92, 54 128 C60 158, 78 166, 100 166 C122 166, 140 158, 146 128 C152 92, 134 42, 100 42 Z" fill="#FFF8E7" stroke="#D9B37C" stroke-width="5"/>
    <circle cx="100" cy="116" r="22" fill="#FFD43B" opacity="0.3"/>
    <circle cx="85" cy="108" r="5.5" fill="#4A2E1B"/><circle cx="115" cy="108" r="5.5" fill="#4A2E1B"/>
    <ellipse cx="73" cy="118" rx="7" ry="4.5" fill="#FFA8A8" opacity="0.7"/>
    <ellipse cx="127" cy="118" rx="7" ry="4.5" fill="#FFA8A8" opacity="0.7"/>
    <path d="M92 122 Q100 130 108 122" fill="none" stroke="#4A2E1B" stroke-width="4.5" stroke-linecap="round"/>
  `, '#FFFDF4', '#F5E1B8'),

  bread: () => wrap(`
    <path d="M54 88 C38 72, 50 44, 78 48 C92 40, 108 40, 122 48 C150 44, 162 72, 146 88 L146 150 Q146 162 132 162 L68 162 Q54 162 54 150 Z" fill="#D9944A" stroke="#9C5E22" stroke-width="5"/>
    <path d="M64 92 C54 80, 62 58, 82 60 C94 54, 106 54, 118 60 C138 58, 146 80, 136 92 L136 146 Q136 152 128 152 L72 152 Q64 152 64 146 Z" fill="#FFF0C9"/>
    <circle cx="86" cy="108" r="5" fill="#5A3514"/><circle cx="114" cy="108" r="5" fill="#5A3514"/>
    <path d="M93 120 Q100 127 107 120" fill="none" stroke="#5A3514" stroke-width="4" stroke-linecap="round"/>
  `, '#FFF7EA', '#F5D5A6'),

  cake: () => wrap(`
    <rect x="94" y="42" width="12" height="32" rx="4" fill="#74C0FC" stroke="#3B8AC4" stroke-width="3.5"/>
    <path d="M100 22 Q110 34 100 42 Q90 34 100 22 Z" fill="#FFD43B" stroke="#F08C00" stroke-width="3"/>
    <rect x="46" y="76" width="108" height="78" rx="16" fill="#FFE0B5" stroke="#C98A4B" stroke-width="5"/>
    <path d="M46 92 Q64 112 82 94 Q100 112 118 94 Q136 112 154 92 L154 76 Q154 68 140 68 L60 68 Q46 68 46 76 Z" fill="#FF85A1" stroke="#D94E70" stroke-width="4"/>
    <circle cx="72" cy="82" r="5" fill="#FFF"/><circle cx="100" cy="84" r="5" fill="#FFD43B"/><circle cx="128" cy="82" r="5" fill="#74C0FC"/>
    <rect x="36" y="150" width="128" height="14" rx="7" fill="#FFFFFF" stroke="#D0C4B8" stroke-width="4"/>
  `, '#FFF2F6', '#FFD1DF'),

  icecream: () => wrap(`
    <path d="M72 106 L100 172 L128 106 Z" fill="#F0B36B" stroke="#B8762D" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="82" y1="126" x2="114" y2="126" stroke="#C98A42" stroke-width="3.5"/>
    <line x1="90" y1="146" x2="108" y2="146" stroke="#C98A42" stroke-width="3.5"/>
    <circle cx="80" cy="94" r="24" fill="#9CE5B4" stroke="#47A86A" stroke-width="4"/>
    <circle cx="120" cy="94" r="24" fill="#FFE07D" stroke="#D9A31E" stroke-width="4"/>
    <circle cx="100" cy="68" r="28" fill="#FF8FA3" stroke="#D9536F" stroke-width="4.5"/>
    <circle cx="100" cy="38" r="9" fill="#FF4D4F" stroke="#B82528" stroke-width="3"/>
  `, '#FFF3F7', '#FFD4E2'),

  // === 动物好朋友 ===
  dog: () => wrap(dogDrawing, '#FFF8EC', '#FFE0B2'),

  cat: () => wrap(catDrawing, '#FFF6EB', '#FFDAA8'),

  duck: () => wrap(`
    <ellipse cx="104" cy="134" rx="48" ry="30" fill="#FFE047" stroke="#D19A00" stroke-width="4.5"/>
    <circle cx="84" cy="84" r="32" fill="#FFE047" stroke="#D19A00" stroke-width="4.5"/>
    <ellipse cx="52" cy="90" rx="18" ry="10" fill="#FF922B" stroke="#C9640A" stroke-width="4"/>
    <path d="M92 128 Q116 118 134 134 Q112 146 92 128 Z" fill="#FFD014" stroke="#D19A00" stroke-width="3.5"/>
    <circle cx="76" cy="78" r="6" fill="#3D2614"/><circle cx="78" cy="76" r="2" fill="#FFF"/>
    <path d="M40 164 Q60 156 80 164 T120 164 T160 164" fill="none" stroke="#66C7F4" stroke-width="6" stroke-linecap="round"/>
  `, '#FFFCE8', '#FFEBA3'),

  two_ducks: () => wrap(`
    <g transform="translate(0,29) scale(0.67)">
      <ellipse cx="104" cy="134" rx="44" ry="28" fill="#FFE047" stroke="#D19A00" stroke-width="5"/>
      <circle cx="84" cy="86" r="30" fill="#FFE047" stroke="#D19A00" stroke-width="5"/>
      <ellipse cx="54" cy="92" rx="16" ry="9" fill="#FF922B" stroke="#C9640A" stroke-width="4"/>
      <circle cx="76" cy="80" r="6" fill="#3D2614"/>
    </g>
    <g transform="translate(76,45) scale(0.67)">
      <ellipse cx="104" cy="134" rx="44" ry="28" fill="#FFE047" stroke="#D19A00" stroke-width="5"/>
      <circle cx="84" cy="86" r="30" fill="#FFE047" stroke="#D19A00" stroke-width="5"/>
      <ellipse cx="54" cy="92" rx="16" ry="9" fill="#FF922B" stroke="#C9640A" stroke-width="4"/>
      <circle cx="76" cy="80" r="6" fill="#3D2614"/>
    </g>
    <path d="M26 148 Q45 141 65 148 T105 148 M98 160 Q117 153 137 160 T177 160" fill="none" stroke="#66C7F4" stroke-width="5" stroke-linecap="round"/>
  `, '#FFFCE8', '#FFEBA3'),

  pig: () => wrap(`
    <polygon points="48,74 58,42 84,64" fill="#FFB3C6" stroke="#D46A87" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="152,74 142,42 116,64" fill="#FFB3C6" stroke="#D46A87" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="100" cy="110" r="54" fill="#FFC2D1" stroke="#D46A87" stroke-width="4.5"/>
    <ellipse cx="100" cy="122" rx="24" ry="17" fill="#FF9EB5" stroke="#D46A87" stroke-width="4"/>
    <ellipse cx="92" cy="122" rx="4.5" ry="6.5" fill="#9E3B56"/>
    <ellipse cx="108" cy="122" rx="4.5" ry="6.5" fill="#9E3B56"/>
    <circle cx="78" cy="94" r="6.5" fill="#4A2530"/><circle cx="122" cy="94" r="6.5" fill="#4A2530"/>
  `, '#FFF2F6', '#FFD0DF'),

  cow: () => wrap(`
    <ellipse cx="46" cy="82" rx="18" ry="11" transform="rotate(-20 46 82)" fill="#4A4A4A"/>
    <ellipse cx="154" cy="82" rx="18" ry="11" transform="rotate(20 154 82)" fill="#4A4A4A"/>
    <path d="M68 62 Q64 42 76 46" fill="none" stroke="#E6C28A" stroke-width="9" stroke-linecap="round"/>
    <path d="M132 62 Q136 42 124 46" fill="none" stroke="#E6C28A" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="100" cy="108" rx="52" ry="48" fill="#FFFFFF" stroke="#4A4A4A" stroke-width="4.5"/>
    <path d="M62 74 Q84 74 78 96 Q62 104 54 90 Z" fill="#4A4A4A"/>
    <ellipse cx="100" cy="130" rx="36" ry="22" fill="#FFCBD6" stroke="#D47E92" stroke-width="4"/>
    <circle cx="88" cy="128" r="4.5" fill="#7A3C4C"/><circle cx="112" cy="128" r="4.5" fill="#7A3C4C"/>
    <circle cx="80" cy="96" r="6" fill="#333"/><circle cx="120" cy="96" r="6" fill="#333"/>
  `, '#F6FAF2', '#CFE8BA'),

  bird: () => wrap(`
    <path d="M142 110 L170 92 L162 118 Z" fill="#339AF0" stroke="#1C6BB5" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="102" cy="112" rx="46" ry="38" fill="#5BC8F5" stroke="#1C6BB5" stroke-width="4.5"/>
    <path d="M96 108 Q124 94 134 118 Q112 132 96 108 Z" fill="#339AF0" stroke="#1C6BB5" stroke-width="3.5"/>
    <polygon points="56,104 34,114 58,122" fill="#FFA94D" stroke="#CC6E00" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="78" cy="98" r="6.5" fill="#23374D"/><circle cx="80" cy="96" r="2.2" fill="#FFF"/>
    <line x1="94" y1="150" x2="90" y2="168" stroke="#E07A18" stroke-width="5" stroke-linecap="round"/>
    <line x1="112" y1="150" x2="116" y2="168" stroke="#E07A18" stroke-width="5" stroke-linecap="round"/>
  `, '#EEFAFF', '#C2EBFF'),

  fish: () => wrap(`
    <polygon points="138,108 172,76 168,140" fill="#FF8787" stroke="#C94545" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="96" cy="108" rx="52" ry="34" fill="#FF9F43" stroke="#C96A14" stroke-width="4.5"/>
    <path d="M98 76 Q88 108 98 140" fill="none" stroke="#FFF4D6" stroke-width="9" stroke-linecap="round"/>
    <circle cx="68" cy="100" r="6.5" fill="#2B2D42"/><circle cx="70" cy="98" r="2.2" fill="#FFF"/>
    <circle cx="38" cy="76" r="7" fill="#A5E3FF" stroke="#4AA8D8" stroke-width="3"/>
    <circle cx="50" cy="56" r="5" fill="#A5E3FF" stroke="#4AA8D8" stroke-width="3"/>
  `, '#EBF9FF', '#BAE7FF'),

  rabbit: () => wrap(`
    <ellipse cx="76" cy="56" rx="14" ry="36" transform="rotate(-10 76 56)" fill="#FFFFFF" stroke="#C7B6C7" stroke-width="4.5"/>
    <ellipse cx="76" cy="58" rx="7" ry="22" transform="rotate(-10 76 58)" fill="#FFC2D4"/>
    <ellipse cx="124" cy="56" rx="14" ry="36" transform="rotate(10 124 56)" fill="#FFFFFF" stroke="#C7B6C7" stroke-width="4.5"/>
    <ellipse cx="124" cy="58" rx="7" ry="22" transform="rotate(10 124 58)" fill="#FFC2D4"/>
    <ellipse cx="100" cy="122" rx="48" ry="42" fill="#FFFFFF" stroke="#C7B6C7" stroke-width="4.5"/>
    <circle cx="82" cy="114" r="6.5" fill="#4A2E3B"/><circle cx="118" cy="114" r="6.5" fill="#4A2E3B"/>
    <polygon points="94,126 106,126 100,133" fill="#FF85A1"/>
    <ellipse cx="66" cy="126" rx="8" ry="5" fill="#FFC2D4"/>
    <ellipse cx="134" cy="126" rx="8" ry="5" fill="#FFC2D4"/>
  `, '#FFF5FA', '#FAD2E6'),

  bear: () => wrap(`
    <circle cx="58" cy="64" r="20" fill="#B5753C" stroke="#7A481D" stroke-width="4.5"/>
    <circle cx="58" cy="64" r="10" fill="#FFE0B5"/>
    <circle cx="142" cy="64" r="20" fill="#B5753C" stroke="#7A481D" stroke-width="4.5"/>
    <circle cx="142" cy="64" r="10" fill="#FFE0B5"/>
    <circle cx="100" cy="110" r="52" fill="#C9884B" stroke="#7A481D" stroke-width="4.5"/>
    <ellipse cx="100" cy="124" rx="24" ry="18" fill="#FFF0D4"/>
    <ellipse cx="100" cy="116" rx="9" ry="6.5" fill="#4A2E1B"/>
    <circle cx="80" cy="100" r="6.5" fill="#4A2E1B"/><circle cx="120" cy="100" r="6.5" fill="#4A2E1B"/>
    <path d="M92 129 Q100 137 108 129" fill="none" stroke="#4A2E1B" stroke-width="4" stroke-linecap="round"/>
  `, '#FFF8EE', '#F3D7B3'),

  lion: () => wrap(`
    <circle cx="100" cy="108" r="60" fill="#E87A24" stroke="#B3540E" stroke-width="5" stroke-dasharray="18 6"/>
    <circle cx="100" cy="108" r="54" fill="#F08C2D"/>
    <circle cx="100" cy="110" r="40" fill="#FFD166" stroke="#C98A1A" stroke-width="4"/>
    <circle cx="85" cy="102" r="5.5" fill="#4A2E1B"/><circle cx="115" cy="102" r="5.5" fill="#4A2E1B"/>
    <polygon points="94,114 106,114 100,121" fill="#8C4A19"/>
    <path d="M90 126 Q100 134 110 126" fill="none" stroke="#4A2E1B" stroke-width="4" stroke-linecap="round"/>
  `, '#FFF6E6', '#FFD9A0'),

  zebra: () => wrap(`
    <ellipse cx="64" cy="60" rx="11" ry="22" transform="rotate(-15 64 60)" fill="#FFF" stroke="#333" stroke-width="4.5"/>
    <ellipse cx="136" cy="60" rx="11" ry="22" transform="rotate(15 136 60)" fill="#FFF" stroke="#333" stroke-width="4.5"/>
    <ellipse cx="100" cy="112" rx="48" ry="50" fill="#FFFFFF" stroke="#333333" stroke-width="4.5"/>
    <path d="M62 90 L86 96 L60 108 Z" fill="#333"/><path d="M138 90 L114 96 L140 108 Z" fill="#333"/>
    <path d="M94 62 L106 62 L100 84 Z" fill="#333"/>
    <ellipse cx="100" cy="138" rx="30" ry="20" fill="#E6E6E6" stroke="#333" stroke-width="4"/>
    <circle cx="82" cy="104" r="6" fill="#222"/><circle cx="118" cy="104" r="6" fill="#222"/>
    <circle cx="90" cy="138" r="4" fill="#333"/><circle cx="110" cy="138" r="4" fill="#333"/>
  `, '#F7F8FA', '#D6DCE5'),

  // === 颜色与数字 ===
  red: () => paintSwatch('#FF4D4F', '#C42529'),
  blue: () => paintSwatch('#339AF0', '#1864AB'),
  yellow: () => paintSwatch('#FFD43B', '#B98600'),
  green: () => paintSwatch('#40C057', '#2B8A3E'),

  num_1: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#FF8787" stroke="#E05252" stroke-width="5"/>
    <text x="100" y="128" text-anchor="middle" font-size="88" font-weight="900" fill="#FFF">1</text>
    <circle cx="154" cy="48" r="10" fill="#FFD43B"/>
  `, '#FFF2F2', '#FFD0D0'),

  num_2: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#FFA94D" stroke="#D97B16" stroke-width="5"/>
    <text x="100" y="128" text-anchor="middle" font-size="88" font-weight="900" fill="#FFF">2</text>
    <circle cx="48" cy="48" r="9" fill="#FFD43B"/><circle cx="152" cy="48" r="9" fill="#FFD43B"/>
  `, '#FFF6EB', '#FFE0B8'),

  num_3: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#51CF66" stroke="#2F9E44" stroke-width="5"/>
    <text x="100" y="128" text-anchor="middle" font-size="88" font-weight="900" fill="#FFF">3</text>
    <circle cx="62" cy="42" r="8" fill="#FFD43B"/><circle cx="100" cy="34" r="8" fill="#FFD43B"/><circle cx="138" cy="42" r="8" fill="#FFD43B"/>
  `, '#EFFCF1', '#C2F0C9'),

  num_4: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#4DABF7" stroke="#1C7ED6" stroke-width="5"/>
    <text x="100" y="128" text-anchor="middle" font-size="88" font-weight="900" fill="#FFF">4</text>
  `, '#EDF7FF', '#BFE2FF'),

  num_5: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#9775FA" stroke="#6741D9" stroke-width="5"/>
    <text x="100" y="128" text-anchor="middle" font-size="88" font-weight="900" fill="#FFF">5</text>
  `, '#F5F0FF', '#D9C7FF'),

  // === 身体与家人 ===
  eyes: () => wrap(`
    <ellipse cx="70" cy="104" rx="28" ry="34" fill="#FFFFFF" stroke="#4A4A4A" stroke-width="5"/>
    <ellipse cx="130" cy="104" rx="28" ry="34" fill="#FFFFFF" stroke="#4A4A4A" stroke-width="5"/>
    <circle cx="74" cy="106" r="14" fill="#3B8AC4"/><circle cx="74" cy="106" r="7" fill="#1F2937"/><circle cx="79" cy="100" r="4" fill="#FFF"/>
    <circle cx="134" cy="106" r="14" fill="#3B8AC4"/><circle cx="134" cy="106" r="7" fill="#1F2937"/><circle cx="139" cy="100" r="4" fill="#FFF"/>
    <path d="M48 64 Q70 52 92 64" fill="none" stroke="#6E4B2F" stroke-width="6" stroke-linecap="round"/>
    <path d="M108 64 Q130 52 152 64" fill="none" stroke="#6E4B2F" stroke-width="6" stroke-linecap="round"/>
  `, '#F2F9FF', '#CBE6FF'),

  nose: () => wrap(`
    <circle cx="100" cy="104" r="56" fill="#FFE3C2" stroke="#E0B082" stroke-width="4.5"/>
    <path d="M98 76 Q82 116 98 124 Q118 126 112 104" fill="#FFCC99" stroke="#C97E4B" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="68" cy="118" rx="10" ry="6" fill="#FFA8A8" opacity="0.65"/>
    <ellipse cx="132" cy="118" rx="10" ry="6" fill="#FFA8A8" opacity="0.65"/>
  `, '#FFF7EE', '#FCD9B6'),

  mouth: () => wrap(`
    <path d="M46 96 Q100 66 154 96 Q142 154 100 154 Q58 154 46 96 Z" fill="#FF6B7B" stroke="#C93849" stroke-width="5" stroke-linejoin="round"/>
    <path d="M62 98 Q100 112 138 98 L134 114 Q100 124 66 114 Z" fill="#FFFFFF"/>
    <path d="M74 142 Q100 126 126 142 Q100 154 74 142 Z" fill="#FF99A8"/>
  `, '#FFF2F4', '#FFD1D9'),

  ears: () => wrap(`
    ${ear}<g transform="translate(200 0) scale(-1 1)">${ear}</g>
  `, '#F2FBF6', '#C6F0DA'),

  hands: () => wrap(`
    <g transform="translate(94 47) scale(-.91 .91) rotate(12 40 52)">${openHand}</g>
    <g transform="translate(106 47) scale(.91) rotate(12 40 52)">${openHand}</g>
    <path d="M33 55 Q25 61 22 71 M167 55 Q175 61 178 71" fill="none" stroke="#EC9F3F" stroke-width="4" stroke-linecap="round"/>
  `, '#FFF8EE', '#F7DAB7'),

  wash_hands: () => wrap(`
    <g transform="translate(53 81) rotate(48 36 52)">${openHand}</g>
    <g transform="translate(145 77) scale(-.91 .91) rotate(48 36 52)">${openHand}</g>
    <g stroke="#4EADDB" fill="#E3F6FF" stroke-width="3">
      <circle cx="65" cy="67" r="12"/><circle cx="103" cy="53" r="16"/><circle cx="142" cy="74" r="9"/>
      <circle cx="90" cy="115" r="10"/><circle cx="108" cy="99" r="12"/><circle cx="123" cy="116" r="9"/>
    </g>
    <path d="M98 49 Q99 44 104 44 M104 97 Q105 93 109 93" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round"/>
  `, '#ECFAFF', '#BFEAFF'),

  mommy: () => wrap(`
    <path d="M46 116 C44 56, 68 38, 100 38 C132 38, 156 56, 154 116 C152 146, 142 158, 132 158 L68 158 C58 158, 48 146, 46 116 Z" fill="#6E452B"/>
    <circle cx="100" cy="100" r="40" fill="#FFE3C8" stroke="#C99268" stroke-width="4"/>
    <path d="M62 84 Q100 58 138 84" fill="#6E452B"/>
    <circle cx="86" cy="100" r="5" fill="#4A2E1B"/><circle cx="114" cy="100" r="5" fill="#4A2E1B"/>
    <path d="M90 116 Q100 126 110 116" fill="none" stroke="#D95B6E" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M64 166 Q100 142 136 166 Z" fill="#FF85A1"/>
    <text x="142" y="64" font-size="24">💖</text>
  `, '#FFF3F6', '#FFD1DF'),

  daddy: () => wrap(`
    <path d="M58 88 C58 48, 80 42, 100 42 C120 42, 142 48, 142 88 Z" fill="#4A3525"/>
    <circle cx="100" cy="104" r="42" fill="#FFD9B8" stroke="#C48B5C" stroke-width="4"/>
    <rect x="70" y="92" width="24" height="16" rx="6" fill="none" stroke="#3B5998" stroke-width="4"/>
    <rect x="106" y="92" width="24" height="16" rx="6" fill="none" stroke="#3B5998" stroke-width="4"/>
    <line x1="94" y1="100" x2="106" y2="100" stroke="#3B5998" stroke-width="4"/>
    <circle cx="82" cy="100" r="4" fill="#333"/><circle cx="118" cy="100" r="4" fill="#333"/>
    <path d="M88 122 Q100 132 112 122" fill="none" stroke="#4A2E1B" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M60 168 Q100 144 140 168 Z" fill="#4DABF7"/>
  `, '#EEF7FF', '#C4E2FF'),

  baby: () => wrap(`
    <circle cx="100" cy="106" r="46" fill="#FFE6CC" stroke="#D49B6A" stroke-width="4.5"/>
    <path d="M98 60 Q92 40 108 42 Q104 52 102 60" fill="none" stroke="#7A4B2A" stroke-width="5" stroke-linecap="round"/>
    <circle cx="82" cy="100" r="6" fill="#4A2E1B"/><circle cx="118" cy="100" r="6" fill="#4A2E1B"/>
    <ellipse cx="68" cy="112" rx="8" ry="5" fill="#FF9EB5" opacity="0.7"/>
    <ellipse cx="132" cy="112" rx="8" ry="5" fill="#FF9EB5" opacity="0.7"/>
    <circle cx="100" cy="124" r="11" fill="#74C0FC" stroke="#3B8AC4" stroke-width="3.5"/>
    <circle cx="100" cy="124" r="4.5" fill="#FFF"/>
  `, '#FFF9EE', '#FFE4B8'),

  // === 玩具与交通 ===
  ball: () => wrap(`
    <circle cx="100" cy="100" r="56" fill="#FF6B6B" stroke="#C93B3B" stroke-width="5"/>
    <path d="M60 60 Q100 100 60 140" fill="none" stroke="#FFD43B" stroke-width="14"/>
    <path d="M140 60 Q100 100 140 140" fill="none" stroke="#4DABF7" stroke-width="14"/>
    <circle cx="100" cy="100" r="56" fill="none" stroke="#C93B3B" stroke-width="5"/>
    <circle cx="100" cy="100" r="14" fill="#FFFFFF" stroke="#C93B3B" stroke-width="4"/>
  `, '#FFF4F4', '#FFD2D2'),

  car: () => wrap(`
    <path d="M58 96 L74 64 L126 64 L142 96 Z" fill="#FF6B6B" stroke="#C93838" stroke-width="5" stroke-linejoin="round"/>
    <path d="M78 72 L96 72 L96 94 L68 94 Z" fill="#D0F0FF"/>
    <path d="M104 72 L122 72 L132 94 L104 94 Z" fill="#D0F0FF"/>
    <rect x="34" y="96" width="132" height="42" rx="16" fill="#FF5A5F" stroke="#C93838" stroke-width="5"/>
    <circle cx="68" cy="140" r="17" fill="#3B4252" stroke="#1E222B" stroke-width="4"/>
    <circle cx="68" cy="140" r="7" fill="#E5E9F0"/>
    <circle cx="132" cy="140" r="17" fill="#3B4252" stroke="#1E222B" stroke-width="4"/>
    <circle cx="132" cy="140" r="7" fill="#E5E9F0"/>
    <circle cx="154" cy="114" r="6" fill="#FFE066"/>
  `, '#FFF3F3', '#FFD2D2'),

  blue_car: () => wrap(`
    <path d="M58 96 L74 64 L126 64 L142 96 Z" fill="#4DABF7" stroke="#1C7ED6" stroke-width="5" stroke-linejoin="round"/>
    <path d="M78 72 L96 72 L96 94 L68 94 Z" fill="#E7F5FF"/>
    <path d="M104 72 L122 72 L132 94 L104 94 Z" fill="#E7F5FF"/>
    <rect x="34" y="96" width="132" height="42" rx="16" fill="#339AF0" stroke="#1C7ED6" stroke-width="5"/>
    <circle cx="68" cy="140" r="17" fill="#3B4252" stroke="#1E222B" stroke-width="4"/>
    <circle cx="68" cy="140" r="7" fill="#E5E9F0"/>
    <circle cx="132" cy="140" r="17" fill="#3B4252" stroke="#1E222B" stroke-width="4"/>
    <circle cx="132" cy="140" r="7" fill="#E5E9F0"/>
    <circle cx="154" cy="114" r="6" fill="#FFE066"/>
  `, '#EDF7FF', '#BDE0FF'),

  bus: () => wrap(`
    <rect x="34" y="64" width="132" height="74" rx="16" fill="#FFD43B" stroke="#CC8E00" stroke-width="5"/>
    <rect x="46" y="78" width="26" height="24" rx="6" fill="#D0F0FF" stroke="#74C0FC" stroke-width="3"/>
    <rect x="80" y="78" width="26" height="24" rx="6" fill="#D0F0FF" stroke="#74C0FC" stroke-width="3"/>
    <rect x="114" y="78" width="38" height="24" rx="6" fill="#D0F0FF" stroke="#74C0FC" stroke-width="3"/>
    <rect x="34" y="112" width="132" height="10" fill="#FF922B"/>
    <circle cx="66" cy="140" r="16" fill="#3B4252"/><circle cx="66" cy="140" r="6" fill="#FFF"/>
    <circle cx="136" cy="140" r="16" fill="#3B4252"/><circle cx="136" cy="140" r="6" fill="#FFF"/>
  `, '#FFFBE6', '#FFE599'),

  train: () => wrap(`
    <circle cx="62" cy="48" r="12" fill="#E9ECEF"/><circle cx="80" cy="36" r="15" fill="#E9ECEF"/>
    <rect x="52" y="62" width="18" height="26" rx="4" fill="#495057"/>
    <rect x="108" y="60" width="52" height="76" rx="10" fill="#51CF66" stroke="#2B8A3E" stroke-width="4.5"/>
    <rect x="118" y="72" width="32" height="24" rx="6" fill="#D0F0FF"/>
    <rect x="40" y="88" width="76" height="48" rx="12" fill="#4DABF7" stroke="#1C7ED6" stroke-width="4.5"/>
    <circle cx="64" cy="140" r="15" fill="#FF6B6B" stroke="#C92A2A" stroke-width="4"/>
    <circle cx="102" cy="140" r="15" fill="#FF6B6B" stroke="#C92A2A" stroke-width="4"/>
    <circle cx="140" cy="140" r="15" fill="#FF6B6B" stroke="#C92A2A" stroke-width="4"/>
  `, '#EFFAF2', '#C3EFCF'),

  van: () => wrap(`
    <path d="M36 136 L36 78 Q36 62 54 62 L124 62 Q144 62 152 84 L164 102 L164 136 Z" fill="#63E6BE" stroke="#12B886" stroke-width="5" stroke-linejoin="round"/>
    <rect x="50" y="76" width="32" height="26" rx="6" fill="#E7F5FF"/>
    <rect x="92" y="76" width="36" height="26" rx="6" fill="#E7F5FF"/>
    <circle cx="68" cy="140" r="16" fill="#3B4252"/><circle cx="68" cy="140" r="6" fill="#FFF"/>
    <circle cx="136" cy="140" r="16" fill="#3B4252"/><circle cx="136" cy="140" r="6" fill="#FFF"/>
  `, '#EEFCF7', '#B5F2DD'),

  plane: () => wrap(`
    <path d="M36 106 L142 74 Q166 68 164 84 Q162 96 140 104 L48 126 Z" fill="#FFFFFF" stroke="#339AF0" stroke-width="5" stroke-linejoin="round"/>
    <path d="M84 96 L112 50 L128 54 L110 92 Z" fill="#FF6B6B" stroke="#C93838" stroke-width="4"/>
    <path d="M82 114 L118 148 L134 142 L106 110 Z" fill="#FF6B6B" stroke="#C93838" stroke-width="4"/>
    <circle cx="132" cy="88" r="6" fill="#74C0FC"/><circle cx="112" cy="94" r="6" fill="#74C0FC"/>
  `, '#EDF7FF', '#C2E3FF'),

  boat: () => wrap(`
    <line x1="100" y1="42" x2="100" y2="116" stroke="#8C5423" stroke-width="6" stroke-linecap="round"/>
    <polygon points="104,46 150,104 104,104" fill="#FF8787" stroke="#C93838" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="96,58 60,104 96,104" fill="#FFD43B" stroke="#D99B00" stroke-width="4" stroke-linejoin="round"/>
    <path d="M44 114 L156 114 L140 148 L60 148 Z" fill="#4DABF7" stroke="#1C7ED6" stroke-width="5" stroke-linejoin="round"/>
    <path d="M34 156 Q56 146 78 156 T122 156 T166 156" fill="none" stroke="#339AF0" stroke-width="6" stroke-linecap="round"/>
  `, '#EDF8FF', '#BCE4FF'),

  book: () => wrap(`
    <path d="M38 64 Q72 52 100 68 Q128 52 162 64 L162 146 Q128 134 100 150 Q72 134 38 146 Z" fill="#FFFFFF" stroke="#5C7CFA" stroke-width="5" stroke-linejoin="round"/>
    <line x1="100" y1="68" x2="100" y2="150" stroke="#5C7CFA" stroke-width="4"/>
    <polygon points="70,88 76,100 88,102 78,110 81,122 70,116 59,122 62,110 52,102 64,100" fill="#FFD43B"/>
    <line x1="116" y1="90" x2="146" y2="90" stroke="#ADB5BD" stroke-width="5" stroke-linecap="round"/>
    <line x1="116" y1="108" x2="146" y2="108" stroke="#ADB5BD" stroke-width="5" stroke-linecap="round"/>
    <line x1="116" y1="126" x2="138" y2="126" stroke="#ADB5BD" stroke-width="5" stroke-linecap="round"/>
  `, '#F2F5FF', '#CFD9FF'),

  kite: () => wrap(`
    <path d="M100 132 Q122 154 96 170" fill="none" stroke="#ADB5BD" stroke-width="4.5" stroke-linecap="round"/>
    <polygon points="100,34 148,84 100,136 52,84" fill="#FF6B81" stroke="#C93850" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="100,34 148,84 100,84" fill="#FFD43B"/>
    <polygon points="100,84 52,84 100,136" fill="#4DABF7"/>
    <line x1="100" y1="34" x2="100" y2="136" stroke="#FFF" stroke-width="3.5"/>
    <line x1="52" y1="84" x2="148" y2="84" stroke="#FFF" stroke-width="3.5"/>
  `, '#FFF3F6', '#FFD0DC'),

  box: () => wrap(`
    ${openBoxBack}${openBoxFront}
  `, '#FFF5F2', '#FFD6C9'),

  queen: () => wrap(`
    <path d="M51 128 Q45 57 100 57 Q155 57 149 128 L158 149 H42 Z" fill="#61403B" stroke="#482D35" stroke-width="4"/>
    <path d="M47 164 Q54 141 85 135 H115 Q146 141 153 164 Z" fill="#8A64D7" stroke="#654396" stroke-width="4"/>
    <path d="M79 136 L100 156 L121 136" fill="none" stroke="#FFD665" stroke-width="5" stroke-linecap="round"/>
    <path d="M65 94 Q90 91 107 77 Q117 90 135 96 V107 Q133 137 100 141 Q67 137 65 107 Z" fill="#E9B489" stroke="#A46946" stroke-width="3.5"/>
    <circle cx="87" cy="106" r="4.3" fill="#3D2734"/><circle cx="113" cy="106" r="4.3" fill="#3D2734"/>
    <path d="M91 120 Q100 128 109 120" fill="none" stroke="#8C3D54" stroke-width="4" stroke-linecap="round"/>
    <circle cx="64" cy="119" r="5" fill="#FFDA69"/><circle cx="136" cy="119" r="5" fill="#FFDA69"/>
    <path d="M67 71 L60 42 L82 54 L100 34 L118 54 L140 42 L133 71 Z" fill="#FFD43B" stroke="#AC6B12" stroke-width="4" stroke-linejoin="round"/>
    <path d="M100 51 L107 59 L100 66 L93 59 Z" fill="#CC5CA7"/>
  `, '#FFFBE6', '#FFE699'),

  umbrella: () => wrap(`
    <path d="M100 44 L100 148 Q100 164 86 164 Q74 164 74 152" fill="none" stroke="#8C5423" stroke-width="7" stroke-linecap="round"/>
    <path d="M40 108 C40 64, 160 64, 160 108 Q140 96 120 108 Q100 96 80 108 Q60 96 40 108 Z" fill="#9775FA" stroke="#6741D9" stroke-width="5" stroke-linejoin="round"/>
    <path d="M80 108 C80 68, 120 68, 120 108 Q100 96 80 108 Z" fill="#FFD43B"/>
  `, '#F6F2FF', '#DCD0FF'),

  // === 穿衣服 ===
  shoes: () => wrap(`
    <g transform="translate(30 63) rotate(-12 40 30)">${shoe}</g>
    <g transform="translate(87 102) rotate(-12 40 30)">${shoe}</g>
  `, '#EDF7FF', '#C2E2FF'),

  socks: () => wrap(`
    <g transform="translate(30 48) rotate(-9 30 55)">${sock}</g>
    <g transform="translate(100 53) rotate(9 30 55)">${sock}</g>
  `, '#FFF3F3', '#FFD2D2'),

  hat: () => wrap(`
    <ellipse cx="100" cy="134" rx="66" ry="20" fill="#FFD43B" stroke="#D99B00" stroke-width="5"/>
    <path d="M56 130 C56 72, 144 72, 144 130 Z" fill="#FFE066" stroke="#D99B00" stroke-width="5"/>
    <path d="M57 118 Q100 130 143 118 L144 130 Q100 142 56 130 Z" fill="#FF6B81"/>
  `, '#FFFCE8', '#FFEBA3'),

  shirt: () => wrap(`
    <path d="M64 54 L36 78 L52 104 L68 92 L68 156 L132 156 L132 92 L148 104 L164 78 L136 54 Q100 72 64 54 Z" fill="#51CF66" stroke="#2B8A3E" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="100,88 105,100 118,101 108,110 111,122 100,115 89,122 92,110 82,101 95,100" fill="#FFD43B"/>
  `, '#EEFCF0', '#BFEEC7'),

  // === 自然与天气 ===
  sun: () => wrap(`
    <g stroke="#FFA94D" stroke-width="8" stroke-linecap="round">
      <line x1="100" y1="26" x2="100" y2="42"/><line x1="100" y1="158" x2="100" y2="174"/>
      <line x1="26" y1="100" x2="42" y2="100"/><line x1="158" y1="100" x2="174" y2="100"/>
      <line x1="48" y1="48" x2="60" y2="60"/><line x1="140" y1="140" x2="152" y2="152"/>
      <line x1="152" y1="48" x2="140" y2="60"/><line x1="60" y1="140" x2="48" y2="152"/>
    </g>
    <circle cx="100" cy="100" r="44" fill="#FFD43B" stroke="#F08C00" stroke-width="5"/>
    <circle cx="86" cy="94" r="5" fill="#5A3500"/><circle cx="114" cy="94" r="5" fill="#5A3500"/>
    <path d="M90 108 Q100 118 110 108" fill="none" stroke="#5A3500" stroke-width="4.5" stroke-linecap="round"/>
  `, '#FFFCE6', '#FFE599'),

  moon: () => wrap(`
    <path d="M126 48 A54 54 0 1 0 144 144 A42 42 0 1 1 126 48 Z" fill="#FFE066" stroke="#D9A31E" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="136" cy="70" r="6" fill="#FFF3BF"/><circle cx="152" cy="96" r="4.5" fill="#FFF3BF"/>
  `, '#2B365E', '#4A5B94'),

  star: () => wrap(`
    <polygon points="100,32 119,76 166,81 130,113 141,160 100,135 59,160 70,113 34,81 81,76" fill="#FFE066" stroke="#E09F00" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="88" cy="98" r="5" fill="#5A3D00"/><circle cx="112" cy="98" r="5" fill="#5A3D00"/>
    <path d="M93 110 Q100 116 107 110" fill="none" stroke="#5A3D00" stroke-width="4" stroke-linecap="round"/>
  `, '#2B365E', '#4A5B94'),

  three_stars: () => wrap(`
    <polygon points="62,62 71,82 92,84 76,98 81,118 62,107 43,118 48,98 32,84 53,82" fill="#FFE066" stroke="#E09F00" stroke-width="3.5"/>
    <polygon points="134,54 143,74 164,76 148,90 153,110 134,99 115,110 120,90 104,76 125,74" fill="#FFE066" stroke="#E09F00" stroke-width="3.5"/>
    <polygon points="98,104 107,124 128,126 112,140 117,160 98,149 79,160 84,140 68,126 89,124" fill="#FFE066" stroke="#E09F00" stroke-width="3.5"/>
  `, '#2B365E', '#4A5B94'),

  rain: () => wrap(`
    <path d="M58 104 Q42 104 42 88 Q42 72 60 72 Q68 50 96 50 Q124 50 132 70 Q156 70 156 90 Q156 104 138 104 Z" fill="#E7F5FF" stroke="#74C0FC" stroke-width="5"/>
    <path d="M68 120 Q76 138 68 144 Q60 138 68 120 Z" fill="#4DABF7"/>
    <path d="M100 126 Q108 144 100 150 Q92 144 100 126 Z" fill="#4DABF7"/>
    <path d="M132 120 Q140 138 132 144 Q124 138 132 120 Z" fill="#4DABF7"/>
  `, '#EEF7FF', '#C2E3FF'),

  flower: () => wrap(`
    <line x1="100" y1="106" x2="100" y2="168" stroke="#40C057" stroke-width="8" stroke-linecap="round"/>
    <path d="M100 144 Q128 130 132 148 Q114 156 100 144 Z" fill="#51CF66" stroke="#2B8A3E" stroke-width="3.5"/>
    <circle cx="100" cy="60" r="22" fill="#FF85A1" stroke="#D94E70" stroke-width="4"/>
    <circle cx="132" cy="84" r="22" fill="#FF85A1" stroke="#D94E70" stroke-width="4"/>
    <circle cx="120" cy="118" r="22" fill="#FF85A1" stroke="#D94E70" stroke-width="4"/>
    <circle cx="80" cy="118" r="22" fill="#FF85A1" stroke="#D94E70" stroke-width="4"/>
    <circle cx="68" cy="84" r="22" fill="#FF85A1" stroke="#D94E70" stroke-width="4"/>
    <circle cx="100" cy="92" r="22" fill="#FFD43B" stroke="#E09F00" stroke-width="4"/>
  `, '#FFF3F7', '#FFD0DF'),

  tree: () => wrap(`
    <rect x="86" y="114" width="28" height="54" rx="8" fill="#A66B3B" stroke="#6E411D" stroke-width="4.5"/>
    <circle cx="74" cy="94" r="34" fill="#51CF66" stroke="#2B8A3E" stroke-width="4.5"/>
    <circle cx="126" cy="94" r="34" fill="#51CF66" stroke="#2B8A3E" stroke-width="4.5"/>
    <circle cx="100" cy="68" r="38" fill="#69DB7C" stroke="#2B8A3E" stroke-width="4.5"/>
    <circle cx="86" cy="78" r="7" fill="#FF6B6B"/><circle cx="120" cy="88" r="7" fill="#FF6B6B"/>
  `, '#EEFCF0', '#BFEEC7'),

  // === 动作、礼貌与情绪 ===
  jump: () => wrap(`
    <ellipse cx="100" cy="162" rx="34" ry="8" fill="#D0E8D8"/>
    <path d="M72 138 L72 152 M128 138 L128 152" stroke="#58C496" stroke-width="5" stroke-dasharray="4 6" stroke-linecap="round"/>
    <g transform="translate(0,-14)">
      <circle cx="100" cy="72" r="26" fill="#FFE0BD" stroke="#C98A54" stroke-width="4.5"/>
      <rect x="78" y="98" width="44" height="38" rx="14" fill="#FF922B" stroke="#CC6E00" stroke-width="4.5"/>
      <path d="M78 106 L52 84 M122 106 L148 84" stroke="#FFE0BD" stroke-width="11" stroke-linecap="round"/>
      <circle cx="91" cy="70" r="4" fill="#4A2E1B"/><circle cx="109" cy="70" r="4" fill="#4A2E1B"/>
      <path d="M93 80 Q100 88 107 80" fill="none" stroke="#4A2E1B" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <text x="142" y="54" font-size="24">⬆️</text>
  `, '#F2FCF6', '#C6F0DA'),

  clap: () => wrap(`
    <g transform="translate(47 59) scale(.8) rotate(28 36 52)">${openHand}</g>
    <g transform="translate(154 59) scale(-.8 .8) rotate(28 36 52)">${openHand}</g>
    <path d="M100 30 V47 M72 42 L82 56 M128 42 L118 56 M29 100 L42 108 M171 100 L158 108 M35 121 L44 123 M165 121 L156 123"
      fill="none" stroke="#E49325" stroke-width="5" stroke-linecap="round"/>
    <path d="M100 137 Q102 146 111 148 Q102 150 100 159 Q98 150 89 148 Q98 146 100 137 Z" fill="#FFD43B"/>
  `, '#FFF8EC', '#FFE0B2'),

  hug: () => wrap(`
    <circle cx="76" cy="94" r="30" fill="#D59556" stroke="#8C5423" stroke-width="4.5"/>
    <circle cx="124" cy="98" r="28" fill="#FFE0BD" stroke="#C98A54" stroke-width="4.5"/>
    <path d="M52 132 Q100 108 148 132 Q144 162 100 162 Q56 162 52 132 Z" fill="#FF85A1" stroke="#D94E70" stroke-width="4.5"/>
    <text x="100" y="56" text-anchor="middle" font-size="34">❤️</text>
  `, '#FFF2F6', '#FFD0DF'),

  sleep: () => wrap(`
    <rect x="36" y="114" width="128" height="44" rx="14" fill="#74C0FC" stroke="#3B8AC4" stroke-width="4.5"/>
    <ellipse cx="72" cy="112" rx="28" ry="18" fill="#FFFFFF" stroke="#B8D4EE" stroke-width="4"/>
    <circle cx="80" cy="100" r="26" fill="#FFE0BD" stroke="#C98A54" stroke-width="4"/>
    <path d="M70 100 Q76 105 82 100 M88 100 Q94 105 100 100" fill="none" stroke="#4A2E1B" stroke-width="3.5" stroke-linecap="round"/>
    <text x="130" y="72" font-size="28" font-weight="900" fill="#5C7CFA">Z</text>
    <text x="150" y="54" font-size="22" font-weight="900" fill="#748FFC">z</text>
  `, '#EEF2FF', '#CED8FF'),

  eat: () => wrap(`
    <path d="M39 163 Q45 108 87 108 Q128 108 136 163 Z" fill="#FFA65D" stroke="#AD6635" stroke-width="4"/>
    ${childFace(86, 79, 35)}
    <path d="M82 89 Q92 84 100 91 Q92 105 82 96 Z" fill="#9D4F55"/>
    <path d="M83 146 L126 117" stroke="#99603F" stroke-width="16" stroke-linecap="round"/>
    <path d="M83 146 L126 117" stroke="#F2C394" stroke-width="10" stroke-linecap="round"/>
    <path d="M133 120 L103 96" stroke="#666C85" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="102" cy="96" rx="13" ry="8" transform="rotate(32 102 96)" fill="#AEB8CD" stroke="#666C85" stroke-width="3"/>
    <circle cx="100" cy="91" r="6" fill="#E79A49"/>
  `, '#FFF8EC', '#FFE4B8'),

  wave: () => wrap(`
    <g transform="rotate(-12 100 112)">
      <path d="M72 142 L72 86 A9 9 0 0 1 90 86 L90 70 A9 9 0 0 1 108 70 L108 74 A9 9 0 0 1 126 74 L126 94 L136 86 A9 9 0 0 1 148 98 L126 138 Q112 154 88 152 Q72 150 72 142 Z" fill="#FFE0BD" stroke="#C98A54" stroke-width="5"/>
    </g>
    <path d="M44 68 Q34 86 44 104" fill="none" stroke="#FF922B" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M156 58 Q168 78 158 98" fill="none" stroke="#FF922B" stroke-width="5.5" stroke-linecap="round"/>
  `, '#FFF8EC', '#FFE0B2'),

  run: () => wrap(`
    <circle cx="116" cy="56" r="20" fill="#FFE0BD" stroke="#C98A54" stroke-width="4.5"/>
    <path d="M108 78 L96 116 L66 138 M96 116 L128 144 M104 88 L138 98 M104 88 L74 96" fill="none" stroke="#4DABF7" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="34" y1="86" x2="62" y2="86" stroke="#FF922B" stroke-width="5" stroke-linecap="round"/>
    <line x1="28" y1="106" x2="56" y2="106" stroke="#FF922B" stroke-width="5" stroke-linecap="round"/>
  `, '#EDF7FF', '#C2E3FF'),

  hello: () => wrap(`
    <circle cx="100" cy="108" r="46" fill="#FFE066" stroke="#E09F00" stroke-width="5"/>
    <circle cx="84" cy="98" r="6" fill="#4A2E1B"/><circle cx="116" cy="98" r="6" fill="#4A2E1B"/>
    <path d="M84 116 Q100 132 116 116" fill="none" stroke="#4A2E1B" stroke-width="5" stroke-linecap="round"/>
    <text x="150" y="68" font-size="34">👋</text>
  `, '#FFFCE6', '#FFE599'),

  byebye: () => wrap(`
    <circle cx="100" cy="108" r="46" fill="#A5D8FF" stroke="#339AF0" stroke-width="5"/>
    <circle cx="84" cy="98" r="6" fill="#23486A"/><circle cx="116" cy="98" r="6" fill="#23486A"/>
    <path d="M86 118 Q100 128 114 118" fill="none" stroke="#23486A" stroke-width="5" stroke-linecap="round"/>
    <text x="148" y="66" font-size="34">👋</text>
    <text x="48" y="62" font-size="24">✨</text>
  `, '#EDF7FF', '#C2E3FF'),

  thankyou: () => wrap(`
    <path d="M100 154 C54 124, 42 94, 54 70 C66 48, 90 54, 100 72 C110 54, 134 48, 146 70 C158 94, 146 124, 100 154 Z" fill="#FF85A1" stroke="#D94E70" stroke-width="5"/>
    <text x="100" y="114" text-anchor="middle" font-size="38">🙏</text>
  `, '#FFF2F6', '#FFD0DF'),

  please: () => wrap(`
    <g transform="translate(31 66) scale(.81) rotate(-40 36 52)">${openHand}</g>
    <g transform="translate(169 66) scale(-.81 .81) rotate(-40 36 52)">${openHand}</g>
    <path d="M100 42 Q104 59 121 63 Q104 67 100 84 Q96 67 79 63 Q96 59 100 42 Z" fill="#FFD665" stroke="#BC7B25" stroke-width="3"/>
    <circle cx="126" cy="46" r="4" fill="#F4B942"/><circle cx="74" cy="48" r="3" fill="#F4B942"/>
  `, '#F6F2FF', '#DCD0FF'),

  goodnight: () => wrap(`
    <path d="M116 44 A46 46 0 1 0 132 130 A36 36 0 1 1 116 44 Z" fill="#FFE066" stroke="#E09F00" stroke-width="4.5"/>
    <text x="136" y="78" font-size="28">⭐</text>
    <text x="64" y="156" font-size="26">😴</text>
  `, '#28335C', '#4A5B94'),

  goodmorning: () => wrap(`
    <path d="M34 134 Q100 118 166 134 L166 168 L34 168 Z" fill="#69DB7C"/>
    <circle cx="100" cy="116" r="38" fill="#FFD43B" stroke="#F08C00" stroke-width="5"/>
    <circle cx="88" cy="110" r="4.5" fill="#5A3500"/><circle cx="112" cy="110" r="4.5" fill="#5A3500"/>
    <path d="M92 122 Q100 128 108 122" fill="none" stroke="#5A3500" stroke-width="4" stroke-linecap="round"/>
  `, '#FFFCE6', '#FFE599'),

  sorry: () => wrap(`
    <circle cx="100" cy="104" r="48" fill="#FFE0B5" stroke="#D99B4E" stroke-width="5"/>
    <circle cx="84" cy="96" r="5.5" fill="#4A2E1B"/><circle cx="116" cy="96" r="5.5" fill="#4A2E1B"/>
    <path d="M88 122 Q100 114 112 122" fill="none" stroke="#4A2E1B" stroke-width="4.5" stroke-linecap="round"/>
    <text x="142" y="72" font-size="28">💛</text>
  `, '#FFF8EC', '#FFE0B2'),

  happy: () => wrap(`
    <circle cx="100" cy="102" r="54" fill="#FFD43B" stroke="#E09F00" stroke-width="5"/>
    <path d="M74 92 Q84 80 94 92" fill="none" stroke="#4A2E1B" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M106 92 Q116 80 126 92" fill="none" stroke="#4A2E1B" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M76 112 Q100 140 124 112 Z" fill="#FF6B7B" stroke="#4A2E1B" stroke-width="4.5" stroke-linejoin="round"/>
  `, '#FFFCE6', '#FFE599'),

  yummy: () => wrap(`
    <circle cx="100" cy="102" r="54" fill="#FFD43B" stroke="#E09F00" stroke-width="5"/>
    <circle cx="82" cy="92" r="6" fill="#4A2E1B"/><circle cx="118" cy="92" r="6" fill="#4A2E1B"/>
    <path d="M82 114 Q100 128 118 114" fill="none" stroke="#4A2E1B" stroke-width="5" stroke-linecap="round"/>
    <path d="M104 120 Q116 142 126 126 Q122 116 104 120 Z" fill="#FF6B81" stroke="#C93850" stroke-width="3.5"/>
  `, '#FFF8E6', '#FFE0A3'),

  big: () => wrap(`
    <circle cx="79" cy="96" r="51" fill="#74C0FC" stroke="#176EBA" stroke-width="5"/>
    <path d="M48 91 Q52 72 69 67" fill="none" stroke="#C8EBFF" stroke-width="7" stroke-linecap="round"/>
    <circle cx="151" cy="135" r="13" fill="#DADEE3" stroke="#9199A3" stroke-width="3.5"/>
  `, '#F5F8FC', '#D6DEEA'),

  small: () => wrap(`
    <circle cx="79" cy="96" r="51" fill="none" stroke="#9199A3" stroke-width="4" stroke-dasharray="7 6"/>
    <circle cx="151" cy="135" r="13" fill="#74C0FC" stroke="#176EBA" stroke-width="4"/>
    <circle cx="147" cy="131" r="3.5" fill="#C8EBFF"/>
    <path d="M151 109 V115 M169 117 L165 122 M174 135 H170" fill="none" stroke="#176EBA" stroke-width="3" stroke-linecap="round"/>
  `, '#F5F8FC', '#D6DEEA'),

  hot: () => wrap(`
    <path d="M78 44 Q88 56 78 68 M100 38 Q110 50 100 62 M122 44 Q132 56 122 68" fill="none" stroke="#FF8787" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M54 84 L146 84 L136 146 Q100 162 64 146 Z" fill="#FF6B6B" stroke="#C92A2A" stroke-width="5" stroke-linejoin="round"/>
    <path d="M144 96 Q168 96 168 114 Q168 132 140 132" fill="none" stroke="#C92A2A" stroke-width="7" stroke-linecap="round"/>
  `, '#FFF2F2', '#FFD0D0'),

  cold: () => wrap(`
    <g stroke="#339AF0" stroke-width="7" stroke-linecap="round">
      <line x1="100" y1="40" x2="100" y2="160"/>
      <line x1="40" y1="100" x2="160" y2="100"/>
      <line x1="58" y1="58" x2="142" y2="142"/>
      <line x1="142" y1="58" x2="58" y2="142"/>
    </g>
    <circle cx="100" cy="100" r="18" fill="#A5D8FF" stroke="#1C7ED6" stroke-width="4.5"/>
  `, '#ECFAFF', '#BFEAFF'),

  // Stage 5 phrase variants make the modifier or action visible.
  big_dog: () => wrap(`
    <ellipse cx="104" cy="158" rx="72" ry="15" fill="#D6EBC3"/>
    <g transform="translate(-18 -22) scale(1.18)">${dogDrawing}</g>
    <path d="M27 154 l4 -11 m7 12 l3 -7 M163 151 l5 -9 m3 12 l6 -5" stroke="#78AA62" stroke-width="3" stroke-linecap="round"/>
  `, '#F5FAEB', '#D6EBBF'),
  little_cat: () => wrap(`
    <ellipse cx="100" cy="131" rx="55" ry="26" fill="#D7C3FF" stroke="#9575C6" stroke-width="4"/>
    <path d="M56 133 Q100 148 144 133" fill="none" stroke="#BAA1E5" stroke-width="3"/>
    <g transform="translate(43 37) scale(.57)">${catDrawing}</g>
  `, '#FAF5FF', '#E9D7FC'),
  drink_milk: () => wrap(`
    <path d="M40 166 Q45 115 83 112 Q118 112 128 166 Z" fill="#7B9FE5" stroke="#465EAD" stroke-width="4"/>
    ${childFace(86, 82, 35)}
    <g transform="translate(106 94) rotate(-35)">
      <path d="M0 0 H51 L46 38 Q25 46 5 38 Z" fill="#DFF5FF" stroke="#4382AA" stroke-width="4" stroke-linejoin="round"/>
      <path d="M4 13 Q25 21 47 13 L44 36 Q25 43 7 36 Z" fill="#FFF"/>
      <path d="M3 13 Q25 21 48 13" fill="none" stroke="#AAC8DF" stroke-width="2"/>
    </g>
    <path d="M79 148 Q114 141 134 107" fill="none" stroke="#99603F" stroke-width="15" stroke-linecap="round"/>
    <path d="M79 148 Q114 141 134 107" fill="none" stroke="#F2C394" stroke-width="9" stroke-linecap="round"/>
  `, '#EEF8FF', '#C9E8FA'),
  put_on_shoes: () => wrap(`
    <path d="M71 44 Q53 64 77 91 L106 95 L117 133" fill="none" stroke="#6B54A1" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M65 47 Q79 79 105 85 Q129 92 141 119" fill="none" stroke="#99603F" stroke-width="17" stroke-linecap="round"/>
    <path d="M65 47 Q79 79 105 85 Q129 92 141 119" fill="none" stroke="#F2C394" stroke-width="11" stroke-linecap="round"/>
    <g transform="translate(84 111)">${shoe}</g>
    <g transform="translate(32 123) scale(.55)">${shoe}</g>
    <path d="M155 103 L163 95 M164 112 L175 110" stroke="#D98B27" stroke-width="4" stroke-linecap="round"/>
  `, '#EDF7FF', '#C2E2FF'),
  hug_mommy: () => wrap(`
    <path d="M37 139 Q31 50 77 45 Q120 47 117 136 Z" fill="#6E452B"/>
    <path d="M37 158 Q44 105 77 107 Q110 107 124 157 Z" fill="#ED7CA3" stroke="#AE5477" stroke-width="4"/>
    ${childFace(77, 82, 29)}
    <path d="M97 164 Q100 124 131 125 Q152 126 163 164 Z" fill="#79C8A4" stroke="#428B73" stroke-width="4"/>
    ${childFace(127, 105, 25)}
    <path d="M56 121 Q85 150 136 135 M152 133 Q126 156 92 144" fill="none" stroke="#84583F" stroke-width="13" stroke-linecap="round"/>
    <path d="M56 121 Q85 150 136 135 M152 133 Q126 156 92 144" fill="none" stroke="#F2C394" stroke-width="8" stroke-linecap="round"/>
    <path d="M139 60 C121 51 130 40 139 47 C148 40 157 51 139 60 Z" fill="#D76588"/>
  `, '#FFF3F6', '#FFD1DF'),
  read_book: () => wrap(`
    <path d="M50 156 Q47 107 100 106 Q153 107 150 156 Z" fill="#7FC59D" stroke="#418A72" stroke-width="4"/>
    ${childFace(100, 79, 34)}
    ${openBook(100, 135)}
    <circle cx="55" cy="139" r="8" fill="#F2C394" stroke="#99603F" stroke-width="3"/>
    <circle cx="145" cy="139" r="8" fill="#F2C394" stroke="#99603F" stroke-width="3"/>
  `, '#F2FAF1', '#CCEBD3'),

  // === 进阶数字 6-20 ===
  num_6: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#FF6B81" stroke="#D9435A" stroke-width="5"/>
    <text x="100" y="128" text-anchor="middle" font-size="88" font-weight="900" fill="#FFF">6</text>
  `, '#FFF2F4', '#FFD0D8'),
  num_7: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#20C997" stroke="#0CA678" stroke-width="5"/>
    <text x="100" y="128" text-anchor="middle" font-size="88" font-weight="900" fill="#FFF">7</text>
  `, '#EEFCF6', '#B8F0DA'),
  num_8: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#339AF0" stroke="#1971C2" stroke-width="5"/>
    <text x="100" y="128" text-anchor="middle" font-size="88" font-weight="900" fill="#FFF">8</text>
  `, '#EDF7FF', '#BFE2FF'),
  num_9: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#FD7E14" stroke="#D9480F" stroke-width="5"/>
    <text x="100" y="128" text-anchor="middle" font-size="88" font-weight="900" fill="#FFF">9</text>
  `, '#FFF5EB', '#FFD8B5'),
  num_10: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#845EF7" stroke="#5F3DC4" stroke-width="5"/>
    <text x="100" y="126" text-anchor="middle" font-size="72" font-weight="900" fill="#FFF">10</text>
  `, '#F5F0FF', '#D9C7FF'),
  num_12: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#F06595" stroke="#C2255C" stroke-width="5"/>
    <text x="100" y="126" text-anchor="middle" font-size="72" font-weight="900" fill="#FFF">12</text>
  `, '#FFF0F6', '#FCC2D7'),
  num_20: () => wrap(`
    <circle cx="100" cy="100" r="64" fill="#51CF66" stroke="#2B8A3E" stroke-width="5"/>
    <text x="100" y="126" text-anchor="middle" font-size="72" font-weight="900" fill="#FFF">20</text>
  `, '#EFFCF1', '#C2F0C9'),

  // === 星期日历卡片 ===
  day_mon: () => wrap(`
    <rect x="38" y="42" width="124" height="122" rx="20" fill="#FFFFFF" stroke="#4DABF7" stroke-width="5"/>
    <path d="M38 62 Q38 42 58 42 L142 42 Q162 42 162 62 L162 82 L38 82 Z" fill="#4DABF7"/>
    <circle cx="68" cy="42" r="7" fill="#1C7ED6"/><circle cx="132" cy="42" r="7" fill="#1C7ED6"/>
    <text x="100" y="70" text-anchor="middle" font-size="18" font-weight="900" fill="#FFF">WEEK</text>
    <text x="100" y="136" text-anchor="middle" font-size="42" font-weight="900" fill="#1C7ED6">MON</text>
  `, '#EDF7FF', '#C2E2FF'),
  day_fri: () => wrap(`
    <rect x="38" y="42" width="124" height="122" rx="20" fill="#FFFFFF" stroke="#FF922B" stroke-width="5"/>
    <path d="M38 62 Q38 42 58 42 L142 42 Q162 42 162 62 L162 82 L38 82 Z" fill="#FF922B"/>
    <circle cx="68" cy="42" r="7" fill="#D9480F"/><circle cx="132" cy="42" r="7" fill="#D9480F"/>
    <text x="100" y="70" text-anchor="middle" font-size="18" font-weight="900" fill="#FFF">FUN DAY</text>
    <text x="100" y="136" text-anchor="middle" font-size="44" font-weight="900" fill="#D9480F">FRI</text>
  `, '#FFF6EB', '#FFD8AD'),
  day_sun: () => wrap(`
    <rect x="38" y="42" width="124" height="122" rx="20" fill="#FFFFFF" stroke="#51CF66" stroke-width="5"/>
    <path d="M38 62 Q38 42 58 42 L142 42 Q162 42 162 62 L162 82 L38 82 Z" fill="#51CF66"/>
    <circle cx="68" cy="42" r="7" fill="#2B8A3E"/><circle cx="132" cy="42" r="7" fill="#2B8A3E"/>
    <text x="100" y="70" text-anchor="middle" font-size="18" font-weight="900" fill="#FFF">WEEKEND</text>
    <text x="100" y="136" text-anchor="middle" font-size="42" font-weight="900" fill="#2B8A3E">SUN</text>
  `, '#EFFCF1', '#C2F0C9'),

  // === 清晰木桌 ===
  table: () => wrap(`
    <rect x="30" y="80" width="140" height="22" rx="9" fill="#D9944A" stroke="#8C5423" stroke-width="5"/>
    <rect x="46" y="102" width="16" height="60" rx="5" fill="#B87634" stroke="#8C5423" stroke-width="4.5"/>
    <rect x="138" y="102" width="16" height="60" rx="5" fill="#B87634" stroke="#8C5423" stroke-width="4.5"/>
    <rect x="62" y="116" width="76" height="10" rx="4" fill="#C68446" stroke="#8C5423" stroke-width="3.5"/>
  `, '#FFF8EC', '#F5D6A7'),

  // === Stage 8 空间方位介词专用高清图示 ===
  prep_in: () => wrap(`
    ${openBoxBack}
    <circle cx="100" cy="88" r="27" fill="#FF6B6B" stroke="#C92A2A" stroke-width="4.5"/>
    <circle cx="91" cy="79" r="5" fill="#FFC4C4"/>
    ${openBoxFront}
  `, '#F3F0FF', '#D5C7FF'),

  prep_on: () => wrap(`
    <rect x="36" y="108" width="128" height="18" rx="8" fill="#D9944A" stroke="#8C5423" stroke-width="4.5"/>
    <rect x="50" y="126" width="14" height="36" rx="4" fill="#B87634" stroke="#8C5423" stroke-width="4"/>
    <rect x="136" y="126" width="14" height="36" rx="4" fill="#B87634" stroke="#8C5423" stroke-width="4"/>
    <circle cx="100" cy="78" r="28" fill="#FF5A5F" stroke="#C8343B" stroke-width="4.5"/>
    <path d="M100 50 Q114 34 126 44 Q114 56 100 50 Z" fill="#58C472" stroke="#2E8547" stroke-width="3"/>
  `, '#F3F0FF', '#D5C7FF'),

  prep_under: () => wrap(`
    <rect x="38" y="84" width="124" height="18" rx="8" fill="#D9944A" stroke="#8C5423" stroke-width="4.5"/>
    <rect x="48" y="102" width="14" height="60" rx="4" fill="#B87634" stroke="#8C5423" stroke-width="4"/>
    <rect x="138" y="102" width="14" height="60" rx="4" fill="#B87634" stroke="#8C5423" stroke-width="4"/>
    <circle cx="100" cy="136" r="24" fill="#4DABF7" stroke="#1C7ED6" stroke-width="4.5"/>
    <circle cx="92" cy="132" r="3.5" fill="#FFF"/><circle cx="108" cy="132" r="3.5" fill="#FFF"/>
    <path d="M94 143 Q100 148 106 143" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round"/>
  `, '#F3F0FF', '#D5C7FF'),

  prep_behind: () => wrap(`
    <circle cx="136" cy="96" r="28" fill="#D59556" stroke="#8C5423" stroke-width="4.5"/>
    <circle cx="152" cy="72" r="10" fill="#C68446" stroke="#8C5423" stroke-width="3.5"/>
    <circle cx="144" cy="94" r="4" fill="#4A2E1B"/>
    <rect x="68" y="114" width="24" height="50" rx="6" fill="#A66B3B" stroke="#6E411D" stroke-width="4"/>
    <circle cx="80" cy="82" r="42" fill="#51CF66" stroke="#2B8A3E" stroke-width="4.5"/>
  `, '#F3F0FF', '#D5C7FF'),

  prep_nextto: () => wrap(`
    <rect x="34" y="92" width="66" height="64" rx="12" fill="#E6AE73" stroke="#8C5423" stroke-width="4.5"/>
    <circle cx="138" cy="126" r="28" fill="#FF85A1" stroke="#D94E70" stroke-width="4.5"/>
    <circle cx="130" cy="122" r="3.5" fill="#4A2E1B"/><circle cx="146" cy="122" r="3.5" fill="#4A2E1B"/>
    <path d="M132 134 Q138 140 144 134" fill="none" stroke="#4A2E1B" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M104 72 L124 72 M118 65 L125 72 L118 79 M110 65 L103 72 L110 79" fill="none" stroke="#7950F2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  `, '#F3F0FF', '#D5C7FF'),

  prep_between: () => wrap(`
    <rect x="28" y="88" width="42" height="68" rx="10" fill="#74C0FC" stroke="#1C7ED6" stroke-width="4.5"/>
    <rect x="130" y="88" width="42" height="68" rx="10" fill="#74C0FC" stroke="#1C7ED6" stroke-width="4.5"/>
    <circle cx="100" cy="122" r="24" fill="#FFD43B" stroke="#E09F00" stroke-width="4.5"/>
    <circle cx="93" cy="118" r="3.5" fill="#5A3500"/><circle cx="107" cy="118" r="3.5" fill="#5A3500"/>
    <path d="M94 129 Q100 134 106 129" fill="none" stroke="#5A3500" stroke-width="3.5" stroke-linecap="round"/>
  `, '#F3F0FF', '#D5C7FF'),

  classroom: () => wrap(`
    <rect x="34" y="42" width="132" height="74" rx="10" fill="#2B8A3E" stroke="#8C5423" stroke-width="6"/>
    <text x="100" y="88" text-anchor="middle" font-size="30" font-weight="900" fill="#FFFFFF">A B C</text>
    <rect x="50" y="128" width="100" height="16" rx="5" fill="#D9944A" stroke="#8C5423" stroke-width="4"/>
    <rect x="62" y="144" width="12" height="22" rx="3" fill="#B87634" stroke="#8C5423" stroke-width="3.5"/>
    <rect x="126" y="144" width="12" height="22" rx="3" fill="#B87634" stroke="#8C5423" stroke-width="3.5"/>
  `, '#EDF7FF', '#BDDFFF'),

  zoo: () => wrap(`
    <path d="M36 158 L36 86 Q100 32 164 86 L164 158" fill="none" stroke="#8C5423" stroke-width="12" stroke-linecap="round"/>
    <rect x="60" y="54" width="80" height="32" rx="10" fill="#FFD43B" stroke="#D97B16" stroke-width="4"/>
    <path d="M91 75 Q100 61 109 75 Q107 82 100 78 Q93 82 91 75 Z" fill="#7A4400"/>
    <circle cx="90" cy="65" r="3" fill="#7A4400"/><circle cx="97" cy="61" r="3" fill="#7A4400"/>
    <circle cx="104" cy="61" r="3" fill="#7A4400"/><circle cx="111" cy="65" r="3" fill="#7A4400"/>
    <rect x="28" y="150" width="144" height="16" rx="8" fill="#51CF66"/>
    <text x="74" y="140" text-anchor="middle" font-size="36">🐼</text>
    <text x="126" y="140" text-anchor="middle" font-size="36">🦁</text>
  `, '#EEF7FF', '#C2E2FF'),

  // Textbook contrast families (no printed answers).
  ct_apple_red: () => appleContrast('#EF4E4E'),
  ct_apple_green: () => appleContrast('#58B957'),
  ct_dog_big: () => dogContrast(1.02),
  ct_dog_little: () => dogContrast(.45),
  ct_duck_one: () => ducksContrast([100]),
  ct_duck_two: () => ducksContrast([72, 128]),
  ct_duck_three: () => ducksContrast([48, 101, 154]),
  ct_milo_happy: () => miloEmotion('happy'),
  ct_milo_sad: () => miloEmotion('sad'),
  ct_milo_sleepy: () => miloEmotion('sleepy'),
  ct_ball_box_in: () => ballBoxContrast('in'),
  ct_ball_box_on: () => ballBoxContrast('on'),
  ct_ball_box_under: () => ballBoxContrast('under'),
  ct_milo_tree_behind: () => miloTreeContrast(false),
  ct_milo_tree_front: () => miloTreeContrast(true),
  ct_mia_reading: () => miaAction('reading'),
  ct_mia_sleeping: () => miaAction('sleeping'),
  ct_mia_eating: () => miaAction('eating'),
  ct_shirt_clean: () => shirtContrast(false),
  ct_shirt_dirty: () => shirtContrast(true),
  ct_soup_hot: () => soupContrast(true),
  ct_soup_cool: () => soupContrast(false),
  ct_milo_waking: () => miloRoutine(false),
  ct_milo_brushing: () => miloRoutine(true),
  ct_read_done: () => readingTimeline('done'),
  ct_read_now: () => readingTimeline('now'),
  ct_read_next: () => readingTimeline('next'),
  ct_car_red: () => carContrast('#DC5958', '#A44848'),
  ct_car_blue: () => carContrast('#61A2D8', '#4576A5'),
  ct_cvc_mat: wovenMat,
  ct_hands_clean: () => handsContrast(false),
  ct_hands_dirty: () => handsContrast(true),
  ct_animal_fast: () => animalSpeed(true),
  ct_animal_slow: () => animalSpeed(false),

  // Situational illustrations and reusable activity destinations.
  rp_cake_offer: () => cakeRoleplay(false),
  rp_cake_taste: () => cakeRoleplay(true),
  rp_door_blocked: () => doorwayRoleplay(false),
  rp_door_clear: () => doorwayRoleplay(true),
  rp_bump_oops: bumpRoleplay,
  rp_turn_share: shareRoleplay,
  rp_hat_missing: () => hatRoleplay(false),
  rp_hat_found: () => hatRoleplay(true),
  rp_lunch_hungry: () => lunchRoleplay(false),
  rp_lunch_offer: () => lunchRoleplay(true),
  rp_rain_window: rainyRoleplay,
  rp_park_invite: parkRoleplay,
  rp_market_list: marketListRoleplay,
  rp_market_pack: marketPackRoleplay,
  rp_doctor_care: doctorRoleplay,
  rp_big_red_car: bigRedCar,
  rp_birthday_three: thirdBirthday,
  rp_book_on_desk: () => bookByDesk(false),
  rp_book_under_desk: () => bookByDesk(true),
  board_breakfast_tray: breakfastTrayBoard,
  board_picnic_basket: picnicBasketBoard,
  board_toy_box: toyChestBoard,
  board_town_map: townMapBoard,
};

export function hasArt(artKey) {
  return Boolean(ART[artKey]);
}

export function listArtKeys() {
  return Object.keys(ART);
}

export function renderArt(artKey, labelFallback = '') {
  const fn = ART[artKey];
  if (fn) return fn();
  if (typeof artKey === 'string' && artKey.startsWith('ico:')) {
    const [, emoji = '🌟', bg = '#FFF9EE', ring = '#FFE0A3'] = artKey.split(':');
    const [main, detail] = emoji.split('+');
    return wrap(`
      <circle cx="100" cy="102" r="56" fill="#FFFFFF" opacity="0.82"/>
      <circle cx="48" cy="52" r="7" fill="${ring}" opacity="0.7"/>
      <circle cx="154" cy="150" r="9" fill="${ring}" opacity="0.6"/>
      <text x="${detail ? 83 : 100}" y="${detail ? 121 : 124}" text-anchor="middle" font-size="${detail ? 68 : 82}">${main}</text>
      ${detail ? `
        <circle cx="141" cy="132" r="25" fill="#FFF" stroke="${ring}" stroke-width="3"/>
        <text x="141" y="143" text-anchor="middle" font-size="30">${detail}</text>
      ` : ''}
    `, bg, ring);
  }
  return wrap(`
    <circle cx="100" cy="100" r="50" fill="#FFD43B" stroke="#E09F00" stroke-width="5"/>
    <text x="100" y="114" text-anchor="middle" font-size="36" font-weight="900" fill="#5A3500">${(labelFallback || '?').slice(0, 2).toUpperCase()}</text>
  `);
}

// 6 套横屏绘本场景背景（用于“帮小熊忙”生活场景练习）
export function renderSceneBackdrop(sceneId) {
  switch (sceneId) {
    case 'kitchen':
      return `<svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" class="scene-bg-svg">
        <rect width="900" height="420" fill="#FFF7E8"/>
        <rect x="330" y="28" width="240" height="145" rx="18" fill="#CFEFFF" stroke="#E0B07B" stroke-width="10"/>
        <line x1="450" y1="28" x2="450" y2="173" stroke="#E0B07B" stroke-width="8"/>
        <circle cx="515" cy="76" r="24" fill="#FFE066"/>
        <rect x="0" y="255" width="900" height="165" fill="#F4C78C"/>
        <rect x="0" y="255" width="900" height="16" fill="#E0A562"/>
      </svg>`;
    case 'park':
      return `<svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" class="scene-bg-svg">
        <rect width="900" height="420" fill="#DCF4FF"/>
        <circle cx="770" cy="74" r="42" fill="#FFE066"/>
        <ellipse cx="180" cy="78" rx="64" ry="28" fill="#FFFFFF" opacity="0.9"/>
        <ellipse cx="220" cy="68" rx="48" ry="26" fill="#FFFFFF" opacity="0.9"/>
        <path d="M0 245 Q230 190 460 235 T900 220 L900 420 L0 420 Z" fill="#9AE39C"/>
        <path d="M0 285 Q300 250 620 285 T900 275 L900 420 L0 420 Z" fill="#77D47E"/>
      </svg>`;
    case 'bedroom':
      return `<svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" class="scene-bg-svg">
        <rect width="900" height="420" fill="#F5F0FF"/>
        <rect x="610" y="34" width="180" height="130" rx="16" fill="#324173" stroke="#D5C6FF" stroke-width="8"/>
        <circle cx="728" cy="82" r="22" fill="#FFE066"/>
        <circle cx="660" cy="72" r="5" fill="#FFF"/><circle cx="688" cy="112" r="4" fill="#FFF"/>
        <rect x="0" y="275" width="900" height="145" fill="#EAD9C7"/>
        <ellipse cx="450" cy="346" rx="280" ry="44" fill="#FFD6E4" opacity="0.75"/>
      </svg>`;
    case 'playroom':
      return `<svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" class="scene-bg-svg">
        <rect width="900" height="420" fill="#FFF6EC"/>
        <path d="M120 220 A330 220 0 0 1 780 220" fill="none" stroke="#FFC9C9" stroke-width="20"/>
        <path d="M150 220 A300 200 0 0 1 750 220" fill="none" stroke="#FFE066" stroke-width="20"/>
        <path d="M180 220 A270 180 0 0 1 720 220" fill="none" stroke="#A5D8FF" stroke-width="20"/>
        <rect x="0" y="268" width="900" height="152" fill="#FCE2BA"/>
      </svg>`;
    case 'sky': {
      const gid = 'g_sky_' + (++gradSeq);
      return `<svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" class="scene-bg-svg">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#87CEFA"/><stop offset="100%" stop-color="#E6F7FF"/>
          </linearGradient>
        </defs>
        <rect width="900" height="420" fill="url(#${gid})"/>
        <ellipse cx="160" cy="120" rx="74" ry="30" fill="#FFF" opacity="0.88"/>
        <ellipse cx="720" cy="100" rx="84" ry="34" fill="#FFF" opacity="0.88"/>
        <ellipse cx="460" cy="360" rx="220" ry="60" fill="#FFF" opacity="0.7"/>
      </svg>`;
    }
    default:
      return `<svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" class="scene-bg-svg">
        <rect width="900" height="420" fill="#FFF4F0"/>
        <rect x="350" y="34" width="200" height="128" rx="16" fill="#FFE8B6" stroke="#E0A562" stroke-width="8"/>
        <rect x="0" y="268" width="900" height="152" fill="#F2D3B3"/>
      </svg>`;
  }
}
