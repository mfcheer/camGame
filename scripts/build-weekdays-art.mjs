// Generates picture-book style weekday calendar SVG cards for Monday through Sunday.
import fs from 'node:fs/promises';

const DAYS = [
  {
    id: 'monday',
    abbr: 'MON',
    num: '1',
    accent: '#4A90D9',
    headerTop: '#5CA3EA',
    headerBottom: '#397BC4',
    numTop: '#5298E0',
    numBottom: '#2F6BAD',
    cardBg: '#F8FBFF',
    weekend: false
  },
  {
    id: 'tuesday',
    abbr: 'TUE',
    num: '2',
    accent: '#3FB89D',
    headerTop: '#4EC8AD',
    headerBottom: '#2D9B82',
    numTop: '#45BE9F',
    numBottom: '#25846D',
    cardBg: '#F6FCF9',
    weekend: false
  },
  {
    id: 'wednesday',
    abbr: 'WED',
    num: '3',
    accent: '#58BA6F',
    headerTop: '#6ACA81',
    headerBottom: '#419E57',
    numTop: '#5DC275',
    numBottom: '#398A4C',
    cardBg: '#F7FCF7',
    weekend: false
  },
  {
    id: 'thursday',
    abbr: 'THU',
    num: '4',
    accent: '#F3A83B',
    headerTop: '#F9BA57',
    headerBottom: '#DA8D22',
    numTop: '#F3AC40',
    numBottom: '#C77815',
    cardBg: '#FFFDF6',
    weekend: false
  },
  {
    id: 'friday',
    abbr: 'FRI',
    num: '5',
    accent: '#EE7E4E',
    headerTop: '#F79266',
    headerBottom: '#D66535',
    numTop: '#F08354',
    numBottom: '#C45324',
    cardBg: '#FFF9F6',
    weekend: false
  },
  {
    id: 'saturday',
    abbr: 'SAT',
    num: '6',
    accent: '#EB6B88',
    headerTop: '#F4819B',
    headerBottom: '#CF516F',
    numTop: '#EE708D',
    numBottom: '#BE4260',
    cardBg: '#FFF7F9',
    weekend: true
  },
  {
    id: 'sunday',
    abbr: 'SUN',
    num: '7',
    accent: '#9D74D8',
    headerTop: '#AE87E6',
    headerBottom: '#8258C2',
    numTop: '#A178DC',
    numBottom: '#7148B0',
    cardBg: '#FAF8FF',
    weekend: true
  }
];

function buildDots(activeIndex, accent) {
  const startX = 62;
  const gap = 22;
  const cy = 200;
  return DAYS.map((_, idx) => {
    const cx = startX + idx * gap;
    const isActive = idx === activeIndex;
    const isWeekendSlot = idx >= 5;
    if (isActive) {
      return `<rect x="${cx - 9}" y="${cy - 8}" width="18" height="16" rx="7" fill="${accent}" stroke="#55706c" stroke-width="2.2"/>`;
    }
    const fill = isWeekendSlot ? '#F7D7DF' : '#DCE6EA';
    const stroke = isWeekendSlot ? '#C792A0' : '#9EB2BA';
    return `<circle cx="${cx}" cy="${cy}" r="5.5" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
  }).join('');
}

function buildDecoration(day) {
  if (day.id === 'saturday') {
    // Playful weekend sparkle stars
    return `<g fill="#FFD166" stroke="#D18A28" stroke-width="1.6" stroke-linejoin="round">
      <path d="M188 122l3.5 7.5 8 1-6 5.5 1.5 8-7-4-7 4 1.5-8-6-5.5 8-1Z"/>
      <circle cx="67" cy="148" r="5" fill="#F9B4C4" stroke="#D16E85"/>
    </g>`;
  }
  if (day.id === 'sunday') {
    // Cheerful little sun next to Sunday's 7
    return `<g transform="translate(184 131)">
      <g stroke="#E69A28" stroke-width="2.6" stroke-linecap="round">
        <line x1="0" y1="-18" x2="0" y2="-13"/>
        <line x1="0" y1="13" x2="0" y2="18"/>
        <line x1="-18" y1="0" x2="-13" y2="0"/>
        <line x1="13" y1="0" x2="18" y2="0"/>
        <line x1="-12.5" y1="-12.5" x2="-9" y2="-9"/>
        <line x1="9" y1="9" x2="12.5" y2="12.5"/>
        <line x1="12.5" y1="-12.5" x2="9" y2="-9"/>
        <line x1="-9" y1="9" x2="-12.5" y2="12.5"/>
      </g>
      <circle cx="0" cy="0" r="10" fill="#FFD35C" stroke="#D88A22" stroke-width="2.2"/>
    </g>`;
  }
  return '';
}

function renderCard(day, index) {
  const dots = buildDots(index, day.accent);
  const deco = buildDecoration(day);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="512" height="512" role="img" aria-label="${day.id}">
  <title>${day.id}</title>
  <defs>
    <linearGradient id="hdr" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${day.headerTop}"/>
      <stop offset="1" stop-color="${day.headerBottom}"/>
    </linearGradient>
    <linearGradient id="num" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${day.numTop}"/>
      <stop offset="1" stop-color="${day.numBottom}"/>
    </linearGradient>
    <clipPath id="card-clip">
      <rect x="38" y="46" width="180" height="176" rx="26"/>
    </clipPath>
    <filter id="shadow" x="-20%" y="-20%" width="145%" height="150%">
      <feDropShadow dx="0" dy="5" stdDeviation="3.5" flood-color="#294b39" flood-opacity=".16"/>
    </filter>
  </defs>
  <g filter="url(#shadow)">
    <!-- Calendar body -->
    <rect x="38" y="46" width="180" height="176" rx="26" fill="${day.cardBg}"/>
    <!-- Colored header clipped to rounded top -->
    <g clip-path="url(#card-clip)">
      <rect x="38" y="46" width="180" height="56" fill="url(#hdr)"/>
      <rect x="38" y="99" width="180" height="3.5" fill="#55706c" opacity=".35"/>
    </g>
    <!-- Card outline -->
    <rect x="38" y="46" width="180" height="176" rx="26" fill="none" stroke="#55706c" stroke-width="3.5"/>
    <!-- Binder ring holes -->
    <circle cx="84" cy="60" r="6" fill="#465D5A"/>
    <circle cx="172" cy="60" r="6" fill="#465D5A"/>
    <!-- Spiral binder rings -->
    <rect x="77" y="25" width="14" height="36" rx="7" fill="#F2F6F5" stroke="#55706c" stroke-width="3"/>
    <rect x="165" y="25" width="14" height="36" rx="7" fill="#F2F6F5" stroke="#55706c" stroke-width="3"/>
    <!-- Day abbreviation in header -->
    <text x="128" y="87" text-anchor="middle" font-family="Arial Rounded MT Bold,Trebuchet MS,Arial,sans-serif" font-weight="900" font-size="29" letter-spacing="2.5" fill="#FFFFFF">${day.abbr}</text>
    <!-- Subtle weekday numeral -->
    <text x="${day.id === 'sunday' ? 118 : 128}" y="176" text-anchor="middle" font-family="Arial Rounded MT Bold,Trebuchet MS,Arial,sans-serif" font-weight="900" font-size="92" fill="url(#num)" stroke="#55706c" stroke-width="2.2" paint-order="stroke fill">${day.num}</text>
    ${deco}
    <!-- 7-day progress indicator -->
    ${dots}
  </g>
</svg>
`;
}

await fs.mkdir('public/images/words/learning', { recursive: true });
for (const [index, day] of DAYS.entries()) {
  await fs.writeFile(`public/images/words/learning/${day.id}.svg`, renderCard(day, index));
}
console.log(`Built ${DAYS.length} weekday illustrations.`);
