import Link from "next/link";

import Input from "@/components/input";
import Button from "@/components/button";

import { Mail, MoveLeft, ShieldCheck } from "lucide-react";

export default function ForgotPassword() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10">
        <Mail className="text-primary" />
      </div>

      <div className="space-y-2">
        <h1 className="text-5xl font-black">Forgot your password?</h1>
        <p className="text-muted">
          It happens. Enter your email address to request a password reset{" "}
          <br /> link.
        </p>
      </div>

      <Input
        icon={<Mail size={15} />}
        type="email"
        label="Email address"
        placeholder="your@gmail.com"
      />

      <Button label="Send reset link" />

      <div className="flex items-center justify-center gap-4 cursor-pointer text-muted hover:text-primary">
        <MoveLeft size={15} />
        <Link href="/" className="font-bold text-primary">
          Back to sign in
        </Link>
      </div>

      <div className="flex items-start gap-2 p-4 text-xs bg-primary-light/10 rounded-2xl">
        <ShieldCheck size={15} className="text-primary" />
        <p className="text-primary">
          Page preview only. No email is sent and no password is saved. Please{" "}
          <br />
          use made-up details.
        </p>
      </div>
    </div>
  );
}
