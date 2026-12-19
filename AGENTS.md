# Agent notes for pi-chatgpt-limit

[AGENTS-it.md](./AGENTS-it.md) · [README.md](./README.md) · [CONTRIBUTING.md](./CONTRIBUTING.md) · [RELEASE.md](./RELEASE.md)

Work in [erathaowl/pi-chatgpt-limit](https://github.com/erathaowl/pi-chatgpt-limit). Read the contribution guide before editing code, tests, documentation or commit messages. Follow the release guide for versioning, npm, GitHub releases and announcements. Keep changes focused. Commit, tag, push or publish only when explicitly requested in the current conversation.

## Source map

| File                                                  | Responsibility                                                                                   |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `index.js`, `src/extension.js`                        | Pi entry point, session lifecycle, queued usage refreshes and command registration               |
| `src/auth.js`, `src/usage.js`                         | Provider matching, token metadata, usage endpoint and detail rows                                |
| `src/command.js`                                      | `/chatgpt-limit`, `/chatgpt-limit-usage`, `/chatgpt-limit-footer`, previews and recovery display |
| `src/config.js`, `src/constants.js`, `src/records.js` | Defaults, validation, global settings and legacy session fallback                                |
| `src/footer.js`, `src/format.js`                      | Layout, provider switching, thresholds, pace and reset formatting                                |

## Verification

Run relevant checks before reporting completion. Use `npm run format` to apply formatting when needed. For behavior changes extend `test/e2e/chatgpt-weekly-limit.test.js`. Use mock credentials and isolated Pi directories. Keep the two README editions and any affected maintainer guides in sync. Preserve code identifiers and actual UI text in translations.

```sh
npm run format:check
npm run typecheck
npm test
npm pack --dry-run
git diff --check
```

[CI](https://github.com/erathaowl/pi-chatgpt-limit/actions/workflows/ci.yml) checks pushes to `main` and pull requests. The package should contain `package.json`, `index.js`, `src/`, `README.md` and `LICENSE`. Keep screenshots and generated media out of Git. Upload approved assets to [GitHub Releases](https://github.com/erathaowl/pi-chatgpt-limit/releases) and use their hosted URLs.

The [publish workflow](https://github.com/erathaowl/pi-chatgpt-limit/actions/workflows/publish.yml) publishes `@erathaowl/pi-chatgpt-limit` on a published release or manual dispatch. Verify the run, exact npm version and distribution tag after release. Use this fork’s release notes for any authorized announcements.
