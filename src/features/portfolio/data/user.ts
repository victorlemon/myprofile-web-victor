import type { User } from "@/features/portfolio/types/user"

const BIO = "做 IT 服务器运维、桌面运维，也写前端。这里放游戏项目、开发记录和一些平时的发现。"

export const USER: User = {
  firstName: "Victor",
  lastName: "",
  displayName: "Victor",
  username: "victor",
  bio: BIO,
  // Rendered as plain text, not markdown — keep these free of link syntax.
  flipSentences: [
    "做服务器运维、桌面运维，也写前端。",
    "在杭州，做 IT 运维，也做游戏项目。",
    "项目、笔记和收藏都放在这里。",
  ],
  jobTitle: "IT 运维与前端开发",
  // 不想公开的话删掉这一行即可。
  address: "杭州，中国",
  // 邮箱是 base64 编码的，避免被爬虫直接抓走。
  emailB64: "MzIyMjM1NTgzMEBxcS5jb20=",
  // phoneNumberB64 暂未公开 —— 留空即可，对应的 overview 条目会自动跳过。
  jobs: [],
  about: `我是 Victor，目前在杭州从事 IT 服务器运维、桌面运维，也在探索前端开发。

平时喜欢研究电脑、网络和游戏开发，把实际遇到的问题、解决过程和自己的作品记录下来。

这里是我的个人数字空间，分享技术实践、项目进展和学习中的新发现。`,
  avatar: "/images/victor-avatar.svg",
  avatarSketch: "/images/victor-avatar.svg",
  ogImage: `/og/simple?title=Victor&description=${encodeURIComponent(BIO)}`,
  keywords: [
    "victor",
    "杭州",
    "it 运维",
    "服务器运维",
    "桌面运维",
    "前端开发",
    "游戏项目",
    "个人网站",
  ],
  timeZone: "Asia/Shanghai",
}
