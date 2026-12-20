# pi-chatgpt-limit

[README-it.md](./README-it.md) · [CONTRIBUTING.md](./CONTRIBUTING.md) · [RELEASE.md](./RELEASE.md) · [AGENTS.md](./AGENTS.md)

See your ChatGPT Codex limits in [Pi](https://pi.dev) while you work. `5h 25% / W 42%` means you have used 25% of the five-hour allowance and 42% of the weekly allowance. The extension also estimates how long it would take to get back on pace if you paused usage.

## Quick start

Install this [fork](https://github.com/erathaowl/pi-chatgpt-limit) from your terminal. Review the [source](https://github.com/erathaowl/pi-chatgpt-limit/tree/main/src) first. Pi extensions run with your local permissions.

```sh
pi install git:github.com/erathaowl/pi-chatgpt-limit
```

1. Open Pi or run `/reload` in an existing session.
2. Use `/login` for ChatGPT Codex and select a model from `openai-codex`. Numbered providers such as `openai-codex-2` also work.
3. Look for `W 42%` next to the model on the second line. Run `/chatgpt-limit-usage` to refresh the figures.

To update this installation, run `pi update git:github.com/erathaowl/pi-chatgpt-limit`. To remove it, run `pi remove git:github.com/erathaowl/pi-chatgpt-limit`. Reload the session afterward. For a project-only installation, add `-l` to both `pi install` and `pi remove`.

Example with path and branch on the first line, statistics and quota on the second.

```txt
~/project (main)
↑32k ↓3k 4.2%/272k                    gpt-5.5 • W 42%
```

## Commands

| Command                 | What it does                                                                                                     |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `/chatgpt-limit`        | Open the quota menu. **Show current usage details** refreshes the data and opens a list with a compact pace row. |
| `/chatgpt-limit-usage`  | Print fresh details and return to the prompt. Includes the weekly target and recovery time when over target.     |
| `/chatgpt-limit-footer` | Choose the standard fields and decide which providers use this layout.                                           |

Both detail views include the provider, plan, email if available, usage and remaining percentages, time to each reset, fetch time, quota settings and endpoint. Hide account details before sharing screenshots.

## Usage from the shell

After signing in to `openai-codex` with `/login` in Pi, run the flag on its own:

```bash
pi --chatgpt-limit-usage
```

This prints the `/chatgpt-limit-usage` report and exits without opening the TUI, saving a conversation or calling an LLM. It uses Pi’s saved `openai-codex` credentials and global footer settings. Terminal output uses ANSI colors rather than a custom Pi theme. Pipes and redirected files receive plain text. Success returns `0`; errors go to stderr and return `1`.

Optional shell alias:

```bash
alias pi-usage='pi --chatgpt-limit-usage'
```

## Weekly pace

The target is the fraction of the weekly window that has elapsed. The extension derives the start from the reset timestamp and window length. Subtract the target from actual usage to get the gap in percentage points. Halfway through a week the target is 50%.

| `/chatgpt-limit-usage`                       | Interpretation                                                                                   |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `pace: 20% (30% of reserve to 50%)`          | Dark green. You have used 20%, leaving 30 points of headroom against the target.                 |
| `pace: 60% (10% of debit from 50%: 16h 48m)` | Dark red. You are 10 points over target. At zero further usage the target catches up in 16h 48m. |
| `pace: 0% (on pace)`                         | The absolute gap is below 0.1 points. Here 0% describes the gap.                                 |

The wait uses the unrounded gap multiplied by the window duration and divided by 100. For example, 10% of 168 hours is 16h 48m. The display drops seconds below 24 hours and minutes from 24 hours onward. Zero units disappear (`20m`, `21h`, `1g`). A 31-point gap gives `2g 4h`. The actual reset time stays the same.

The direct command shows up to one decimal place. The menu and footer round the gap to whole points. `reserve` means below target, `deficit` means above. Signed modes use `-` for reserve, `+` for deficit and `=0%` for exact equality. A small gap can round to zero.

## Quota settings

In `/chatgpt-limit` use ↑ and ↓ to preview choices, Enter to save, Esc or Ctrl+C to cancel.

| Menu                          | JSON key         | Choices                                                                                              |
| ----------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------- |
| Configure footer limit        | `quotaWindow`    | `weekly` (default), `fiveHour`, `both`, `hidden` (hide quota only)                                   |
| Configure footer position     | `footerPosition` | `first` by the path, `second` by the model (default), `third` on a separate line. All right-aligned. |
| Configure footer display mode | `displayMode`    | Choose a format below.                                                                               |

**Reset footer settings to defaults** restores these three keys after confirmation. It preserves the standard fields and pace colors.

| `displayMode`      | Example            | Meaning              |
| ------------------ | ------------------ | -------------------- |
| `used`             | `W 42%`            | Used (default)       |
| `compact`          | `W 42% · ~2d`      | Used and reset       |
| `remaining`        | `W 58% left`       | Remaining            |
| `remainingCompact` | `W 58% left · ~2d` | Remaining and reset  |
| `pace`             | `WP 13% (reserve)` | Weekly gap and state |
| `paceCompact`      | `WP -13%`          | Signed gap           |
| `paceResetCompact` | `WP -13% · ~2d`    | Signed gap and reset |

Pace applies only to the weekly window. With `both` you get `5h 25% / WP -13%`. With `fiveHour` you get `5h 25%`. Reset estimates show one unit (`~2d`, `~3h`, `~15m`). Colors always follow usage in each window. Below 80% the footer is dim and the direct command uses white. From 80% the theme uses `warning` and from 90% it uses `error`. The direct pace row has its own colors.

## Standard footer

Open `/chatgpt-limit-footer`. **Footer mode** switches between `default` (built-in field choices) and `custom` (saved flags). **Standard footer fields** opens a checklist. Move with ↑/↓ and press Space to toggle several fields with a live preview. Enter saves the draft. Esc or Ctrl+C discards it. Changing a default field switches to Custom unless you undo all changes before saving. An existing Custom layout stays Custom.

**Other providers → Enabled** sets `standardFooter.showForOtherProviders` to `true`. Other providers use the configured fields immediately, always without ChatGPT quotas. **Disabled** (default) restores Pi’s native footer for them. **Reset to Pi defaults** restores the standard fields, resets the mode and disables this option while keeping the quota settings.

### Field reference

All field flags under `standardFooter` default to `true` except `totalTokens`. Missing fields inherit these defaults. Statistics use assistant messages in the session. Zero token counters are hidden.

| Key                  | Display                                                                          |
| -------------------- | -------------------------------------------------------------------------------- |
| `workingDirectory`   | Project directory with `~` for home                                              |
| `gitBranch`          | Current Git branch when available                                                |
| `sessionName`        | Session name if set                                                              |
| `inputTokens`        | `↑` input tokens                                                                 |
| `outputTokens`       | `↓` output tokens                                                                |
| `totalTokens`        | `T` input plus output, excluding cache                                           |
| `cacheReadTokens`    | `R` cache reads                                                                  |
| `cacheWriteTokens`   | `W` cache writes, e.g. `W3k`. Weekly quota includes a space and `%`.             |
| `cost`               | Session cost in dollars, shown for a nonzero cost or OAuth                       |
| `subscriptionMarker` | `(sub)` for OAuth                                                                |
| `contextUsage`       | Context used and capacity, e.g. `4.2%/272k`. Warning above 70%, error above 90%. |
| `provider`           | Provider name when multiple providers are available and space allows             |
| `model`              | Active model ID                                                                  |
| `thinkingLevel`      | Reasoning level or `thinking off` for reasoning models                           |

## Configuration file

Settings apply across sessions in `~/.pi/agent/chatgpt-limit.json`. Setting `PI_CODING_AGENT_DIR` moves the file to that directory. Pi reads it at session start. After manual edits run `/reload`. Menu saves write a complete normalized file. Invalid options fall back to defaults. If the file is absent or unreadable, the extension uses the last legacy `chatgpt-limit-config` entry on the session branch, then defaults if none exists.

The following example keeps only total tokens and context in the standard fields, with the remaining settings at their defaults. For a smaller edit, change individual keys in your existing file.

```json
{
  "quotaWindow": "weekly",
  "displayMode": "used",
  "footerPosition": "second",
  "usageDetailsPaceStyle": "dimmed",
  "usageDetailsPaceReserveColor": "#65b386",
  "usageDetailsPaceDebitColor": "#f14c4c",
  "standardFooter": {
    "mode": "custom",
    "showForOtherProviders": false,
    "workingDirectory": false,
    "gitBranch": false,
    "sessionName": false,
    "inputTokens": false,
    "outputTokens": false,
    "totalTokens": true,
    "cacheReadTokens": false,
    "cacheWriteTokens": false,
    "cost": false,
    "subscriptionMarker": false,
    "contextUsage": true,
    "provider": false,
    "model": false,
    "thinkingLevel": false
  }
}
```

Edit `usageDetailsPaceStyle` in the file to use `dimmed` or `white` for on-pace and unavailable readings. `usageDetailsPaceReserveColor` and `usageDetailsPaceDebitColor` accept `#RRGGBB` values or dimmed ANSI colors: `black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan` or `white`. RPC output is plain text.

## Refresh and troubleshooting

- Usage refreshes on session start, model selection, agent completion and detail requests. There is no periodic poll. `hidden` and `PI_OFFLINE` still allow usage requests.
- If the quota disappears, check the selected provider and `quotaWindow`. Run `/chatgpt-limit-usage`. If refresh fails, check `/login` and connectivity. A failed refresh clears cached usage. The timeout is 15 seconds.
- `?%` or `unknown` indicates missing data. `not started` means the window begins in the future. `starting` covers its first 0.1%. Check the system clock if these persist.

The [usage client](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/src/usage.js) sends Pi’s bearer token and the account ID when available to `GET https://chatgpt.com/backend-api/wham/usage`. `CHATGPT_BASE_URL` replaces the base URL before `/wham/usage`. Use only a trusted endpoint.

## Project

[Documentation on GitHub](https://github.com/erathaowl/pi-chatgpt-limit#readme) · [Pull requests](https://github.com/erathaowl/pi-chatgpt-limit/pulls) · [Actions](https://github.com/erathaowl/pi-chatgpt-limit/actions) · [Releases](https://github.com/erathaowl/pi-chatgpt-limit/releases) · [MIT](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/LICENSE)

This unofficial fork of [patlux/pi-chatgpt-limit](https://github.com/patlux/pi-chatgpt-limit) uses the package name `@erathaowl/pi-chatgpt-limit`. The original authors retain their copyright.
