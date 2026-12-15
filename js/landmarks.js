/* ============================================================
   卡通标志物（内联 SVG）
   每张图 200x150，色调柔和；content.js 里用 icon 字段选取。
   ============================================================ */

window.LANDMARKS = {
  /* ---------------- 山野 ---------------- */
  mountain: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-mtn-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd9a8"/><stop offset="1" stop-color="#ffc1cb"/>
    </linearGradient>
    <linearGradient id="lm-mtn-far" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a9c8dd"/><stop offset="1" stop-color="#7fa5be"/>
    </linearGradient>
    <linearGradient id="lm-mtn-near" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7fa8c4"/><stop offset="1" stop-color="#5f8ba8"/>
    </linearGradient>
  </defs>
  <rect width="200" height="150" fill="url(#lm-mtn-sky)"/>
  <circle cx="154" cy="36" r="20" fill="#fff0b8" opacity=".35"/>
  <circle cx="154" cy="36" r="13" fill="#fff0b8"/>
  <g fill="#fff" opacity=".9">
    <ellipse cx="42" cy="34" rx="22" ry="8"/><ellipse cx="58" cy="28" rx="14" ry="7"/><ellipse cx="28" cy="29" rx="12" ry="6"/>
  </g>
  <g fill="none" stroke="#5a6b86" stroke-width="1.8" stroke-linecap="round">
    <path d="M54 62 q5 -5 10 0 q5 -5 10 0"/><path d="M128 48 q4 -4 8 0 q4 -4 8 0"/>
  </g>
  <path d="M14 134 L82 40 L136 134 Z" fill="url(#lm-mtn-far)"/>
  <path d="M82 40 L94 56 L88 54 L82 60 L76 54 L72 57 Z" fill="#fff" opacity=".95"/>
  <path d="M86 134 L132 62 L196 134 Z" fill="url(#lm-mtn-near)"/>
  <path d="M132 62 L143 78 L137 76 L132 82 L126 76 L121 79 Z" fill="#fff" opacity=".95"/>
  <path d="M0 150 V130 Q44 114 92 128 Q146 142 200 122 V150 Z" fill="#8fd3a8"/>
  <path d="M0 150 V138 Q60 124 120 138 Q160 146 200 136 V150 Z" fill="#7ac696"/>
  <g>
    <rect x="32" y="128" width="4" height="8" rx="2" fill="#6b4a3a"/>
    <path d="M34 106 L46 128 H22 Z" fill="#4f9d7e"/><path d="M34 114 L44 131 H24 Z" fill="#5fb98f"/>
    <rect x="164" y="122" width="4" height="8" rx="2" fill="#6b4a3a"/>
    <path d="M166 98 L178 122 H154 Z" fill="#4f9d7e"/><path d="M166 108 L176 125 H156 Z" fill="#5fb98f"/>
  </g>
  <g fill="#fff" opacity=".7">
    <circle cx="112" cy="124" r="2"/><circle cx="118" cy="127" r="1.5"/><circle cx="70" cy="138" r="1.8"/>
  </g>
</svg>`,

  /* ---------------- 海边 ---------------- */
  sea: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-sea-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#aee0ff"/><stop offset="1" stop-color="#ffe9d2"/>
    </linearGradient>
    <linearGradient id="lm-sea-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7fcdf0"/><stop offset="1" stop-color="#3f93d1"/>
    </linearGradient>
  </defs>
  <rect width="200" height="150" fill="url(#lm-sea-sky)"/>
  <circle cx="156" cy="38" r="26" fill="#fff2c0" opacity=".4"/>
  <circle cx="156" cy="38" r="15" fill="#fff2c0"/>
  <g fill="#fff" opacity=".92">
    <ellipse cx="44" cy="30" rx="24" ry="8"/><ellipse cx="62" cy="24" rx="14" ry="7"/><ellipse cx="28" cy="24" rx="12" ry="6"/>
    <ellipse cx="120" cy="52" rx="18" ry="6"/><ellipse cx="134" cy="47" rx="10" ry="5"/>
  </g>
  <g fill="none" stroke="#5a7895" stroke-width="1.8" stroke-linecap="round">
    <path d="M70 44 q5 -5 10 0 q5 -5 10 0"/><path d="M40 58 q4 -4 8 0 q4 -4 8 0"/>
  </g>
  <rect x="0" y="88" width="200" height="62" fill="url(#lm-sea-water)"/>
  <g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".65">
    <path d="M-10 96 q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0"/>
    <path d="M-4 114 q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" opacity=".55"/>
    <path d="M-16 132 q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" opacity=".45"/>
  </g>
  <g stroke="#fff2c0" stroke-width="3" stroke-linecap="round" opacity=".7">
    <path d="M144 100 h24"/><path d="M150 110 h12"/><path d="M140 120 h16"/>
  </g>
  <g>
    <path d="M76 110 h52 l-9 13 h-34 z" fill="#ff8f7a"/>
    <path d="M76 110 h52 v3 h-52 z" fill="#fff" opacity=".55"/>
    <rect x="101" y="64" width="3" height="46" rx="1.5" fill="#6b4a3a"/>
    <path d="M99 68 L99 104 L72 104 Z" fill="#fffdf6"/>
    <path d="M105 76 L105 104 L127 104 Z" fill="#ffe0cd"/>
    <path d="M101 60 l14 6 l-14 5 z" fill="#ff6f61"/>
  </g>
  <g fill="#fff" opacity=".8"><circle cx="38" cy="140" r="2"/><circle cx="170" cy="128" r="1.6"/></g>
</svg>`,

  /* ---------------- 灯塔 ---------------- */
  lighthouse: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-lh-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cdbcff"/><stop offset="1" stop-color="#ffd5e3"/>
    </linearGradient>
    <linearGradient id="lm-lh-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7fc4ee"/><stop offset="1" stop-color="#4a8fc9"/>
    </linearGradient>
    <clipPath id="lm-lh-clip"><path d="M84 122 L90 48 H114 L120 122 Z"/></clipPath>
  </defs>
  <rect width="200" height="150" fill="url(#lm-lh-sky)"/>
  <circle cx="156" cy="36" r="13" fill="#fff3c9"/><circle cx="156" cy="36" r="22" fill="#fff3c9" opacity=".3"/>
  <g fill="#fff" opacity=".85"><ellipse cx="44" cy="40" rx="20" ry="7"/><ellipse cx="58" cy="34" rx="12" ry="6"/></g>
  <rect x="0" y="118" width="200" height="32" fill="url(#lm-lh-sea)"/>
  <ellipse cx="102" cy="126" rx="50" ry="14" fill="#6e8ca4"/>
  <ellipse cx="102" cy="121" rx="42" ry="11" fill="#7fbf9a"/>
  <path d="M84 122 L90 48 H114 L120 122 Z" fill="#fff5ea"/>
  <g clip-path="url(#lm-lh-clip)">
    <rect x="80" y="64" width="44" height="13" fill="#ff8f7a"/>
    <rect x="80" y="92" width="44" height="13" fill="#ff8f7a"/>
  </g>
  <rect x="84" y="44" width="36" height="8" rx="3" fill="#4d5a8c"/>
  <rect x="92" y="26" width="20" height="19" rx="3" fill="#ffe9a8"/>
  <path d="M88 26 L102 10 L116 26 Z" fill="#ff8f7a"/>
  <circle cx="102" cy="35" r="6" fill="#fff6c8"/>
  <path d="M92 35 L32 12 L32 58 Z" fill="#fff6c8" opacity=".22"/>
  <path d="M112 35 L172 12 L172 58 Z" fill="#fff6c8" opacity=".22"/>
  <rect x="96" y="108" width="12" height="16" rx="6" fill="#4d5a8c"/>
  <g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6">
    <path d="M-6 130 q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0"/>
    <path d="M-12 142 q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" opacity=".5"/>
  </g>
  <g fill="none" stroke="#4d5a8c" stroke-width="1.8" stroke-linecap="round" opacity=".7">
    <path d="M36 60 q5 -5 10 0 q5 -5 10 0"/><path d="M150 74 q4 -4 8 0 q4 -4 8 0"/>
  </g>
</svg>`,

  /* ---------------- 古塔 ---------------- */
  pagoda: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-pagoda-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffcaa0"/><stop offset="1" stop-color="#ffb1c6"/>
    </linearGradient>
    <linearGradient id="lm-pagoda-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fc9a6"/><stop offset="1" stop-color="#63a98c"/>
    </linearGradient>
  </defs>
  <rect width="200" height="150" fill="url(#lm-pagoda-sky)"/>
  <circle cx="158" cy="34" r="16" fill="#fff2c4"/><circle cx="158" cy="34" r="26" fill="#fff2c4" opacity=".28"/>
  <g fill="#fff" opacity=".8"><ellipse cx="42" cy="34" rx="20" ry="7"/><ellipse cx="56" cy="28" rx="12" ry="6"/></g>
  <g fill="none" stroke="#7a5c7a" stroke-width="1.8" stroke-linecap="round" opacity=".7">
    <path d="M40 52 q5 -5 10 0 q5 -5 10 0"/>
  </g>
  <path d="M0 150 V120 Q50 104 100 118 Q150 132 200 114 V150 Z" fill="url(#lm-pagoda-ground)"/>
  <rect x="66" y="128" width="68" height="9" rx="3" fill="#8c6f9a"/>
  <rect x="72" y="122" width="56" height="8" rx="2" fill="#a585b3"/>
  <rect x="80" y="94" width="40" height="30" fill="#fff0dc"/>
  <rect x="96" y="106" width="8" height="16" rx="4" fill="#ffcf7a"/>
  <rect x="85" y="102" width="6" height="8" rx="3" fill="#ffcf7a"/>
  <rect x="109" y="102" width="6" height="8" rx="3" fill="#ffcf7a"/>
  <path d="M58 96 Q100 106 142 96 L128 82 H72 Z" fill="#4d5a8c"/>
  <rect x="86" y="66" width="28" height="18" fill="#fff0dc"/>
  <rect x="96" y="71" width="8" height="8" rx="4" fill="#ffcf7a"/>
  <path d="M70 69 Q100 77 130 69 L120 55 H80 Z" fill="#ff9a86"/>
  <rect x="93" y="42" width="14" height="14" fill="#fff0dc"/>
  <path d="M80 45 Q100 51 120 45 L112 31 H88 Z" fill="#4d5a8c"/>
  <path d="M100 31 V20" stroke="#4d5a8c" stroke-width="2" stroke-linecap="round"/>
  <circle cx="100" cy="19" r="3" fill="#ffd27d"/>
  <g stroke="#7a5c7a" stroke-width="1"><path d="M60 98 v8"/><path d="M140 98 v8"/></g>
  <circle cx="60" cy="109" r="4" fill="#ff8f7a"/><circle cx="140" cy="109" r="4" fill="#ff8f7a"/>
  <g><circle cx="38" cy="122" r="12" fill="#5fb98f"/><circle cx="30" cy="128" r="9" fill="#4f9d7e"/><rect x="36" y="132" width="4" height="10" rx="2" fill="#6b4a3a"/></g>
  <g><circle cx="166" cy="120" r="11" fill="#5fb98f"/><circle cx="174" cy="126" r="8" fill="#4f9d7e"/><rect x="164" y="129" width="4" height="10" rx="2" fill="#6b4a3a"/></g>
</svg>`,

  /* ---------------- 大桥 ---------------- */
  bridge: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-bridge-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a9ddff"/><stop offset="1" stop-color="#ffe6d6"/>
    </linearGradient>
    <linearGradient id="lm-bridge-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#84c9ea"/><stop offset="1" stop-color="#4d94cf"/>
    </linearGradient>
  </defs>
  <rect width="200" height="150" fill="url(#lm-bridge-sky)"/>
  <circle cx="154" cy="34" r="14" fill="#fff2c4"/><circle cx="154" cy="34" r="24" fill="#fff2c4" opacity=".3"/>
  <g fill="#fff" opacity=".9"><ellipse cx="40" cy="34" rx="22" ry="8"/><ellipse cx="56" cy="28" rx="13" ry="6"/></g>
  <g fill="#b9c3e3" opacity=".55">
    <rect x="14" y="70" width="10" height="30"/><rect x="28" y="60" width="8" height="40"/><rect x="40" y="76" width="12" height="24"/>
    <rect x="150" y="66" width="10" height="34"/><rect x="164" y="74" width="14" height="26"/><rect x="180" y="62" width="8" height="38"/>
  </g>
  <rect x="0" y="100" width="200" height="50" fill="url(#lm-bridge-water)"/>
  <path d="M14 98 Q100 34 186 98 L186 106 Q100 44 14 106 Z" fill="#f2a58f"/>
  <path d="M14 98 Q100 34 186 98" fill="none" stroke="#fff5ea" stroke-width="3"/>
  <path d="M14 106 Q100 44 186 106" fill="none" stroke="#d98a74" stroke-width="2"/>
  <g stroke="#fff5ea" stroke-width="2.5" stroke-linecap="round">
    <path d="M38 83 V64"/><path d="M64 72 V53"/><path d="M100 66 V48"/><path d="M136 72 V53"/><path d="M162 83 V64"/>
  </g>
  <path d="M14 80 Q100 16 186 80" fill="none" stroke="#fff5ea" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="10" y="96" width="10" height="26" rx="3" fill="#e2917c"/>
  <rect x="180" y="96" width="10" height="26" rx="3" fill="#e2917c"/>
  <path d="M24 126 Q100 80 176 126" fill="none" stroke="#fff" stroke-width="2" opacity=".28"/>
  <g><rect x="16" y="70" width="2.5" height="26" fill="#6b5a7a"/><circle cx="17" cy="68" r="5" fill="#ffe08a"/><circle cx="17" cy="68" r="9" fill="#ffe08a" opacity=".25"/></g>
  <g><rect x="181" y="70" width="2.5" height="26" fill="#6b5a7a"/><circle cx="182" cy="68" r="5" fill="#ffe08a"/><circle cx="182" cy="68" r="9" fill="#ffe08a" opacity=".25"/></g>
  <g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55">
    <path d="M-6 116 q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0"/>
    <path d="M-10 136 q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" opacity=".5"/>
  </g>
  <g fill="none" stroke="#5a7895" stroke-width="1.8" stroke-linecap="round" opacity=".7">
    <path d="M52 52 q5 -5 10 0 q5 -5 10 0"/><path d="M126 44 q4 -4 8 0 q4 -4 8 0"/>
  </g>
</svg>`,

  /* ---------------- 摩天轮 ---------------- */
  ferris: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-ferris-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b9d6ff"/><stop offset="1" stop-color="#e8d8ff"/>
    </linearGradient>
    <linearGradient id="lm-ferris-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9fd6b6"/><stop offset="1" stop-color="#74bd9c"/>
    </linearGradient>
  </defs>
  <rect width="200" height="150" fill="url(#lm-ferris-sky)"/>
  <g fill="#fff" opacity=".85">
    <circle cx="30" cy="26" r="1.5"/><circle cx="60" cy="18" r="1.2"/><circle cx="160" cy="26" r="1.6"/>
    <circle cx="178" cy="48" r="1.2"/><circle cx="20" cy="58" r="1.2"/>
  </g>
  <circle cx="160" cy="36" r="24" fill="#fff5c9" opacity=".3"/>
  <path d="M0 150 V128 Q52 112 100 126 Q150 140 200 122 V150 Z" fill="url(#lm-ferris-ground)"/>
  <g stroke="#5a669c" stroke-width="5" stroke-linecap="round"><path d="M100 84 L72 136"/><path d="M100 84 L128 136"/><path d="M80 112 H120"/></g>
  <circle cx="100" cy="80" r="52" fill="none" stroke="#fff" stroke-width="4"/>
  <circle cx="100" cy="80" r="40" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/>
  <g stroke="#fff" stroke-width="2" opacity=".6">
    <path d="M100 28 V132"/><path d="M48 80 H152"/><path d="M63 43 L137 117"/><path d="M137 43 L63 117"/>
  </g>
  <circle cx="100" cy="80" r="7" fill="#fff"/><circle cx="100" cy="80" r="3.5" fill="#ffb3c7"/>
  <g stroke="#fff" stroke-width="1.5">
    <rect x="144" y="74" width="16" height="12" rx="5" fill="#ff9a86"/>
    <rect x="129" y="111" width="16" height="12" rx="5" fill="#ffd27d"/>
    <rect x="92" y="126" width="16" height="12" rx="5" fill="#9ad0ff"/>
    <rect x="55" y="111" width="16" height="12" rx="5" fill="#c3a6ff"/>
    <rect x="40" y="74" width="16" height="12" rx="5" fill="#8ee3c1"/>
    <rect x="55" y="37" width="16" height="12" rx="5" fill="#ff9fc1"/>
    <rect x="92" y="22" width="16" height="12" rx="5" fill="#ffd27d"/>
    <rect x="129" y="37" width="16" height="12" rx="5" fill="#9ad0ff"/>
  </g>
  <rect x="64" y="132" width="72" height="8" rx="4" fill="#5a669c"/>
  <g fill="#fff" opacity=".8">
    <ellipse cx="34" cy="112" rx="18" ry="6"/><ellipse cx="46" cy="106" rx="10" ry="5"/>
    <ellipse cx="168" cy="104" rx="16" ry="6"/>
  </g>
</svg>`,

  /* ---------------- 城堡 ---------------- */
  castle: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-castle-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a898ff"/><stop offset="1" stop-color="#ffc1d9"/>
    </linearGradient>
    <linearGradient id="lm-castle-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff5e8"/><stop offset="1" stop-color="#f5dccb"/>
    </linearGradient>
  </defs>
  <rect width="200" height="150" fill="url(#lm-castle-sky)"/>
  <g fill="#fff" opacity=".9">
    <circle cx="28" cy="30" r="1.6"/><circle cx="52" cy="20" r="1.2"/><circle cx="170" cy="28" r="1.5"/>
    <circle cx="182" cy="52" r="1.2"/><circle cx="24" cy="60" r="1.3"/><circle cx="150" cy="16" r="1.2"/>
  </g>
  <circle cx="158" cy="36" r="14" fill="#fff2c4"/><circle cx="158" cy="36" r="24" fill="#fff2c4" opacity=".25"/>
  <ellipse cx="100" cy="150" rx="96" ry="26" fill="#7fbf9a"/>
  <rect x="48" y="70" width="22" height="64" rx="3" fill="url(#lm-castle-wall)"/>
  <rect x="130" y="70" width="22" height="64" rx="3" fill="url(#lm-castle-wall)"/>
  <path d="M46 70 L59 44 L72 70 Z" fill="#ff9a86"/>
  <path d="M128 70 L141 44 L154 70 Z" fill="#ff9a86"/>
  <path d="M59 44 V30" stroke="#6b5a7a" stroke-width="2" stroke-linecap="round"/>
  <path d="M59 30 L72 34 L59 39 Z" fill="#ffd27d"/>
  <path d="M141 44 V30" stroke="#6b5a7a" stroke-width="2" stroke-linecap="round"/>
  <path d="M141 30 L154 34 L141 39 Z" fill="#ffd27d"/>
  <rect x="62" y="88" width="76" height="46" rx="3" fill="url(#lm-castle-wall)"/>
  <g fill="url(#lm-castle-wall)">
    <rect x="62" y="80" width="12" height="12"/><rect x="82" y="80" width="12" height="12"/>
    <rect x="106" y="80" width="12" height="12"/><rect x="126" y="80" width="12" height="12"/>
  </g>
  <rect x="86" y="66" width="28" height="44" rx="3" fill="url(#lm-castle-wall)"/>
  <path d="M82 66 L100 34 L118 66 Z" fill="#c3a6ff"/>
  <path d="M100 34 V20" stroke="#6b5a7a" stroke-width="2" stroke-linecap="round"/>
  <path d="M100 20 L113 24 L100 29 Z" fill="#ff9a86"/>
  <g fill="#ffd27d">
    <rect x="96" y="72" width="8" height="12" rx="4"/>
    <rect x="74" y="98" width="7" height="10" rx="3.5"/><rect x="119" y="98" width="7" height="10" rx="3.5"/>
    <rect x="53" y="84" width="7" height="10" rx="3.5"/><rect x="140" y="84" width="7" height="10" rx="3.5"/>
  </g>
  <path d="M92 134 V114 Q100 104 108 114 V134 Z" fill="#7a5c8f"/>
  <g fill="#5fb98f">
    <circle cx="44" cy="138" r="10"/><circle cx="156" cy="138" r="10"/>
    <circle cx="58" cy="142" r="7"/><circle cx="142" cy="142" r="7"/>
  </g>
  <g fill="#fff" opacity=".8"><circle cx="80" cy="44" r="1.2"/><circle cx="120" cy="50" r="1.2"/><circle cx="166" cy="80" r="1.2"/></g>
</svg>`,

  /* ---------------- 城市夜景 ---------------- */
  city: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-city-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2c3570"/><stop offset="0.6" stop-color="#5a4a9e"/><stop offset="1" stop-color="#c86f9d"/>
    </linearGradient>
    <linearGradient id="lm-city-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a3366"/><stop offset="1" stop-color="#18204a"/>
    </linearGradient>
  </defs>
  <rect width="200" height="150" fill="url(#lm-city-sky)"/>
  <g fill="#fff" opacity=".9">
    <circle cx="24" cy="24" r="1.5"/><circle cx="60" cy="14" r="1.1"/><circle cx="150" cy="20" r="1.4"/>
    <circle cx="176" cy="40" r="1.1"/><circle cx="40" cy="44" r="1.1"/>
  </g>
  <path d="M158 26 A14 14 0 1 0 172 46 A11 11 0 1 1 158 26 Z" fill="#fff2c4"/>
  <g>
    <rect x="12" y="94" width="16" height="40" rx="2" fill="#3d4a92"/>
    <rect x="30" y="80" width="18" height="54" rx="2" fill="#4c5cae"/>
    <rect x="50" y="100" width="14" height="34" rx="2" fill="#3d4a92"/>
    <rect x="140" y="88" width="18" height="46" rx="2" fill="#4c5cae"/>
    <rect x="160" y="98" width="14" height="36" rx="2" fill="#3d4a92"/>
    <rect x="176" y="86" width="16" height="48" rx="2" fill="#5a4a9e"/>
  </g>
  <g fill="#ffe08a" opacity=".9">
    <rect x="34" y="86" width="3" height="4"/><rect x="41" y="86" width="3" height="4"/><rect x="34" y="96" width="3" height="4"/>
    <rect x="41" y="96" width="3" height="4"/><rect x="34" y="106" width="3" height="4"/><rect x="41" y="106" width="3" height="4"/>
    <rect x="34" y="116" width="3" height="4"/><rect x="41" y="116" width="3" height="4"/>
    <rect x="16" y="100" width="3" height="4"/><rect x="23" y="100" width="3" height="4"/><rect x="16" y="110" width="3" height="4"/>
    <rect x="23" y="110" width="3" height="4"/><rect x="23" y="120" width="3" height="4"/>
    <rect x="54" y="106" width="3" height="4"/><rect x="60" y="106" width="3" height="4"/><rect x="54" y="116" width="3" height="4"/>
    <rect x="60" y="116" width="3" height="4"/>
    <rect x="144" y="94" width="3" height="4"/><rect x="151" y="94" width="3" height="4"/><rect x="144" y="104" width="3" height="4"/>
    <rect x="151" y="104" width="3" height="4"/><rect x="144" y="114" width="3" height="4"/><rect x="151" y="114" width="3" height="4"/>
    <rect x="164" y="104" width="3" height="4"/><rect x="170" y="104" width="3" height="4"/><rect x="164" y="114" width="3" height="4"/>
    <rect x="170" y="114" width="3" height="4"/>
    <rect x="180" y="92" width="3" height="4"/><rect x="187" y="92" width="3" height="4"/><rect x="180" y="102" width="3" height="4"/>
    <rect x="187" y="102" width="3" height="4"/><rect x="184" y="112" width="3" height="4"/>
  </g>
  <g>
    <path d="M100 50 V136" stroke="#d6c8ff" stroke-width="3" stroke-linecap="round"/>
    <path d="M100 30 V50" stroke="#d6c8ff" stroke-width="2" stroke-linecap="round"/>
    <circle cx="100" cy="60" r="9" fill="#ff8fb1"/><circle cx="97" cy="57" r="3" fill="#fff" opacity=".5"/>
    <circle cx="100" cy="86" r="13" fill="#ff8fb1"/><circle cx="96" cy="82" r="4" fill="#fff" opacity=".5"/>
    <circle cx="100" cy="26" r="3" fill="#ffe08a"/>
    <path d="M86 136 H114" stroke="#d6c8ff" stroke-width="3" stroke-linecap="round"/>
  </g>
  <rect x="0" y="136" width="200" height="14" fill="url(#lm-city-water)"/>
  <g stroke="#ffe08a" stroke-width="1.5" opacity=".4"><path d="M96 141 h8"/><path d="M150 143 h8"/><path d="M36 143 h8"/></g>
</svg>`,

  /* ---------------- 缆车 ---------------- */
  cablecar: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-cable-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a8dcff"/><stop offset="1" stop-color="#ffe7d2"/>
    </linearGradient>
    <linearGradient id="lm-cable-hill1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fd3a8"/><stop offset="1" stop-color="#5fb98f"/>
    </linearGradient>
    <linearGradient id="lm-cable-hill2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a9dfb9"/><stop offset="1" stop-color="#74c79d"/>
    </linearGradient>
  </defs>
  <rect width="200" height="150" fill="url(#lm-cable-sky)"/>
  <circle cx="160" cy="34" r="14" fill="#fff2c4"/><circle cx="160" cy="34" r="24" fill="#fff2c4" opacity=".3"/>
  <g fill="#fff" opacity=".9"><ellipse cx="42" cy="30" rx="22" ry="8"/><ellipse cx="58" cy="24" rx="13" ry="6"/></g>
  <path d="M0 150 V120 Q50 92 100 112 Q150 130 200 100 V150 Z" fill="url(#lm-cable-hill1)"/>
  <path d="M0 150 V136 Q60 114 120 130 Q160 140 200 128 V150 Z" fill="url(#lm-cable-hill2)"/>
  <path d="M0 52 Q100 34 200 20" fill="none" stroke="#4d5a8c" stroke-width="2"/>
  <g>
    <path d="M60 43 V54" stroke="#4d5a8c" stroke-width="2"/>
    <path d="M46 54 Q60 46 74 54" fill="none" stroke="#4d5a8c" stroke-width="2.5"/>
    <rect x="44" y="54" width="32" height="24" rx="7" fill="#ff9a86"/>
    <rect x="49" y="58" width="10" height="9" rx="3" fill="#fff6e3"/>
    <rect x="61" y="58" width="10" height="9" rx="3" fill="#fff6e3"/>
    <rect x="44" y="68" width="32" height="3" fill="#ffd27d"/>
  </g>
  <g>
    <path d="M140 30 V40" stroke="#4d5a8c" stroke-width="2"/>
    <rect x="126" y="40" width="28" height="21" rx="6" fill="#ffd27d"/>
    <rect x="131" y="44" width="8" height="8" rx="3" fill="#fff6e3"/>
    <rect x="141" y="44" width="8" height="8" rx="3" fill="#fff6e3"/>
    <rect x="126" y="52" width="28" height="3" fill="#ff9a86"/>
  </g>
  <g><rect x="30" y="122" width="4" height="10" rx="2" fill="#6b4a3a"/><path d="M32 102 L44 124 H20 Z" fill="#4f9d7e"/><path d="M32 110 L42 127 H22 Z" fill="#5fb98f"/></g>
  <g><rect x="168" y="116" width="4" height="10" rx="2" fill="#6b4a3a"/><path d="M170 96 L182 118 H158 Z" fill="#4f9d7e"/><path d="M170 104 L180 121 H160 Z" fill="#5fb98f"/></g>
  <g fill="#fff" opacity=".7"><circle cx="112" cy="128" r="1.8"/><circle cx="118" cy="122" r="1.4"/></g>
</svg>`,

  /* ---------------- 熊猫 ---------------- */
  panda: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-panda-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c8f0d8"/><stop offset="1" stop-color="#fff3d6"/>
    </linearGradient>
  </defs>
  <rect width="200" height="150" fill="url(#lm-panda-sky)"/>
  <g stroke="#6fbf7a" stroke-width="6" stroke-linecap="round"><path d="M26 150 V96"/><path d="M174 150 V88"/><path d="M42 150 V112"/></g>
  <g fill="#4f9d7e">
    <ellipse cx="18" cy="100" rx="12" ry="4" transform="rotate(-25 18 100)"/>
    <ellipse cx="36" cy="86" rx="12" ry="4" transform="rotate(20 36 86)"/>
    <ellipse cx="182" cy="92" rx="12" ry="4" transform="rotate(-25 182 92)"/>
    <ellipse cx="168" cy="78" rx="12" ry="4" transform="rotate(20 168 78)"/>
  </g>
  <ellipse cx="100" cy="124" rx="34" ry="22" fill="#fff"/>
  <ellipse cx="72" cy="128" rx="10" ry="12" fill="#2e2e34"/><ellipse cx="128" cy="128" rx="10" ry="12" fill="#2e2e34"/>
  <circle cx="70" cy="52" r="14" fill="#2e2e34"/><circle cx="130" cy="52" r="14" fill="#2e2e34"/>
  <circle cx="70" cy="52" r="7" fill="#55555c"/><circle cx="130" cy="52" r="7" fill="#55555c"/>
  <circle cx="100" cy="80" r="42" fill="#fff"/>
  <ellipse cx="82" cy="76" rx="11" ry="14" fill="#2e2e34" transform="rotate(-18 82 76)"/>
  <ellipse cx="118" cy="76" rx="11" ry="14" fill="#2e2e34" transform="rotate(18 118 76)"/>
  <circle cx="83" cy="75" r="4.5" fill="#fff"/><circle cx="117" cy="75" r="4.5" fill="#fff"/>
  <circle cx="84" cy="76" r="2.2" fill="#2e2e34"/><circle cx="118" cy="76" r="2.2" fill="#2e2e34"/>
  <ellipse cx="100" cy="92" rx="6" ry="4.5" fill="#2e2e34"/>
  <path d="M100 97 q0 8 -8 8 M100 97 q0 8 8 8" fill="none" stroke="#2e2e34" stroke-width="2" stroke-linecap="round"/>
  <circle cx="68" cy="94" r="7" fill="#ffb3c7" opacity=".7"/><circle cx="132" cy="94" r="7" fill="#ffb3c7" opacity=".7"/>
  <path d="M0 150 V138 Q100 126 200 138 V150 Z" fill="#8fd3a8"/>
  <path d="M170 52 c-3 -5 -10 -2 -10 3 c0 5 10 9 10 9 s10 -4 10 -9 c0 -5 -7 -8 -10 -3 Z" fill="#ff9a86" opacity=".9"/>
</svg>`,

  /* ---------------- 樱花 ---------------- */
  sakura: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-sakura-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b8e2ff"/><stop offset="1" stop-color="#ffe3ec"/>
    </linearGradient>
    <linearGradient id="lm-sakura-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9fd6b6"/><stop offset="1" stop-color="#74bd9c"/>
    </linearGradient>
    <g id="lm-sakura-flower">
      <circle cx="0" cy="-8" r="6" fill="#ff9fc1"/>
      <circle cx="7.6" cy="-2.5" r="6" fill="#ffb0cd"/>
      <circle cx="4.7" cy="6.5" r="6" fill="#ff9fc1"/>
      <circle cx="-4.7" cy="6.5" r="6" fill="#ffb0cd"/>
      <circle cx="-7.6" cy="-2.5" r="6" fill="#ff9fc1"/>
      <circle cx="0" cy="0" r="3.4" fill="#ffe08a"/>
    </g>
  </defs>
  <rect width="200" height="150" fill="url(#lm-sakura-sky)"/>
  <circle cx="158" cy="34" r="14" fill="#fff4cf"/><circle cx="158" cy="34" r="24" fill="#fff4cf" opacity=".3"/>
  <g fill="#fff" opacity=".88"><ellipse cx="46" cy="32" rx="20" ry="7"/><ellipse cx="60" cy="26" rx="12" ry="6"/></g>
  <path d="M0 150 V132 Q60 118 120 132 Q160 142 200 128 V150 Z" fill="url(#lm-sakura-ground)"/>
  <g opacity=".4" fill="#9b7fb5">
    <rect x="148" y="100" width="24" height="24"/>
    <path d="M138 101 Q160 109 182 101 L172 90 H148 Z"/>
    <rect x="154" y="80" width="12" height="11"/>
    <path d="M148 81 Q160 87 172 81 L165 68 H155 Z"/>
    <path d="M160 68 V60" stroke="#9b7fb5" stroke-width="2" stroke-linecap="round"/>
  </g>
  <path d="M-6 48 Q40 58 76 38 Q104 24 130 22" fill="none" stroke="#7b5a6e" stroke-width="6" stroke-linecap="round"/>
  <path d="M34 54 Q52 70 78 76" fill="none" stroke="#7b5a6e" stroke-width="4" stroke-linecap="round"/>
  <path d="M86 34 Q100 46 118 50" fill="none" stroke="#7b5a6e" stroke-width="3" stroke-linecap="round"/>
  <use href="#lm-sakura-flower" transform="translate(60 42) scale(1.15)"/>
  <use href="#lm-sakura-flower" transform="translate(116 22)"/>
  <use href="#lm-sakura-flower" transform="translate(84 72) scale(1.05)"/>
  <use href="#lm-sakura-flower" transform="translate(140 26) scale(.8)"/>
  <use href="#lm-sakura-flower" transform="translate(24 50) scale(.85)"/>
  <g fill="#ffb0cd" opacity=".9">
    <ellipse cx="150" cy="70" rx="3" ry="5" transform="rotate(28 150 70)"/>
    <ellipse cx="118" cy="86" rx="3" ry="5" transform="rotate(-24 118 86)"/>
    <ellipse cx="172" cy="108" rx="2.6" ry="4.4" transform="rotate(40 172 108)"/>
    <ellipse cx="62" cy="100" rx="2.6" ry="4.4" transform="rotate(-35 62 100)"/>
    <ellipse cx="96" cy="118" rx="3" ry="5" transform="rotate(15 96 118)"/>
  </g>
  <g fill="#fff" opacity=".7"><circle cx="132" cy="126" r="2"/><circle cx="46" cy="128" r="1.6"/></g>
</svg>`,

  /* ---------------- 海岸小火车（胶囊列车） ---------------- */
  train: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-train-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9fd9ff"/><stop offset="1" stop-color="#ffe8d4"/>
    </linearGradient>
    <linearGradient id="lm-train-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6cc0ec"/><stop offset="1" stop-color="#3a8ccb"/>
    </linearGradient>
  </defs>
  <rect width="200" height="150" fill="url(#lm-train-sky)"/>
  <circle cx="162" cy="30" r="13" fill="#fff2c4"/><circle cx="162" cy="30" r="23" fill="#fff2c4" opacity=".3"/>
  <g fill="#fff" opacity=".9"><ellipse cx="44" cy="28" rx="22" ry="7"/><ellipse cx="58" cy="22" rx="12" ry="6"/></g>
  <path d="M0 96 Q40 82 84 92 Q130 102 200 84 V100 H0 Z" fill="#b6c9ee" opacity=".65"/>
  <rect x="0" y="98" width="200" height="52" fill="url(#lm-train-sea)"/>
  <g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55">
    <path d="M-6 112 q12 -6 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0"/>
    <path d="M-12 132 q12 -6 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" opacity=".7"/>
  </g>
  <path d="M0 150 V136 Q50 122 110 134 Q160 144 200 130 V150 Z" fill="#8fd3a8"/>
  <g stroke="#4d5a8c" stroke-linecap="round">
    <path d="M14 92 V128" stroke-width="4"/>
    <path d="M64 86 V116" stroke-width="4"/>
    <path d="M114 78 V112" stroke-width="4"/>
    <path d="M164 68 V104" stroke-width="4"/>
  </g>
  <path d="M-4 97 Q100 88 204 64" fill="none" stroke="#4d5a8c" stroke-width="4"/>
  <path d="M-4 93 Q100 84 204 60" fill="none" stroke="#fff5ea" stroke-width="1.6" opacity=".8"/>
  <g>
    <g transform="rotate(-8 42 82)">
      <rect x="22" y="72" width="40" height="21" rx="10" fill="#ffd27d"/>
      <rect x="28" y="77" width="11" height="8" rx="4" fill="#fff6e3"/>
      <rect x="42" y="77" width="11" height="8" rx="4" fill="#fff6e3"/>
      <rect x="22" y="88" width="40" height="3" rx="1.5" fill="#ff9a86"/>
    </g>
    <g transform="rotate(-8 92 73)">
      <rect x="72" y="63" width="40" height="21" rx="10" fill="#ff9fc1"/>
      <rect x="78" y="68" width="11" height="8" rx="4" fill="#fff6e3"/>
      <rect x="92" y="68" width="11" height="8" rx="4" fill="#fff6e3"/>
      <rect x="72" y="79" width="40" height="3" rx="1.5" fill="#c3a6ff"/>
    </g>
    <g transform="rotate(-8 142 64)">
      <rect x="122" y="54" width="40" height="21" rx="10" fill="#9ad0ff"/>
      <rect x="128" y="59" width="11" height="8" rx="4" fill="#fff6e3"/>
      <rect x="142" y="59" width="11" height="8" rx="4" fill="#fff6e3"/>
      <rect x="122" y="70" width="40" height="3" rx="1.5" fill="#ff9a86"/>
    </g>
  </g>
  <g fill="none" stroke="#5a7895" stroke-width="1.8" stroke-linecap="round" opacity=".7">
    <path d="M52 48 q5 -5 10 0 q5 -5 10 0"/><path d="M96 40 q4 -4 8 0 q4 -4 8 0"/>
  </g>
  <g fill="#fff" opacity=".8"><circle cx="36" cy="142" r="1.8"/><circle cx="172" cy="126" r="1.6"/></g>
</svg>`,

  /* ---------------- 通用兜底：星星 ---------------- */
  star: `
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="landmark-svg" aria-hidden="true">
  <defs>
    <linearGradient id="lm-star-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3d3a8f"/><stop offset="1" stop-color="#b86fa8"/>
    </linearGradient>
  </defs>
  <rect width="200" height="150" fill="url(#lm-star-sky)"/>
  <g fill="#fff" opacity=".85">
    <circle cx="30" cy="30" r="1.5"/><circle cx="60" cy="20" r="1.2"/><circle cx="168" cy="34" r="1.6"/>
    <circle cx="150" cy="60" r="1.2"/><circle cx="40" cy="66" r="1.2"/><circle cx="176" cy="100" r="1.4"/>
  </g>
  <path d="M100 26 C104 58 112 66 144 72 C112 78 104 86 100 118 C96 86 88 78 56 72 C88 66 96 58 100 26 Z" fill="#ffe08a"/>
  <circle cx="100" cy="72" r="6" fill="#fff6d6"/>
  <path d="M0 150 V132 Q60 120 120 134 Q160 142 200 130 V150 Z" fill="#7c74c9" opacity=".7"/>
</svg>`
};
