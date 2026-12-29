import Link from "next/link";

import Input from "@/components/shared/input";
import Button from "@/components/shared/button";

import { Mail, LockKeyhole, ShieldCheck } from "lucide-react";

export default function Signin() {
  return (
    <div className="space-y-8">
      <div className="space-y-2 md:space-y-4">
        <h1 className="text-2xl font-black md:text-5xl">Welcome back.</h1>
        <p className="text-xs md:text-sm text-muted">
          A little less admin. A little more possibility.
        </p>
      </div>

      <form className="space-y-8">
        <Input
          icon={<Mail size={15} />}
          type="text"
          label="Email Address"
          placeholder="your@email.com"
        />
        <Input
          icon={<LockKeyhole size={15} />}
          type="password"
          label="Password"
          placeholder="your password"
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

        <Button>Signin</Button>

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
