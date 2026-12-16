/* ==========================================================
   GAME 11: PRESENT UNWRAP (CHRISTMAS PICTURE REVEAL)
   ========================================================== */
const presentsGame = {
  gridEl: document.getElementById('presents-grid'),
  pictureEl: document.getElementById('presents-picture'),
  picContainer: document.getElementById('presents-picture-container'),
  progressEl: document.getElementById('presents-progress'),
  titleEl: document.getElementById('presents-picture-title'),
  btnUpper: document.getElementById('presents-toggle-upper'),
  btnLower: document.getElementById('presents-toggle-lower'),
  btnNumbers: document.getElementById('presents-toggle-numbers'),
  btnNext: document.getElementById('presents-next-btn'),
  btnCustom: document.getElementById('presents-custom-btn'),
  fileInput: document.getElementById('presents-file-input'),

  includeUpper: true,
  includeLower: true,
  includeNumbers: true,

  currentPicIndex: 0,
  customImageSrc: null,
  tiles: [],
  unwrappedCount: 0,
  totalTiles: 12, // 4 cols x 3 rows
  autoNextTimer: null,
  wrapThemes: ['present-wrap-red', 'present-wrap-green', 'present-wrap-blue', 'present-wrap-gold'],

  pictures: [
    {
      title: "Santa's Sleigh 🛷",
      svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="presNightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="65%" stop-color="#1e3a8a"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
    <radialGradient id="presMoonGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="60%" stop-color="#fde047" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="300" fill="url(#presNightSky)"/>
  <!-- Moon -->
  <circle cx="330" cy="64" r="52" fill="url(#presMoonGlow)"/>
  <circle cx="330" cy="64" r="28" fill="#fef9c3"/>
  <!-- Stars & Snow -->
  <circle cx="48" cy="38" r="2.2" fill="#fff"/><circle cx="110" cy="65" r="1.8" fill="#fef08a"/>
  <circle cx="195" cy="34" r="2.5" fill="#fff"/><circle cx="255" cy="58" r="2" fill="#fef08a"/>
  <circle cx="70" cy="140" r="2.5" fill="#fff" opacity="0.8"/><circle cx="290" cy="150" r="2" fill="#fff" opacity="0.8"/>
  <circle cx="150" cy="180" r="2.2" fill="#fff" opacity="0.7"/><circle cx="375" cy="130" r="2.5" fill="#fff" opacity="0.8"/>
  <!-- Snowy Hills & Rooftops -->
  <ellipse cx="100" cy="300" rx="180" ry="70" fill="#e0f2fe"/>
  <ellipse cx="310" cy="305" rx="190" ry="75" fill="#f8fafc"/>
  <!-- Little House -->
  <rect x="48" y="218" width="56" height="46" rx="3" fill="#9a3412"/>
  <polygon points="40,220 76,188 112,220" fill="#dc2626"/>
  <path d="M40,220 L76,188 L112,220" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round"/>
  <rect x="64" y="232" width="16" height="16" rx="2" fill="#fef08a"/>
  <!-- Pine Trees -->
  <polygon points="330,205 310,255 350,255" fill="#15803d"/>
  <polygon points="330,222 315,255 345,255" fill="#166534"/>
  <polygon points="365,215 348,258 382,258" fill="#16a34a"/>
  <!-- Magic Reins -->
  <path d="M180 124 Q225 138 264 114" stroke="#facc15" stroke-width="2.5" fill="none"/>
  <!-- Reindeer -->
  <ellipse cx="275" cy="126" rx="22" ry="12" fill="#92400e"/>
  <line x1="262" y1="136" x2="255" y2="152" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
  <line x1="286" y1="136" x2="296" y2="150" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
  <circle cx="298" cy="112" r="11" fill="#b45309"/>
  <path d="M294 102 L290 88 M290 94 L283 90 M302 102 L309 89 M306 95 L314 93" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
  <circle cx="300" cy="109" r="2.2" fill="#1e293b"/>
  <!-- Glowing Red Nose -->
  <circle cx="310" cy="115" r="7" fill="#ef4444" opacity="0.4"/>
  <circle cx="310" cy="115" r="4" fill="#ef4444"/>
  <!-- Sleigh -->
  <path d="M90 156 Q145 162 195 148 Q208 144 210 132" stroke="#facc15" stroke-width="5" fill="none" stroke-linecap="round"/>
  <line x1="114" y1="142" x2="114" y2="155" stroke="#facc15" stroke-width="4"/>
  <line x1="172" y1="140" x2="172" y2="152" stroke="#facc15" stroke-width="4"/>
  <path d="M96 112 C96 142 122 146 184 142 C196 130 198 116 188 112 L166 122 L116 118 Z" fill="#dc2626" stroke="#facc15" stroke-width="3"/>
  <!-- Gifts in Sleigh -->
  <rect x="108" y="96" width="22" height="22" rx="3" fill="#22c55e"/>
  <rect x="116" y="96" width="6" height="22" fill="#fde047"/>
  <rect x="128" y="102" width="18" height="18" rx="3" fill="#38bdf8"/>
  <!-- Santa -->
  <circle cx="164" cy="100" r="14" fill="#fecaca"/>
  <ellipse cx="164" cy="111" rx="13" ry="9" fill="#ffffff"/>
  <circle cx="160" cy="97" r="2" fill="#1e293b"/>
  <circle cx="169" cy="97" r="2" fill="#1e293b"/>
  <circle cx="165" cy="102" r="3" fill="#f87171"/>
  <path d="M148 94 Q164 70 182 94 Z" fill="#dc2626"/>
  <rect x="147" y="90" width="34" height="7" rx="3.5" fill="#ffffff"/>
  <circle cx="182" cy="82" r="5" fill="#ffffff"/>
</svg>`
    },
    {
      title: "Cozy Christmas Tree 🎄",
      svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="presRoomWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef3c7"/>
      <stop offset="100%" stop-color="#fde68a"/>
    </linearGradient>
    <radialGradient id="presStarGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="240" fill="url(#presRoomWall)"/>
  <rect y="235" width="400" height="65" fill="#b45309"/>
  <!-- Snowy Window -->
  <rect x="34" y="42" width="82" height="92" rx="8" fill="#1e3a8a" stroke="#ffffff" stroke-width="6"/>
  <line x1="75" y1="42" x2="75" y2="134" stroke="#ffffff" stroke-width="4"/>
  <line x1="34" y1="88" x2="116" y2="88" stroke="#ffffff" stroke-width="4"/>
  <circle cx="54" cy="64" r="3" fill="#fff"/><circle cx="96" cy="70" r="2.5" fill="#fff"/>
  <circle cx="62" cy="112" r="2.5" fill="#fff"/><circle cx="98" cy="116" r="3" fill="#fff"/>
  <!-- Rug -->
  <ellipse cx="220" cy="272" rx="145" ry="22" fill="#dc2626"/>
  <ellipse cx="220" cy="272" rx="128" ry="15" fill="#b91c1c"/>
  <!-- Tree Trunk -->
  <rect x="206" y="218" width="28" height="44" rx="4" fill="#78350f"/>
  <!-- Tree Tiers -->
  <polygon points="220,126 128,236 312,236" fill="#15803d"/>
  <polygon points="220,82 146,184 294,184" fill="#16a34a"/>
  <polygon points="220,46 168,130 272,130" fill="#22c55e"/>
  <!-- Garland -->
  <path d="M174 118 Q220 138 266 116" stroke="#fde047" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M154 170 Q220 198 286 168" stroke="#fde047" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M138 220 Q220 246 302 218" stroke="#fde047" stroke-width="4" fill="none" stroke-linecap="round"/>
  <!-- Star Topper -->
  <circle cx="220" cy="40" r="26" fill="url(#presStarGlow)"/>
  <polygon points="220,20 226,34 241,35 229,45 233,60 220,51 207,60 211,45 199,35 214,34" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>
  <!-- Ornaments -->
  <circle cx="204" cy="100" r="8" fill="#ef4444"/><circle cx="238" cy="108" r="7" fill="#38bdf8"/>
  <circle cx="184" cy="154" r="9" fill="#a855f7"/><circle cx="222" cy="150" r="8" fill="#ef4444"/>
  <circle cx="258" cy="160" r="8" fill="#facc15"/><circle cx="164" cy="206" r="9" fill="#38bdf8"/>
  <circle cx="212" cy="202" r="9" fill="#ec4899"/><circle cx="268" cy="208" r="9" fill="#ef4444"/>
  <!-- Presents under tree -->
  <rect x="132" y="232" width="44" height="36" rx="5" fill="#ef4444"/>
  <rect x="150" y="232" width="8" height="36" fill="#fde047"/>
  <rect x="132" y="246" width="44" height="7" fill="#fde047"/>
  <rect x="254" y="236" width="42" height="34" rx="5" fill="#3b82f6"/>
  <rect x="271" y="236" width="8" height="34" fill="#ffffff"/>
  <rect x="254" y="249" width="42" height="7" fill="#ffffff"/>
  <rect x="190" y="244" width="38" height="28" rx="5" fill="#a855f7"/>
  <rect x="205" y="244" width="7" height="28" fill="#fde047"/>
</svg>`
    },
    {
      title: "Happy Snowman ⛄",
      svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="presWinterSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#e0f2fe"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#presWinterSky)"/>
  <!-- Falling Snow -->
  <circle cx="46" cy="40" r="4" fill="#fff" opacity="0.9"/><circle cx="105" cy="86" r="3" fill="#fff" opacity="0.8"/>
  <circle cx="310" cy="48" r="4.5" fill="#fff" opacity="0.9"/><circle cx="355" cy="112" r="3.5" fill="#fff" opacity="0.8"/>
  <circle cx="72" cy="148" r="3" fill="#fff" opacity="0.8"/><circle cx="290" cy="135" r="3" fill="#fff" opacity="0.85"/>
  <!-- Pine Trees -->
  <polygon points="62,148 30,232 94,232" fill="#15803d"/>
  <polygon points="62,148 48,184 76,184" fill="#ffffff"/>
  <polygon points="342,158 312,235 372,235" fill="#16a34a"/>
  <polygon points="342,158 329,192 355,192" fill="#ffffff"/>
  <!-- Snowy Ground -->
  <ellipse cx="200" cy="290" rx="250" ry="70" fill="#ffffff"/>
  <!-- Stick Arms -->
  <path d="M150 170 L102 146 M116 153 L108 134" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
  <path d="M250 170 L298 144 M284 152 L292 132" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
  <!-- Snowman Body -->
  <circle cx="200" cy="232" r="54" fill="#ffffff" stroke="#bae6fd" stroke-width="3"/>
  <circle cx="200" cy="166" r="42" fill="#ffffff" stroke="#bae6fd" stroke-width="3"/>
  <circle cx="200" cy="108" r="32" fill="#ffffff" stroke="#bae6fd" stroke-width="3"/>
  <!-- Coal Buttons -->
  <circle cx="200" cy="158" r="5" fill="#1e293b"/>
  <circle cx="200" cy="176" r="5" fill="#1e293b"/>
  <circle cx="200" cy="194" r="5" fill="#1e293b"/>
  <!-- Scarf -->
  <rect x="168" y="130" width="64" height="14" rx="7" fill="#ef4444"/>
  <rect x="210" y="136" width="16" height="44" rx="6" fill="#dc2626"/>
  <rect x="210" y="150" width="16" height="6" fill="#fde047"/>
  <rect x="210" y="164" width="16" height="6" fill="#fde047"/>
  <!-- Face -->
  <circle cx="189" cy="100" r="4.2" fill="#1e293b"/><circle cx="190.5" cy="98.5" r="1.4" fill="#fff"/>
  <circle cx="211" cy="100" r="4.2" fill="#1e293b"/><circle cx="212.5" cy="98.5" r="1.4" fill="#fff"/>
  <circle cx="180" cy="112" r="5" fill="#fda4af" opacity="0.65"/>
  <circle cx="220" cy="112" r="5" fill="#fda4af" opacity="0.65"/>
  <!-- Carrot Nose -->
  <polygon points="200,106 232,113 200,117" fill="#f97316"/>
  <!-- Smile -->
  <path d="M188 120 Q200 129 212 120" stroke="#1e293b" stroke-width="3" fill="none" stroke-linecap="round"/>
  <!-- Top Hat -->
  <rect x="162" y="74" width="76" height="10" rx="5" fill="#1e293b"/>
  <rect x="175" y="36" width="50" height="42" rx="6" fill="#334155"/>
  <rect x="175" y="66" width="50" height="9" fill="#ef4444"/>
  <circle cx="216" cy="68" r="4" fill="#22c55e"/>
</svg>`
    },
    {
      title: "Gingerbread House 🏠",
      svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="presSweetSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f472b6"/>
      <stop offset="50%" stop-color="#fbcfe8"/>
      <stop offset="100%" stop-color="#fef3c7"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#presSweetSky)"/>
  <!-- Snowy Ground -->
  <ellipse cx="200" cy="296" rx="260" ry="68" fill="#ffffff"/>
  <!-- Lollipop Trees -->
  <rect x="64" y="190" width="8" height="58" fill="#ffffff"/>
  <circle cx="68" cy="176" r="24" fill="#ef4444"/>
  <circle cx="68" cy="176" r="15" fill="none" stroke="#ffffff" stroke-width="5"/>
  <rect x="330" y="196" width="8" height="52" fill="#ffffff"/>
  <circle cx="334" cy="182" r="22" fill="#22c55e"/>
  <circle cx="334" cy="182" r="13" fill="none" stroke="#fef08a" stroke-width="4.5"/>
  <!-- Chimney -->
  <rect x="242" y="68" width="30" height="46" rx="4" fill="#b45309"/>
  <ellipse cx="257" cy="68" rx="19" ry="7" fill="#ffffff"/>
  <!-- House Walls -->
  <rect x="112" y="142" width="176" height="118" rx="8" fill="#b45309" stroke="#78350f" stroke-width="3"/>
  <!-- Roof -->
  <polygon points="92,150 200,66 308,150" fill="#92400e"/>
  <!-- Icing Scallops on Roof -->
  <path d="M90,150 L200,66 L310,150" stroke="#ffffff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Gumdrops on Roof -->
  <circle cx="155" cy="108" r="9" fill="#ef4444"/>
  <circle cx="200" cy="82" r="10" fill="#22c55e"/>
  <circle cx="245" cy="108" r="9" fill="#38bdf8"/>
  <circle cx="122" cy="134" r="8" fill="#facc15"/>
  <circle cx="278" cy="134" r="8" fill="#a855f7"/>
  <!-- Door -->
  <path d="M174 260 V200 A26 26 0 0 1 226 200 V260 Z" fill="#fef08a" stroke="#ffffff" stroke-width="5"/>
  <circle cx="214" cy="226" r="4.5" fill="#ef4444"/>
  <!-- Peppermint Windows -->
  <circle cx="144" cy="188" r="18" fill="#ffffff" stroke="#ef4444" stroke-width="5"/>
  <line x1="144" y1="170" x2="144" y2="206" stroke="#ef4444" stroke-width="3"/>
  <line x1="126" y1="188" x2="162" y2="188" stroke="#ef4444" stroke-width="3"/>
  <circle cx="256" cy="188" r="18" fill="#ffffff" stroke="#22c55e" stroke-width="5"/>
  <line x1="256" y1="170" x2="256" y2="206" stroke="#22c55e" stroke-width="3"/>
  <line x1="238" y1="188" x2="274" y2="188" stroke="#22c55e" stroke-width="3"/>
  <!-- Gumdrop Path -->
  <ellipse cx="182" cy="274" rx="10" ry="6" fill="#ec4899"/>
  <ellipse cx="212" cy="280" rx="10" ry="6" fill="#38bdf8"/>
  <ellipse cx="195" cy="290" rx="11" ry="6" fill="#22c55e"/>
</svg>`
    },
    {
      title: "Rudolph the Reindeer 🦌",
      svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="presAurora" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e1b4b"/>
      <stop offset="50%" stop-color="#0f766e"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
    <radialGradient id="presNoseGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ff4d4d"/>
      <stop offset="55%" stop-color="#ef4444" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="300" fill="url(#presAurora)"/>
  <circle cx="52" cy="48" r="2.5" fill="#fef08a"/><circle cx="342" cy="54" r="3" fill="#fff"/>
  <circle cx="110" cy="36" r="2" fill="#fff"/><circle cx="295" cy="38" r="2.2" fill="#fef08a"/>
  <ellipse cx="200" cy="300" rx="250" ry="62" fill="#f1f5f9"/>
  <!-- Antlers -->
  <path d="M168 100 C150 68 125 56 108 42 M136 66 L142 36 M124 58 L98 66" stroke="#78350f" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M232 100 C250 68 275 56 292 42 M264 66 L258 36 M276 58 L302 66" stroke="#78350f" stroke-width="10" fill="none" stroke-linecap="round"/>
  <!-- Ears -->
  <ellipse cx="142" cy="118" rx="24" ry="12" fill="#92400e" transform="rotate(-22 142 118)"/>
  <ellipse cx="144" cy="119" rx="14" ry="6" fill="#fed7aa" transform="rotate(-22 144 119)"/>
  <ellipse cx="258" cy="118" rx="24" ry="12" fill="#92400e" transform="rotate(22 258 118)"/>
  <ellipse cx="256" cy="119" rx="14" ry="6" fill="#fed7aa" transform="rotate(22 256 119)"/>
  <!-- Neck & Collar -->
  <rect x="166" y="196" width="68" height="72" rx="24" fill="#92400e"/>
  <path d="M158 214 Q200 238 242 214" stroke="#dc2626" stroke-width="16" fill="none" stroke-linecap="round"/>
  <circle cx="176" cy="226" r="8" fill="#facc15"/><circle cx="200" cy="233" r="9" fill="#facc15"/><circle cx="224" cy="226" r="8" fill="#facc15"/>
  <!-- Head -->
  <ellipse cx="200" cy="150" rx="58" ry="54" fill="#b45309"/>
  <ellipse cx="200" cy="174" rx="40" ry="28" fill="#fde68a"/>
  <!-- Eyes -->
  <circle cx="178" cy="138" r="8" fill="#1e293b"/><circle cx="180.5" cy="135" r="2.8" fill="#ffffff"/>
  <circle cx="222" cy="138" r="8" fill="#1e293b"/><circle cx="224.5" cy="135" r="2.8" fill="#ffffff"/>
  <!-- Happy Smile -->
  <path d="M184 184 Q200 198 216 184" stroke="#78350f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <!-- Glowing Red Nose -->
  <circle cx="200" cy="166" r="32" fill="url(#presNoseGlow)"/>
  <circle cx="200" cy="166" r="15" fill="#ef4444"/>
  <circle cx="195" cy="161" r="4.5" fill="#fecaca"/>
</svg>`
    },
    {
      title: "North Pole Toy Train 🚂",
      svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="presTrainSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#bae6fd"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#presTrainSky)"/>
  <!-- Snowy Mountains -->
  <polygon points="0,240 90,110 185,240" fill="#93c5fd"/>
  <polygon points="90,110 62,152 118,152" fill="#ffffff"/>
  <polygon points="180,240 290,95 400,240" fill="#60a5fa"/>
  <polygon points="290,95 256,145 324,145" fill="#ffffff"/>
  <!-- Steam Puffs -->
  <circle cx="308" cy="118" r="14" fill="#ffffff" opacity="0.9"/>
  <circle cx="290" cy="96" r="18" fill="#ffffff" opacity="0.82"/>
  <circle cx="264" cy="76" r="22" fill="#ffffff" opacity="0.72"/>
  <!-- Ground & Track -->
  <rect y="232" width="400" height="68" fill="#f8fafc"/>
  <rect y="230" width="400" height="8" fill="#78350f"/>
  <!-- Gift Car -->
  <rect x="44" y="176" width="96" height="40" rx="6" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
  <rect x="56" y="150" width="28" height="28" rx="4" fill="#ef4444"/>
  <rect x="67" y="150" width="6" height="28" fill="#fde047"/>
  <rect x="96" y="144" width="32" height="34" rx="4" fill="#a855f7"/>
  <rect x="109" y="144" width="6" height="34" fill="#fde047"/>
  <circle cx="72" cy="222" r="14" fill="#334155" stroke="#facc15" stroke-width="4"/>
  <circle cx="116" cy="222" r="14" fill="#334155" stroke="#facc15" stroke-width="4"/>
  <!-- Connector -->
  <rect x="140" y="200" width="20" height="8" fill="#334155"/>
  <!-- Locomotive Cab -->
  <rect x="160" y="130" width="66" height="86" rx="6" fill="#dc2626" stroke="#991b1b" stroke-width="3"/>
  <rect x="152" y="122" width="82" height="14" rx="6" fill="#facc15"/>
  <rect x="174" y="146" width="38" height="30" rx="5" fill="#fef08a"/>
  <!-- Boiler -->
  <rect x="224" y="158" width="98" height="58" rx="10" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
  <rect x="292" y="128" width="22" height="34" rx="4" fill="#334155"/>
  <rect x="286" y="122" width="34" height="10" rx="4" fill="#facc15"/>
  <!-- Cowcatcher -->
  <polygon points="322,216 350,216 322,188" fill="#facc15"/>
  <!-- Gold Stripes -->
  <rect x="224" y="182" width="98" height="8" fill="#facc15"/>
  <!-- Locomotive Wheels -->
  <circle cx="192" cy="220" r="18" fill="#1e293b" stroke="#facc15" stroke-width="4.5"/>
  <circle cx="252" cy="222" r="15" fill="#1e293b" stroke="#facc15" stroke-width="4"/>
  <circle cx="298" cy="222" r="15" fill="#1e293b" stroke="#facc15" stroke-width="4"/>
</svg>`
    }
  ],

  init() {
    const toggleType = (type) => {
      const activeCount = (this.includeUpper ? 1 : 0) + (this.includeLower ? 1 : 0) + (this.includeNumbers ? 1 : 0);
      if (type === 'upper') {
        if (this.includeUpper && activeCount <= 1) return;
        this.includeUpper = !this.includeUpper;
        this.btnUpper.classList.toggle('active', this.includeUpper);
      } else if (type === 'lower') {
        if (this.includeLower && activeCount <= 1) return;
        this.includeLower = !this.includeLower;
        this.btnLower.classList.toggle('active', this.includeLower);
      } else if (type === 'numbers') {
        if (this.includeNumbers && activeCount <= 1) return;
        this.includeNumbers = !this.includeNumbers;
        this.btnNumbers.classList.toggle('active', this.includeNumbers);
      }
      if (state.currentGame === 'presents') {
        this.loadRound();
      }
    };

    this.btnUpper.addEventListener('click', () => toggleType('upper'));
    this.btnLower.addEventListener('click', () => toggleType('lower'));
    this.btnNumbers.addEventListener('click', () => toggleType('numbers'));

    this.btnNext.addEventListener('click', () => {
      this.customImageSrc = null;
      this.currentPicIndex = (this.currentPicIndex + 1) % this.pictures.length;
      this.loadRound();
    });

    this.btnCustom.addEventListener('click', () => {
      this.fileInput.click();
    });

    this.fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        this.customImageSrc = URL.createObjectURL(file);
        this.loadRound();
      }
    });
  },

  start() {
    this.loadRound();
  },

  stop() {
    clearTimeout(this.autoNextTimer);
    this.autoNextTimer = null;
  },

  getPool() {
    const pool = [];
    if (this.includeUpper) pool.push(...'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    if (this.includeLower) pool.push(...'abcdefghijklmnopqrstuvwxyz');
    if (this.includeNumbers) pool.push(...'0123456789');
    if (pool.length === 0) pool.push(...'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    return pool;
  },

  loadRound() {
    clearTimeout(this.autoNextTimer);
    this.autoNextTimer = null;

    this.picContainer.classList.remove('celebrate-glow');
    this.unwrappedCount = 0;
    this.tiles = [];
    this.gridEl.innerHTML = '';

    if (this.customImageSrc) {
      this.titleEl.textContent = "Mystery Family Gift 🎁";
      this.pictureEl.innerHTML = `<img src="${this.customImageSrc}" alt="Surprise Gift Photo">`;
    } else {
      const pic = this.pictures[this.currentPicIndex];
      this.titleEl.textContent = "Mystery Christmas Present 🎁";
      this.pictureEl.innerHTML = pic.svg;
    }

    const rawPool = [...this.getPool()];
    for (let i = rawPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rawPool[i], rawPool[j]] = [rawPool[j], rawPool[i]];
    }

    const pool = [];
    const seenLower = new Set();
    for (const ch of rawPool) {
      const lower = ch.toLowerCase();
      if (!seenLower.has(lower)) {
        seenLower.add(lower);
        pool.push(ch);
      }
    }

    const chosenChars = [];
    for (let i = 0; i < this.totalTiles; i++) {
      chosenChars.push(pool[i % pool.length]);
    }

    for (let i = 0; i < this.totalTiles; i++) {
      const char = chosenChars[i];
      const tileEl = document.createElement('div');
      const wrapClass = this.wrapThemes[(i + Math.floor(i / 4)) % this.wrapThemes.length];
      tileEl.className = `present-tile ${wrapClass}`;

      const tagEl = document.createElement('span');
      tagEl.className = 'present-tag';
      tagEl.textContent = char;
      tileEl.appendChild(tagEl);

      const tileObj = {
        el: tileEl,
        char,
        unwrapped: false
      };

      tileEl.addEventListener('click', () => {
        this.unwrapTile(tileObj);
      });

      this.gridEl.appendChild(tileEl);
      this.tiles.push(tileObj);
    }

    this.updateProgress();
  },

  updateProgress() {
    this.progressEl.textContent = `${this.unwrappedCount} / ${this.totalTiles} opened`;
  },

  unwrapTile(tileObj) {
    if (tileObj.unwrapped) return;
    tileObj.unwrapped = true;
    this.unwrappedCount++;

    tileObj.el.classList.add('unwrapped');
    sound.playUnwrap();

    const speechText = isNaN(tileObj.char) ? tileObj.char.toUpperCase() : tileObj.char;
    sound.speak(speechText);

    updateStars(1);
    this.spawnConfetti(tileObj.el);
    this.updateProgress();

    if (this.unwrappedCount >= this.totalTiles) {
      this.onComplete();
    }
  },

  spawnConfetti(targetEl) {
    const rect = targetEl.getBoundingClientRect();
    const stageRect = this.gridEl.getBoundingClientRect();
    const startX = rect.left - stageRect.left + rect.width / 2;
    const startY = rect.top - stageRect.top + rect.height / 2;

    const icons = ['🎀', '✨', '❄️', '⭐', '🎄'];
    for (let i = 0; i < 6; i++) {
      const spark = document.createElement('div');
      spark.className = 'present-confetti';
      spark.textContent = icons[Math.floor(Math.random() * icons.length)];
      spark.style.left = `${startX}px`;
      spark.style.top = `${startY}px`;

      const angle = (Math.PI * 2 * i) / 6;
      const dist = 34 + Math.random() * 28;
      spark.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      spark.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);

      this.gridEl.appendChild(spark);
      setTimeout(() => spark.remove(), 600);
    }
  },

  onComplete() {
    if (!this.customImageSrc) {
      this.titleEl.textContent = this.pictures[this.currentPicIndex].title;
    }
    this.picContainer.classList.add('celebrate-glow');
    sound.playJingleFanfare();
    sound.speak("Surprise! Merry Christmas!");
    showBanner("Present Opened! 🎁 ⭐+5");
    updateStars(5);

    this.autoNextTimer = setTimeout(() => {
      if (state.currentGame === 'presents' && this.unwrappedCount >= this.totalTiles) {
        this.currentPicIndex = (this.currentPicIndex + 1) % this.pictures.length;
        this.customImageSrc = null;
        this.loadRound();
      }
    }, 3800);
  },

  handleKeyPress(key) {
    if (!key || key.length !== 1) return;
    const keyLower = key.toLowerCase();
    const match = this.tiles.find(t => !t.unwrapped && t.char.toLowerCase() === keyLower);
    if (match) {
      this.unwrapTile(match);
    }
  }
};
presentsGame.init();
