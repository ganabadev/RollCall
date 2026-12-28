"use client";

import SideBar from "./sidebar";
import Header from "./header";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen overflow-hidden">
      <Header />

      <SideBar />

      <div className="h-[calc(100vh-4rem)] mt-20 min-h-0 lg:ml-60 overflow-y-auto scrollbar-yellow pb-8">
        <main className="flex-1 min-w-0 min-h-0 p-4">{children}</main>
      </div>
    </div>
  );
}
