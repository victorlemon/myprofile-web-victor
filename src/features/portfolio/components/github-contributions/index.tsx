import { getGitHubContributions } from "@/features/portfolio/data/github-contributions"

import { Panel } from "../panel"
import { GitHubContributionGraph } from "./graph"

export async function GitHubContributions() {
  const { source, contributions } = await getGitHubContributions()
  return (
    <Panel className="screen-line-top-border">
      <h2 className="sr-only">
        {source === "github" ? "GitHub 贡献" : "博客更新"}
      </h2>
      <GitHubContributionGraph data={contributions} source={source} />
    </Panel>
  )
}
