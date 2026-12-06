import type { Metadata } from "next";
import { Suspense } from "react";
import { SignIn } from "@/components/SignIn";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function SignInPage() {
  return (
    <main className="signin-wrap">
      <Suspense fallback={<div className="signin-card" aria-busy />}>
        <SignIn />
      </Suspense>
    </main>
  );
}
