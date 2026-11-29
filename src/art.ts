export type Tone = 'silver' | 'bronze' | 'gold';

const colors = {
  silver: ['#d6d8cb', '#82958e', '#354e48', '#1c302c', '#131d1c'],
  bronze: ['#e5b58a', '#ac764d', '#643c2b', '#402a25', '#251b19'],
  gold: ['#f8df9d', '#c5a66c', '#80663e', '#54412b', '#28231a'],
};

export const ornament = `<svg class="ornament" viewBox="0 0 236 30" fill="none" aria-hidden="true">
  <path d="M1 15h49m136 0h49M48 15c25 0 25-11 39-11 12 0 15 11 20 11-5 0-8 11-20 11-14 0-14-11-39-11Zm140 0c-25 0-25-11-39-11-12 0-15 11-20 11 5 0 8 11 20 11 14 0 14-11 39-11Z" stroke="currentColor" stroke-width=".75"/>
  <path d="M118 2c0 7-5 10-9 13 4 2 9 6 9 13 0-7 5-11 9-13-4-3-9-6-9-13Z" stroke="currentColor"/>
  <path d="m77 15 9-4 8 4-8 4Zm65 0 8-4 9 4-9 4Z" fill="currentColor" opacity=".6"/>
  <circle cx="36" cy="15" r="1.6" fill="currentColor"/><circle cx="200" cy="15" r="1.6" fill="currentColor"/>
</svg>`;

export const corner = `<svg viewBox="0 0 112 112" fill="none" aria-hidden="true">
  <path d="M2 108V2h106M9 86V9h77M14 66c0-25 15-34 29-38 10-3 22-1 27 7 5 9-5 18-12 12-4-4-1-8 2-8m-46 27C14 36 25 25 44 17c12-5 26-6 40-6M14 67c-1 13 6 17 11 14 5-4 2-11-2-10M20 20c14 0 24 6 24 18 0 7-7 11-11 6-4-4-1-8 2-8" stroke="currentColor" stroke-width=".9"/>
  <path d="M14 14c9 1 16 4 21 10-9 0-16-2-21-10ZM20 51c-3-10-3-15 2-24 4 9 3 17-2 24Zm29-29c8-5 16-6 24-2-8 4-15 6-24 2ZM9 91l3 8-3 8-3-8 3-8Zm82-82 8-3 8 3-8 3-8-3Z" fill="currentColor" opacity=".65"/>
</svg>`;

export const key = `<svg viewBox="0 0 102 46" fill="none" aria-hidden="true">
  <path d="M40 20h52l6 3-6 3v10h-6v-6h-6v9h-6V26H40Z" fill="currentColor" fill-opacity=".24" stroke="currentColor" stroke-width="1.5"/>
  <path d="M42 22h47M48 18v10m4-10v10M66 20v6M43 15l4 3v10l-4 3" stroke="currentColor" stroke-width="1.2"/>
  <path d="M42 23c-9-2-8-17-17-17-6 0-7 7-5 10-5-4-15-5-17 2-2 8 8 13 17 10-4 5-1 12 5 12 9 0 7-15 17-17Z" fill="currentColor" fill-opacity=".23" stroke="currentColor" stroke-width="1.5"/>
  <path d="M32 23c-4-2-3-12-7-12-3 0-2 5-1 8-8-2-16-3-16 3 0 4 9 5 16 1-1 4-4 12 0 12 5 0 4-9 8-12Z" stroke="currentColor" stroke-width="1.1"/>
  <path d="m34 18 5 5-5 5-5-5 5-5Z" fill="currentColor"/>
</svg>`;

export const rabbitIcon = `<svg viewBox="0 0 65 71" fill="none" aria-hidden="true"><path d="M25 32C15 22 12 7 17 4c6-4 13 16 14 23 0-8 4-25 10-23 6 3 0 20-4 27 7 2 12 7 12 13 0 5-4 8-10 9 3 4 6 8 5 13H19c-4-3-2-7 1-10-7 0-12-3-12-8 0-6 9-13 17-16Z" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width="1.5"/><path d="M25 54c4-3 11-2 14-1M37 41h1m5 3 7 2m-9 2 10 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;

export const roses = `<svg viewBox="0 0 163 130" fill="none" aria-hidden="true">
  <defs>
    <radialGradient id="rose-color" cx=".55" cy=".4" r=".65"><stop stop-color="#a74b53"/><stop offset=".7" stop-color="#5b2637"/><stop offset="1" stop-color="#321926"/></radialGradient>
    <g id="rose-bloom">
      <path d="M0-22c7-4 15 1 17 6 8 0 13 9 9 16 3 8-2 16-9 17-6 9-15 10-21 5-9 2-15-2-17-9-7-5-9-14-4-19-1-8 6-17 14-16 4-3 8-3 11 0Z" fill="url(#rose-color)" stroke="#a26661" stroke-width=".6"/>
      <path d="M-13-17c10-3 18-2 25 6 2 5-1 10-6 13-5 2-12 0-14-5-4-8 8-13 15-7m-22 0c-5 9-1 18 8 23 7 5 15 1 20-5 3-4 4-8 3-13m-35 10c4 11 18 18 29 8m-12-17c-7-7-15 2-7 8 5 5 12 1 16-1" stroke="#c47770" stroke-opacity=".72" stroke-width=".75" stroke-linecap="round"/>
    </g>
  </defs>
  <path d="M2 125C56 103 116 74 132 17M6 127c21-28 22-55 26-86m9 65C80 112 106 97 121 67M25 115c37-9 48-36 49-58" stroke="#9a8058" stroke-opacity=".8" stroke-width="1.1"/>
  <g fill="#283b2d" stroke="#9a8058" stroke-opacity=".58" stroke-width=".65">
    <path d="M12 119c-5-18-9-27-10-49 17 9 21 26 10 49Zm17-17c10-12 20-17 40-16-8 14-21 20-40 16ZM51 104c12-3 28 0 42 11-19 6-32 3-42-11Zm14-31c-13-11-16-22-15-38 17 9 21 22 15 38Zm31 16c10-11 26-14 44-11-10 13-28 16-44 11Zm13-24c-8-11-8-29 0-43 8 13 9 30 0 43Zm19-26c9-10 20-13 33-13-5 13-17 20-33 13Z"/>
  </g>
  <use href="#rose-bloom" transform="translate(33 53) rotate(-20) scale(.83)"/>
  <use href="#rose-bloom" transform="translate(80 66) rotate(18) scale(.69)"/>
  <use href="#rose-bloom" transform="translate(132 19) rotate(-12) scale(.67)"/>
</svg>`;

export const watch = `<svg class="watch" viewBox="0 0 112 126" fill="none" aria-hidden="true">
  <defs><radialGradient id="watch-face" cx=".42" cy=".32" r=".7"><stop stop-color="#ead9ab"/><stop offset="1" stop-color="#a78954"/></radialGradient></defs>
  <path d="M50 19v-6h12v6m-10-7C44 3 69-1 61 12" stroke="#b49356" stroke-width="3"/>
  <circle cx="56" cy="72" r="49" fill="#493621" stroke="#bc9a5e" stroke-width="2"/><circle cx="56" cy="72" r="44" fill="url(#watch-face)" stroke="#dfc18a" stroke-width="3"/><circle cx="56" cy="72" r="37" stroke="#674c31" stroke-width=".7" stroke-dasharray="1 3"/>
  <path d="M56 37v5m35 30h-5m-30 35v-5M21 72h5" stroke="#573925" stroke-width="2"/>
  <text x="56" y="52" text-anchor="middle" font-family="Georgia" font-size="8" fill="#573925">XII</text>
  <text x="56" y="97" text-anchor="middle" font-family="Georgia" font-size="8" fill="#573925">VI</text>
  <path d="m56 72 15-10m-15 10-7-20" stroke="#483320" stroke-width="2.5" stroke-linecap="round"/><path class="watch-hand" d="M56 79V44" stroke="#842f3d" stroke-width="1"/><circle cx="56" cy="72" r="2.6" fill="#6d382b"/>
</svg>`;

function portal(tone: Tone) {
  const [light, metal, deep, wood, shade] = colors[tone];
  const arch = 'M4 334V112C4 53 40 11 90 4c50 7 86 49 86 108v222Z';
  return `<svg viewBox="0 0 180 338" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="metal-${tone}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${light}"/><stop offset=".23" stop-color="${deep}"/><stop offset=".48" stop-color="${metal}"/><stop offset=".68" stop-color="${deep}"/><stop offset="1" stop-color="${metal}"/></linearGradient>
      <linearGradient id="wood-${tone}" x1="0" y1="0" x2="1" y2=".22"><stop stop-color="${shade}"/><stop offset=".45" stop-color="${wood}"/><stop offset=".73" stop-color="${shade}"/><stop offset="1" stop-color="${wood}"/></linearGradient>
      <pattern id="grain-${tone}" width="26" height="102" patternUnits="userSpaceOnUse">
        <path d="M3-2c-2 30 4 45 1 77v29m10-104c2 36-4 49-3 63 1 8 6 18 4 41m6-104c-3 22 3 39 1 55-3 23 0 31 1 47" stroke="${metal}" stroke-opacity=".23" stroke-width=".65"/>
      </pattern>
      <clipPath id="clip-${tone}"><path d="${arch}"/></clipPath>
    </defs>
    <path d="${arch}" fill="url(#wood-${tone})" stroke="${light}" stroke-width="1.5"/>
    <path d="${arch}" fill="url(#grain-${tone})" opacity=".8"/>
    <g clip-path="url(#clip-${tone})">
      <path d="M16 330V113c0-52 31-88 74-98 43 10 74 46 74 98v217Z" stroke="url(#metal-${tone})" stroke-width="10"/>
      <path d="M22 326V114c0-48 29-82 68-91 39 9 68 43 68 91v212Z" stroke="${metal}" stroke-width="1"/>
      <path d="M29 319V118c0-40 24-69 61-80 37 11 61 40 61 80v201Z" stroke="${metal}" stroke-opacity=".56"/>
      <path d="M35 208v-88c0-33 21-58 55-70 34 12 55 37 55 70v88Z" stroke="url(#metal-${tone})" stroke-width="3"/>
      <path d="M37 223h106v88H37Z" stroke="url(#metal-${tone})" stroke-width="4"/>
      <path d="M44 231h92v73H44Z" stroke="${metal}" stroke-opacity=".66"/>
      <path d="M90 54v150m-41-70h82M90 234v67" stroke="${metal}" stroke-opacity=".56"/>
      <path d="M90 183c-7-28-18-42-30-54-12-12-14-22-6-30 8-6 19 0 17 10-1 5-8 7-11 2m30 72c7-28 18-42 30-54 12-12 14-22 6-30-8-6-19 0-17 10 1 5 8 7 11 2m-30 67c-28-12-36-28-34-37 3-11 16-9 16-1 0 4-4 6-7 4m25 34c28-12 36-28 34-37-3-11-16-9-16-1 0 4 4 6 7 4m-25 25c-4-23-20-47 0-68 20 21 4 45 0 68m-37 94c14-15 22-15 37-1 15-14 23-14 37 1-14 15-22 15-37 1-15 14-23 14-37-1Z" stroke="${metal}" stroke-width="1.15" stroke-opacity=".85"/>
      <path d="m90 72 5 8-5 8-5-8 5-8Zm0 105 5 7-5 7-5-7 5-7Zm0 76 5 15-5 15-5-15 5-15Z" fill="${metal}"/>
      <path d="M25 49c18-25 39-34 65-42 26 8 47 17 65 42M10 106v214m160-214v214M3 330h174" stroke="${light}" stroke-opacity=".55"/>
      <path d="M10 130v172m160-172v172" stroke="${light}" stroke-opacity=".6" stroke-dasharray="1 9" stroke-width="2"/>
    </g>
    <path d="M122 221c-4-5-4-18 3-23 7 5 7 18 3 23l1 11-4 4-4-4Z" fill="url(#metal-${tone})" stroke="${light}" stroke-width=".8"/>
    <circle cx="125" cy="209" r="4" fill="${light}"/><path d="M125 217c-2.7 0-3 3-1.6 4l-1 4h5.2l-1-4c1.4-1 1.1-4-1.6-4Z" fill="#100d0c"/>
    <path d="M1 336h178" stroke="${light}" stroke-opacity=".65"/>
  </svg>`;
}

export function door(tone: Tone) {
  return `<div class="door-art">
    <div class="door-arch"></div>
    <div class="door-depth"><div class="door-light"></div></div>
    <div class="door-leaf">${portal(tone)}<span class="keyhole"></span></div>
    <div class="threshold"></div>
  </div>`;
}

export const chamber = `<svg class="chamber" viewBox="0 0 1200 880" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
  <defs>
    <radialGradient id="hall-glow"><stop stop-color="#354d3c"/><stop offset=".67" stop-color="#1b2b24"/><stop offset="1" stop-color="#101613"/></radialGradient>
    <radialGradient id="hall-floor" cx=".5" cy="0" r=".8"><stop stop-color="#86734b" stop-opacity=".42"/><stop offset="1" stop-color="#101613" stop-opacity="0"/></radialGradient>
    <pattern id="masonry" width="177" height="96" patternUnits="userSpaceOnUse"><path d="M0 1h177M0 49h177M89 1v48M1 49v47" stroke="#9b8b67" stroke-opacity=".1" stroke-width="1.5"/></pattern>
  </defs>
  <path d="M0 0h1200v880H0z" fill="url(#hall-glow)"/><path d="M0 0h1200v685H0z" fill="url(#masonry)"/>
  <g stroke="#b29b68" stroke-opacity=".23">
    <path d="M96 680V334C96 155 246 92 344 62m512 0c98 30 248 93 248 272v346M267 680V351C267 166 414 71 600 24c186 47 333 142 333 327v329M291 680V353c0-172 138-262 309-309 171 47 309 137 309 309v327" stroke-width="3"/>
    <path d="M127 678V340c0-139 91-216 183-244m580 0c92 28 183 105 183 244v338M0 678h1200m-1200 9h1200m-1200 39h1200m-1200 53h1200m-1200 70h1200M600 675l-440 205m440-205L410 880m190-205v205m0-205 190 205M600 675l440 205" />
    <path d="M166 680V250m18-29v459m832 0V221m18 29v430M251 680V389m698 0v291" stroke-width="5"/>
  </g>
  <path d="M0 680h1200v200H0z" fill="url(#hall-floor)"/>
</svg>`;

export const soundIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10h4l5-4v12l-5-4H4z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path class="sound-wave" d="M16 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/><path class="sound-muted" d="m16 10 4 4m0-4-4 4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>`;

export const zoomIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="5.7" stroke="currentColor" stroke-width="1.4"/><path d="m14 14 5 5m-9-12v6M7 10h6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;

