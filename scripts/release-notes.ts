type Change = {
  breaking: boolean;
  hash: string;
  scope?: string;
  subject: string;
  type: string;
};

const GROUPS: Record<string, string> = {
  feat: "Features",
  fix: "Fixes",
  perf: "Performance",
  refactor: "Refactoring",
  docs: "Documentation",
  build: "Build",
  ci: "CI",
  test: "Tests",
  chore: "Maintenance",
  style: "Styling",
  revert: "Reverts",
  other: "Other",
};

function git(args: string[], allowFailure = false): string {
  const result = Bun.spawnSync(["git", ...args], { stdout: "pipe", stderr: "pipe" });
  if (!result.success && !allowFailure) {
    process.stderr.write(result.stderr.toString());
    process.exit(result.exitCode ?? 1);
  }
  return result.success ? result.stdout.toString().trim() : "";
}

const previousTag = git(["describe", "--tags", "--abbrev=0", "--match", "v[0-9]*"], true);
const range = previousTag ? `${previousTag}..HEAD` : "HEAD";
const records = git(["log", range, "--format=%H%x1f%s%x1f%b%x1e"])
  .split("\x1e")
  .map((record) => record.trim())
  .filter(Boolean);
const changes: Change[] = [];

for (const record of records) {
  const [hash = "", header = "", body = ""] = record.split("\x1f");
  const conventional = /^(\w+)(?:\(([^)]+)\))?(!)?: (.+)$/.exec(header);

  if (conventional?.[1] === "chore" && conventional[2] === "release") {
    continue;
  }

  changes.push({
    hash,
    type: conventional?.[1] ?? "other",
    scope: conventional?.[2],
    breaking: Boolean(conventional?.[3]) || /(?:^|\n)BREAKING[ -]CHANGE:/i.test(body),
    subject: conventional?.[4] ?? header,
  });
}

const repository = process.env.GITHUB_REPOSITORY;
const formatChange = (change: Change): string => {
  const scope = change.scope ? `**${change.scope}:** ` : "";
  const commit = repository
    ? ` ([${change.hash.slice(0, 7)}](https://github.com/${repository}/commit/${change.hash}))`
    : ` (${change.hash.slice(0, 7)})`;
  return `- ${scope}${change.subject}${commit}`;
};

console.log("## What's Changed\n");

const breaking = changes.filter((change) => change.breaking);
if (breaking.length > 0) {
  console.log("### Breaking Changes\n");
  console.log(`${breaking.map(formatChange).join("\n")}\n`);
}

let renderedGroup = false;
for (const [type, title] of Object.entries(GROUPS)) {
  const group = changes.filter((change) => change.type === type && !change.breaking);
  if (group.length === 0) {
    continue;
  }
  renderedGroup = true;
  console.log(`### ${title}\n`);
  console.log(`${group.map(formatChange).join("\n")}\n`);
}

if (!renderedGroup && breaking.length === 0) {
  console.log("No changes since the previous release.\n");
}

if (previousTag) {
  console.log(`**Full Changelog:** https://github.com/${repository}/compare/${previousTag}...HEAD`);
}
