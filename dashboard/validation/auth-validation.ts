import {
  createAccountTypes,
  signInType,
  forgotPasswordType,
  newPasswordTypes,
} from "@/types/auth-types";

export const validateCreateAccountData = (
  data: createAccountTypes,
  step: number,
) => {
  const {
    fullName,
    email,
    phone,
    institutionName,
    institutionType,
    country,
    password,
    confirmPassword,
    recoveryEmail,
    recoveryPhone,
  } = data;

  const errors: Partial<Record<keyof createAccountTypes, string>> = {};

  if (step === 1) {
    errors.fullName = !fullName.trim() ? "Full name is required" : "";

    errors.email = !email.trim()
      ? "Email is required"
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? "Incorrect email format"
        : "";

    errors.phone = !phone.trim()
      ? "Phone number is required"
      : !/^[0-9]{10}$/.test(phone)
        ? "Phone number must be exactly 10 digits"
        : "";
  }

  if (step === 2) {
    errors.institutionName = !institutionName.trim()
      ? "Institution name is required"
      : "";

    errors.institutionType = !institutionType.trim()
      ? "Institution type is required"
      : "";

    errors.country = !country.trim() ? "Country is required" : "";
  }

  if (step === 3) {
    errors.password = !password
      ? "Password is required"
      : password.length < 8
        ? "Password must be at least 8 characters long"
        : !/[A-Z]/.test(password)
          ? "Password must contain at least one uppercase letter"
          : !/[a-z]/.test(password)
            ? "Password must contain at least one lowercase letter"
            : !/[0-9]/.test(password)
              ? "Password must contain at least one number"
              : !/[\W_]/.test(password)
                ? "Password must contain at least one special character"
                : "";

    errors.confirmPassword = !confirmPassword
      ? "Confirm password is required"
      : confirmPassword !== password
        ? "Passwords do not match"
        : "";

    errors.recoveryEmail = recoveryEmail.trim()
      ? recoveryEmail.trim().toLowerCase() === email.trim().toLowerCase()
        ? "Recovery email must be different from your primary email"
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recoveryEmail.trim())
          ? "Incorrect email format"
          : ""
      : "";

    errors.recoveryPhone = recoveryPhone.trim()
      ? recoveryPhone.trim() === phone.trim()
        ? "Recovery phone must be different from your primary phone"
        : !/^[0-9]{10}$/.test(recoveryPhone)
          ? "Phone number must be exactly 10 digits"
          : ""
      : "";
  }

  return errors;
};

export const validateSignInData = (data: signInType) => {
  const { email, password } = data;

  const errors = {
    email: !email.trim()
      ? "Email is required"
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? "Incorrect email format"
        : "",

    password: !password ? "Password is required" : "",
  };

  return errors;
};

export const validateForgotPasswordData = (data: forgotPasswordType) => {
  const { email } = data;

  const errors = {
    email: !email.trim()
      ? "Email is required"
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? "Incorrect email format"
        : "",
  };

  return errors;
};

export const validateNewPasswordData = (data: newPasswordTypes) => {
  const { password, confirmPassword } = data;

  const errors = {
    password: !password
      ? "Password is required"
      : password.length < 8
        ? "Password must be at least 8 characters long"
        : !/[A-Z]/.test(password)
          ? "Password must contain at least one uppercase letter"
          : !/[a-z]/.test(password)
            ? "Password must contain at least one lowercase letter"
            : !/[0-9]/.test(password)
              ? "Password must contain at least one number"
              : !/[\W_]/.test(password)
                ? "Password must contain at least one special character"
                : "",

    confirmPassword: !confirmPassword
      ? "Confirm password is required"
      : confirmPassword !== password
        ? "Passwords do not match"
        : "",
  };

  return errors;
};
