import { Suspense } from "react";
import AuthPage from "./auth-page";

export default function page() {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <AuthPage />
    </Suspense>
  );
}
