import { spawn } from "node:child_process"
import { setTimeout as delay } from "node:timers/promises"

const url = "http://localhost:3000/"
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "dev",
    "--webpack",
    "--hostname",
    "127.0.0.1",
    "--port",
    "3000",
  ],
  { stdio: "inherit" }
)

const stopped = new AbortController()
server.once("exit", (code) => {
  stopped.abort()
  process.exitCode = code ?? 1
})

async function openWhenReady() {
  for (let attempt = 0; attempt < 60 && !stopped.signal.aborted; attempt++) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.any([stopped.signal, AbortSignal.timeout(60000)]),
      })
      const html = await response.text()
      if (!response.ok || !html.includes("Victor")) {
        console.error("Unexpected homepage response:", response.status, url)
        return
      }
      console.log("Victor is ready:", url)
      if (!process.argv.includes("--no-open")) {
        const browser = spawn("cmd.exe", ["/d", "/c", "start", url], {
          windowsHide: true,
          stdio: "ignore",
        })
        browser.on("error", () => console.error("Open in your browser:", url))
        browser.unref()
      }
      return
    } catch (error) {
      if (stopped.signal.aborted) return
      if (error.name === "TimeoutError") break
      await delay(500)
    }
  }
  if (!stopped.signal.aborted)
    console.error("No response yet. Check the server log above.")
}

await openWhenReady()
