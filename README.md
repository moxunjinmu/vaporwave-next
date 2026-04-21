# MEMORY.DREAM — Personal Portal

复古未来主义风格的个人作品集网站，基于 **Next.js 16** + **React 19** + **TypeScript** 构建。

## Tech Stack

- **Next.js** 16.2 (App Router) — React 全栈框架
- **React** 19.2 — UI 框架
- **TypeScript** 5.9 — 类型安全
- **Framer Motion** 11.x — 动画引擎
- **CSS Variables** — 主题系统

## SEO & GEO 优化

- **Meta Tags** — 完整的 title、description、keywords、robots
- **Open Graph** — Facebook/LinkedIn 分享预览
- **Twitter Cards** — X 平台分享卡片
- **JSON-LD** — Schema.org 结构化数据（Person 类型）
- **Sitemap** — 自动生成 sitemap.xml
- **Robots.txt** — 搜索引擎爬虫配置
- **Canonical URL** — 规范化链接防止重复内容
- **Semantic HTML** — 语义化标签提升可访问性
- **prefers-reduced-motion** — 无障碍动画支持

## Project Structure

```
vaporwave-next/
├── app/
│   ├── layout.tsx      # 布局 + SEO metadata + JSON-LD
│   ├── page.tsx        # 首页
│   ├── globals.css     # 全局样式 + CSS Variables
│   ├── sitemap.ts      # 站点地图
│   └── robots.ts       # 爬虫规则
├── components/         # React 组件
│   ├── Background.tsx  # 渐变背景 + 透视网格
│   ├── Header.tsx      # 固定导航栏
│   ├── Hero.tsx        # 首屏视觉区域
│   ├── CardGrid.tsx    # 作品卡片网格
│   ├── About.tsx       # 关于区域
│   ├── Contact.tsx     # 联系方式
│   └── Footer.tsx     # 页脚
├── lib/
│   ├── types.ts       # TypeScript 类型定义
│   ├── data.ts        # 页面内容数据
│   └── hooks.ts       # useScrollAnimation Hook
├── public/             # 静态资源
├── package.json
└── next.config.ts
```

## Features

- **Vaporwave 美学** — 霓虹渐变、玻璃拟态、透视网格
- **流畅动画** — 基于 Framer Motion 的交互动效
- **性能优化**
  - CSS `will-change` 提示浏览器优化
  - 滚动触发动画（IntersectionObserver）
  - 仅改变 `transform` 和 `opacity` 的动画（不触发重排）
  - Google Fonts 自动优化和缓存
- **响应式设计** — 适配桌面端和移动端
- **无障碍支持** — `prefers-reduced-motion` 媒体查询

## Getting Started

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build

# 预览构建结果
npm run start
```

## SEO 验证

部署后可使用以下工具验证：

- [Google Search Console](https://search.google.com/search-console) — 索引状态
- [Schema Markup Validator](https://validator.schema.org/) — JSON-LD 验证
- [Open Graph Debugger](https://developers.facebook.com/tools/debug/) — OG 标签验证
- [Twitter Card Validator](https://cards-dev.twitter.com/validator) — Twitter 卡片验证
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) — SEO 综合评分

## Performance Considerations

| 优化项 | 实现方式 |
|--------|----------|
| SEO | metadata API、JSON-LD、sitemap、robots |
| 动画性能 | 仅使用 `transform` + `opacity`，避免触发重排重绘 |
| 滚动动画 | IntersectionObserver 替代滚动事件监听 |
| 字体优化 | next/font 自动优化字体加载和缓存 |
| GPU 加速 | `will-change` 提示元素声明式提升到 GPU 层 |
| SSR | Next.js App Router 提供服务端渲染 |

## Reusable Assets

设计资产已沉淀到 `assets/` 目录，可独立复用于其他项目：

- **`assets/tokens.css`** — 设计变量（颜色、间距、阴影、动效）
- **`assets/animations.css`** — 动画工具类（浮动、glitch、渐变位移等）
- **`assets/utilities.css`** — 常用工具类（布局、文本、间距等）
- **`assets/hooks.ts`** — React Hooks（滚动动画、打字机、视差等）

详见 [assets/README.md](assets/README.md)

## Customization

编辑 `lib/data.ts` 来自定义：

- 导航链接
- 作品卡片内容
- 统计数据
- 联系按钮

编辑 `app/globals.css` 中的 CSS Variables 来调整：

- 配色方案（`--pink`, `--cyan`, `--purple` 等）
- 间距系统（`--s1` 到 `--s8`）
- 圆角和阴影变量
