"use client";

import { useState } from "react";
import Link from "next/link";

import CreateAccountStep from "@/components/create-account-step";
import Input from "@/components/input";
import SelectInput from "@/components/select-input";
import Button from "@/components/button";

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
  const [institutionType, setInstitutionType] = useState("");
  const [country, setCountry] = useState("");

  const [createAccount, setCreateAccount] = useState({
    fullName: "",
    email: "",
    phone: "",
    institutionName: "",
    institutionType: "",
    country: "",
    password: "",
    confirmPassword: "",
    recoveryEmail: "",
    recoveryPhone: "",
  });

  const handleContinue = () => {
    if (step < 4) {
      setStep((prev) => prev + 1);
    } else {
      // Handle account creation here
      console.log("Create account:", createAccount);
    }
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
              />

              <Input
                icon={<Mail size={15} />}
                type="email"
                label="Email"
                placeholder="you@email.com"
              />

              <Input
                icon={<Mail size={15} />}
                type="tel"
                label="Phone Number"
                placeholder="0596498006"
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
              />

              <div className="flex flex-col w-full gap-4 sm:flex-row">
                <SelectInput
                  width="w-full"
                  name="institutionType"
                  value={institutionType}
                  onChange={setInstitutionType}
                  options={institutions}
                  label="Institution type"
                  placeholder="Select type"
                />

                <SelectInput
                  width="w-full"
                  name="country"
                  value={country}
                  onChange={setCountry}
                  options={countries}
                  label="Country"
                  placeholder="Select country"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Institution logo{" "}
                  <span className="text-muted">(optional)</span>
                </label>

                <Input
                  type="file"
                  accept="image/png, image/jpeg, image/svg+xml, image/webp"
                />

                <p className="text-xs text-muted">
                  Upload your institution logo (PNG, JPG, SVG or WebP).
                </p>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <Input
                icon={<Mail size={15} />}
                type="password"
                label="Password"
                placeholder="Your full name"
              />

              <Input
                icon={<Mail size={15} />}
                type="password"
                label="Confirm Password"
                placeholder="Enter your password"
              />

              <div className="flex flex-col w-full gap-4 sm:flex-row">
                <Input
                  icon={<Mail size={15} />}
                  type="email"
                  label="Recovery email (optional)"
                  placeholder="you@email.com"
                />
                <Input
                  icon={<Mail size={15} />}
                  type="tel"
                  label="Recovery number (optional)"
                  placeholder="0596498006"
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
          onClick={handleContinue}
          label={` ${step === 4 ? "Create Account" : "Continue"}`}
        />
      </div>

      <p className="text-xs text-center text-muted md:text-sm">
        Already have a workspace?{" "}
        <Link href="/" className="font-bold text-primary">
          Sign in
        </Link>
      </p>
    </div>
  );
}
