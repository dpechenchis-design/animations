# Animation Studio

Проект для створення анімованих відео за допомогою [Remotion](https://remotion.dev) + AI.

**[GUIDE.md](GUIDE.md)** — детальна інструкція українською (що куди натискати, приклади коду, troubleshooting)

## Швидкий старт

### 1. Встановлення Node.js

Завантаж Node.js з [nodejs.org](https://nodejs.org) (версія LTS). Просто клікай "Next" через весь інсталятор.

### 2. Клонування проекту

```bash
git clone https://github.com/dpechenchis-design/animations.git
cd animations
```

### 3. Встановлення залежностей

```bash
npm install
```

### 4. Запуск студії

```bash
npm run dev
```

Відкриється Remotion Studio на http://localhost:3000

## Як створювати анімації

### Структура проекту

```
src/
├── Root.tsx          # Реєстрація всіх композицій
├── LicenseKey.tsx    # Приклад анімації ліцензійного ключа
├── HelloWorld.tsx    # Базовий приклад
└── HelloWorld/       # Компоненти (Logo, Title, Subtitle)
```

### Створення нової анімації

1. Створи новий файл в `src/`, наприклад `MyAnimation.tsx`:

```tsx
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";

export const MyAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 15 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", justifyContent: "center", alignItems: "center" }}>
      <h1 style={{ color: "white", fontSize: 80, transform: `scale(${scale})` }}>
        Hello!
      </h1>
    </AbsoluteFill>
  );
};
```

2. Зареєструй в `src/Root.tsx`:

```tsx
import { MyAnimation } from "./MyAnimation";

// Додай в RemotionRoot:
<Composition
  id="MyAnimation"
  component={MyAnimation}
  durationInFrames={90}  // 3 секунди при 30fps
  fps={30}
  width={1920}
  height={1080}
/>
```

3. Обнови сторінку студії — твоя анімація з'явиться в бічній панелі.

## Корисні функції Remotion

| Функція | Опис |
|---------|------|
| `useCurrentFrame()` | Поточний кадр (0, 1, 2...) |
| `useVideoConfig()` | fps, width, height, durationInFrames |
| `spring({ frame, fps })` | Плавна анімація 0→1 |
| `interpolate(frame, [0, 30], [0, 100])` | Перетворення значень |
| `<Sequence from={30}>` | Показати контент з 30 кадру |
| `<AbsoluteFill>` | Контейнер на весь екран |

## Рендер відео

```bash
# Рендер конкретної композиції
npx remotion render LicenseKey out/license-key.mp4

# Рендер з параметрами
npx remotion render LicenseKey out/video.mp4 --codec=h264
```

## Робота з AI (Claude Code / OpenCode)

Відкрий проект в AI-асистенті та опиши що хочеш:

> "Створи анімацію з білим текстом на чорному фоні, текст 'Coming Soon' з'являється з fade-in ефектом"

AI створить компонент та зареєструє його автоматично.

## Ресурси

- [Remotion Docs](https://www.remotion.dev/docs)
- [Приклади анімацій](https://www.remotion.dev/docs/resources)
- [Discord спільнота](https://discord.gg/6VzzNDwUwV)

## Додавання зображень/логотипів

Кинь файли в папку `public/`, потім використовуй:

```tsx
import { Img, staticFile } from "remotion";

<Img src={staticFile("logo.png")} />
```
