import type { NextFunction, Request, Response } from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";

const createAccount = async (req: Request, res: Response) => {
  try {
    console.log("came here ----");
    const {
      fullName,
      email,
      phone,
      institutionName,
      institutionType,
      country,
      institutionLogo,
      password,
      confirmPassword,
      recoveryEmail,
      recoveryPhone,
    } = req.body;

    const user = {
      fullName,
      email,
      phone,
      password,
      confirmPassword,
      recoveryEmail,
      recoveryPhone,
    };

    const institution = {
      name: institutionName,
      type: institutionType,
      country,
      institutionLogo,
    };
  } catch (error) {
    console.log("error");
    return res.status(500).json({
      message:
        "An error occurred while processing your request. Please try again later.",
    });
  }
};

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { phoneNumber, password } = req.body;

    // return await loginService({ phoneNumber, password, res });
  } catch (error) {
    return next(error);
  }
};

const refresh = async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;

  //   return await refreshService({ refreshToken, res });
};

const logout = async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;

  //   return await logoutService({ refreshToken, res });
};

const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body;

  //   await forgotPasswordService({ email });

  return res.status(200).json({
    success: true,
    message:
      "If an account matches that email address, password reset instructions have been sent.",
  });
};

const resetPassword = async (req: Request, res: Response) => {
  const { token, password } = req.body;

  //   return await resetPasswordService({ token, password, res });
};

// const changePassword = async (req: AuthRequest, res: Response) => {
//   if (!req.user) {
//     throw new AppError(401, "UNAUTHENTICATED", "Authentication required.");
//   }

//   const { currentPassword, newPassword } = req.body;

//   return await changePasswordService({
//     userId: req.user.id,
//     currentPassword,
//     newPassword,
//     res,
//   });
// };

// const getCurrentUser = async (req: AuthRequest, res: Response) => {
//   if (!req.user) {
//     throw new AppError(401, "UNAUTHENTICATED", "Authentication required.");
//   }

//   return await getCurrentUserService({ authUser: req.user, res });
// };

export default {
  createAccount,
  login,
  refresh,
  logout,
  forgotPassword,
  resetPassword,
  //   changePassword,
  //   getCurrentUser,
};
