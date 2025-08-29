// lib/errors.ts
export function getErrorMessage(err: unknown, fallback = "エラーが発生しました"): string {
  if (err instanceof Error && err.message) return err.message;
  if (typeof err === "string") return err;
  try {
    return JSON.stringify(err);
  } catch {
    return fallback;
  }
}
