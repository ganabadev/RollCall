import Link from "next/link";

import Input from "@/components/input";
import Button from "@/components/button";

import { LockKeyhole, MoveLeft, ShieldCheck, KeyRound } from "lucide-react";

export default function NewPassword() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10">
        <KeyRound className="text-primary" />
      </div>

      <div className="space-y-2">
        <h1 className="text-5xl font-black">Set a new password.</h1>
        <p className="text-muted">
          Choose a new password and enter it again to confirm.
        </p>
      </div>

      <Input
        icon={<LockKeyhole size={15} />}
        type="password"
        label="New password"
        placeholder="Enter new password"
      />

      <Input
        icon={<LockKeyhole size={15} />}
        type="password"
        label="Confirm password"
        placeholder="Confirm new password"
      />

      <Button label="Reset Password" />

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
