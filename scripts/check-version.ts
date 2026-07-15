const packageJson = await Bun.file("package.json").json();
const tauriConfig = await Bun.file("src-tauri/tauri.conf.json").json();
const cargoToml = await Bun.file("src-tauri/Cargo.toml").text();
const cargoVersion = cargoToml.match(/^version = "([^"]+)"/m)?.[1];

const versions = {
  "package.json": packageJson.version,
  "src-tauri/tauri.conf.json": tauriConfig.version,
  "src-tauri/Cargo.toml": cargoVersion,
};
const uniqueVersions = new Set(Object.values(versions));

if (uniqueVersions.size !== 1 || uniqueVersions.has(undefined)) {
  console.error("Application versions do not match:", versions);
  process.exit(1);
}

console.log(`Application version: ${packageJson.version}`);
