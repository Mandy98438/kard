"use client";

import Link from "next/link";
import { KardLogo } from "@/components/kard/kard-logo";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f6f3ee] p-6 text-center text-black">
      <div className="w-full max-w-[420px] rounded-[24px] bg-white p-8 shadow-[var(--shadow-xl)]">
        <KardLogo size="md" isDark={false} className="mx-auto mb-10 justify-center" />
        <h1 className="mb-3 text-3xl font-medium">This page didn&apos;t load</h1>
        <p className="mb-8 text-sm text-[#666]">Something went wrong on our side. Try again in a moment.</p>
        <div className="flex justify-center gap-3">
          <button onClick={reset} className="rounded-[24px] bg-[#ff6600] px-6 py-3 text-sm font-medium text-black">Try again</button>
          <Link href="/" className="rounded-[24px] border border-black px-6 py-3 text-sm font-medium">Go home</Link>
        </div>
      </div>
    </main>
  );
}
