const version = Bun.argv[2];

if (!version || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version)) {
  console.error("Usage: bun run version:set <semver>");
  process.exit(1);
}

const packagePath = "package.json";
const tauriConfigPath = "src-tauri/tauri.conf.json";
const cargoPath = "src-tauri/Cargo.toml";
const cargoLockPath = "src-tauri/Cargo.lock";
const packageJson = await Bun.file(packagePath).json();
const tauriConfig = await Bun.file(tauriConfigPath).json();
const cargoToml = await Bun.file(cargoPath).text();
const cargoLock = await Bun.file(cargoLockPath).text();

packageJson.version = version;
tauriConfig.version = version;

await Bun.write(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`);
await Bun.write(tauriConfigPath, `${JSON.stringify(tauriConfig, null, 2)}\n`);
await Bun.write(
  cargoPath,
  cargoToml.replace(/^(version = ")[^"]+("$)/m, `$1${version}$2`),
);
await Bun.write(
  cargoLockPath,
  cargoLock.replace(
    /(\[\[package\]\]\nname = "dormouse-app"\nversion = ")[^"]+("\n)/,
    `$1${version}$2`,
  ),
);

console.log(`Application version set to ${version}`);
