import { Router } from "express";

import {
  createAccountLimiter,
  signinLimiter,
  forgotPasswordLimiter,
  refreshTokenLimiter,
} from "../../middleware/rate-limit.ts";

import authController from "./auth.controller.js";

const router = Router();

router.post(
  "/createAccount",
  createAccountLimiter,
  authController.createAccount,
);

router.post("/login", signinLimiter, authController.login);

// router.post("/refresh", refreshTokenLimiter, authController.refresh);

// router.post("/logout", authController.logout);

// router.post(
//   "/forgot-password",
//   forgotPasswordLimiter,
//   authController.forgotPassword,
// );

// router.post(
//   "/reset-password",
//   forgotPasswordLimiter,
//   validateResetPasswordRequest,
//   authController.resetPassword,
// );

// router.post(
//   "/change-password",
//   authenticate,
//   validateChangePasswordRequest,
//   authController.changePassword,
// );

// router.get("/get-current-user", authenticate, authController.getCurrentUser);

export default router;
