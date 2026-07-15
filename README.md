# dormouse app

Desktop client built with Tauri 2, React, TypeScript and SCSS.

## Development

```sh
bun install --frozen-lockfile
bun run tauri dev
```

Run the same frontend and Rust checks used by CI:

```sh
bun run check
```

The interface supports English and Russian. It initially follows the system language and persists a manual choice in local storage.

Commit messages follow Conventional Commits (`type(scope): subject`). Running `bun install` configures the local commit hook automatically; CI checks pushed commits as well.

## Release

1. Open **Actions → Release → Run workflow** in GitHub.
2. Choose a `patch`, `minor` or `major` version increment and whether this is a prerelease.
3. The workflow updates all application manifests, creates and pushes a `chore(release): v<version>` commit, and generates grouped release notes from Conventional Commits since the previous tag.
4. It builds a universal macOS bundle and a Windows x64 bundle, then creates a draft GitHub Release.
5. Download and smoke-test the installers from the draft, then publish it.

The same flow can be started from the CLI:

```sh
gh workflow run release.yml --ref master -f bump=patch -f prerelease=false
```

The regular CI workflow tests and compiles a debug application on macOS and Windows without spending time packaging installers. Full optimized bundles are built only for releases. Linux is intentionally excluded.

Unsigned builds are suitable for internal testing. Public distribution will require Apple notarization and Windows code signing secrets.
