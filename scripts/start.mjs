import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const children = [];
let stopping = false;
function stop(code) {
  if (stopping) return;
  stopping = true;
  process.exitCode = code;
  for (const child of children) child.kill("SIGTERM");
}
function start(args) {
  const child = spawn(process.execPath, args, { stdio: "inherit", env: process.env });
  children.push(child);
  child.on("error", () => stop(1));
  child.on("exit", code => { if (!stopping) stop(code || 1); });
}
process.on("SIGTERM", () => stop(0));
process.on("SIGINT", () => stop(0));
if (process.env.RUN_NOTIFICATION_WORKER === "1") {
  if (!["DATABASE_URL", "RESEND_API_KEY", "EMAIL_FROM", "NOTIFICATION_EMAIL"].every(key => process.env[key])) {
    console.error("Notification worker configuration is incomplete.");
    process.exit(1);
  }
  start(["--import", "tsx", "worker/notifications.ts"]);
} else {
  console.log("Notification worker runs separately or is disabled.");
}
start([require.resolve("next/dist/bin/next"), "start", "-p", process.env.PORT || "3000"]);
