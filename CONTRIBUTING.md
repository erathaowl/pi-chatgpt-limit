# Contributing to pi-chatgpt-limit

[CONTRIBUTING-it.md](./CONTRIBUTING-it.md) · [README.md](./README.md) · [RELEASE.md](./RELEASE.md) · [AGENTS.md](./AGENTS.md)

Submit [pull requests](https://github.com/erathaowl/pi-chatgpt-limit/pulls) for changes against `main`. Include the Pi and Node versions, provider, terminal, reproduction steps and expected result. Redact email addresses, account IDs, tokens and local paths.

## Development setup

The [CI workflow](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/.github/workflows/ci.yml) runs on pushes to `main` and pull requests. To match it on Ubuntu use Node.js 24 and the following tools. If your system already provides `fd`, skip the symlink.

```sh
git clone https://github.com/erathaowl/pi-chatgpt-limit.git
cd pi-chatgpt-limit
sudo apt-get update
sudo apt-get install -y expect fd-find ripgrep
command -v fd >/dev/null || sudo ln -s /usr/bin/fdfind /usr/local/bin/fd
npm install -g @earendil-works/pi-coding-agent@0.75.5
npm ci
```

## Checks before review

```sh
npm run format:check
npm run typecheck
npm test
npm pack --dry-run
git diff --check
```

`npm run format` rewrites files with Prettier. Review the diff afterward. `npm run typecheck` runs TypeScript over JavaScript and the Pi declarations. `npm test` includes real Pi terminal sessions driven by Expect with a local usage server and synthetic credentials. To run just the pace case from the repository root, use the following command.

```sh
node --test --test-name-pattern="usage pace" test/e2e/*.test.js
```

## Manual check

Use a disposable agent and session directory. The following shell block isolates configuration changes. Log in inside the test session for live quota checks. This may contact ChatGPT. Use the automated tests for offline fixtures.

```sh
(
  sandbox=$(mktemp -d) || exit 1
  trap 'rm -rf "$sandbox"' EXIT
  export PI_CODING_AGENT_DIR="$sandbox/agent"
  export PI_CODING_AGENT_SESSION_DIR="$sandbox/sessions"
  pi --no-extensions --no-skills --no-prompt-templates --no-themes \
    --no-context-files --extension ./index.js \
    --provider openai-codex --model gpt-5.5
)
```

Check both detail views. Preview and cancel a change, save another, reload, then switch providers. Check narrow terminals, missing windows and threshold values. For pace changes, cover both signs, parity, the 24-hour boundary and zero units.

## Pull requests and commits

Keep each change focused. Extend [the tests](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/test/e2e/chatgpt-weekly-limit.test.js) for changed behavior. Update the English and Italian guides together, including examples, screenshots and links where relevant. Check [the release guide](./RELEASE.md) for package contents and update it when packaging or publishing changes. Keep secrets, auth files, `.env` files and generated media out of Git.

Use `<type>(<scope>): <subject>`. Write a short English imperative starting with a lowercase letter and omit the final period. Common types include `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` and `revert`. Release commits may use `Release vX.Y.Z`.

```txt
feat(footer): add pace display mode
fix(config): persist selected display mode
test(e2e): cover hidden footer setting
docs(release): document npm verification
```
