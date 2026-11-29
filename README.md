# Алиса в Стране чудес — Глава XXII

Персональная веб-сказка от Дениса для Алисы на её 22-летие. Белый Кролик приводит Алису в зал, где три ключа по очереди открывают прошлое, будущее и настоящее. За золотой дверью её ждёт письмо с приглашением на ужин.

Сайт работает на Vite, TypeScript и CSS. Изображения и шрифты хранятся локально, звуки синтезируются в браузере через Web Audio API. Кнопка «Принимаю приглашение» открывает финал на устройстве Алисы. Принятие приглашения остаётся частью игры.

## Локальный запуск

Понадобятся Node.js 22 и npm. Открой терминал в папке проекта и выполни:

```sh
npm ci
npm run dev
```

Открой URL из строки `Local`, обычно `http://localhost:5173/`. Если в Windows политика PowerShell блокирует npm, используй `npm.cmd`.

## Сборка

```sh
npm run check
npm run build
npm run preview
```

Проверка TypeScript также входит в сборку. Готовый сайт лежит в `dist/`. Предпросмотр обычно доступен по `http://localhost:4173/`. Для открытия нужна раздача файлов по HTTP.

## Публикация

### GitHub Pages

1. Создай репозиторий и загрузи в его корень содержимое папки проекта, включая скрытую папку `.github`. Папки `node_modules` и `dist` можно пропустить.
2. В репозитории открой **Settings → Pages**, затем выбери **GitHub Actions** в поле **Source**.
3. В **Actions** выбери **Опубликовать главу XXII** и нажми **Run workflow**. Workflow установит зависимости, соберёт сайт, подставит его URL в Open Graph и опубликует `dist/`.
4. После успешного запуска скопируй адрес из **Settings → Pages** или из окружения **github-pages**. Проверь на телефоне, как выглядит ссылка в личном черновике Telegram.

Повторяй третий шаг после обновлений. Запуск workflow ручной, чтобы загрузка изменений сама по себе не публиковала личные материалы. [Документация GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### Другой статический хостинг

Загрузи **содержимое** `dist/` в корень сайта или в нужный подкаталог. При сборке с известным публичным адресом передай `SITE_URL`, чтобы мессенджеры получили абсолютный URL обложки.

PowerShell:

```powershell
$env:SITE_URL = 'https://example.com/chapter-xxii/'
npm run build
Remove-Item Env:SITE_URL
```

Bash:

```bash
SITE_URL='https://example.com/chapter-xxii/' npm run build
```

Open Graph использует `public/assets/preview.jpg` размером 1200 × 630. В превью есть только лес и название сказки.

## Файлы проекта

| Файл | Содержимое |
| --- | --- |
| `src/main.ts` | Сцены, правило трёх ключей, просмотр изображений и переходы |
| `src/story.ts` | Тексты истории и приглашения |
| `src/art.ts` | Иллюстрации дверей, ключей, часов и орнаментов |
| `src/style.css` | Композиции сцен, адаптивность и анимации |
| `src/sound.ts` | Фоновая мелодия и звуки действий |
| `public/assets/` | Переписка, семейная фантазия, иллюстрации, шрифты, значок, обложка для ссылки |
| `scripts/social.mjs` | Абсолютный URL превью при сборке |
| `.github/workflows/pages.yml` | Сборка и публикация на GitHub Pages |

## Как внести изменения

- **Изображения.** Замени `public/assets/past.png` и `public/assets/future.png`. Если поменялись формат или пропорции, обнови имена и описания в `src/story.ts` и размеры в функции `memory` в `src/main.ts`. Переписка целиком помещается в рамку. По нажатию открывается отдельный просмотр с увеличением.
- **Текст, дата и время.** Отредактируй `src/story.ts`. В `invitation` поле `date` отвечает за видимую строку, `dateTime` за машиночитаемую дату, `place` за загадку о месте встречи. Заголовок вкладки, описание ссылки и Open Graph находятся в `index.html`.
- **Музыка.** В `src/sound.ts` метод `phrase` задаёт последовательность MIDI-нот, шаг между ними и громкость. Интервал между фразами находится в `toggle`, финальные ноты и короткие звуки в `play`. Звук включается только по нажатию. Для своей записи используй локальный лицензированный аудиофайл и запускай его из обработчика той же кнопки.
- **Режим движения.** Сайт учитывает системную настройку сокращения анимаций. В ней ключи, письмо и все кнопки сохраняют свою роль, переходы открываются сразу.

## Иллюстрации

Фоны созданы встроенным ImageGen и сохранены в `public/assets/`. Двери, ключи и орнаменты нарисованы в SVG. Переписка и семейная фантазия скопированы из исходных вложений.

<details>
<summary>Промпты для трёх иллюстраций</summary>

**`forest.webp`** — Landscape 3:2 environment plate for an exquisite Victorian Alice in Wonderland interactive story. Cinematic photorealistic magical realism, antique oil painting finish, extremely sophisticated. Looking down a dark black-green English woodland path, twisting branches make a natural arch, antique stone steps and faint emerald fog in middle distance, creeping burgundy red roses with rich green leaves on both lower edges, few floating golden fireflies, faint moon glow. Intentionally dim and subdued in central middle half for cream typography that will be overlaid later. Layered composition, finely realistic foliage, velvety black-green shadows, edge framing. No people, no writing, no graphics, no border, no branding, no neon. Full bleed.

**`rabbit.webp`** — Portrait vertical 2:3 fine art photograph / painterly realism illustration for adult Victorian Wonderland fairytale. A single small true-to-life white rabbit in side profile, slightly upright among leaves and dark red roses, beside a weathered antique golden pocket watch on a stone pedestal in shadowed ivy woods. Rabbit and watch together in central 60%, crisp focus and shafts of warm afternoon through firs. Dark emerald, bronze brass and burgundy. Romantic chiaroscuro oil painting finish, deep green-black shading around edges. Full bleed, no text or border, no human clothes, no cartoon.

**`garden.webp`** — Landscape 3:2 environment plate, cinematic photorealistic Victorian magical romantic garden restaurant at blue hour, equally elegant and intimate. Single round table beautifully set for two with cream linen, two chairs, tasteful sparkling glassware, three warm candles and a short dark red rose arrangement; a small sealed cream envelope visibly lies near front edge of table. Composition centered, table and chairs entirely visible in central 50% width; ornate wrought iron conservatory arch behind with hanging foliage, climbing red roses, distant warmly lit windows, foreground shadow soft depth. Amber and antique gold light against deep forest-green and burgundy shadows. Extremely realistic fine-art photographic lighting, immersive layered composition. No text, no people, no logos. Full bleed.

</details>

## Приватность

Публичный репозиторий раскрывает включённые в него исходные файлы. Публичная страница также отдаёт изображения по прямым URL. Скрытая ссылка и метатег `noindex` не ограничивают доступ. Если переписка и изображение семьи должны остаться между вами, выбери статический хостинг с контролем доступа или замени личные файлы **до** загрузки проекта в публичный репозиторий. Типичная публикация на GitHub Pages общедоступна. [Справка GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Игра не использует аналитику, cookies или серверный приём ответов. Скриншоты сцен прошлого и будущего содержат те же личные материалы.

