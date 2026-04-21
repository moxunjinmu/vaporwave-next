# VAPORWAVE DESIGN SYSTEM — 可复用设计资产

复刻自 [MEMORY.DREAM](https://memory.dream) 个人作品集项目

---

## 快速开始

```bash
# 复制 assets 目录到你的项目
cp -r assets/your-project/

# 在 CSS 中 import
@import './assets/tokens.css';
@import './assets/animations.css';
@import './assets/utilities.css';
```

---

## 目录结构

```
assets/
├── tokens.css      # 设计变量 (颜色、间距、阴影等)
├── animations.css  # 动画工具类
├── utilities.css   # 工具类
├── hooks.ts        # React Hooks (需安装 framer-motion)
└── README.md       # 本文档
```

---

## 1. Design Tokens (`tokens.css`)

### 颜色

| Token | 值 | 用途 |
|--------|-----|------|
| `--vw-bg-deep` | `#0d0221` | 深色背景 |
| `--vw-bg-mid` | `#1a0533` | 中间层背景 |
| `--vw-pink` | `#ff6b9d` | 霓虹粉 |
| `--vw-cyan` | `#00f5d4` | 霓虹青 |
| `--vw-purple` | `#c77dff` | 霓虹紫 |
| `--vw-yellow` | `#ffe66d` | 日落黄 |
| `--vw-white` | `#faf0e6` | 暖白 |

### 渐变

| Token | 值 |
|--------|-----|
| `--vw-gradient-pink-cyan` | `linear-gradient(135deg, var(--vw-pink), var(--vw-cyan))` |
| `--vw-gradient-white-pink` | `linear-gradient(135deg, var(--vw-white) 0%, var(--vw-pink) 50%, var(--vw-cyan) 100%)` |
| `--vw-gradient-sunset` | `linear-gradient(180deg, var(--vw-yellow) 0%, var(--vw-pink) 100%)` |

### 间距

`--vw-s1` (4px) 到 `--vw-s8` (96px)

### 圆角

| Token | 值 |
|--------|-----|
| `--vw-radius` | `16px` |
| `--vw-radius-lg` | `24px` |
| `--vw-radius-pill` | `100px` |

### 阴影

| Token | 效果 |
|--------|------|
| `--vw-shadow-glow` | 粉色光晕 |
| `--vw-shadow-cyan` | 青色光晕 |
| `--vw-shadow` | 紫色弥散 |

### 动效

| Token | 值 |
|--------|-----|
| `--vw-ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--vw-duration-fast` | `150ms` |
| `--vw-duration-normal` | `250ms` |
| `--vw-duration-slow` | `400ms` |
| `--vw-duration-slower` | `600ms` |

---

## 2. 动画工具类 (`animations.css`)

### 呼吸浮动 (Card Float)

```html
<div class="vw-float vw-float-delay-1">卡片内容</div>
```

### 标题 Glitch

```html
<h1 class="vw-glitch">DREAM WALKER</h1>
```

### 渐变位移

```html
<h2 class="vw-gradient-shift">LET'S CREATE</h2>
```

### 脉冲发光

```html
<div class="vw-pulse">太阳</div>
```

### 渐入上浮

```jsx
const { ref, isVisible } = useScrollAnimation();

<div ref={ref} className={isVisible ? 'vw-fade-in is-visible' : 'vw-fade-in'}>
  内容
</div>
```

### Hover 效果

```html
<div class="vw-hover-lift vw-gradient-border">悬停查看</div>
```

### 玻璃态

```html
<div class="vw-glass">玻璃卡片</div>
```

### 无障碍支持

自动响应 `prefers-reduced-motion`，减少或禁用动画。

---

## 3. React Hooks (`hooks.ts`)

```tsx
import { useScrollAnimation } from './assets/hooks';

function MyComponent() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div ref={ref} className={`vw-fade-in ${isVisible ? 'is-visible' : ''}`}>
      滚动进入
    </div>
  );
}
```

### 可用 Hooks

| Hook | 用途 |
|------|------|
| `useScrollAnimation` | 滚动进入视口时触发动画 |
| `useTypewriter` | 打字机效果 |
| `useMousePosition` | 鼠标位置追踪 |
| `useParallax` | 视差效果 |
| `useCountUp` | 数字递增动画 |

---

## 4. 工具类 (`utilities.css`)

### 常用类

| 类名 | 效果 |
|------|------|
| `.vw-container` | 最大宽度 1400px，居中 |
| `.vw-section` | 上下 96px，内边距 |
| `.vw-text-gradient` | 渐变文字 |
| `.vw-glass` | 玻璃拟态背景 |
| `.vw-float` | 呼吸浮动动画 |
| `.vw-blur` | 模糊背景 |

---

## 使用示例

### 完整卡片组件

```tsx
import { useScrollAnimation } from '@/assets/hooks';
import './Card.css';

export function Card({ title, description, icon }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <article
      ref={ref}
      className={`card vw-fade-in ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
```

```css
/* Card.css */
.card {
  background: var(--vw-glass);
  border: 1px solid var(--vw-glass-border);
  border-radius: var(--vw-radius-lg);
  padding: var(--vw-s6);
  backdrop-filter: blur(10px);
}

.card-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--vw-radius);
  background: var(--vw-gradient-pink-cyan);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--vw-s4);
  will-change: transform;
  transition: transform 300ms var(--vw-ease-out-expo);
}

.card:hover .card-icon {
  transform: scale(1.1) rotate(-5deg);
}
```

---

## 设计原则

1. **GPU 优化** — 动画只改变 `transform` 和 `opacity`
2. **减少重排** — 避免触发布局变化的属性
3. **语义化** — 使用 CSS 变量而非硬编码值
4. **无障碍** — 支持 `prefers-reduced-motion`
5. **可组合** — 工具类可自由组合使用
