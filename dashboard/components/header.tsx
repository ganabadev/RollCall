"use client";

import Image from "next/image";
import Link from "next/link";

import { ThemeToggleCompact } from "./shared/toggle-theme";

import { Settings, Bell, GraduationCap } from "lucide-react";

export default function Header() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-20 gap-4 px-4 border-b shadow-sm border-border bg-card lg:left-60">
      <div className="flex items-center gap-2 md:hidden">
        <div className="w-10 h-10 bg-primary/10">
          <GraduationCap size={15} />
        </div>
        <div>
          <h1 className="text-sm font-black">Apex Global Publishers</h1>
          <p className="text-xs text-muted">Admin Console</p>
        </div>
      </div>

      <div className="items-center justify-between flex-1 hidden gap-4 md:flex">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary/10">
            <GraduationCap size={20} />
          </div>
          <div>
            <h1 className="font-black text-text">House of Faith</h1>

            <p className="text-sm text-muted">
              Here is what is happening across your institution today.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/settings"
            type="button"
            aria-label="Settings"
            className="flex items-center justify-center w-10 h-10 transition-colors cursor-pointer shrink-0 rounded-xl text-muted hover:bg-hover hover:text-primary"
          >
            <Settings size={20} strokeWidth={1.8} />
          </Link>

          <ThemeToggleCompact />

          <Bell size={20} strokeWidth={1.8} />

          <div className="w-0.5 h-10 bg-primary/10" />

          <div className="relative flex items-center justify-center w-10 h-10 overflow-hidden text-sm font-bold text-white rounded-full shadow-sm shrink-0 bg-primary ring-1 ring-primary/10">
            <Image
              src="https://res.cloudinary.com/ganaba/image/upload/v1798491984/Ganaba_mct6bg_srwfv1.jpg"
              alt="profile picture"
              fill
              sizes="80px"
              quality={90}
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 md:hidden">
        <ThemeToggleCompact />
        {/* <Drawer /> */}
      </div>
    </div>
  );
}
