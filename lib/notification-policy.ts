export const MAX_ATTEMPTS = 5;
const retryMinutes = [1, 5, 30, 120];

export function retryDecision(attempt: number, now: number) {
  const failed = attempt >= MAX_ATTEMPTS;
  return {
    failed,
    nextAttemptAt: new Date(now + (retryMinutes[Math.max(0, Math.min(attempt - 1, 3))]) * 60_000)
  };
}
