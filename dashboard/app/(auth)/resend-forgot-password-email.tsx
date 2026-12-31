"use client";

import { useState } from "react";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { MailCheck } from "lucide-react";

import Button from "@/components/shared/button";
import { forgotPasswordUri } from "@/util/http";
import { getErrorMessage } from "@/util/app";
import { forgotPasswordType } from "@/types/auth-types";

type PasswordResetSentProps = {
  email: string;
};

export default function PasswordResetSent({ email }: PasswordResetSentProps) {
  const { mutate, isPending } = useMutation({
    mutationFn: forgotPasswordUri,

    onSuccess: (data) => {
      toast.success(
        data.message || "If the account exists, a new reset link will be sent.",
      );
    },

    onError: (error: unknown) => {
      toast.error(getErrorMessage(error));
    },
  });

  const resendResetEmailHandler = () => {
    if (isPending) return;

    mutate({ email });
  };

  return (
    <div className="flex flex-col items-center gap-5 text-center bg-card p-8 rounded-md shadow-sm">
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
        <MailCheck className="w-8 h-8 text-primary" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Check Your Email</h1>

        <p className="text-sm leading-6 text-muted">
          If an account exists with this email address, we'll send you a
          password reset link shortly.
        </p>

        <p className="text-sm font-semibold text-primary">{email}</p>
      </div>

      <div className="w-full pt-2">
        <Button
          isLoading={isPending}
          disabled={isPending}
          onClick={resendResetEmailHandler}
        >
          Resend Reset Link
        </Button>
      </div>

      <p className="text-xs text-muted">
        Don't see the email? Check your spam or junk folder.
      </p>

      <Link href="/" className="text-sm font-bold text-primary hover:underline">
        Back to Sign In
      </Link>
    </div>
  );
}
