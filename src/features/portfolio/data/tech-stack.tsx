import { Code2, FileCode2, Globe, Monitor, Server, Terminal } from "lucide-react"
import type { TechStack } from "../types/tech-stack"

export const TECH_STACK: TechStack[] = [
  { key: "server", title: "服务器运维", href: "https://learn.microsoft.com/windows-server/", icon: <Server />, categories: ["运维"] },
  { key: "desktop", title: "桌面运维", href: "https://learn.microsoft.com/windows/", icon: <Monitor />, categories: ["运维"] },
  { key: "ssh", title: "SSH", href: "https://www.openssh.com/", icon: <Terminal />, categories: ["运维"] },
  { key: "html", title: "HTML", href: "https://developer.mozilla.org/docs/Web/HTML", icon: <Globe />, categories: ["前端"] },
  { key: "css", title: "CSS", href: "https://developer.mozilla.org/docs/Web/CSS", icon: <FileCode2 />, categories: ["前端"] },
  { key: "javascript", title: "JavaScript", href: "https://developer.mozilla.org/docs/Web/JavaScript", icon: <Code2 />, categories: ["前端"] },
]
