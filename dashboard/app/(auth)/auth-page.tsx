"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";

import { Check, ShieldKeyhole } from "lucide-react";

// import { ThemeToggleCompact } from "@/components/shared/toggle-theme";
import Signin from "./signin";
import CreateAccount from "./create-account";
import ForgotPassword from "./forgot-password";
import NewPassword from "./new-password";
import VerifyEmail from "./verify-email";
import RequireResetToken from "./require-reset-token";

const dummyData = [
  { id: 1, label: "Less admin, more impact" },
  { id: 2, label: "A clearer picture of your campus" },
  { id: 3, label: "A workspace that’s yours" },
];

export default function AuthPage() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "signin";
  return (
    <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <section className="relative flex-col hidden p-8 overflow-hidden text-white lg:flex isolate gap-14 bg-linear-to-br from-primary-dark/95 via-primary to-primary/30 md:p-12">
        <div className="absolute inset-0 -z-10 bg-black/10" />

        <div className="flex items-center gap-2">
          <div className="p-1 rounded-md bg-primary/70">
            <Image
              src="https://res.cloudinary.com/ganaba/image/upload/v1798387673/logo_jn1qy8.png"
              alt="RollCall logo"
              width={28}
              height={28}
              priority
              className="object-contain"
            />
          </div>
          <h1 className="text-xl font-semibold">RollCall.</h1>
        </div>

        <div className="space-y-8 font-medium">
          <p>EVERY PRESENCE MATTERS</p>

          <h1 className="text-5xl font-black">
            More connection. <br />
            Less roll call.
          </h1>

          <p className="text-white/70">
            A simpler way to manage attendance. <br />A little more time for
            what really matters.
          </p>
        </div>

        <div className="w-full max-w-100 rotate-[-4deg] rounded-3xl border border-border bg-white p-8 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-1 rounded-md bg-primary/10">
                <Image
                  src="https://res.cloudinary.com/ganaba/image/upload/v1798387647/qrcode_zbnccq.png"
                  alt="RollCall logo"
                  width={38}
                  height={38}
                  priority
                  className="object-contain"
                />
              </div>

              <div>
                <p className="font-semibold text-black">
                  One scan. You’re here.
                </p>
                <p className="mt-1 text-xs text-muted">
                  Attendance, made effortless.
                </p>
              </div>
            </div>

            <span className="w-2 h-2 rounded-full bg-primary" />
          </div>

          <div className="flex items-center justify-center py-4">
            <Image
              src="https://res.cloudinary.com/ganaba/image/upload/v1798387647/qrcode_zbnccq.png"
              alt="Attendance QR code"
              width={100}
              height={100}
              priority
              className="object-contain"
            />
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["ET", "NW", "OJ"].map((initials) => (
                  <div
                    key={initials}
                    className="flex items-center justify-center w-8 h-8 text-xs font-semibold border-2 rounded-full border-primary/10 bg-primary"
                  >
                    {initials}
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted">+42 students checked in</p>
            </div>

            <div className="absolute top-0 flex items-center gap-2 px-4 py-3 w-60 left-40 rounded-xl bg-primary rotate-4">
              <span className="flex items-center justify-center rounded-full w-7 h-7 bg-white/20">
                <ShieldKeyhole size={15} />
              </span>
              <span className="text-xs font-semibold">
                Every check-in counts
              </span>
            </div>
          </div>

          <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
            <div className="h-full w-[72%] rounded-full bg-primary" />
          </div>
        </div>

        <div className="z-10 space-y-3 text-white/70">
          {dummyData.map((data) => (
            <div key={data.id} className="flex items-center gap-4">
              <Check size={15} />
              <p>{data.label}</p>
            </div>
          ))}
        </div>

        <p className="z-10 mt-auto text-sm text-white/70">
          Built for institutions. Made for people.
        </p>

        <div className="absolute rounded-full bottom-10 bg-primary/20 w-50 h-50" />
        <div className="absolute rounded-full top-6 right-6 bg-primary/20 w-50 h-50" />
      </section>

      <section className="relative flex items-center justify-center min-h-screen p-8 overflow-hidden bg-background isolate">
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-primary/5 via-background to-primary/10" />

        {/* <header className="absolute z-20 top-6 right-8">
          <ThemeToggleCompact />
        </header> */}

        <div
          className="absolute inset-0 -z-10 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="absolute rounded-full -top-24 -right-24 w-80 h-80 bg-primary/10 blur-3xl" />
        <div className="absolute rounded-full -bottom-24 -left-24 w-80 h-80 bg-primary/10 blur-3xl" />

        <div className="absolute top-[15%] left-[10%] w-3 h-3 rounded-full bg-primary/30" />
        <div className="absolute top-[25%] right-[12%] w-2 h-2 rounded-full bg-primary/40" />
        <div className="absolute bottom-[20%] right-[15%] w-4 h-4 rounded-full border-2 border-primary/20" />

        <div className="relative z-10 w-full max-w-lg">
          {mode === "signin" && <Signin />}
          {mode === "create-account" && <CreateAccount />}
          {mode === "forgot-password" && <ForgotPassword />}
          {mode === "new-password" && (
            <RequireResetToken>
              <NewPassword />
            </RequireResetToken>
          )}
          {mode === "verify-email" && <VerifyEmail />}
        </div>

        <div className="absolute left-0 right-0 flex items-center justify-center gap-2 text-xs bottom-6 text-muted/60">
          <span className="w-8 h-px bg-border" />
          <span>SECURE ACCESS · ROLLCALL</span>
          <span className="w-8 h-px bg-border" />
        </div>
      </section>
    </main>
  );
}
