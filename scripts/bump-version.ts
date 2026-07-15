const KINDS = ["major", "minor", "patch"] as const;
type Kind = (typeof KINDS)[number];

function isKind(value: string | undefined): value is Kind {
  return KINDS.includes(value as Kind);
}

const kind = Bun.argv[2];
if (!isKind(kind)) {
  console.error(`Usage: bun run version:bump <${KINDS.join("|")}>`);
  process.exit(1);
}

const packageJson = await Bun.file("package.json").json();
const current = /^(\d+)\.(\d+)\.(\d+)$/.exec(packageJson.version);
if (!current) {
  console.error(`package.json version ${JSON.stringify(packageJson.version)} is not plain semver`);
  process.exit(1);
}

const [, major, minor, patch] = current.map(Number);
const next =
  kind === "major"
    ? `${major + 1}.0.0`
    : kind === "minor"
      ? `${major}.${minor + 1}.0`
      : `${major}.${minor}.${patch + 1}`;

const result = Bun.spawnSync(["bun", "run", "version:set", next], {
  stdout: "inherit",
  stderr: "inherit",
});
if (!result.success) {
  process.exit(result.exitCode ?? 1);
}

console.log(`Application version: ${current[0]} -> ${next}`);
