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

## Release

1. Set the version in all application manifests:

   ```sh
   bun run version:set 0.2.0
   ```

2. Commit and push the version change to `master`.
3. Open **Actions → Release → Run workflow** in GitHub.
4. The workflow builds a universal macOS bundle and a Windows x64 bundle, then creates a draft GitHub Release named `dormouse v<version>`.
5. Download and smoke-test the installers from the draft, then publish it.

The regular CI workflow also compiles and bundles the app on macOS and Windows. Linux is intentionally excluded.

Unsigned builds are suitable for internal testing. Public distribution will require Apple notarization and Windows code signing secrets.
