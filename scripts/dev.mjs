import { spawn } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const nextCli = resolve(projectRoot, "node_modules", "next", "dist", "bin", "next");
const nextArgs = [nextCli, "dev", "--webpack", ...process.argv.slice(2)];
const socketServer = resolve(projectRoot, "app", "socket-config", "socket-server.js");
const services = [
  { name: "Next.js", args: nextArgs },
  { name: "Chat socket", args: [socketServer] },
].map(({ name, args }) => ({
  name,
  process: spawn(process.execPath, args, { cwd: projectRoot, stdio: "inherit" }),
}));

let stopping = false;

function stopAll(exitCode) {
  if (stopping) return;
  stopping = true;
  for (const service of services) {
    if (service.process.exitCode === null && service.process.signalCode === null) {
      service.process.kill();
    }
  }
  if (exitCode !== 0) process.exitCode = exitCode;
}

for (const service of services) {
  service.process.on("error", error => {
    console.error(`${service.name} failed to start:`, error);
    stopAll(1);
  });
  service.process.on("exit", (code, signal) => {
    if (!stopping) {
      const exitCode = code === 0 ? 1 : code ?? 1;
      console.error(`${service.name} stopped${signal ? ` (${signal})` : ""}.`);
      stopAll(exitCode);
    }
  });
}

process.on("SIGINT", () => stopAll(0));
process.on("SIGTERM", () => stopAll(0));
