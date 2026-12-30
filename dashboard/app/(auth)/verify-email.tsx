"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { verifyEmail } from "@/util/http";
import Loader from "@/components/shared/loader";

import Button from "@/components/shared/button";
import Image from "next/image";

import { MailCheck, AlertCircle } from "lucide-react";

type VerificationState = "idle" | "verifying" | "success" | "error";

export default function VerifyEmail() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [status, setStatus] = useState<VerificationState>("idle");

  const { mutate } = useMutation({
    mutationFn: verifyEmail,

    onSuccess: () => {
      setStatus("success");
    },

    onError: (error: any) => {
      setStatus("error");
      const message = error?.response?.data?.message || "Something went wrong";
      toast.error(message);
    },
  });

  useEffect(() => {
    console.log("checking token", token);
    if (!token) return;

    setStatus("verifying");

    mutate(token);
  }, [token, mutate]);

  const resendVerificationEmailHandler = () => {};

  return (
    <div className="flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div
          className={`rounded-2xl border ${status === "success" ? "border-none" : "border-gray-200 bg-white p-8 shadow-sm "}`}
        >
          {status === "verifying" && (
            <div className="text-center">
              <Loader />

              <h1 className="mt-2 text-2xl font-bold">Verifying Email</h1>

              <p className="mt-2 text-gray-500">
                Please wait while we verify your account.
              </p>
            </div>
          )}

          {status === "success" && (
            <div className="flex flex-col items-center gap-5 text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                <MailCheck className="w-8 h-8 text-primary" />
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl font-bold tracking-tight">
                  Verify Your Email
                </h1>

                <p className="max-w-sm mx-auto text-sm leading-6 text-muted-foreground">
                  Your email verification link is ready. Click below to continue
                  to your RollCall account.
                </p>
              </div>

              <div className="w-full pt-2">
                <Button>
                  <Link
                    href="/sign-in"
                    className="flex items-center justify-center w-full"
                  >
                    Continue to Sign In
                  </Link>
                </Button>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="flex flex-col gap-4 text-center">
              <AlertCircle className="mx-auto text-red-500" size={48} />
              <h1 className="text-3xl font-bold">Verification Failed</h1>

              <p className="text-gray-500">
                This verification link is invalid or has expired.
              </p>

              <div>
                <Button onClick={resendVerificationEmailHandler}>
                  Resend Verification Email
                </Button>
              </div>
            </div>
          )}

          {status === "idle" && (
            <div className="flex flex-col gap-4 text-center">
              <MailCheck className="mx-auto text-primary" size={48} />

              <h1 className="text-2xl font-bold">Check Your Email</h1>

              <p className="text-gray-500">
                We've sent a verification link to your email address.
              </p>

              <div>
                <Button onClick={resendVerificationEmailHandler}>
                  Resend Email
                </Button>
              </div>

              <div>
                <Link href="/sign-in" className="font-medium text-primary">
                  Back to Sign In
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
