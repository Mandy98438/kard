import { Suspense } from "react";
import { type Metadata } from "next";
import { accountsOpen } from "@/lib/accounts";
import { authOptions } from "@/lib/auth";
import { SignInForm } from "./signin-form";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  // Without a mail key the magic link is only written to the server log.
  const email = Boolean(process.env.RESEND_API_KEY) || process.env.NODE_ENV !== "production";
  const oauth = authOptions.providers.map((p) => p.id).filter((id) => id !== "email");
  return (
    <Suspense fallback={null}>
      <SignInForm open={accountsOpen()} email={email} oauth={oauth} />
    </Suspense>
  );
}
