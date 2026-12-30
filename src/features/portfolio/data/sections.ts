import type { PortfolioSection } from "../types/sections"
import { EDUCATION } from "./education"
import { EXPERIENCES } from "./experiences"
import { PROJECTS } from "./projects"
import { RECOGNITION } from "./recognition"
import { TECH_STACK } from "./tech-stack"

export function getPortfolioSections(): PortfolioSection[] {
  // Mirror the sections' empty-list guards before serializing search targets.
  const sections: (PortfolioSection & { visible: boolean })[] = [
    { id: "hello", title: "关于", visible: true },
    { id: "projects", title: "项目", visible: PROJECTS.length > 0 },
    { id: "stack", title: "技术栈", visible: TECH_STACK.length > 0 },
    { id: "experience", title: "经历", visible: EXPERIENCES.length > 0 },
    { id: "education", title: "教育", visible: EDUCATION.length > 0 },
    {
      id: "recognition",
      title: "荣誉",
      visible: RECOGNITION.length > 0,
    },
  ]

  return sections
    .filter((section) => section.visible)
    .map(({ id, title }) => ({
      id,
      title,
    }))
}
