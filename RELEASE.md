# Release guide

[RELEASE-it.md](./RELEASE-it.md) · [README.md](./README.md) · [CONTRIBUTING.md](./CONTRIBUTING.md) · [AGENTS.md](./AGENTS.md)

The [package manifest](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/package.json) names `@erathaowl/pi-chatgpt-limit`. The [publish workflow](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/.github/workflows/publish.yml) runs on a published GitHub release or a manual dispatch. A push or tag alone does not publish to npm. Check that Actions is enabled and npm trusts this repository and workflow before publishing.

**Publishing a prerelease also triggers npm publication.** The workflow runs `npm publish --access public --provenance` with Node.js 24 and `id-token: write`. It has no separate prerelease tag. Use a draft until the intended distribution tag and workflow are ready. Manual dispatch also publishes the version at the selected ref.

## Prepare and check

Start from the reviewed revision on `main`. Inspect [existing tags](https://github.com/erathaowl/pi-chatgpt-limit/tags), check the package version and choose the intended SemVer increment. Run the following version command only if the release version has yet to be set. Replace `patch` with `minor` or `major` when appropriate.

```sh
git status --short
npm pkg get name version
npm version patch --no-git-tag-version
```

Review both manifests and update both language editions of the affected guides. Follow the [development setup](./CONTRIBUTING.md) before running the checks.

```sh
npm run format:check
npm run typecheck
npm test
npm pack --dry-run
git diff --check
```

Inspect the tarball list for `package.json`, `index.js`, `src/`, `README.md` and `LICENSE`. The Italian guide and maintainer documents are available on GitHub through the README links. Check for accidental files and credentials.

## Commit and tag

With explicit maintainer approval, stage only reviewed changes. If the version is already committed, skip the commit block. Verify the target commit and remote before tagging.

```sh
git add package.json package-lock.json
git diff --cached --check
git diff --cached
version=$(node -p "require('./package.json').version")
git commit -m "Release v$version"
```

```sh
version=$(node -p "require('./package.json').version")
git remote get-url origin
git log -1 --oneline
git push origin main
git tag -a "v$version" -m "Release v$version"
git push origin "v$version"
```

## Publish and verify

Check [CI](https://github.com/erathaowl/pi-chatgpt-limit/actions/workflows/ci.yml) for the tagged commit. Create a [release](https://github.com/erathaowl/pi-chatgpt-limit/releases/new) from that tag. Describe the changes, any migration steps and installation instructions. Attach optional screenshots to the release. Publish once authorized, then check [Publish package](https://github.com/erathaowl/pi-chatgpt-limit/actions/workflows/publish.yml).

```sh
gh run list --repo erathaowl/pi-chatgpt-limit --workflow publish.yml --limit 5
npm view "@erathaowl/pi-chatgpt-limit@$version" version
npm view @erathaowl/pi-chatgpt-limit dist-tags --json
```

Match the run to the release commit and confirm it succeeded. Verify the exact version and intended dist-tag before announcing it. If publication fails, inspect the logs and registry before retrying.

## Announcements

Use the published URL from [Releases](https://github.com/erathaowl/pi-chatgpt-limit/releases). Include the version, user-visible changes and the relevant command. For a verified npm release, install with `pi install npm:@erathaowl/pi-chatgpt-limit` or update with `pi update npm:@erathaowl/pi-chatgpt-limit`. For Git installations use `pi update git:github.com/erathaowl/pi-chatgpt-limit`. Run `/reload` afterward. Check asset links in both guides and on npm. Share announcements externally only on explicitly approved channels for this fork.
