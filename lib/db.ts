import { PrismaClient } from "@prisma/client";

const globalDb = globalThis as unknown as { lisavonDb?: PrismaClient };
export const db = globalDb.lisavonDb ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalDb.lisavonDb = db;
