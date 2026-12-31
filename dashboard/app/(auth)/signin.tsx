"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";
import { signInUri } from "@/util/http";
import { getErrorMessage } from "@/util/app";
import { useAuth } from "@/store/auth-context";

import Input from "@/components/shared/input";
import Button from "@/components/shared/button";
import { signInType } from "@/types/auth-types";
import { validateSignInData } from "@/validation/auth-validation";

import { Mail, LockKeyhole, ShieldCheck } from "lucide-react";

export default function Signin() {
  const { signin } = useAuth();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverErrors, setServerErrors] = useState<
    Partial<Record<keyof signInType, string>>
  >({});

  const [signInData, setSignInData] = useState<signInType>({
    email: "",
    password: "",
  });

  const [didEdit, setDidEdit] = useState({
    email: false,
    password: false,
  });

  const { mutate, isPending } = useMutation({
    mutationFn: signInUri,

    onSuccess: (data) => {
      signin(data);
      setSignInData({
        email: "",
        password: "",
      });

      setDidEdit({
        email: false,
        password: false,
      });

      router.push("/dashboard");
    },

    onError: (error: unknown) => {
      toast.error(getErrorMessage(error));

      setServerErrors((error as any)?.response?.data?.errors || {});
    },
  });

  const validationErrors = validateSignInData(signInData);

  const getFieldError = (field: keyof signInType) => {
    if (didEdit[field]) {
      return validationErrors[field];
    }

    return serverErrors[field];
  };

  const inputBlurHandler = (identifier: keyof signInType) => {
    setDidEdit((prev) => ({
      ...prev,
      [identifier]: true,
    }));
  };

  const inputChangeHandler = (
    inputIdentifier: keyof signInType,
    value: string,
  ) => {
    setSignInData((prev) => ({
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

    const validationErrors = validateSignInData(signInData);

    setDidEdit({
      email: true,
      password: true,
    });

    if (Object.values(validationErrors).some((error) => error !== "")) {
      return;
    }

    mutate(signInData);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2 md:space-y-4">
        <h1 className="text-2xl font-black md:text-5xl">Welcome back.</h1>
        <p className="text-xs md:text-sm text-muted">
          A little less admin. A little more possibility.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Input
          icon={<Mail size={15} />}
          type="email"
          label="Email Address"
          placeholder="your@email.com"
          name="email"
          value={signInData.email}
          onChange={(event) => inputChangeHandler("email", event?.target.value)}
          onBlur={() => inputBlurHandler("email")}
          hasError={getFieldError("email")}
        />
        <Input
          icon={<LockKeyhole size={15} />}
          type="password"
          label="Password"
          placeholder="your password"
          name="password"
          value={signInData.password}
          onChange={(event) =>
            inputChangeHandler("password", event?.target.value)
          }
          onBlur={() => inputBlurHandler("password")}
          hasError={getFieldError("password")}
          showPassword={showPassword}
          onTogglePassword={() => setShowPassword((prev) => !prev)}
        />

        <div className="flex items-center justify-between text-xs md:text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 cursor-pointer accent-primary"
            />
            <span className="text-muted">Keep me signed in</span>
          </label>

          <Link
            href="/?mode=forgot-password"
            className="transition-colors text-muted hover:text-primary"
          >
            Forgot Password?
          </Link>
        </div>

        <Button disabled={isPending} isLoading={isPending}>
          Signin
        </Button>

        <p className="text-xs text-center text-muted md:text-sm">
          New to RollCall?{" "}
          <Link href="/?mode=create-account">
            <span className="font-bold cursor-pointer text-primary">
              Create account
            </span>
          </Link>
        </p>

        <div className="flex items-start gap-2 p-4 text-xs bg-primary-light/10 rounded-2xl">
          <ShieldCheck size={15} className="text-primary" />
          <p className="text-primary">
            This is a visual demo. Please use a made-up email and password;{" "}
            <br className="hidden md:block" />
            nothing is authenticated or stored.
          </p>
        </div>
      </form>
    </div>
  );
}
