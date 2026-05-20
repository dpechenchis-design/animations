# Повний гайд: Створення анімацій у Remotion

## Зміст
1. [Встановлення](#1-встановлення)
2. [Перший запуск](#2-перший-запуск)
3. [Інтерфейс Remotion Studio](#3-інтерфейс-remotion-studio)
4. [Створення анімації вручну](#4-створення-анімації-вручну)
5. [Створення анімації з AI](#5-створення-анімації-з-ai)
6. [Основні концепції](#6-основні-концепції)
7. [Приклади анімацій](#7-приклади-анімацій)
8. [Рендер готового відео](#8-рендер-готового-відео)
9. [Робота з зображеннями та аудіо](#9-робота-з-зображеннями-та-аудіо)
10. [Поширені проблеми](#10-поширені-проблеми)

---

## 1. Встановлення

### Крок 1: Node.js

1. Відкрий https://nodejs.org
2. Натисни зелену кнопку **LTS** (рекомендована версія)
3. Запусти завантажений файл
4. Клікай **Next → Next → Next → Install → Finish**

**Перевірка:** Відкрий термінал і введи:
```bash
node --version
```
Має показати щось типу `v20.x.x`

### Крок 2: Клонування проекту

**Mac:** Відкрий програму **Terminal** (знайди через Spotlight: Cmd+Space → "Terminal")

**Windows:** Відкрий **PowerShell** або **Windows Terminal** з меню Пуск

Введи команди:
```bash
cd ~/Desktop
git clone https://github.com/dpechenchis-design/animations.git
cd animations
npm install
```

Чекай 1-2 хвилини поки встановляться залежності.

---

## 2. Перший запуск

Запусти студію:
```bash
npm run dev
```

Відкриється браузер з адресою **http://localhost:3000**

Якщо не відкрилось автоматично — відкрий вручну.

---

## 3. Інтерфейс Remotion Studio

```
┌─────────────────────────────────────────────────────────────────┐
│                         REMOTION STUDIO                         │
├──────────────┬──────────────────────────────────────────────────┤
│              │                                                  │
│  SIDEBAR     │              PREVIEW                             │
│              │                                                  │
│  ○ HelloWorld│         [Твоя анімація тут]                      │
│  ○ LicenseKey│                                                  │
│  ○ OnlyLogo  │                                                  │
│              │                                                  │
├──────────────┴──────────────────────────────────────────────────┤
│  ◀◀  ▶  ▶▶  │ ████████░░░░░░░░░░░░░░░ │ 00:01.5 / 00:05.0      │
│             TIMELINE                                             │
└─────────────────────────────────────────────────────────────────┘
```

### Елементи інтерфейсу:

| Елемент | Що робить |
|---------|-----------|
| **Sidebar (ліворуч)** | Список всіх анімацій. Клікни на назву щоб переключитись |
| **Preview (центр)** | Попередній перегляд анімації |
| **Timeline (знизу)** | Шкала часу. Тягни повзунок щоб перемотувати |
| **▶ Play** | Запустити/зупинити анімацію |
| **Props panel (праворуч)** | Налаштування параметрів (колір, текст тощо) |

### Гарячі клавіші:

| Клавіша | Дія |
|---------|-----|
| `Space` | Play/Pause |
| `←` `→` | Кадр назад/вперед |
| `J` `L` | Швидка перемотка |
| `0` | На початок |

---

## 4. Створення анімації вручну

### Крок 1: Створи файл компонента

Відкрий папку проекту в будь-якому редакторі (VS Code, Cursor, або навіть Notepad).

Створи новий файл `src/MyAnimation.tsx`:

```tsx
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";

export const MyAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Анімація масштабу з пружинним ефектом
  const scale = spring({
    frame,
    fps,
    config: { damping: 15 },
  });

  // Анімація прозорості
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1a1a2e",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          color: "white",
          fontSize: 100,
          fontFamily: "Arial",
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        Hello World!
      </h1>
    </AbsoluteFill>
  );
};
```

### Крок 2: Зареєструй композицію

Відкрий файл `src/Root.tsx` і додай:

**На початку файлу (imports):**
```tsx
import { MyAnimation } from "./MyAnimation";
```

**Всередині `<>...</>` (поряд з іншими Composition):**
```tsx
<Composition
  id="MyAnimation"
  component={MyAnimation}
  durationInFrames={90}
  fps={30}
  width={1920}
  height={1080}
/>
```

### Крок 3: Переглянь результат

1. Збережи файли (Ctrl+S / Cmd+S)
2. Поверніся в браузер
3. В sidebar з'явиться **MyAnimation**
4. Клікни на неї і натисни ▶

---

## 5. Створення анімації з AI

Це найшвидший спосіб! Використовуй **Claude Code**, **Cursor**, **OpenCode** або інший AI-асистент.

### Крок 1: Відкрий проект в AI

- **Claude Code:** `claude` в терміналі, потім `cd ~/Desktop/animations`
- **Cursor:** File → Open Folder → animations
- **OpenCode:** Вкажи папку animations

### Крок 2: Опиши що хочеш

Приклади промптів:

**Простий текст:**
> Створи анімацію з текстом "Coming Soon" білим кольором на чорному фоні. Текст має з'являтись з fade-in ефектом і трохи збільшуватись.

**Градієнт з картками:**
> Зроби анімацію з фіолетовим градієнтом. По центру біла картка з тінню, всередині текст "Premium Plan" і ціна "$99/month". Картка має влітати знизу.

**Лічильник:**
> Створи анімацію лічильника який рахує від 0 до 10,000. Великі білі цифри на синьому фоні. Під цифрами напис "Happy Customers".

**Логотип:**
> Зроби анімацію появи логотипу. Логотип лежить в public/logo.png. Він має з'являтись з ефектом zoom-in і легким bounce.

### Крок 3: AI створить файли

AI автоматично:
1. Створить новий файл в `src/`
2. Додасть імпорт в `Root.tsx`
3. Зареєструє Composition

### Крок 4: Переглянь і коригуй

Подивись результат в студії. Якщо щось не так — скажи AI:

> Зроби текст більшим і додай підзаголовок

> Зміни колір фону на темно-зелений

> Зроби анімацію повільнішою

---

## 6. Основні концепції

### Кадри та час

- Remotion працює з **кадрами (frames)**, не секундами
- При `fps: 30` → 30 кадрів = 1 секунда
- `durationInFrames: 90` → 3 секунди відео

| Секунди | Кадри (при 30fps) |
|---------|-------------------|
| 0.5 сек | 15 кадрів |
| 1 сек | 30 кадрів |
| 2 сек | 60 кадрів |
| 5 сек | 150 кадрів |

### useCurrentFrame()

Повертає номер поточного кадру (0, 1, 2, 3...). Використовуй для анімацій:

```tsx
const frame = useCurrentFrame();
// frame = 0 на початку, потім 1, 2, 3...
```

### spring() — пружинна анімація

Плавний перехід від 0 до 1 з "пружинним" ефектом:

```tsx
const scale = spring({
  frame,
  fps,
  config: {
    damping: 15,      // менше = більше коливань
    stiffness: 100,   // більше = швидше
  },
});
// scale: 0 → ... → 1.1 → 0.95 → 1.0
```

### interpolate() — лінійна анімація

Перетворення одного діапазону в інший:

```tsx
// Кадри 0-30 → прозорість 0-1
const opacity = interpolate(frame, [0, 30], [0, 1]);

// Кадри 0-60 → рух вліво на 500px
const x = interpolate(frame, [0, 60], [500, 0]);
```

### Sequence — послідовність

Показує контент починаючи з певного кадру:

```tsx
<Sequence from={30}>
  {/* Це з'явиться на кадрі 30 (через 1 сек) */}
  <Title />
</Sequence>

<Sequence from={60}>
  {/* Це з'явиться на кадрі 60 (через 2 сек) */}
  <Subtitle />
</Sequence>
```

### AbsoluteFill — контейнер

Div на весь екран з `position: absolute`:

```tsx
<AbsoluteFill style={{ backgroundColor: "black" }}>
  {/* Контент тут */}
</AbsoluteFill>
```

---

## 7. Приклади анімацій

### Fade-in текст

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const FadeInText: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", justifyContent: "center", alignItems: "center" }}>
      <h1 style={{ color: "white", fontSize: 80, opacity }}>
        Welcome
      </h1>
    </AbsoluteFill>
  );
};
```

### Slide-in картка

```tsx
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";

export const SlideInCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideProgress = spring({ frame, fps, config: { damping: 20 } });
  const translateY = (1 - slideProgress) * 300;

  return (
    <AbsoluteFill style={{ backgroundColor: "#667eea", justifyContent: "center", alignItems: "center" }}>
      <div style={{
        backgroundColor: "white",
        padding: "40px 60px",
        borderRadius: 20,
        transform: `translateY(${translateY}px)`,
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
      }}>
        <h2 style={{ margin: 0, fontSize: 48 }}>Premium Plan</h2>
        <p style={{ fontSize: 32, color: "#666" }}>$99/month</p>
      </div>
    </AbsoluteFill>
  );
};
```

### Лічильник

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Counter: React.FC = () => {
  const frame = useCurrentFrame();
  
  const count = Math.floor(
    interpolate(frame, [0, 60], [0, 10000], {
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e3a5f", justifyContent: "center", alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ color: "white", fontSize: 120, fontWeight: "bold" }}>
          {count.toLocaleString()}
        </div>
        <div style={{ color: "#88c0d0", fontSize: 32, marginTop: 20 }}>
          Happy Customers
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

---

## 8. Рендер готового відео

### Через термінал

```bash
# Базовий рендер
npx remotion render MyAnimation out/my-animation.mp4

# З налаштуваннями якості
npx remotion render MyAnimation out/video.mp4 --codec=h264 --crf=18

# Тільки частина (кадри 0-60)
npx remotion render MyAnimation out/clip.mp4 --frames=0-60
```

### Через студію

1. Натисни кнопку **Render** у верхньому правому куті
2. Вибери формат (MP4, WebM, GIF)
3. Натисни **Render video**
4. Файл збережеться в папку `out/`

### Формати

| Формат | Коли використовувати |
|--------|---------------------|
| MP4 (H.264) | Універсальний, для соцмереж |
| WebM | Для веб-сайтів |
| GIF | Короткі зациклені анімації |
| PNG Sequence | Для подальшої обробки |

---

## 9. Робота з зображеннями та аудіо

### Зображення

1. Кинь файл в папку `public/` (наприклад `public/logo.png`)

2. Використовуй в коді:

```tsx
import { Img, staticFile } from "remotion";

<Img src={staticFile("logo.png")} style={{ width: 200 }} />
```

### Відео

```tsx
import { Video, staticFile } from "remotion";

<Video src={staticFile("background.mp4")} />
```

### Аудіо

```tsx
import { Audio, staticFile } from "remotion";

<Audio src={staticFile("music.mp3")} />
```

### Синхронізація з аудіо

```tsx
import { useCurrentFrame } from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";

// Отримання гучності для візуалізації
const audioData = useAudioData(staticFile("music.mp3"));
const visualization = visualizeAudio({
  fps,
  frame,
  audioData,
  numberOfSamples: 256,
});
```

---

## 10. Поширені проблеми

### "npm run dev" не працює

**Проблема:** Command not found або помилки

**Рішення:**
1. Перевір чи Node.js встановлений: `node --version`
2. Перевір чи ти в правильній папці: `pwd` має показувати `.../animations`
3. Перезапусти `npm install`

### Анімація не з'являється в sidebar

**Проблема:** Створив файл, але не бачу в студії

**Рішення:**
1. Перевір чи додав `import` в `Root.tsx`
2. Перевір чи додав `<Composition>` в `Root.tsx`
3. Збережи всі файли
4. Перезавантаж сторінку (F5)

### Помилка компіляції

**Проблема:** Червоний екран з помилкою

**Рішення:**
1. Прочитай текст помилки — там вказано файл і рядок
2. Перевір синтаксис (дужки, крапки з комою)
3. Попроси AI виправити: "В мене помилка: [текст помилки]"

### Відео довго рендериться

**Проблема:** Рендер займає багато часу

**Рішення:**
1. Зменши роздільність для тесту (1280x720 замість 1920x1080)
2. Скороти тривалість
3. Використай `--concurrency=4` для паралельного рендеру

---

## Додаткові ресурси

- **Документація Remotion:** https://remotion.dev/docs
- **Приклади:** https://remotion.dev/docs/resources
- **Discord спільнота:** https://discord.gg/6VzzNDwUwV
- **GitHub проекту:** https://github.com/dpechenchis-design/animations

---

*Створено для команди. Питання? Пиши в чат!*
