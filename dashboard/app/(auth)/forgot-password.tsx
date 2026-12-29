import Link from "next/link";

import Input from "@/components/shared/input";
import Button from "@/components/shared/button";

import { Mail, MoveLeft, ShieldCheck } from "lucide-react";

export default function ForgotPassword() {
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

      <Input
        icon={<Mail size={15} />}
        type="email"
        label="Email address"
        placeholder="your@gmail.com"
      />

      <Button>Send reset link</Button>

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
