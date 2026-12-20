import { writeFileSync } from "node:fs"
import * as sdk from "@earendil-works/pi-coding-agent"
import extension from "./src/extension.js"
import { formatUsageReport, usageDetails } from "./src/command.js"
import { readGlobalFooterConfig } from "./src/config.js"
import { DEFAULT_FOOTER_CONFIG } from "./src/constants.js"
import { fetchUsage } from "./src/usage.js"

const flag = "chatgpt-limit-usage"
const provider = "openai-codex"

// Pi has not initialized its TUI theme during extension loading.
const terminalTheme = {
  fg(color, text) {
    const code = { dim: 2, warning: 33, error: 31 }[color]
    return `\x1b[${code}m${text}\x1b[0m`
  },
}

async function getApiKey() {
  // Pi 0.75 uses AuthStorage; current Pi resolves OAuth via ModelRuntime.
  if (!sdk.ModelRuntime) return sdk.AuthStorage.create().getApiKey(provider)
  const runtime = await sdk.ModelRuntime.create({ refreshOnCreate: false })
  try {
    return (await runtime.getAuth(provider))?.auth.apiKey
  } finally {
    await runtime.settleCredentialWrites()
  }
}

function finish(code) {
  process.exitCode = code
  // Keep Pi's factory pending while Node drains I/O. Forcing exit just after
  // fetch can crash libuv on Windows. Only fall back if another extension
  // keeps the event loop alive.
  return new Promise(() => {
    setTimeout(() => process.exit(code), 1000).unref()
  })
}

function fail(message) {
  writeFileSync(process.stderr.fd, `${message}\n`)
  return finish(1)
}

async function printUsage() {
  try {
    const key = await getApiKey()
    if (!key) return fail("Sign in to openai-codex with /login in Pi.")
    const snapshot = await fetchUsage(key)
    if (!snapshot) return fail("Could not load ChatGPT usage limits.")
    const config = (await readGlobalFooterConfig()) || DEFAULT_FOOTER_CONFIG
    const theme = process.stdout.isTTY ? terminalTheme : undefined
    const details = usageDetails(snapshot, provider, config)
    const report = formatUsageReport(details, theme)
    // Pi redirects stdout.write to stderr during startup. Flush the descriptor before exiting.
    writeFileSync(process.stdout.fd, `${report}${theme ? "\x1b[0m" : ""}\n`)
    return finish(0)
  } catch {
    return fail("Could not load ChatGPT usage limits.")
  }
}

export default function (pi) {
  pi.registerFlag(flag, {
    type: "boolean",
    description: "Print ChatGPT Codex usage and exit",
  })
  // getFlag() is populated after factories run, and session_start is after TUI startup.
  if (process.argv.length === 3 && process.argv[2] === `--${flag}`)
    return printUsage()
  return extension(pi)
}
