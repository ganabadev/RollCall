import { Suspense } from "react";
import DashboardShell from "@/components/dashboard-shell";
import { requireUser } from "@/util/require-user";
import Loader from "@/components/shared/loader";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center gap-2 h-screen text-sm text-muted">
          <Loader /> <p>Loading…</p>
        </div>
      }
    >
      <ProtectedShell>{children}</ProtectedShell>
    </Suspense>
  );
}

async function ProtectedShell({ children }: { children: React.ReactNode }) {
  await requireUser();

  return <DashboardShell>{children}</DashboardShell>;
}
