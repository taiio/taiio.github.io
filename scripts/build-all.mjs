import { spawnSync } from "node:child_process";

function run(command, args) {
  console.log(`\n$ ${command} ${args.join(" ")}`);
  const result = spawnSync(command, args, { stdio: "inherit", shell: process.platform === "win32" });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log("=== Portfolio + Application Hub: full build ===");

run("node", ["scripts/generate-registry.mjs"]);
// Vite bakes VITE_* (Firebase) into the output, so they must exist on this machine before building...
run("node", ["scripts/check-env.mjs"]);
run("node", ["scripts/build-apps.mjs"]);
run("node", ["scripts/copy-artifacts.mjs"]);
// ...and the finished dist/ must really contain them before it is pushed to the deploy repo.
run("node", ["scripts/verify-build.mjs"]);

console.log("\n=== Build complete. Output in dist/ ===");
