import { randomUUID } from "node:crypto";
import { SubmissionKind } from "@prisma/client";
import { db } from "./db";
import type { InquiryInput, AcademyInput } from "./validation";
import { isReleaseCheck } from "./release-check";

export const RECEIPT_LIFETIME_MS = 24 * 60 * 60 * 1000;
export const NOTICE_VERSION = "v3";

export async function storeLead(key: string, hash: string, kind: SubmissionKind, data: InquiryInput | AcademyInput) {
  return db.$transaction(async tx => {
    const expiresAt = new Date(Date.now() + RECEIPT_LIFETIME_MS);
    await tx.$executeRaw`
      INSERT INTO "RequestReceipt" ("key", "payloadHash", "expiresAt")
      VALUES (${key}::uuid, ${hash}, ${expiresAt})
      ON CONFLICT ("key") DO NOTHING
    `;
    const [receipt] = await tx.$queryRaw<{ payloadHash: string; expiresAt: Date; submissionId: string | null }[]>`
      SELECT "payloadHash", "expiresAt", "submissionId" FROM "RequestReceipt"
      WHERE "key" = ${key}::uuid FOR UPDATE
    `;
    if (!receipt) throw new Error("receipt_missing");
    if (receipt.submissionId && receipt.expiresAt.getTime() > Date.now()) {
      return receipt.payloadHash === hash ? "replayed" : "conflict";
    }
    const inquiry = kind === "INQUIRY" ? data as InquiryInput : undefined;
    const lead = await tx.submission.create({ data: {
      requestKey: randomUUID(), payloadHash: hash, kind, name: data.name, email: data.email,
      service: data.service, description: inquiry?.description, company: inquiry?.company,
      phone: inquiry?.phone, country: inquiry?.country, budget: inquiry?.budget,
      contactPreference: inquiry?.contactPreference || "email", noticeVersion: NOTICE_VERSION,
      isSynthetic: !!inquiry && isReleaseCheck(inquiry),
      campaign: data.campaign,
      notification: { create: {} }
    }, select: { id: true } });
    await tx.requestReceipt.update({ where: { key }, data: { payloadHash: hash, expiresAt, submissionId: lead.id } });
    return "created";
  });
}
