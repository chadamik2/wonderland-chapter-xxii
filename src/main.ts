import './style.css';
import { chamber, corner, door, key, ornament, rabbitIcon, roses, soundIcon, watch, zoomIcon, type Tone } from './art';
import { sound } from './sound';
import { story } from './story';

type Scene = 'INTRO' | 'PROLOGUE' | 'HALL_FIRST' | 'PAST' | 'HALL_SECOND' | 'FUTURE' | 'HALL_THIRD' | 'PRESENT' | 'ENVELOPE' | 'INVITATION' | 'ENDING';
type Action = 'begin' | 'follow' | 'past-key' | 'future-key' | 'present-key' | 'leave-past' | 'leave-future' | 'envelope' | 'unseal' | 'accept' | 'reread' | 'replay';

const transitions: Record<Scene, Partial<Record<Action, Scene>>> = {
  INTRO: { begin: 'PROLOGUE' },
  PROLOGUE: { follow: 'HALL_FIRST' },
  HALL_FIRST: { 'past-key': 'PAST' },
  PAST: { 'leave-past': 'HALL_SECOND' },
  HALL_SECOND: { 'future-key': 'FUTURE' },
  FUTURE: { 'leave-future': 'HALL_THIRD' },
  HALL_THIRD: { 'present-key': 'PRESENT' },
  PRESENT: { envelope: 'ENVELOPE' },
  ENVELOPE: { unseal: 'INVITATION' },
  INVITATION: { accept: 'ENDING' },
  ENDING: { reread: 'INVITATION', replay: 'INTRO' },
};

const doors: { tone: Tone; doorName: string; keyName: string; numeral: string; action: Action }[] = [
  { tone: 'silver', doorName: 'Серебряная дверь', keyName: 'Серебряный ключ', numeral: 'I', action: 'past-key' },
  { tone: 'bronze', doorName: 'Бронзовая дверь', keyName: 'Бронзовый ключ', numeral: 'II', action: 'future-key' },
  { tone: 'gold', doorName: 'Золотая дверь', keyName: 'Золотой ключ', numeral: 'III', action: 'present-key' },
];

const base = import.meta.env.BASE_URL;
const asset = (name: string) => `${base}assets/${name}`;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pause = (ms: number) => new Promise<void>(resolve => window.setTimeout(resolve, motion.matches ? 0 : ms));

let scene: Scene = 'INTRO';
let busy = false;
let toastTimer: number | undefined;
let lightboxSource: HTMLButtonElement | null = null;
let togglingSound = false;

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <div class="world">
    <main id="scene"></main>
    <div class="frame" aria-hidden="true">${Array.from({ length: 4 }, (_, index) => `<i class="corner corner-${index}">${corner}</i>`).join('')}</div>
    <header class="hud">
      <div class="monogram" aria-hidden="true"><span>XXII</span></div>
      <div id="progress"></div>
      <button class="sound" type="button" aria-pressed="false" aria-label="Включить звук" title="Включить звук">${soundIcon}</button>
    </header>
    <div class="book-turn" aria-hidden="true"><div class="book-page"><span>XXII</span>${ornament}</div></div>
    <div id="toast" class="toast" role="status" aria-live="polite"></div>
  </div>
  <div class="lightbox" role="dialog" aria-modal="true" aria-label="Просмотр изображения" hidden>
    <div class="lightbox-bar">
      <button class="lightbox-control" type="button" data-lightbox="zoom" aria-pressed="false">${zoomIcon}<span>Увеличить</span></button>
      <button class="lightbox-control lightbox-close" type="button" data-lightbox="close" aria-label="Закрыть изображение">×</button>
    </div>
    <div class="lightbox-viewport" tabindex="0" aria-label="Изображение. Прокрути, чтобы рассмотреть детали">
      <img alt="" draggable="false">
    </div>
  </div>`;

const main = app.querySelector<HTMLElement>('#scene')!;
const world = app.querySelector<HTMLElement>('.world')!;
const progress = app.querySelector<HTMLElement>('#progress')!;
const toast = app.querySelector<HTMLElement>('#toast')!;
const soundButton = app.querySelector<HTMLButtonElement>('.sound')!;
const lightbox = app.querySelector<HTMLElement>('.lightbox')!;
const lightboxImage = lightbox.querySelector<HTMLImageElement>('img')!;
const lightboxViewport = lightbox.querySelector<HTMLElement>('.lightbox-viewport')!;
const zoomButton = lightbox.querySelector<HTMLButtonElement>('[data-lightbox="zoom"]')!;
const closeButton = lightbox.querySelector<HTMLButtonElement>('[data-lightbox="close"]')!;

const button = (label: string, action: Action) => `<button class="cta" type="button" data-action="${action}"><span>${label}</span></button>`;
const lines = (paragraphs: string[]) => paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('');
const particles = (count: number, type = 'motes') => `<div class="particles ${type}" aria-hidden="true">${Array.from({ length: count }, (_, i) => {
  const x = (i * 61 + 13) % 101;
  const y = (i * 43 + 9) % 91;
  return `<i style="--x:${x}%;--y:${y}%;--delay:${(i % 9) * -.68}s;--duration:${6 + (i % 6) * .77}s;--size:${2 + i % 4}px;--turn:${i * 39}deg;--drift:${(i % 7 - 3) * 29}px"></i>`;
}).join('')}</div>`;

function interior(index: number) {
  return `
    ${chamber}
    <div class="hall-fog" aria-hidden="true"></div>
    ${particles(14)}
    <div class="hall-content">
      <div class="hall-header">
        ${ornament}
        <h1 tabindex="-1">Зал трёх дверей</h1>
        <p>Ключи пробуждаются один за другим.</p>
      </div>
      <div class="doors">
        ${doors.map(({ tone, doorName, keyName, numeral, action }, i) => {
          const status = i === index ? 'awake' : i < index ? 'used' : 'asleep';
          return `<div class="portal ${tone}" data-status="${status}" data-portal="${i}">
            <div class="door-name"><span class="roman">${numeral}</span><span>${doorName}</span></div>
            ${door(tone)}
            <button class="key-button" type="button" data-action="${action}" data-key="${i}"
              ${status === 'used' ? 'disabled' : ''} aria-label="${keyName}. ${status === 'used' ? 'Использован' : status === 'awake' ? 'Открыть дверь' : 'Пока спит'}">
              <span class="key-drawing">${key}</span>
            </button>
            <span class="key-caption">${status === 'used' ? 'Пройдена' : status === 'awake' ? 'Открыть' : 'Спит'}</span>
          </div>`;
        }).join('')}
      </div>
    </div>`;
}

function memory(kind: 'past' | 'future') {
  const entry = story[kind];
  return `
    <div class="memory-back" aria-hidden="true"></div>
    ${particles(12)}
    <article class="memory-layout">
      <figure class="memory-picture">
        <button class="image-frame" type="button" data-image="${kind}" aria-label="Рассмотреть изображение">
          <img src="${asset(entry.image)}" alt="${entry.alt}" ${kind === 'past' ? 'width="1562" height="1311"' : 'width="1448" height="1086"'}>
          <span class="zoom-mark">${zoomIcon}</span>
        </button>
        <figcaption>${kind === 'past' ? 'Из первой переписки' : 'Из воображаемой главы'}</figcaption>
      </figure>
      <div class="memory-copy">
        <div class="memory-heading">
          <span class="eyebrow">${kind === 'past' ? 'I · Прошлое' : 'II · Будущее'}</span>
          <h1 tabindex="-1">${entry.title}</h1>
          ${ornament}
        </div>
        <div class="prose">${lines(entry.paragraphs)}</div>
        ${button(entry.action, kind === 'past' ? 'leave-past' : 'leave-future')}
      </div>
    </article>`;
}

function markup(current: Scene) {
  switch (current) {
    case 'INTRO': return `
      <div class="forest backdrop" aria-hidden="true"></div>
      ${particles(23)}
      <div class="cover-roses" aria-hidden="true">${roses}</div>
      <div class="cover-relic" aria-hidden="true">${watch}<i></i></div>
      <div class="cover-rabbit" aria-hidden="true">${rabbitIcon}</div>
      <div class="cover-content">
        <div class="eyebrow">${story.englishTitle}</div>
        ${ornament}
        <h1 tabindex="-1">Алиса в<br><em>Стране чудес</em></h1>
        <div class="chapter"><span></span>${story.chapter}<span></span></div>
        <p class="cover-subtitle">${story.intro}</p>
        ${button('Открыть сказку', 'begin')}
      </div>`;
    case 'PROLOGUE': return `
      <div class="forest backdrop" aria-hidden="true"></div>
      ${particles(15)}
      <article class="prologue-layout">
        <div class="rabbit-picture">
          <img src="${asset('rabbit.webp')}" alt="Белый Кролик рядом со старинными карманными часами" width="1024" height="1536">
          <span class="rabbit-medallion">${watch}</span>
        </div>
        <div class="prologue-copy">
          ${ornament}
          <h1 tabindex="-1">Записка Кролика</h1>
          <div class="prose">${lines(story.prologue)}</div>
          <blockquote>${story.note}</blockquote>
          ${button('Последовать за Кроликом', 'follow')}
        </div>
      </article>`;
    case 'HALL_FIRST': return interior(0);
    case 'PAST': return memory('past');
    case 'HALL_SECOND': return interior(1);
    case 'FUTURE': return memory('future');
    case 'HALL_THIRD': return interior(2);
    case 'PRESENT': return `
      ${particles(23)}
      <div class="present-layout">
        <div class="garden-art"><img width="1536" height="1024" src="${asset('garden.webp')}" alt="Столик на двоих со свечами, красными розами и письмом в вечернем саду"></div>
        <article class="present-copy">
          <span class="eyebrow">III · Настоящее</span>
          <h1 class="sr-only" tabindex="-1">Настоящее</h1>
          ${ornament}
          <div class="present-lines">${story.present.map((line, i) => `<p style="--line:${i}">${line}</p>`).join('')}</div>
          <div class="present-action">${button('Открыть письмо', 'envelope')}</div>
        </article>
      </div>`;
    case 'ENVELOPE': return `
      <div class="garden-blur backdrop" aria-hidden="true"></div>
      ${particles(14)}
      <div class="envelope-content">
        <h1 class="sr-only" tabindex="-1">Для Алисы</h1>
        <button class="envelope" type="button" data-action="unseal" aria-label="Снять сургучную печать и прочитать письмо">
          <span class="envelope-base"></span>
          <span class="letter-slip">${ornament}<strong>Для Алисы</strong><i>XXII</i></span>
          <span class="envelope-pocket"></span>
          <span class="envelope-flap"></span>
          <span class="envelope-address">Для Алисы</span>
          <span class="seal" aria-hidden="true">A</span>
        </button>
        <p class="envelope-hint">Коснись сургучной печати</p>
      </div>`;
    case 'INVITATION': {
      const invite = story.invitation;
      return `
        <div class="garden-blur backdrop" aria-hidden="true"></div>
        ${particles(10)}
        <article class="invitation">
          <div class="card-corners" aria-hidden="true">${Array.from({ length: 4 }, (_, index) => `<i class="corner corner-${index}">${corner}</i>`).join('')}</div>
          <div class="eyebrow">${story.englishTitle}</div>
          <div class="card-chapter">${story.chapter}</div>
          ${ornament}
          <h1 tabindex="-1">${invite.title}</h1>
          <p class="greeting">${invite.greeting}</p>
          <div class="card-body">${lines(invite.paragraphs)}</div>
          <dl class="details">
            <div><dt>Дата и время</dt><dd><time datetime="${invite.dateTime}">${invite.date}</time></dd></div>
            <div><dt>Место встречи</dt><dd>${invite.place}</dd></div>
          </dl>
          <p class="signature">${invite.signature}</p>
          ${button('Принимаю приглашение', 'accept')}
        </article>`;
    }
    case 'ENDING': return `
      <div class="garden-blur backdrop" aria-hidden="true"></div>
      <div class="ending-glow" aria-hidden="true"></div>
      ${particles(23)}
      ${particles(25, 'petals')}
      <div class="ending-content">
        <div class="ending-rabbit">${rabbitIcon}</div>
        ${ornament}
        <h1 tabindex="-1">${story.ending.title}</h1>
        <div class="prose">${lines(story.ending.lines)}</div>
        <p class="epilogue">${story.ending.epilogue}</p>
        <div class="ending-actions">
          <button class="text-button" data-action="reread" type="button">Открыть приглашение</button>
          <button class="text-button" data-action="replay" type="button">Перечитать сказку</button>
        </div>
      </div>`;
  }
}

const stages: Record<Scene, [number, number]> = {
  INTRO: [0, -1], PROLOGUE: [0, -1], HALL_FIRST: [0, 0], PAST: [1, -1],
  HALL_SECOND: [1, 1], FUTURE: [2, -1], HALL_THIRD: [2, 2], PRESENT: [3, -1],
  ENVELOPE: [3, -1], INVITATION: [3, -1], ENDING: [3, -1],
};

function render(focus = true) {
  clearToast();
  world.dataset.scene = scene;
  main.dataset.scene = scene;
  main.innerHTML = markup(scene);
  document.documentElement.style.setProperty('--mx', '0px');
  document.documentElement.style.setProperty('--my', '0px');

  const [completed, active] = stages[scene];
  progress.innerHTML = scene === 'INTRO' || scene === 'PROLOGUE' ? '' : `
    <div class="progress" role="img" aria-label="Открыто дверей: ${completed} из 3">
      ${doors.map(({ tone }, i) => `<i class="${tone} ${i < completed ? 'done' : i === active ? 'current' : ''}">${key}</i>`).join('')}
    </div>`;

  if (focus) {
    main.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function say(message: string) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('shown');
  toastTimer = window.setTimeout(clearToast, 2600);
}

function clearToast() {
  window.clearTimeout(toastTimer);
  toast.classList.remove('shown');
  toast.textContent = '';
}

function warm(name: string) {
  const image = new Image();
  image.src = asset(name);
}

function openImage(source: HTMLButtonElement) {
  if (busy || !lightbox.hidden) return;
  const entry = source.dataset.image === 'past' ? story.past : story.future;
  lightboxSource = source;
  lightboxImage.src = asset(entry.image);
  lightboxImage.alt = entry.alt;
  world.setAttribute('aria-hidden', 'true');
  lightbox.hidden = false;
  document.body.classList.add('viewing-image');
  resetZoom();
  closeButton.focus();
}

function resetZoom() {
  lightbox.classList.remove('is-zoomed');
  zoomButton.setAttribute('aria-pressed', 'false');
  zoomButton.querySelector('span')!.textContent = 'Увеличить';
  lightboxViewport.scrollTo(0, 0);
}

function closeImage() {
  if (lightbox.hidden) return;
  lightbox.hidden = true;
  world.removeAttribute('aria-hidden');
  document.body.classList.remove('viewing-image');
  lightboxSource?.focus({ preventScroll: true });
  lightboxSource = null;
}

function toggleZoom() {
  if (lightbox.classList.contains('is-zoomed')) {
    resetZoom();
    return;
  }
  lightbox.classList.add('is-zoomed');
  zoomButton.setAttribute('aria-pressed', 'true');
  zoomButton.querySelector('span')!.textContent = 'Уменьшить';
}

async function openDoor(source: HTMLButtonElement) {
  const portal = source.closest<HTMLElement>('.portal')!;
  const slot = portal.querySelector<HTMLElement>('.keyhole')!.getBoundingClientRect();
  const drawing = source.querySelector<HTMLElement>('.key-drawing')!;
  const keyBox = drawing.getBoundingClientRect();

  if (!motion.matches) {
    const flying = document.createElement('div');
    flying.className = `flying-key ${doors[Number(source.dataset.key)].tone}`;
    flying.innerHTML = key;
    flying.style.cssText = `left:${keyBox.left}px;top:${keyBox.top}px;width:${keyBox.width}px;height:${keyBox.height}px`;
    document.body.append(flying);
    source.classList.add('lifting');
    const x = slot.left + slot.width / 2 - keyBox.left - keyBox.width * .91;
    const y = slot.top + slot.height / 2 - keyBox.top - keyBox.height * .5;
    flying.animate([
      { transform: 'translate(0,0) scale(1)' },
      { transform: `translate(${x + 15}px,${y - 16}px) rotate(-8deg) scale(.96)`, offset: .73 },
      { transform: `translate(${x}px,${y}px) scale(.82)` },
    ], { duration: 590, easing: 'cubic-bezier(.25,.65,.33,1)', fill: 'forwards' });
    await pause(590);
    sound.play('lock');
    flying.animate([
      { transform: `translate(${x}px,${y}px) scale(.82) rotateX(0deg)`, opacity: 1 },
      { transform: `translate(${x + 3}px,${y}px) scale(.82) rotateX(155deg)`, opacity: 1, offset: .72 },
      { transform: `translate(${x + 6}px,${y}px) scale(.61) rotateX(174deg)`, opacity: 0 },
    ], { duration: 310, fill: 'forwards', easing: 'ease-in-out' });
    await pause(280);
    flying.remove();
  } else {
    sound.play('lock');
  }

  portal.classList.add('unlocked');
  sound.play('door');
  await pause(portal.classList.contains('gold') ? 770 : 640);
}

async function navigate(action: Action, source: HTMLButtonElement) {
  if (busy || !lightbox.hidden) return;
  const next = transitions[scene][action];
  if (!next) {
    if (source.dataset.key !== undefined) say('Кажется, этот ключ ещё спит...');
    return;
  }
  clearToast();
  busy = true;
  source.setAttribute('aria-disabled', 'true');
  try {
    if (action === 'begin') {
      warm('rabbit.webp');
      sound.play('page');
      world.classList.add('turning');
      await pause(400);
    } else if (source.dataset.key !== undefined) {
      await openDoor(source);
    } else if (action === 'unseal') {
      source.classList.add('unsealing');
      sound.play('seal');
      await pause(330);
      sound.play('page');
      await pause(690);
    } else if (action === 'accept') {
      sound.play('final');
    } else {
      sound.play(action === 'follow' ? 'tick' : 'page');
      main.classList.add('leaving');
      await pause(205);
    }

    scene = next;
    main.classList.remove('leaving');
    render();
    if (scene === 'PROLOGUE') warm(story.past.image);
    if (scene === 'PAST') warm(story.future.image);
    if (scene === 'FUTURE') warm('garden.webp');
    if (action === 'begin') await pause(440);
  } finally {
    main.classList.remove('leaving');
    world.classList.remove('turning');
    busy = false;
  }
}

app.addEventListener('click', async event => {
  const target = (event.target as Element).closest<HTMLButtonElement>('button');
  if (!target) {
    if (event.target === lightbox || event.target === lightboxViewport) closeImage();
    return;
  }

  if (target === soundButton && !togglingSound) {
    togglingSound = true;
    const enabled = await sound.toggle();
    soundButton.setAttribute('aria-pressed', String(enabled));
    soundButton.setAttribute('aria-label', enabled ? 'Выключить звук' : 'Включить звук');
    soundButton.title = enabled ? 'Выключить звук' : 'Включить звук';
    if (!enabled && !('AudioContext' in window) && !('webkitAudioContext' in window)) say('В этом браузере звук недоступен.');
    togglingSound = false;
  } else if (target.dataset.lightbox === 'close') {
    closeImage();
  } else if (target.dataset.lightbox === 'zoom') {
    toggleZoom();
  } else if (target.dataset.image) {
    openImage(target);
  } else if (target.dataset.action) {
    await navigate(target.dataset.action as Action, target);
  }
});

document.addEventListener('keydown', event => {
  if (lightbox.hidden) return;
  if (event.key === 'Escape') closeImage();
  if (event.key !== 'Tab') return;

  const controls = [zoomButton, closeButton, lightboxViewport];
  const current = controls.findIndex(control => control === document.activeElement);
  event.preventDefault();
  controls[(current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length].focus();
});

if (matchMedia('(pointer: fine)').matches) {
  let frame = 0;
  world.addEventListener('pointermove', event => {
    if (motion.matches || frame) return;
    frame = requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--mx', `${(event.clientX / innerWidth - .5) * 8}px`);
      document.documentElement.style.setProperty('--my', `${(event.clientY / innerHeight - .5) * 6}px`);
      frame = 0;
    });
  }, { passive: true });
}

render(false);

