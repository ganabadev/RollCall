import { rateLimit, type Options } from "express-rate-limit";

const createRateLimiter = (options: Partial<Options> = {}) =>
  rateLimit({
    windowMs: 60_000,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    handler: (_req, res, _next, opts) => {
      const retryAfter =
        Number(res.getHeader("Retry-After")) || Math.ceil(opts.windowMs / 1000);

      return res.status(opts.statusCode).json({
        error: {
          code: "RATE_LIMIT_EXCEEDED",
          message: "Too many requests. Please try again later.",
          details: { retryAfter },
        },
      });
    },
    ...options,
  });

export const globalLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 300,
});

export const createAccountLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000,
  limit: 5,
});

export const verifyEmailLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000,
  limit: 5,
});

export const resendEmailLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000,
  limit: 5,
});

export const signinLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
});

export const forgotPasswordLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 3,
});

export const newPasswordLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 3,
});

export const resetPasswordLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 5,
});

export const refreshTokenLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 30,
});
