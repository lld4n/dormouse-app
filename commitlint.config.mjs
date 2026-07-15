/**
 * Conventional Commits are enforced locally and in CI. Release notes use the
 * same type(scope): subject structure to group changes automatically.
 */
export default {
  extends: ["@commitlint/config-conventional"],
};
