import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

const PUBLIC_ENDPOINTS = [
  "/auth/signin",
  "/auth/forgotPassword",
  "/auth/verifyResetToken",
  "/auth/newPassword",
  "/auth/getCurrentUser",
];

export function getRetryAfter(error: unknown): number | null {
  if (!axios.isAxiosError(error) || error.response?.status !== 429) return null;

  const fromBody = Number(error.response.data?.retryAfter);
  const fromHeader = Number(error.response.headers["retry-after"]);
  return fromBody || fromHeader || 60;
}

export function formatWait(seconds: number): string {
  if (seconds < 60) return `${seconds} second${seconds === 1 ? "" : "s"}`;
  const minutes = Math.ceil(seconds / 60);
  return `${minutes} minute${minutes === 1 ? "" : "s"}`;
}

// One place to turn any error into a user-facing message
export function getErrorMessage(
  error: unknown,
  fallback = "Something went wrong.",
): string {
  const retryAfter = getRetryAfter(error);
  if (retryAfter) {
    return `Too many requests. Please try again in ${formatWait(retryAfter)}.`;
  }
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message ?? fallback;
  }
  return fallback;
}
