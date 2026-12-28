import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "rally-spin",
    title: "旋风乒乓",
    summary:
      "我把乒乓球台搬进了浏览器。和奶蛙练几板快攻，等它回一个高球，起拍扣杀。也可以约上朋友，让肥嘟嘟和奶蛙来一场 11 分制对决。",
    skills: ["Three.js", "WebRTC", "Canvas"],
    link: "/games/spin.html",
  },
  {
    id: "victor-portfolio",
    title: "Victor 的个人网站",
    summary: "个人作品、技术笔记与日常探索的独立空间。",
    skills: ["Next.js", "React", "Tailwind CSS"],
    description:
      "基于开源网站框架进行个性化重构，建立自己的视觉品牌与内容体系。",
  },
]
