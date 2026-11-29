/**
 * Pushes the already-built dist/ to the deploy repo (branch gh-pages by default).
 * Uses a temporary git worktree so the source repo's working tree is never touched.
 *
 *   DEPLOY_BRANCH  target branch (default "gh-pages")
 *   DEPLOY_REMOTE  target repo   (default git@github.com:taiio/taiio.github.io.git)
 */
import { spawnSync } from "node:child_process";
import fs from "fs-extra";
import path from "node:path";
import { ROOT } from "./lib/apps.mjs";

const DIST = path.join(ROOT, "dist");
const WORKTREE = path.join(ROOT, ".deploy-worktree");
const BRANCH = process.env.DEPLOY_BRANCH ?? "gh-pages";
const REMOTE = process.env.DEPLOY_REMOTE ?? "git@github.com:taiio/taiio.github.io.git";

/** Runs a command; returns true on success. With `required`, a failure throws instead. */
function run(command, args, { cwd = ROOT, required = true } = {}) {
  console.log(`$ ${command} ${args.join(" ")}`);
  const ok = spawnSync(command, args, { cwd, stdio: "inherit" }).status === 0;
  if (!ok && required) throw new Error(`Command failed: ${command} ${args.join(" ")}`);
  return ok;
}

async function main() {
  if (!(await fs.pathExists(DIST))) {
    throw new Error('dist/ not found. Run "pnpm build" first.');
  }
  // dist/ is pushed as-is: refuse to push a build that is missing its env (Firebase etc.).
  run("node", [path.join(ROOT, "scripts", "verify-build.mjs")]);

  console.log(`Deploying dist/ to "${BRANCH}" of ${REMOTE} ...`);
  await fs.remove(WORKTREE);
  run("git", ["worktree", "prune"], { required: false });

  try {
    // Start from the existing branch if there is one, otherwise create it.
    const fetched = run("git", ["fetch", "origin", BRANCH], { required: false });
    const added = fetched && run("git", ["worktree", "add", "-B", BRANCH, WORKTREE, `origin/${BRANCH}`], { required: false });
    if (!added) run("git", ["worktree", "add", "-B", BRANCH, WORKTREE]);

    // Replace everything except .git with the new build.
    for (const entry of await fs.readdir(WORKTREE)) {
      if (entry !== ".git") await fs.remove(path.join(WORKTREE, entry));
    }
    await fs.copy(DIST, WORKTREE);

    run("git", ["add", "-A"], { cwd: WORKTREE });
    const committed = run("git", ["commit", "-m", `chore(deploy): ${new Date().toISOString()}`], {
      cwd: WORKTREE,
      required: false,
    });
    if (!committed) {
      console.log("\nNothing to commit: dist/ is unchanged since the last deploy.");
      return;
    }
    run("git", ["push", "--force", REMOTE, `HEAD:${BRANCH}`], { cwd: WORKTREE });
    console.log(`\n✔ Deployed to ${BRANCH}.`);
  } finally {
    run("git", ["worktree", "remove", "--force", WORKTREE], { required: false });
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
