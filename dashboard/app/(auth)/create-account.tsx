"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { createAccountUri } from "@/util/http";
import { getRetryAfter, getErrorMessage, formatWait } from "@/util/app";

import CreateAccountStep from "@/components/auth/create-account-step";
import InstitutionLogoUpload from "@/components/auth/institution-logo-upload";
import { Countdown } from "@/util/count-down";

import Input from "@/components/shared/input";
import SelectInput from "@/components/shared/select-input";
import Button from "@/components/shared/button";
import { createAccountTypes } from "@/types/auth-types";
import { validateCreateAccountData } from "@/validation/auth-validation";

import { Mail, UserRound, Pencil, Building2, ShieldCheck } from "lucide-react";

const institutions = [
  "Higher Education",
  "Basic Education",
  "Professional and Technical Training",
  "Religious Institutions",
  "Healthcare Institutions",
  "Government Institutions",
  "Corporate Organizations",
  "Non-Governmental Organizations",
  "Sports and Recreation Organizations",
  "Other Organizations",
];

const countries = ["Ghana", "Nigeria", "United States", "United Kingdom"];

export default function CreateAccount() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverErrors, setServerErrors] = useState<
    Partial<Record<keyof createAccountTypes, string>>
  >({});

  const [retryAfter, setRetryAfter] = useState(0);

  useEffect(() => {
    if (retryAfter <= 0) return;

    const timer = setInterval(() => {
      setRetryAfter((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [retryAfter]);

  const [createAccount, setCreateAccount] = useState<createAccountTypes>({
    fullName: "",
    email: "",
    phone: "",
    institutionName: "",
    institutionType: "",
    country: "",
    institutionLogo: "",
    password: "",
    confirmPassword: "",
    recoveryEmail: "",
    recoveryPhone: "",
  });

  const [didEdit, setDidEdit] = useState({
    fullName: false,
    email: false,
    phone: false,
    institutionName: false,
    institutionType: false,
    country: false,
    institutionLogo: false,
    password: false,
    confirmPassword: false,
    recoveryEmail: false,
    recoveryPhone: false,
  });

  const { mutate, isPending } = useMutation({
    mutationFn: createAccountUri,

    onSuccess: (data) => {
      setCreateAccount({
        fullName: "",
        email: "",
        phone: "",
        institutionName: "",
        institutionType: "",
        country: "",
        institutionLogo: "",
        password: "",
        confirmPassword: "",
        recoveryEmail: "",
        recoveryPhone: "",
      });

      setDidEdit({
        fullName: false,
        email: false,
        phone: false,
        institutionName: false,
        institutionType: false,
        country: false,
        institutionLogo: false,
        password: false,
        confirmPassword: false,
        recoveryEmail: false,
        recoveryPhone: false,
      });

      // router.push("/?mode=verify-email");

      router.push(
        `/?mode=verify-email&email=${encodeURIComponent(createAccount.email)}`,
      );
    },

    onError: (error: unknown) => {
      const waitTime = getRetryAfter(error);

      if (waitTime !== null) {
        setRetryAfter(waitTime);
        toast.error(
          `Too many registration attempts. Please try again in ${formatWait(waitTime)}.`,
        );
        return;
      }

      toast.error(getErrorMessage(error));

      setServerErrors((error as any)?.response?.data?.errors || {});
    },
  });

  const validationErrors = validateCreateAccountData(createAccount, step);

  const getFieldError = (field: keyof createAccountTypes) => {
    if (didEdit[field]) {
      return validationErrors[field];
    }

    return serverErrors[field];
  };

  const inputBlurHandler = (identifier: keyof createAccountTypes) => {
    setDidEdit((prev) => ({
      ...prev,
      [identifier]: true,
    }));
  };

  const inputChangeHandler = (
    inputIdentifier: keyof createAccountTypes,
    value: string,
  ) => {
    setCreateAccount((prev) => ({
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

  const handleSubmit = () => {
    const validationErrors = validateCreateAccountData(createAccount, step);

    setDidEdit((prev) => ({
      ...prev,
      ...Object.fromEntries(
        Object.keys(validationErrors).map((field) => [field, true]),
      ),
    }));

    if (Object.values(validationErrors).some((error) => error !== "")) {
      return;
    }

    if (step < 4) {
      setStep((prev) => prev + 1);
      return;
    }

    if (retryAfter > 0) {
      toast.error(`Please wait ${formatWait(retryAfter)} before trying again.`);
      return;
    }

    mutate(createAccount);
  };

  return (
    <div className="space-y-8">
      <CreateAccountStep currentStep={step} />

      <div className="space-y-2">
        <h1 className="text-3xl font-bold md:text-5xl">
          Let’s start with you.
        </h1>
        <p className="text-xs md:text-sm text-muted">
          Create your demo administrator account.
        </p>
      </div>

      <form className="space-y-8">
        <div className="space-y-8 min-h-72">
          {step === 1 && (
            <>
              <Input
                icon={<Mail size={15} />}
                type="text"
                label="Your full name"
                placeholder="Your full name"
                name="fullName"
                value={createAccount.fullName}
                onChange={(event) =>
                  inputChangeHandler("fullName", event?.target.value)
                }
                onBlur={() => inputBlurHandler("fullName")}
                hasError={getFieldError("fullName")}
              />

              <Input
                icon={<Mail size={15} />}
                type="email"
                label="Email"
                placeholder="you@email.com"
                name="email"
                value={createAccount.email}
                onChange={(event) =>
                  inputChangeHandler("email", event?.target.value)
                }
                onBlur={() => inputBlurHandler("email")}
                hasError={getFieldError("email")}
              />

              <Input
                icon={<Mail size={15} />}
                type="tel"
                label="Phone Number"
                placeholder="0596498006"
                name="phone"
                value={createAccount.phone}
                onChange={(event) =>
                  inputChangeHandler("phone", event?.target.value)
                }
                onBlur={() => inputBlurHandler("phone")}
                hasError={getFieldError("phone")}
              />
            </>
          )}

          {step === 2 && (
            <>
              <Input
                icon={<Mail size={15} />}
                type="text"
                label="Institution name"
                placeholder="Your institution name"
                name="institutionName"
                value={createAccount.institutionName}
                onChange={(event) =>
                  inputChangeHandler("institutionName", event?.target.value)
                }
                onBlur={() => inputBlurHandler("institutionName")}
                hasError={getFieldError("institutionName")}
              />

              <div className="flex flex-col w-full gap-4 sm:flex-row">
                <SelectInput
                  width="w-full"
                  name="institutionType"
                  value={createAccount.institutionType}
                  onChange={(value) =>
                    inputChangeHandler("institutionType", value)
                  }
                  options={institutions}
                  label="Institution type"
                  placeholder="Select type"
                  hasError={getFieldError("institutionType")}
                />

                <SelectInput
                  width="w-full"
                  name="country"
                  value={createAccount.country}
                  onChange={(value) => inputChangeHandler("country", value)}
                  options={countries}
                  label="Country"
                  placeholder="Select country"
                  hasError={getFieldError("country")}
                />
              </div>

              <InstitutionLogoUpload
                value={createAccount.institutionLogo}
                onChange={(url) => inputChangeHandler("institutionLogo", url)}
              />
            </>
          )}

          {step === 3 && (
            <>
              <Input
                icon={<Mail size={15} />}
                type="password"
                label="Password"
                placeholder="Your full name"
                name="password"
                value={createAccount.password}
                onChange={(event) =>
                  inputChangeHandler("password", event?.target.value)
                }
                onBlur={() => inputBlurHandler("password")}
                hasError={getFieldError("password")}
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword((prev) => !prev)}
              />

              <Input
                icon={<Mail size={15} />}
                type="password"
                label="Confirm Password"
                placeholder="Enter your password"
                name="confirmPassword"
                value={createAccount.confirmPassword}
                onChange={(event) =>
                  inputChangeHandler("confirmPassword", event?.target.value)
                }
                onBlur={() => inputBlurHandler("confirmPassword")}
                hasError={getFieldError("confirmPassword")}
                showPassword={showConfirmPassword}
                onTogglePassword={() => setShowConfirmPassword((prev) => !prev)}
              />

              <div className="flex flex-col w-full gap-4 sm:flex-row">
                <Input
                  icon={<Mail size={15} />}
                  type="email"
                  label="Recovery email (optional)"
                  placeholder="you@email.com"
                  name="recoveryEmail"
                  value={createAccount.recoveryEmail}
                  onChange={(event) =>
                    inputChangeHandler("recoveryEmail", event?.target.value)
                  }
                  onBlur={() => inputBlurHandler("recoveryEmail")}
                  hasError={getFieldError("recoveryEmail")}
                />
                <Input
                  icon={<Mail size={15} />}
                  type="tel"
                  label="Recovery number (optional)"
                  placeholder="0596498006"
                  name="recoveryPhone"
                  value={createAccount.recoveryPhone}
                  onChange={(event) =>
                    inputChangeHandler("recoveryPhone", event?.target.value)
                  }
                  onBlur={() => inputBlurHandler("recoveryPhone")}
                  hasError={getFieldError("recoveryPhone")}
                />
              </div>
            </>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <section className="p-4 space-y-4 border rounded-xl border-border bg-card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <UserRound size={18} className="text-primary" />
                    <h3 className="font-semibold">Personal Information</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex items-center gap-1 text-xs font-medium text-primary"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted">Full name</p>
                    <p className="text-sm font-medium">
                      {createAccount.fullName || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted">Email</p>
                    <p className="text-sm font-medium break-all">
                      {createAccount.email || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted">Phone number</p>
                    <p className="text-sm font-medium">
                      {createAccount.phone || "Not provided"}
                    </p>
                  </div>
                </div>
              </section>

              <section className="p-5 space-y-4 border rounded-xl border-border bg-card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 size={18} className="text-primary" />
                    <h3 className="font-semibold">Institution Information</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="flex items-center gap-1 text-xs font-medium text-primary"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted">Institution name</p>
                    <p className="text-sm font-medium">
                      {createAccount.institutionName || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted">Institution type</p>
                    <p className="text-sm font-medium">
                      {createAccount.institutionType || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted">Country</p>
                    <p className="text-sm font-medium">
                      {createAccount.country || "Not provided"}
                    </p>
                  </div>
                </div>
              </section>

              <section className="p-5 space-y-4 border rounded-xl border-border bg-card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={18} className="text-primary" />
                    <h3 className="font-semibold">Security Information</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex items-center gap-1 text-xs font-medium text-primary"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted">Password</p>
                    <p className="text-sm font-medium">••••••••••</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted">Recovery email</p>
                    <p className="text-sm font-medium break-all">
                      {createAccount.recoveryEmail || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted">Recovery phone</p>
                    <p className="text-sm font-medium">
                      {createAccount.recoveryPhone || "Not provided"}
                    </p>
                  </div>
                </div>
              </section>

              <p className="text-xs text-muted">
                Please review your information before creating your RollCall
                account.
              </p>
            </div>
          )}
        </div>
      </form>

      <div className="flex items-center justify-between gap-8">
        {step !== 1 && (
          <button
            type="button"
            onClick={() => setStep((prev) => Math.max(prev - 1, 1))}
            className="px-5 py-2 text-sm font-medium transition-all duration-200 ease-in-out border rounded-md cursor-pointer border-border bg-primary/5 text-primary hover:border-primary hover:bg-primary hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Prev
          </button>
        )}

        <Button
          isLoading={isPending}
          onClick={handleSubmit}
          disabled={isPending || retryAfter > 0}
        >
          {retryAfter > 0
            ? `Try again in ${formatWait(retryAfter)}`
            : step === 4
              ? "Create Account"
              : "Continue"}
        </Button>
      </div>

      <p className="text-xs">
        {retryAfter > 0 && (
          <div className="space-y-2 text-center">
            <p className="text-sm text-muted">
              You can try creating your account again in
            </p>

            <p className="mt-1 text-sm font-bold tabular-nums">
              {Countdown(retryAfter)}
            </p>
          </div>
        )}
      </p>

      <p className="text-xs text-center text-muted md:text-sm">
        Already have a workspace?{" "}
        <Link href="/" className="font-bold text-primary">
          Sign in
        </Link>
      </p>
    </div>
  );
}
