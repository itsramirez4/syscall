// Builds the editorial preview variant (drafts visible) into .next-preview.
// Used by the e2e suite to test story/course templates without publishing drafts.
// Cross-platform alternative to `VAR=value next build`.
import { spawnSync } from "node:child_process";

const result = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, NEXT_DIST_DIR: ".next-preview", SYSCALL_CONTENT_PREVIEW: "true" },
});

process.exit(result.status ?? 1);
