"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";
import { forgotPasswordUri } from "@/util/http";
import { getErrorMessage } from "@/util/app";

import { forgotPasswordType } from "@/types/auth-types";
import { validateForgotPasswordData } from "@/validation/auth-validation";
import Input from "@/components/shared/input";
import Button from "@/components/shared/button";
import PasswordResetSent from "./resend-forgot-password-email";

import { Mail, MoveLeft, ShieldCheck } from "lucide-react";

export default function ForgotPassword() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [serverErrors, setServerErrors] = useState<
    Partial<Record<keyof forgotPasswordType, string>>
  >({});

  const [forgotPasswordData, setForgotPasswordData] =
    useState<forgotPasswordType>({
      email: "",
    });

  const [didEdit, setDidEdit] = useState({
    email: false,
  });

  const { mutate, isPending } = useMutation({
    mutationFn: forgotPasswordUri,

    onSuccess: (data) => {
      setSubmittedEmail(forgotPasswordData.email);
      setForgotPasswordData({
        email: "",
      });

      setDidEdit({
        email: false,
      });
    },

    onError: (error: unknown) => {
      toast.error(getErrorMessage(error));

      setServerErrors((error as any)?.response?.data?.errors || {});
    },
  });

  const validationErrors = validateForgotPasswordData(forgotPasswordData);

  const getFieldError = (field: keyof forgotPasswordType) => {
    if (didEdit[field]) {
      return validationErrors[field];
    }

    return serverErrors[field];
  };

  const inputBlurHandler = (identifier: keyof forgotPasswordType) => {
    setDidEdit((prev) => ({
      ...prev,
      [identifier]: true,
    }));
  };

  const inputChangeHandler = (
    inputIdentifier: keyof forgotPasswordType,
    value: string,
  ) => {
    setForgotPasswordData((prev) => ({
      ...prev,
      [inputIdentifier]: value,
    }));

    setDidEdit((prev) => ({
      ...prev,
      [inputIdentifier]: false,
    }));

    setServerErrors((prev) => ({
      ...prev,
      [inputIdentifier]: "",
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForgotPasswordData(forgotPasswordData);

    setDidEdit({
      email: true,
    });

    if (Object.values(validationErrors).some((error) => error !== "")) {
      return;
    }

    mutate(forgotPasswordData);
  };

  if (submittedEmail) {
    return <PasswordResetSent email={submittedEmail} />;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10">
        <Mail className="text-primary" />
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-black md:text-5xl">Forgot password?</h1>
        <p className="text-xs md:text-sm text-muted">
          It happens. Enter your email address to request a password reset link.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Input
          icon={<Mail size={15} />}
          type="email"
          label="Email address"
          placeholder="your@gmail.com"
          name="email"
          value={forgotPasswordData.email}
          onChange={(event) => inputChangeHandler("email", event?.target.value)}
          onBlur={() => inputBlurHandler("email")}
          hasError={getFieldError("email")}
        />

        <Button isLoading={isPending}>Send reset link</Button>
      </form>

      <div className="flex items-center justify-center gap-4 text-xs cursor-pointer text-muted hover:text-primary md:text-sm">
        <MoveLeft size={15} />
        <Link href="/" className="font-bold text-primary">
          Back to sign in
        </Link>
      </div>

      <div className="flex items-start gap-2 p-4 text-xs bg-primary-light/10 rounded-2xl">
        <ShieldCheck size={15} className="text-primary" />
        <p className="text-primary">
          Page preview only. No email is sent and no password is saved. Please{" "}
          <br className="hidden md:block" />
          use made-up details.
        </p>
      </div>
    </div>
  );
}
