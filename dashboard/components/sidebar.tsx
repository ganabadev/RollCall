"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

import Button from "./shared/button";
import ListItem from "./list-items";

import {
  GlobeCode,
  LogOut,
  LayoutDashboard,
  BellRing,
  QrCode,
  BookOpen,
  Users,
  GraduationCap,
  FileDatabase,
  ChartNoAxesCombined,
  CreditCard,
  Settings,
} from "lucide-react";

const overView = [
  {
    label: "Overview",
    icon: LayoutDashboard,
    href: "/dashboard",
  },

  {
    label: "QR Session",
    icon: QrCode,
    href: "/qr-sessions",
  },

  {
    label: "Days",
    icon: BookOpen,
    href: "/days",
  },

  {
    label: "Students",
    icon: Users,
    href: "/students",
  },

  {
    label: "Lectures",
    icon: GraduationCap,
    href: "/lectures",
  },

  {
    label: "Attendance Record",
    icon: FileDatabase,
    href: "/attendance",
  },
  {
    label: "Report",
    icon: ChartNoAxesCombined,
    href: "/reports",
  },
];

const Others = [
  {
    label: "Billings",
    icon: CreditCard,
    href: "/billings",
  },

  {
    label: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

export default function SideBar() {
  const pathname = usePathname();

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="fixed top-0 bottom-0 left-0 z-50 flex-col hidden overflow-y-auto transition-all duration-300 border-r shadow-sm w-60 border-border bg-card lg:flex">
      <div className="flex items-center gap-2 p-4">
        <div className="relative flex items-center justify-center w-10 h-10 overflow-hidden font-bold text-white rounded-full shrink-0">
          <Image
            src="https://res.cloudinary.com/ganaba/image/upload/v1798484981/logo_black_opvlkt.png"
            alt="logo"
            fill
            sizes="80px"
            quality={90}
            className="object-cover object-top"
          />
        </div>
        <div>
          <h1 className="font-black truncate ">RollCall</h1>
          <p className="text-xs text-muted">Work space</p>
        </div>
      </div>

      <div className="w-full h-px bg-primary/10" />

      <div className="flex-1 min-h-0 p-4 space-y-4 overflow-y-auto scrollbar-yellow">
        {overView.map((item) => (
          <ListItem
            isActive={isRouteActive(item.href)}
            key={item.href}
            label={item.label}
            icon={item.icon}
            href={item.href}
          />
        ))}
        <div className="bg-primary/10 w-full h-0.5" />

        {Others.map((item) => (
          <ListItem
            isActive={isRouteActive(item.href)}
            key={item.href}
            label={item.label}
            icon={item.icon}
            href={item.href}
          />
        ))}
      </div>

      <div className="p-4 border-t border-border">
        <Button
        // icon={<LogOut size={15} />}
        // onClick={() => void logout()}
        >
          Log out
        </Button>
      </div>
    </aside>
  );
}
