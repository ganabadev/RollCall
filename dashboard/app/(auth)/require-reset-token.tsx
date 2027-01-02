"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { verifyTokenUri } from "@/util/http";
import Loader from "@/components/shared/loader";

export default function RequireResetToken({
  children,
}: {
  children: ReactNode;
}) {
  const token = useSearchParams().get("token");
  const router = useRouter();

  const { isSuccess, isError, isPending } = useQuery({
    queryKey: ["reset-token", token],
    queryFn: () => verifyTokenUri(token!),
    enabled: !!token,
    retry: false,
    staleTime: Infinity,
    gcTime: 0,
  });

  useEffect(() => {
    if (token && !isError) return;

    if (isError) {
      toast.error("We couldn't verify that reset link. Request a new one.", {
        toastId: "reset-link",
      });
    }

    router.replace("/?mode=forgot-password");
  }, [token, isError, router]);

  if (!token || isError) return null;

  if (isPending) {
    return (
      <div className="flex min-h-75 flex-col items-center justify-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <Loader />
        </div>

        <div className="space-y-1 text-center">
          <p className="font-bold text-primary">Verifying your reset link</p>
          <p className="text-xs text-muted">
            Please wait while we verify your link...
          </p>
        </div>
      </div>
    );
  }

  if (!isSuccess) {
    return <p className="text-sm text-muted">Checking your reset link…</p>;
  }

  return <>{children}</>;
}
