import { BookmarkCategory, type Bookmark } from "./types"

export const BOOKMARKS: Bookmark[] = [
  {
    title: "OpenSSH",
    url: "https://www.openssh.com/",
    category: BookmarkCategory.SOFTWARE,
    why: "远程维护服务器时，查 SSH 客户端、配置和手册。",
  },
  {
    title: "Windows Server 文档",
    url: "https://learn.microsoft.com/windows-server/",
    category: BookmarkCategory.REFERENCE,
    why: "查找服务器部署、系统管理与故障排查的官方说明。",
  },
  {
    title: "MDN JavaScript",
    url: "https://developer.mozilla.org/docs/Web/JavaScript",
    category: BookmarkCategory.REFERENCE,
    why: "写网页交互和小游戏时，查语法、内置对象和示例。",
  },
  {
    title: "shadcn/ui",
    url: "https://ui.shadcn.com/",
    category: BookmarkCategory.UI_LIBRARY,
    why: "本站用到的组件库，方便对照组件源码和交互示例。",
  },
]
