import { mkdir, readFile, rename, writeFile } from "node:fs/promises"
import { homedir } from "node:os"
import { dirname, join } from "node:path"

import {
  CONFIG_ENTRY_TYPE,
  CONFIG_FILE_NAME,
  DEFAULT_FOOTER_CONFIG,
  DEFAULT_STANDARD_FOOTER_CONFIG,
  DISPLAY_MODE_OPTIONS,
  FOOTER_POSITION_OPTIONS,
  QUOTA_WINDOW_OPTIONS,
  STANDARD_FOOTER_FIELD_OPTIONS,
  STANDARD_FOOTER_MODE_OPTIONS,
} from "./constants.js"
import { asRecord } from "./records.js"

export function normalizeStandardFooterConfig(value) {
  const record = asRecord(value)
  const rawMode = record?.mode
  const mode = STANDARD_FOOTER_MODE_OPTIONS.some(
    (option) => option.value === rawMode,
  )
    ? rawMode
    : DEFAULT_STANDARD_FOOTER_CONFIG.mode

  const showForOtherProviders =
    typeof record?.showForOtherProviders === "boolean"
      ? record.showForOtherProviders
      : DEFAULT_STANDARD_FOOTER_CONFIG.showForOtherProviders

  const config = {
    ...DEFAULT_STANDARD_FOOTER_CONFIG,
    mode,
    showForOtherProviders,
  }
  for (const { value: field } of STANDARD_FOOTER_FIELD_OPTIONS) {
    if (typeof record?.[field] === "boolean") config[field] = record[field]
  }
  return config
}

export const PACE_COLORS = {
  black: 30,
  red: 31,
  green: 32,
  yellow: 33,
  blue: 34,
  magenta: 35,
  cyan: 36,
  white: 37,
}

function paceColor(value, fallback) {
  return typeof value === "string" &&
    (Object.hasOwn(PACE_COLORS, value) || /^#[0-9a-f]{6}$/i.test(value))
    ? value
    : fallback
}

export function normalizeFooterConfig(value) {
  const record = asRecord(value)
  const rawQuotaWindow = record?.quotaWindow
  const quotaWindow =
    typeof rawQuotaWindow === "string" &&
    QUOTA_WINDOW_OPTIONS.some((option) => option.value === rawQuotaWindow)
      ? rawQuotaWindow
      : DEFAULT_FOOTER_CONFIG.quotaWindow

  const rawDisplayMode = record?.displayMode
  const displayMode =
    typeof rawDisplayMode === "string" &&
    DISPLAY_MODE_OPTIONS.some((option) => option.value === rawDisplayMode)
      ? rawDisplayMode
      : DEFAULT_FOOTER_CONFIG.displayMode

  const rawFooterPosition = record?.footerPosition
  const footerPosition =
    typeof rawFooterPosition === "string" &&
    FOOTER_POSITION_OPTIONS.some((option) => option.value === rawFooterPosition)
      ? rawFooterPosition
      : DEFAULT_FOOTER_CONFIG.footerPosition

  const usageDetailsPaceStyle =
    record?.usageDetailsPaceStyle === "white" ? "white" : "dimmed"

  const standardFooter = normalizeStandardFooterConfig(record?.standardFooter)

  return {
    quotaWindow,
    displayMode,
    footerPosition,
    usageDetailsPaceStyle,
    usageDetailsPaceReserveColor: paceColor(
      record?.usageDetailsPaceReserveColor,
      DEFAULT_FOOTER_CONFIG.usageDetailsPaceReserveColor,
    ),
    usageDetailsPaceDebitColor: paceColor(
      record?.usageDetailsPaceDebitColor,
      DEFAULT_FOOTER_CONFIG.usageDetailsPaceDebitColor,
    ),
    standardFooter,
  }
}

function getConfigPath() {
  const agentDir =
    process.env.PI_CODING_AGENT_DIR || join(homedir(), ".pi", "agent")
  return join(agentDir, CONFIG_FILE_NAME)
}

export async function readGlobalFooterConfig() {
  try {
    return normalizeFooterConfig(
      JSON.parse(await readFile(getConfigPath(), "utf8")),
    )
  } catch {
    return undefined
  }
}

async function writeGlobalFooterConfig(config) {
  const configPath = getConfigPath()
  const tempPath = `${configPath}.${process.pid}.tmp`
  await mkdir(dirname(configPath), { recursive: true })
  await writeFile(tempPath, `${JSON.stringify(config, null, 2)}\n`)
  await rename(tempPath, configPath)
}

export async function restoreFooterConfig(ctx, state) {
  state.footerConfig =
    (await readGlobalFooterConfig()) || restoreLegacySessionFooterConfig(ctx)
}

function restoreLegacySessionFooterConfig(ctx) {
  let config = normalizeFooterConfig(DEFAULT_FOOTER_CONFIG)
  for (const entry of ctx.sessionManager.getBranch()) {
    if (entry.type === "custom" && entry.customType === CONFIG_ENTRY_TYPE) {
      config = normalizeFooterConfig(entry.data)
    }
  }
  return config
}

export function describeFooterConfig(footerConfig) {
  const quotaWindow = QUOTA_WINDOW_OPTIONS.find(
    (option) => option.value === footerConfig.quotaWindow,
  )
  const displayMode = DISPLAY_MODE_OPTIONS.find(
    (option) => option.value === footerConfig.displayMode,
  )
  const footerPosition = FOOTER_POSITION_OPTIONS.find(
    (option) => option.value === footerConfig.footerPosition,
  )
  return `${quotaWindow?.label || "Weekly usage"}; ${displayMode?.label || "Used percent"}; ${footerPosition?.label || "Second line, right aligned"}`
}

export async function saveFooterConfig(state, nextConfig) {
  state.footerConfig = normalizeFooterConfig(nextConfig)
  state.requestRender()
  await writeGlobalFooterConfig(state.footerConfig)
}
