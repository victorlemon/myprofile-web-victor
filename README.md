# Victor 的个人网站

个人网站，记录 IT 运维（服务器与桌面）、前端开发、游戏项目和一些笔记。首页展示个人介绍、项目、文章、技术栈与贡献热力图，另有博客、Now、书签、作品等页面。

## 技术栈

- **Next.js 16**（App Router）
- **React 19** + **TypeScript**（strict）
- **Tailwind CSS v4** + **shadcn/ui**
- **MDX** —— 文章与文档
- **Motion** —— 动效；**Vitest** —— 测试
- **pnpm** —— 包管理

## 本地运行

```bash
pnpm install
cp .env.example .env.local   # 按需填写，见下
pnpm dev
```

打开 <http://localhost:3000>，`.env.local` 里的 `NEXT_PUBLIC_APP_URL` 与它保持一致，生成的绝对链接（JSON-LD、sitemap、OG 图）才会对得上。Windows 上也可以直接运行 `start-victor.cmd`。

常用命令：

```bash
pnpm build          # 生产构建
pnpm start          # 起生产服务
pnpm test:run       # 跑一次测试
pnpm check-types    # 类型检查
pnpm lint           # ESLint
pnpm format:write   # Prettier
```

推代码前 CI 会跑 `lint` / `format:check` / `test:run` / `build` / `check-types`，本地先过一遍。`pnpm build` 要排在 `pnpm check-types` 前面，原因见 [DEVELOPMENT.md](DEVELOPMENT.md)。

## 页面

| 地址            | 内容                                                       |
| --------------- | ---------------------------------------------------------- |
| `/`             | 个人介绍、项目、文章、技术栈、贡献热力图                     |
| `/blog`         | 文章列表（含搜索）                                          |
| `/blog/<slug>`  | 文章正文                                                    |
| `/now`          | 最近在关注和做的事情                                        |
| `/bookmarks`    | 收藏，按分类筛选                                            |
| `/craft`        | 作品展示（列表为空时不显示内容）                            |
| `/timeline`     | 时间线                                                      |
| `/sponsors`     | 赞助                                                        |

AI 与爬虫可读的纯文本入口：`/llms.txt`、`/index.md`，以及每篇文章和每个栏目的 `.md` 版本（如 `/blog/writing-victor.md`）。发 `Accept: text/markdown` 请求网页地址也会返回 markdown。

## 内容维护

内容和页面组件分开，改内容不用动组件。

| 内容                                     | 位置                                                                           |
| ---------------------------------------- | ------------------------------------------------------------------------------ |
| 个人信息（名字、简介、头像、位置、时区） | `src/features/portfolio/data/user.ts`                                          |
| 社交账号                                 | `src/features/portfolio/data/social-links.ts`                                  |
| 站点配置（域名、导航、许可）             | `src/config/site.ts`                                                           |
| 项目                                     | `src/features/portfolio/data/projects.tsx`                                     |
| 经历 / 教育 / 技能栈                     | `src/features/portfolio/data/{experiences,education,tech-stack}.tsx`           |
| 奖项、认证、知识产权                     | `src/features/portfolio/data/{awards,certifications,intellectual-property}.ts` |
| 时间线                                   | `src/features/portfolio/data/timeline.ts`                                      |
| 评价                                     | `src/features/portfolio/data/testimonials.tsx`                                 |
| 赞助商                                   | `src/features/sponsor/data.tsx`                                                |
| 收藏                                     | `src/features/bookmark/data.tsx`                                               |
| 作品                                     | `src/features/craft/data.ts`                                                   |
| 文章                                     | `src/features/doc/content/blog/*.mdx`                                          |
| 头像与图标                               | `public/images/`、`public/*`                                                   |
| 小游戏                                   | `public/games/spin.html`（封面与截图在 `public/games/spin/`）                  |

几个约定：

- **列表为空时整个区块不渲染。** 不想展示某个栏目，把对应数组清空即可，不会留下只有标题的空壳。
- **日期、链接这类字段是选填的。** 项目没有公开链接、或不知道开始时间时，整个 `period` / `link` 字段省略即可，卡片会自动不显示那一项 —— 不要为了填满而编造。
- **文章**用 MDX，frontmatter 需要 `title`、`description`、`createdAt`、`updatedAt`（`YYYY-MM-DD`）。分类由目录名决定，放在 `content/blog/` 下就是文章。
- **上游作者的内容**备份在 `archive/original-content/`，只作参考，不参与构建、也不对外提供路由；发布仓库前如果不想带上它们，可以把整个 `archive/` 排除掉。

## 环境变量

全部可选，不配也能跑；只有需要对应功能时才填。详见 `.env.example`。

| 变量                                       | 作用                                                                                                      |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`                      | 站点绝对地址，影响 JSON-LD、sitemap、OG 图                                                                |
| `NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL` | 首页贡献热力图的接口，默认用公开的 [jogruber API](https://github.com/grubersjoe/github-contributions-api) |
| `GITHUB_API_TOKEN`                         | 头部仓库 star 数。不填走匿名请求（有限流），也能用                                                        |
| `OPENPANEL_*`                              | OpenPanel 分析                                                                                            |
| `NEXT_PUBLIC_GTM_ID`                       | Google Tag Manager                                                                                        |
| `DISCORD_FEEDBACK_WEBHOOK_URL`             | 文档页「这篇有用吗」的回调；不填则打到本地控制台                                                          |
| `NEXT_PUBLIC_CARBON_ADS_*`                 | Carbon 广告；两个都留空则完全不渲染广告位                                                                 |

## 来源与许可

本项目基于 [AnxForever/anx-portfolio](https://github.com/AnxForever/anx-portfolio) 改造，上游又来自 [ncdai/chanhdai.com](https://github.com/ncdai/chanhdai.com)，均使用 MIT 许可。原作者的版权声明保留在 [LICENSE](LICENSE) 中（MIT 的要求），品牌相关的限制见 [TRADEMARK.md](TRADEMARK.md)；站点已换上 Victor 自己的品牌、头像与内容。

界面基础控件来自 [shadcn/ui](https://ui.shadcn.com/docs)，部分组件取自 [Cult UI](https://cult-ui.com/) 和 [Kibo UI](https://www.kibo-ui.com/)；图标用 [Lucide](https://lucide.dev/)；动效用 [Motion](https://motion.dev/)。
