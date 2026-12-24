import { spawnSync } from "node:child_process";
import { cp, rm } from "node:fs/promises";
import path from "node:path";

const apiDirectory = path.resolve("app/api");
const backupDirectory = path.resolve(".pages-api-backup");

function run(command, args) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env: {
      ...process.env,
      PAGES_BUILD: "1",
    },
  });

  if (result.status !== 0) {
    throw new Error(`Command failed: ${command} ${args.join(" ")}`);
  }
}

try {
  run(process.execPath, ["scripts/generate-openapi.mjs"]);

  await rm(backupDirectory, { recursive: true, force: true });
  await cp(apiDirectory, backupDirectory, { recursive: true });
  await rm(apiDirectory, { recursive: true, force: true });

  run(process.execPath, [path.resolve("node_modules/next/dist/bin/next"), "build"]);
} finally {
  await rm(apiDirectory, { recursive: true, force: true });
  await cp(backupDirectory, apiDirectory, { recursive: true, force: true });
  await rm(backupDirectory, { recursive: true, force: true });
}
