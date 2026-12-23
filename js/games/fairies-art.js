/* ==========================================================
   RAINBOW FAIRY ADVENTURE — STORYBOOK SVG ART & DATA
   Kirsty, Rachel, the 7 Rainbow Fairies, Goblins & Jack Frost
   ========================================================== */

const RAINBOW_FAIRIES = [
  {
    id: 'red',
    key: 'R',
    colorName: 'Red',
    name: 'Ruby',
    gemName: 'Ruby Gem',
    color: '#ef4444',
    light: '#fecaca',
    dark: '#b91c1c',
    hair: '#b91c1c',
    skin: '#fde0c8',
    wing: '#fee2e2'
  },
  {
    id: 'orange',
    key: 'O',
    colorName: 'Orange',
    name: 'Amber',
    gemName: 'Amber Gem',
    color: '#f97316',
    light: '#fed7aa',
    dark: '#c2410c',
    hair: '#d97706',
    skin: '#f8d2b4',
    wing: '#ffedd5'
  },
  {
    id: 'yellow',
    key: 'Y',
    colorName: 'Yellow',
    name: 'Saffron',
    gemName: 'Sun Gem',
    color: '#eab308',
    light: '#fef08a',
    dark: '#a16207',
    hair: '#facc15',
    skin: '#fde0c8',
    wing: '#fef9c3'
  },
  {
    id: 'green',
    key: 'G',
    colorName: 'Green',
    name: 'Fern',
    gemName: 'Emerald Gem',
    color: '#22c55e',
    light: '#bbf7d0',
    dark: '#15803d',
    hair: '#92400e',
    skin: '#f6cfa9',
    wing: '#dcfce7'
  },
  {
    id: 'blue',
    key: 'B',
    colorName: 'Blue',
    name: 'Sky',
    gemName: 'Sapphire Gem',
    color: '#3b82f6',
    light: '#bfdbfe',
    dark: '#1d4ed8',
    hair: '#fde047',
    skin: '#fde0c8',
    wing: '#dbeafe'
  },
  {
    id: 'indigo',
    key: 'I',
    colorName: 'Indigo',
    name: 'Inky',
    gemName: 'Indigo Gem',
    color: '#6366f1',
    light: '#c7d2fe',
    dark: '#4338ca',
    hair: '#1e1b4b',
    skin: '#e0a97d',
    wing: '#e0e7ff'
  },
  {
    id: 'violet',
    key: 'V',
    colorName: 'Violet',
    name: 'Heather',
    gemName: 'Violet Gem',
    color: '#a855f7',
    light: '#e9d5ff',
    dark: '#7e22ce',
    hair: '#581c87',
    skin: '#fde0c8',
    wing: '#f3e8ff'
  }
];

const FairyArt = {
  /* Kirsty Tate: dark brown bob, freckles, purple ribbed sleeveless tank, sky-blue pants */
  kirsty(size = 64) {
    return `
      <svg viewBox="0 0 80 100" width="${size}" height="${Math.round(size * 1.25)}" class="fa-svg fa-hero-svg" aria-label="Kirsty">
        <!-- Back hair bob -->
        <path d="M21 26 C18 42, 19 50, 25 52 L55 52 C61 50, 62 42, 59 26 Z" fill="#3e2723" stroke="#1f1311" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Arms -->
        <path d="M29 53 C22 60, 23 68, 29 70" fill="none" stroke="#ffcca6" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M51 53 C58 58, 62 54, 65 48" fill="none" stroke="#ffcca6" stroke-width="5.5" stroke-linecap="round"/>
        <!-- Little sparkle wand -->
        <line x1="65" y1="48" x2="73" y2="33" stroke="#d97706" stroke-width="2.6" stroke-linecap="round"/>
        <polygon points="73,26 75,31 80,32 76,35 77,40 73,37 69,40 70,35 66,32 71,31" fill="#fde047" stroke="#f59e0b" stroke-width="1"/>
        <!-- Sky-blue pants -->
        <path d="M29 73 L51 73 L54 96 L43 96 L40 82 L37 96 L26 96 Z" fill="#5bc0f8" stroke="#1f1311" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Shoes -->
        <ellipse cx="31" cy="96" rx="6" ry="3.2" fill="#9333ea" stroke="#1f1311" stroke-width="1.8"/>
        <ellipse cx="49" cy="96" rx="6" ry="3.2" fill="#9333ea" stroke="#1f1311" stroke-width="1.8"/>
        <!-- Purple ribbed sleeveless tank top -->
        <path d="M32 50 L48 50 L52 74 L28 74 Z" fill="#a21caf" stroke="#1f1311" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="36" y1="51" x2="35" y2="73" stroke="#c026d3" stroke-width="1.6"/>
        <line x1="40" y1="51" x2="40" y2="73" stroke="#c026d3" stroke-width="1.6"/>
        <line x1="44" y1="51" x2="45" y2="73" stroke="#c026d3" stroke-width="1.6"/>
        <!-- Neck & Head -->
        <rect x="36" y="44" width="8" height="7" rx="3" fill="#ffcca6"/>
        <circle cx="40" cy="32" r="15.5" fill="#ffcca6" stroke="#1f1311" stroke-width="2.2"/>
        <!-- Front bob & bangs -->
        <path d="M24 31 C24 17, 56 17, 56 31 C53 24, 46 23, 39 24 C32 25, 27 28, 24 31 Z" fill="#4a2c26" stroke="#1f1311" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M23 30 C21 38, 22 47, 26 50 L28 40 Z" fill="#4a2c26"/>
        <path d="M57 30 C59 38, 58 47, 54 50 L52 40 Z" fill="#4a2c26"/>
        <!-- Face: eyes, rosy cheeks, freckles, smile -->
        <circle cx="34.5" cy="33" r="2.1" fill="#1f1311"/>
        <circle cx="45.5" cy="33" r="2.1" fill="#1f1311"/>
        <circle cx="31" cy="37" r="2.4" fill="#fca5a5" opacity="0.65"/>
        <circle cx="49" cy="37" r="2.4" fill="#fca5a5" opacity="0.65"/>
        <!-- Cute freckles -->
        <circle cx="31.5" cy="36.2" r="0.8" fill="#b45309"/>
        <circle cx="33.5" cy="37.2" r="0.8" fill="#b45309"/>
        <circle cx="46.5" cy="37.2" r="0.8" fill="#b45309"/>
        <circle cx="48.5" cy="36.2" r="0.8" fill="#b45309"/>
        <path d="M36 40 Q40 43.5 44 40" fill="none" stroke="#1f1311" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  },

  /* Rachel Walker: blonde bangs + side ponytail, lime-green strawberry tee, red pants */
  rachel(size = 64) {
    return `
      <svg viewBox="0 0 80 100" width="${size}" height="${Math.round(size * 1.25)}" class="fa-svg fa-hero-svg" aria-label="Rachel">
        <!-- Blonde side ponytail draping right -->
        <path d="M51 34 C61 34, 65 44, 59 53 C55 59, 49 57, 48 50 C52 48, 53 42, 49 38 Z" fill="#fde047" stroke="#1f1311" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Arms -->
        <path d="M27 54 C20 60, 21 67, 27 70" fill="none" stroke="#ffd2ad" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M53 54 C60 58, 63 53, 66 47" fill="none" stroke="#ffd2ad" stroke-width="5.2" stroke-linecap="round"/>
        <!-- Little sparkle wand -->
        <line x1="66" y1="47" x2="73" y2="32" stroke="#d97706" stroke-width="2.6" stroke-linecap="round"/>
        <polygon points="73,25 75,30 80,31 76,34 77,39 73,36 69,39 70,34 66,31 71,30" fill="#f472b6" stroke="#db2777" stroke-width="1"/>
        <!-- Red pants -->
        <path d="M29 73 L51 73 L54 96 L43 96 L40 81 L37 96 L26 96 Z" fill="#e11d48" stroke="#1f1311" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Shoes -->
        <ellipse cx="31" cy="96" rx="6" ry="3.2" fill="#84cc16" stroke="#1f1311" stroke-width="1.8"/>
        <ellipse cx="49" cy="96" rx="6" ry="3.2" fill="#84cc16" stroke="#1f1311" stroke-width="1.8"/>
        <!-- Lime-green t-shirt with short sleeves -->
        <path d="M29 49 L21 56 L26 62 L30 58 L29 74 L51 74 L50 58 L54 62 L59 56 L51 49 Z" fill="#a3e635" stroke="#1f1311" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Cute little strawberry on shirt -->
        <path d="M34 57 C32 57, 31 61, 34 64 C37 61, 36 57, 34 57 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1"/>
        <path d="M32 57 L34 55.5 L36 57" fill="none" stroke="#15803d" stroke-width="1.5" stroke-linecap="round"/>
        <!-- Neck & Head -->
        <rect x="36" y="44" width="8" height="7" rx="3" fill="#ffd2ad"/>
        <circle cx="40" cy="31" r="15.5" fill="#ffd2ad" stroke="#1f1311" stroke-width="2.2"/>
        <!-- Blonde hair & wispy bangs -->
        <path d="M24 31 C24 14, 56 14, 56 31 C53 26, 51 22, 47 26 C44 22, 41 21, 39 26 C36 22, 33 22, 31 27 C28 24, 26 27, 24 31 Z" fill="#fde047" stroke="#1f1311" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Face -->
        <circle cx="34.5" cy="33" r="2.1" fill="#1f1311"/>
        <circle cx="45.5" cy="33" r="2.1" fill="#1f1311"/>
        <circle cx="31" cy="36.5" r="2.4" fill="#fca5a5" opacity="0.65"/>
        <circle cx="49" cy="36.5" r="2.4" fill="#fca5a5" opacity="0.65"/>
        <path d="M36 39.5 Q40 43 44 39.5" fill="none" stroke="#1f1311" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  },

  hero(choice = 'both', size = 60) {
    if (choice === 'kirsty') return this.kirsty(size);
    if (choice === 'rachel') return this.rachel(size);
    const sub = Math.round(size * 0.78);
    return `<span class="fa-hero-duo">${this.kirsty(sub)}${this.rachel(sub)}</span>`;
  },

  /* Cute winged Rainbow Fairy in her signature color */
  fairy(fairyObj, size = 60) {
    const f = fairyObj || RAINBOW_FAIRIES[0];
    return `
      <svg viewBox="0 0 90 96" width="${size}" height="${Math.round(size * 1.06)}" class="fa-svg fa-fairy-svg" aria-label="${f.name} the ${f.colorName} Fairy">
        <!-- Translucent butterfly wings -->
        <ellipse cx="24" cy="48" rx="18" ry="11" transform="rotate(-24 24 48)" fill="${f.wing}" stroke="${f.color}" stroke-width="2" opacity="0.9"/>
        <ellipse cx="66" cy="48" rx="18" ry="11" transform="rotate(24 66 48)" fill="${f.wing}" stroke="${f.color}" stroke-width="2" opacity="0.9"/>
        <ellipse cx="28" cy="61" rx="12" ry="8" transform="rotate(18 28 61)" fill="${f.light}" stroke="${f.color}" stroke-width="1.8" opacity="0.88"/>
        <ellipse cx="62" cy="61" rx="12" ry="8" transform="rotate(-18 62 61)" fill="${f.light}" stroke="${f.color}" stroke-width="1.8" opacity="0.88"/>
        <!-- Legs -->
        <line x1="40" y1="74" x2="38" y2="88" stroke="${f.skin}" stroke-width="4" stroke-linecap="round"/>
        <line x1="50" y1="74" x2="52" y2="88" stroke="${f.skin}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="38" cy="89" r="3.4" fill="${f.color}"/>
        <circle cx="52" cy="89" r="3.4" fill="${f.color}"/>
        <!-- Petal fairy dress -->
        <path d="M36 46 L54 46 L61 75 L52 70 L45 77 L38 70 L29 75 Z" fill="${f.color}" stroke="${f.dark}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M38 50 Q45 55 52 50" fill="none" stroke="${f.light}" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Wand arm -->
        <path d="M54 50 L68 42" stroke="${f.skin}" stroke-width="4.2" stroke-linecap="round"/>
        <line x1="68" y1="42" x2="77" y2="26" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="77,19 79,24 84,25 80,28 81,33 77,30 73,33 74,28 70,25 75,24" fill="#fde047" stroke="${f.color}" stroke-width="1.2"/>
        <!-- Left arm -->
        <path d="M36 50 L25 57" stroke="${f.skin}" stroke-width="4.2" stroke-linecap="round"/>
        <!-- Hair back -->
        <circle cx="45" cy="30" r="15.5" fill="${f.hair}" stroke="#1f1311" stroke-width="1.8"/>
        <!-- Face -->
        <circle cx="45" cy="33" r="13" fill="${f.skin}" stroke="#1f1311" stroke-width="1.8"/>
        <!-- Bangs & tiny flower crown -->
        <path d="M32 30 C34 20, 56 20, 58 30 C52 25, 38 25, 32 30 Z" fill="${f.hair}" stroke="#1f1311" stroke-width="1.6"/>
        <circle cx="38" cy="21" r="3.2" fill="${f.color}" stroke="#fff" stroke-width="1"/>
        <circle cx="45" cy="19" r="3.6" fill="#fde047" stroke="${f.color}" stroke-width="1.2"/>
        <circle cx="52" cy="21" r="3.2" fill="${f.color}" stroke="#fff" stroke-width="1"/>
        <!-- Happy face -->
        <circle cx="40.5" cy="34" r="2" fill="#1f1311"/>
        <circle cx="49.5" cy="34" r="2" fill="#1f1311"/>
        <circle cx="37.5" cy="37" r="2.2" fill="#fda4af" opacity="0.65"/>
        <circle cx="52.5" cy="37" r="2.2" fill="#fda4af" opacity="0.65"/>
        <path d="M41.5 39.5 Q45 42.5 48.5 39.5" fill="none" stroke="#1f1311" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `;
  },

  /* Shimmering faceted rainbow gem */
  gem(fairyObj, size = 44) {
    const f = fairyObj || RAINBOW_FAIRIES[0];
    return `
      <svg viewBox="0 0 64 64" width="${size}" height="${size}" class="fa-svg fa-gem-svg" aria-label="${f.gemName}">
        <polygon points="32,6 56,24 46,56 18,56 8,24" fill="${f.color}" stroke="${f.dark}" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="32,6 44,24 20,24" fill="${f.light}" opacity="0.85"/>
        <polygon points="20,24 44,24 32,54" fill="${f.light}" opacity="0.35"/>
        <polygon points="8,24 20,24 18,56" fill="${f.dark}" opacity="0.28"/>
        <polygon points="56,24 44,24 46,56" fill="${f.dark}" opacity="0.28"/>
        <!-- Sparkle glint -->
        <path d="M23 14 L25 18 L29 20 L25 22 L23 26 L21 22 L17 20 L21 18 Z" fill="#ffffff"/>
      </svg>
    `;
  },

  /* Jack Frost — faithful to the iconic book illustration! */
  jackFrost(mood = 'smug', size = 140) {
    const isShocked = mood === 'shocked' || mood === 'shiver';
    const isDefeated = mood === 'defeated';
    const browLeft = isShocked ? 'M50 56 Q56 50 61 55' : 'M50 54 L62 60';
    const browRight = isShocked ? 'M79 55 Q84 50 90 56' : 'M90 54 L78 60';
    const mouth = isDefeated
      ? `<ellipse cx="70" cy="83" rx="6" ry="5" fill="#1e3a8a"/>`
      : isShocked
      ? `<path d="M62 82 Q66 78 70 82 Q74 86 78 82" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>`
      : `<path d="M63 80 Q71 84 78 77 Q74 85 63 80 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>`;
    const eyes = isDefeated
      ? `<text x="53" y="69" font-size="11" font-weight="bold" fill="#0f172a">X</text><text x="80" y="69" font-size="11" font-weight="bold" fill="#0f172a">X</text>`
      : `<circle cx="58" cy="64" r="${isShocked ? 3.5 : 2.5}" fill="#0f172a"/><circle cx="82" cy="64" r="${isShocked ? 3.5 : 2.5}" fill="#0f172a"/>`;

    return `
      <svg viewBox="0 0 140 150" width="${size}" height="${Math.round(size * 1.07)}" class="fa-svg fa-jack-svg fa-jack-${mood}" aria-label="Jack Frost">
        <!-- Swirling snowflakes & stars -->
        <g stroke="#1e293b" stroke-width="1.4" fill="#ffffff" opacity="0.9">
          <polygon points="18,46 21,51 27,52 22,55 24,61 18,57 12,61 14,55 9,52 15,51"/>
          <polygon points="122,42 125,47 131,48 126,51 128,57 122,53 116,57 118,51 113,48 119,47"/>
          <circle cx="118" cy="78" r="4" fill="#e0f2fe"/>
          <circle cx="20" cy="82" r="3.5" fill="#e0f2fe"/>
        </g>
        <!-- Dark navy flowing cape -->
        <path d="M88 94 L126 146 L94 146 L76 112 Z" fill="#1e40af" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Icy-blue robe & arms -->
        <path d="M44 96 L24 122 L38 128 L49 114 L47 146 L93 146 L91 114 L102 128 L116 122 L96 96 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Deep cobalt inner V-collar -->
        <polygon points="58,98 82,98 70,124" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
        <!-- Iconic spiky white icicle sunburst mane & beard -->
        <polygon points="
          70,8 78,31 94,14 91,37 111,26 101,49 122,48 106,64
          122,76 103,82 114,99 95,97 96,115 80,104 70,120 60,104
          44,115 45,97 26,99 37,82 18,76 34,64 18,48 39,49
          29,26 49,37 46,14 62,31
        " fill="#f8fafc" stroke="#0f172a" stroke-width="2.3" stroke-linejoin="round"/>
        <!-- Pale icy-blue face & pointed ears -->
        <path d="M46 61 L39 51 L47 71 Z" fill="#bae6fd" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <path d="M94 61 L101 51 L93 71 Z" fill="#bae6fd" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <path d="M46 62 C46 42, 94 42, 94 62 C94 82, 85 91, 70 91 C55 91, 46 82, 46 62 Z" fill="#bae6fd" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Forehead crinkles -->
        <path d="M64 47 Q70 50 76 47" fill="none" stroke="#0284c7" stroke-width="1.5" stroke-linecap="round"/>
        <!-- Eyebrows & eyes -->
        <path d="${browLeft}" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
        <path d="${browRight}" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
        ${eyes}
        <!-- Long pointy Jack Frost nose -->
        <path d="M67 64 L49 76 L69 75" fill="#7dd3fc" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Mouth -->
        ${mouth}
        <!-- Scheming fingers together -->
        <path d="M52 114 Q62 104 70 112 Q78 104 88 114" fill="none" stroke="#bae6fd" stroke-width="6" stroke-linecap="round"/>
        <path d="M52 114 Q62 104 70 112 Q78 104 88 114" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  },

  /* Goofy non-scary storybook Goblin */
  goblin(variant = 'guard', size = 54) {
    const hatColor = variant === 'giggle' ? '#9333ea' : '#0284c7';
    return `
      <svg viewBox="0 0 80 86" width="${size}" height="${Math.round(size * 1.07)}" class="fa-svg fa-goblin-svg" aria-label="Silly Goblin">
        <!-- Big pointy green ears -->
        <polygon points="18,36 3,26 16,47" fill="#65a30d" stroke="#1a2e05" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="62,36 77,26 64,47" fill="#65a30d" stroke="#1a2e05" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Striped goofy boots -->
        <ellipse cx="30" cy="80" rx="8" ry="4.5" fill="#7c2d12" stroke="#1a2e05" stroke-width="2"/>
        <ellipse cx="50" cy="80" rx="8" ry="4.5" fill="#7c2d12" stroke="#1a2e05" stroke-width="2"/>
        <!-- Striped goblin tunic -->
        <path d="M24 52 L56 52 L60 76 L20 76 Z" fill="#475569" stroke="#1a2e05" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="23" y1="60" x2="57" y2="60" stroke="#94a3b8" stroke-width="3.5"/>
        <line x1="21" y1="68" x2="59" y2="68" stroke="#94a3b8" stroke-width="3.5"/>
        <!-- Head -->
        <circle cx="40" cy="39" r="19" fill="#84cc16" stroke="#1a2e05" stroke-width="2.2"/>
        <!-- Silly pointy cap -->
        <path d="M21 29 C23 12, 46 6, 62 16 C54 19, 58 24, 59 29 Z" fill="${hatColor}" stroke="#1a2e05" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Goofy eyes -->
        <circle cx="33" cy="36" r="4.5" fill="#ffffff" stroke="#1a2e05" stroke-width="1.8"/>
        <circle cx="47" cy="36" r="4.5" fill="#ffffff" stroke="#1a2e05" stroke-width="1.8"/>
        <circle cx="34" cy="36" r="2" fill="#0f172a"/>
        <circle cx="46" cy="36" r="2" fill="#0f172a"/>
        <!-- Big comical goblin nose -->
        <ellipse cx="40" cy="43" rx="6" ry="4" fill="#65a30d" stroke="#1a2e05" stroke-width="1.8"/>
        <!-- Silly toothy grin -->
        <path d="M31 49 Q40 56 49 49" fill="#1a2e05" stroke="#1a2e05" stroke-width="1.8"/>
        <polygon points="36,50 38,54 40,50" fill="#ffffff"/>
        <polygon points="42,50 44,54 46,50" fill="#ffffff"/>
      </svg>
    `;
  },

  /* Party prop with hilariously obvious goblin disguise clues when isGoblin=true! */
  disguisedProp(item, isGoblin = false, busted = false) {
    if (busted) {
      return `<div class="fa-prop-busted">${this.goblin('giggle', 58)}<span class="fa-busted-tag">Busted!</span></div>`;
    }
    const goblinClues = isGoblin ? `
      <svg viewBox="0 0 110 100" class="fa-disguise-clues" aria-hidden="true">
        <!-- Green pointy goblin ears poking out the sides -->
        <polygon points="22,42 4,30 19,53" fill="#84cc16" stroke="#1a2e05" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="88,42 106,30 91,53" fill="#84cc16" stroke="#1a2e05" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Sneaky eyes peeking near the top/center -->
        <ellipse cx="47" cy="54" rx="5.5" ry="4.5" fill="#ffffff" stroke="#1a2e05" stroke-width="2"/>
        <ellipse cx="63" cy="54" rx="5.5" ry="4.5" fill="#ffffff" stroke="#1a2e05" stroke-width="2"/>
        <circle cx="48" cy="54" r="2.2" fill="#0f172a"/>
        <circle cx="62" cy="54" r="2.2" fill="#0f172a"/>
        <!-- Striped goblin boots sticking out bottom -->
        <ellipse cx="40" cy="91" rx="10" ry="5.5" fill="#7c2d12" stroke="#1a2e05" stroke-width="2"/>
        <ellipse cx="70" cy="91" rx="10" ry="5.5" fill="#7c2d12" stroke="#1a2e05" stroke-width="2"/>
      </svg>
    ` : '';

    return `
      <div class="fa-prop-visual ${isGoblin ? 'has-goblin-clue' : ''}">
        <span class="fa-prop-emoji">${item.emoji}</span>
        ${goblinClues}
      </div>
    `;
  },

  /* Jack Frost's Ice Castle (melts & blooms into a Fairy Palace as the 7 fairies blast it!) */
  iceCastle(blastedKeys = [], defeated = false) {
    const isBlasted = (k) => defeated || blastedKeys.includes(k);
    const wallFill = defeated ? '#fdf2f8' : '#e0f2fe';
    const wallStroke = defeated ? '#db2777' : '#0284c7';
    const roofFill = defeated ? '#f472b6' : '#38bdf8';

    // 7 icicle towers/shields mapped to ROYGBIV
    const towers = [
      { key: 'R', x: 32, y: 78, h: 86, color: '#ef4444' },
      { key: 'O', x: 74, y: 58, h: 106, color: '#f97316' },
      { key: 'Y', x: 118, y: 42, h: 122, color: '#eab308' },
      { key: 'G', x: 168, y: 26, h: 138, color: '#22c55e' },
      { key: 'B', x: 218, y: 42, h: 122, color: '#3b82f6' },
      { key: 'I', x: 262, y: 58, h: 106, color: '#6366f1' },
      { key: 'V', x: 304, y: 78, h: 86, color: '#a855f7' }
    ];

    const towersSvg = towers.map(t => {
      const done = isBlasted(t.key);
      return `
        <g class="fa-castle-tower ${done ? 'blasted' : ''}" data-key="${t.key}">
          <rect x="${t.x - 16}" y="${t.y + 24}" width="32" height="${t.h - 24}" rx="4"
            fill="${done ? '#fff1f2' : wallFill}" stroke="${done ? t.color : wallStroke}" stroke-width="2.4"/>
          <polygon points="${t.x - 19},${t.y + 26} ${t.x},${t.y - 6} ${t.x + 19},${t.y + 26}"
            fill="${done ? t.color : roofFill}" stroke="${done ? '#ffffff' : '#0369a1'}" stroke-width="2.2" stroke-linejoin="round"/>
          ${done
            ? `<text x="${t.x}" y="${t.y + 52}" text-anchor="middle" font-size="16">🌸</text>`
            : `<polygon points="${t.x - 6},${t.y + 36} ${t.x + 6},${t.y + 36} ${t.x},${t.y + 58}" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>`
          }
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 336 175" class="fa-castle-svg ${defeated ? 'palace-mode' : ''}" aria-label="${defeated ? 'Blooming Fairy Palace' : 'Jack Frost Ice Castle'}">
        ${defeated ? `
          <!-- Blooming sunny rainbow behind palace -->
          <path d="M18 164 A150 140 0 0 1 318 164" fill="none" stroke="#ef4444" stroke-width="7" opacity="0.75"/>
          <path d="M26 164 A142 132 0 0 1 310 164" fill="none" stroke="#f97316" stroke-width="7" opacity="0.75"/>
          <path d="M34 164 A134 124 0 0 1 302 164" fill="none" stroke="#eab308" stroke-width="7" opacity="0.75"/>
          <path d="M42 164 A126 116 0 0 1 294 164" fill="none" stroke="#22c55e" stroke-width="7" opacity="0.75"/>
          <path d="M50 164 A118 108 0 0 1 286 164" fill="none" stroke="#3b82f6" stroke-width="7" opacity="0.75"/>
          <path d="M58 164 A110 100 0 0 1 278 164" fill="none" stroke="#a855f7" stroke-width="7" opacity="0.75"/>
        ` : ''}
        ${towersSvg}
        <!-- Castle base wall -->
        <rect x="40" y="106" width="256" height="58" rx="6" fill="${wallFill}" stroke="${wallStroke}" stroke-width="2.6"/>
        <!-- Arched castle gate -->
        <path d="M142 164 L142 128 A26 24 0 0 1 194 128 L194 164 Z"
          fill="${defeated ? '#fde047' : '#1e3a8a'}" stroke="${wallStroke}" stroke-width="2.6"/>
        ${defeated
          ? `<text x="168" y="148" text-anchor="middle" font-size="22">✨</text>`
          : `<text x="168" y="146" text-anchor="middle" font-size="20">❄️</text>`
        }
        <!-- Snowy or grassy hill -->
        <ellipse cx="168" cy="168" rx="164" ry="12" fill="${defeated ? '#86efac' : '#bae6fd'}"/>
      </svg>
    `;
  },

  /* Muddy comical goblin footprints pointing right across lily pads */
  goblinFootprints() {
    return `
      <svg viewBox="0 0 64 38" class="fa-footprints-svg" aria-label="Goblin footprints">
        <!-- Left muddy boot/foot print -->
        <g transform="rotate(-10 18 14)">
          <ellipse cx="17" cy="15" rx="9" ry="5.5" fill="#713f12" stroke="#422006" stroke-width="1.6"/>
          <circle cx="27" cy="10" r="2.6" fill="#713f12"/>
          <circle cx="29" cy="15" r="2.3" fill="#713f12"/>
          <circle cx="27" cy="20" r="2" fill="#713f12"/>
        </g>
        <!-- Right muddy boot/foot print -->
        <g transform="rotate(8 43 26)">
          <ellipse cx="41" cy="25" rx="9" ry="5.5" fill="#713f12" stroke="#422006" stroke-width="1.6"/>
          <circle cx="51" cy="20" r="2.6" fill="#713f12"/>
          <circle cx="53" cy="25" r="2.3" fill="#713f12"/>
          <circle cx="51" cy="30" r="2" fill="#713f12"/>
        </g>
        <!-- Tiny green goblin mud drips -->
        <circle cx="8" cy="25" r="2" fill="#84cc16" opacity="0.85"/>
        <circle cx="32" cy="8" r="1.8" fill="#84cc16" opacity="0.85"/>
      </svg>
    `;
  },

  /* Sweeping 7-color Rainbow Beam across the Boss Arena */
  rainbowBeam(charge = 0, maxCharge = 5, fullSweep = false) {
    if (!fullSweep && charge <= 0) return '';
    const ratio = fullSweep ? 1 : Math.min(0.86, (charge / maxCharge) * 0.82);
    const endX = Math.round(115 + ratio * 790);
    const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#6366f1', '#a855f7'];
    const bandH = fullSweep ? 13 : 9;
    const baseY = fullSweep ? 82 : 104;

    const bands = colors.map((c, idx) => {
      const y = baseY + idx * bandH;
      const midX = Math.round((115 + endX) / 2);
      const wave = fullSweep ? -24 : -10;
      return `<path d="M 105 ${y} Q ${midX} ${y + wave} ${endX} ${y - 8}"
        fill="none" stroke="${c}" stroke-width="${bandH + 1}" stroke-linecap="round" opacity="0.94"/>`;
    }).join('');

    return `
      <svg viewBox="0 0 920 220" preserveAspectRatio="none"
        class="fa-rainbow-beam-svg ${fullSweep ? 'full-sweep' : 'charging-beam'}" aria-hidden="true">
        <defs>
          <filter id="faBeamGlow">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g filter="url(#faBeamGlow)">${bands}</g>
        <!-- Sparkle burst at the leading tip of the beam -->
        <g transform="translate(${endX}, ${baseY + bandH * 3 - 8})">
          <polygon points="0,-26 7,-8 26,-6 11,6 16,25 0,14 -16,25 -11,6 -26,-6 -7,-8"
            fill="#fef08a" stroke="#ffffff" stroke-width="2"/>
          <circle cx="-18" cy="-18" r="5" fill="#ffffff"/>
          <circle cx="18" cy="18" r="4" fill="#fbcfe8"/>
        </g>
      </svg>
    `;
  }
};

