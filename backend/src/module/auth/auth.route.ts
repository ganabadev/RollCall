import { Router } from "express";

import {
  createAccountLimiter,
  verifyEmailLimiter,
  resendEmailLimiter,
  signinLimiter,
  forgotPasswordLimiter,
  newPasswordLimiter,
  refreshTokenLimiter,
} from "../../middleware/rate-limit.ts";
import {
  validateCreateAccountData,
  validateSignData,
  validateResetPasswordData,
  validateNewPasswordData,
} from "../../validators/auth-validation/auth.validation.ts";
import { validateRequest } from "../../middleware/validateRequest.ts";

import AuthController from "./auth.controller.js";

const router = Router();

router.post(
  "/create-account",
  createAccountLimiter,
  validateCreateAccountData,
  validateRequest,
  AuthController.createAccount,
);

router.post("/verify-email", verifyEmailLimiter, AuthController.verifyEmail);

router.post("/resend-email", resendEmailLimiter, AuthController.resendEmail);

router.post(
  "/signin",
  signinLimiter,
  validateSignData,
  validateRequest,
  AuthController.Signin,
);

router.post(
  "/forgot-password",
  forgotPasswordLimiter,
  validateResetPasswordData,
  validateRequest,
  AuthController.forgotPassword,
);

router.post(
  "/new-password",
  newPasswordLimiter,
  validateNewPasswordData,
  validateRequest,
  AuthController.newPassword,
);

// router.post("/refresh", refreshTokenLimiter, AuthController.refresh);

// router.post("/logout", AuthController.logout);

// router.get("/get-current-user", authenticate, AuthController.getCurrentUser);

export default router;
