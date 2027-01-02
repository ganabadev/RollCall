import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";
import { newPasswordUri } from "@/util/http";
import { getErrorMessage } from "@/util/app";

import Input from "@/components/shared/input";
import Button from "@/components/shared/button";
import { newPasswordTypes } from "@/types/auth-types";
import { validateNewPasswordData } from "@/validation/auth-validation";

import { LockKeyhole, MoveLeft, ShieldCheck, KeyRound } from "lucide-react";

export default function NewPassword() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverErrors, setServerErrors] = useState<
    Partial<Record<keyof newPasswordTypes, string>>
  >({});

  const [newPasswordData, setNewPasswordData] = useState<newPasswordTypes>({
    password: "",
    confirmPassword: "",
  });

  const [didEdit, setDidEdit] = useState({
    password: false,
    confirmPassword: false,
  });

  const { mutate, isPending } = useMutation({
    mutationFn: newPasswordUri,

    onSuccess: (data) => {
      toast.success(data.message);
      setNewPasswordData({
        password: "",
        confirmPassword: "",
      });

      setDidEdit({
        password: false,
        confirmPassword: false,
      });

      setTimeout(() => {
        router.replace("/");
      }, 1500);
    },

    onError: (error: unknown) => {
      toast.error(getErrorMessage(error));
      setServerErrors((error as any)?.response?.data?.errors || {});
    },
  });

  const validationErrors = validateNewPasswordData(newPasswordData);

  const getFieldError = (field: keyof newPasswordTypes) => {
    if (didEdit[field]) {
      return validationErrors[field];
    }

    return serverErrors[field];
  };

  const inputBlurHandler = (identifier: keyof newPasswordTypes) => {
    setDidEdit((prev) => ({
      ...prev,
      [identifier]: true,
    }));
  };

  const inputChangeHandler = (
    inputIdentifier: keyof newPasswordTypes,
    value: string,
  ) => {
    setNewPasswordData((prev) => ({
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

    if (!token) {
      toast.error("Invalid or expired password reset link.");
      return;
    }

    const validationErrors = validateNewPasswordData(newPasswordData);

    setDidEdit({
      password: true,
      confirmPassword: true,
    });

    if (Object.values(validationErrors).some((error) => error !== "")) {
      return;
    }

    mutate({
      ...newPasswordData,
      token,
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10">
        <KeyRound className="text-primary" />
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-black md:text-5xl">Set new password.</h1>
        <p className="text-xs md:text-sm text-muted">
          Choose a new password and enter it again to confirm.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Input
          icon={<LockKeyhole size={15} />}
          type="password"
          label="New password"
          placeholder="Enter new password"
          name="password"
          value={newPasswordData.password}
          onChange={(event) =>
            inputChangeHandler("password", event?.target.value)
          }
          onBlur={() => inputBlurHandler("password")}
          hasError={getFieldError("password")}
          showPassword={showPassword}
          onTogglePassword={() => setShowPassword((prev) => !prev)}
        />

        <Input
          icon={<LockKeyhole size={15} />}
          type="password"
          label="Confirm password"
          placeholder="Confirm new password"
          name="password"
          value={newPasswordData.confirmPassword}
          onChange={(event) =>
            inputChangeHandler("confirmPassword", event?.target.value)
          }
          onBlur={() => inputBlurHandler("confirmPassword")}
          hasError={getFieldError("confirmPassword")}
          showPassword={showConfirmPassword}
          onTogglePassword={() => setShowConfirmPassword((prev) => !prev)}
        />

        <Button isLoading={isPending}>Reset Password</Button>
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
