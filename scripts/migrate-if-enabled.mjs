import { spawnSync } from "node:child_process";
if (process.env.RUN_MIGRATIONS === "1") {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required for migrations.");
  const result = spawnSync(process.execPath, ["node_modules/prisma/build/index.js", "migrate", "deploy"], { stdio: "inherit", env: process.env });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
