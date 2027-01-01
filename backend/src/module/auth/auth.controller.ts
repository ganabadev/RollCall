import type { Request, Response } from "express";
import prisma from "../../lib/prisma.ts";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { sendEmail } from "../../services/email.service.ts";
import { verifyEmailTemplate } from "../../templates/verifyEmail.ts";
import { resetPasswordTemplate } from "../../templates/resetPassword.ts";

const isProd = process.env.NODE_ENV === "production";

export const cookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: "lax" as const,
  path: "/",
};

const createAccount = async (req: Request, res: Response) => {
  try {
    const {
      fullName,
      email,
      phone,
      institutionName,
      institutionType,
      country,
      institutionLogo,
      password,
      recoveryEmail,
      recoveryPhone,
    } = req.body;

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { phone }],
      },
    });

    if (existingUser) {
      return res.status(409).json({
        message: "An account with this email or phone number already exists.",
      });
    }

    const existingInstitution = await prisma.institution.findFirst({
      where: {
        name: institutionName,
        country,
      },
    });

    if (existingInstitution) {
      return res.status(409).json({
        message: "An institution with this name already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const token = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          fullName,
          email,
          phone,
          passwordHash: hashedPassword,
          recoveryEmail,
          recoveryPhone,
        },
      });

      const institution = await tx.institution.create({
        data: {
          name: institutionName,
          country,
          type: institutionType,
          logo: institutionLogo,
          ownerId: user.id,
          verificationToken: hashedToken,
          verificationTokenExpiresAt: new Date(Date.now() + 60 * 60 * 1000),
        },
      });

      const verifyUrl = `${process.env.CLIENT_URL}/?mode=verify-email&token=${token}`;

      await sendEmail({
        to: email,
        subject: "Verify your institution",
        html: verifyEmailTemplate(verifyUrl),
      });
    });

    return res.status(201).json({
      message: "Institution created successfully. Check your email.",
    });
  } catch (error) {
    console.error("Create account error:", error);

    return res.status(500).json({
      message:
        "An error occurred while processing your request. Please try again later.",
    });
  }
};

const verifyEmail = async (req: Request, res: Response) => {
  try {
    const { token } = req.body;

    if (!token || typeof token !== "string") {
      return res.status(400).json({
        message: "The email verification link is invalid.",
      });
    }

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const institution = await prisma.institution.findFirst({
      where: {
        verificationToken: hashedToken,
      },
    });

    if (!institution) {
      return res.status(400).json({
        message: "Invalid or already-used verification token.",
      });
    }

    if (institution.isVerified) {
      return res.status(400).json({
        message: "Your email has already been verified.",
      });
    }

    if (
      !institution.verificationTokenExpiresAt ||
      institution.verificationTokenExpiresAt <= new Date()
    ) {
      return res.status(400).json({
        message: "Your verification token has expired.",
      });
    }

    await prisma.institution.update({
      where: { id: institution.id },
      data: {
        isVerified: true,
        verificationToken: null,
        verificationTokenExpiresAt: null,
      },
    });

    return res.status(200).json({
      message: "Email verified successfully.",
    });
  } catch (error) {
    console.error("Email verification error:", error);

    return res.status(500).json({
      message: "An error occurred while verifying your email.",
    });
  }
};

const resendEmail = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    console.log("came here ---", email);

    if (!email || typeof email !== "string") {
      return res.status(400).json({
        message: "A valid email address is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const genericResponse = {
      message:
        "If an eligible account exists, a verification email will be sent.",
    };

    const existingUser = await prisma.user.findFirst({
      where: {
        email: normalizedEmail,
      },
    });

    if (!existingUser) {
      return res.status(200).json(genericResponse);
    }

    const institution = await prisma.institution.findFirst({
      where: {
        ownerId: existingUser.id,
      },
    });

    if (!institution || institution.isVerified) {
      return res.status(200).json(genericResponse);
    }

    const token = crypto.randomBytes(32).toString("hex");

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await prisma.institution.update({
      where: {
        id: institution.id,
      },
      data: {
        verificationToken: hashedToken,
        verificationTokenExpiresAt: expiresAt,
      },
    });

    const verifyUrl = `${process.env.CLIENT_URL}/?mode=verify-email&token=${token}`;

    await sendEmail({
      to: normalizedEmail,
      subject: "Verify your institution",
      html: verifyEmailTemplate(verifyUrl),
    });

    return res.status(200).json(genericResponse);
  } catch (error) {
    console.error("Resend email error:", error);

    return res.status(500).json({
      message: "Unable to resend verification email. Please try again later.",
    });
  }
};

const Signin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      console.error("JWT_SECRET is not configured.");

      return res.status(500).json({
        message: "An internal server error occurred.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
      include: {
        ownedInstitutions: {
          select: {
            id: true,
            name: true,
            type: true,
            country: true,
            logo: true,
            isVerified: true,
          },
        },
      },
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const passwordMatch = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const institution = user.ownedInstitutions[0];

    if (!institution) {
      return res.status(403).json({
        message: "No institution is associated with this account.",
      });
    }

    if (!institution.isVerified) {
      return res.status(403).json({
        message: "Please verify your institution's email before signing in.",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET!,
      { expiresIn: "4h" },
    );

    res.cookie("token", token, {
      ...cookieOptions,
      maxAge: 4 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Sign in successful.",
      data: {
        institution: {
          id: institution.id,
          name: institution.name,
          type: institution.type,
          country: institution.country,
          logo: institution.logo,
        },
        user: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
        },
      },
    });
  } catch (error) {
    console.error("Sign in error:", error);

    return res.status(500).json({
      message:
        "An error occurred while processing your request. Please try again later.",
    });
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
  try {
    const { email } = req.body;

    const normalizedEmail = email.trim().toLowerCase();

    const genericResponse = {
      message: "Password reset link sent if the email exists.",
    };

    const user = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    if (!user) {
      return res.status(200).json(genericResponse);
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        resetPasswordToken: hashedToken,
        resetPasswordExpiresAt: expiresAt,
      },
    });

    const clientUrl = process.env.CLIENT_URL;

    if (!clientUrl) {
      throw new Error("CLIENT_URL is not configured.");
    }

    const resetUrl = new URL("/", clientUrl);
    resetUrl.searchParams.set("mode", "new-password");
    resetUrl.searchParams.set("token", resetToken);

    await sendEmail({
      to: user.email,
      subject: "Reset your RollCall password",
      html: resetPasswordTemplate(resetUrl.toString()),
    });

    return res.status(200).json(genericResponse);
  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(500).json({
      message:
        "An error occurred while processing your request. Please try again later.",
    });
  }
};

const newPassword = async (req: Request, res: Response) => {
  const { token, password } = req.body;

  if (!token) {
    return res.status(400).json({
      message: "The password reset link is invalid or has expired.",
    });
  }

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await prisma.user.findFirst({
    where: {
      resetPasswordToken: hashedToken,
      resetPasswordExpiresAt: {
        gt: new Date(),
      },
    },
  });

  if (!user) {
    return res.status(400).json({
      message: "The password reset link is invalid or has expired.",
    });
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.update({
    where: {
      id: user.id,
    },
    data: {
      passwordHash,
      resetPasswordToken: null,
      resetPasswordExpiresAt: null,
    },
  });

  return res.status(200).json({
    message: "Your password has been reset successfully. You can now sign in.",
  });
};

export default {
  createAccount,
  verifyEmail,
  resendEmail,
  Signin,
  refresh,
  logout,
  forgotPassword,
  newPassword,
  //   getCurrentUser,
};
