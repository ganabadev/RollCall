import { Router } from "express";

import {
  createAccountLimiter,
  verifyEmailLimiter,
  resendEmailLimiter,
  signinLimiter,
  forgotPasswordLimiter,
  refreshTokenLimiter,
} from "../../middleware/rate-limit.ts";
import {
  validateCreateAccountData,
  validateSignData,
  validateResetPasswordData,
} from "../../validators/auth-validation/auth.validation.ts";
import { validateRequest } from "../../middleware/validateRequest.ts";

import AuthController from "./auth.controller.js";

const router = Router();

router.post(
  "/createAccount",
  createAccountLimiter,
  validateCreateAccountData,
  validateRequest,
  AuthController.createAccount,
);

router.post("/verifyEmail", verifyEmailLimiter, AuthController.verifyEmail);

router.post("/resendEmail", resendEmailLimiter, AuthController.resendEmail);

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

// router.post("/refresh", refreshTokenLimiter, AuthController.refresh);

// router.post("/logout", AuthController.logout);

// router.post(
//   "/reset-password",
//   forgotPasswordLimiter,
//   validateResetPasswordRequest,
//   AuthController.resetPassword,
// );

// router.post(
//   "/change-password",
//   authenticate,
//   validateChangePasswordRequest,
//   AuthController.changePassword,
// );

// router.get("/get-current-user", authenticate, AuthController.getCurrentUser);

export default router;
