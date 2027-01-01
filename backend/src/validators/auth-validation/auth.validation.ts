import { body } from "express-validator";

export const validateCreateAccountData = [
  body("fullName").trim().notEmpty().withMessage("Full name is required"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Incorrect email format")
    .normalizeEmail(),

  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required")
    .bail()
    .matches(/^[0-9]{10}$/)
    .withMessage("Phone number must be exactly 10 digits"),

  body("institutionName")
    .trim()
    .notEmpty()
    .withMessage("Institution name is required"),

  body("institutionType")
    .trim()
    .notEmpty()
    .withMessage("Institution type is required"),

  body("country").trim().notEmpty().withMessage("Country is required"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .bail()
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long")
    .bail()
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .bail()
    .matches(/[a-z]/)
    .withMessage("Password must contain at least one lowercase letter")
    .bail()
    .matches(/[0-9]/)
    .withMessage("Password must contain at least one number")
    .bail()
    .matches(/[\W_]/)
    .withMessage("Password must contain at least one special character"),

  body("confirmPassword")
    .notEmpty()
    .withMessage("Confirm password is required")
    .bail()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),

  body("recoveryEmail")
    .optional({ checkFalsy: true })
    .trim()
    .isEmail()
    .withMessage("Incorrect email format")
    .bail()
    .custom((value, { req }) => {
      if (value.toLowerCase() === req.body.email?.trim().toLowerCase()) {
        throw new Error(
          "Recovery email must be different from your primary email",
        );
      }
      return true;
    }),

  body("recoveryPhone")
    .optional({ checkFalsy: true })
    .trim()
    .matches(/^[0-9]{10}$/)
    .withMessage("Phone number must be exactly 10 digits")
    .bail()
    .custom((value, { req }) => {
      if (value === req.body.phone?.trim()) {
        throw new Error(
          "Recovery phone must be different from your primary phone",
        );
      }
      return true;
    }),
];

export const validateSignData = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Incorrect email format"),

  body("password").notEmpty().withMessage("Password is required"),
];

export const validateResetPasswordData = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Incorrect email format"),
];

export const validateNewPasswordData = [
  body("password").notEmpty().withMessage("Password is required"),
];
