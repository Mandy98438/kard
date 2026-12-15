import Link from "next/link";
import { accountsOpen } from "@/lib/accounts";
import { getDemoKard } from "@/lib/demo-kard";
import { DemoCard } from "./demo-card";

export default function DemoPage() {
  return (
    <main className="page-reveal min-h-screen bg-[#f6f3ee] text-black">
      <div className="kard-container flex min-h-screen flex-col items-center justify-center py-10">
        <Link href="/" className="mb-6 text-sm text-[#555] underline-offset-4 hover:text-black hover:underline">Back to Kard</Link>
        <h1 className="mb-6 text-3xl font-bold tracking-tight">A working Kard</h1>
        <DemoCard kard={getDemoKard()} />
        {accountsOpen() && (
          <Link href="/auth/signin" className="glow-cta mt-10 inline-flex rounded-full bg-[#ff6600] px-7 py-3 text-sm font-semibold text-black">
            Create your Kard
          </Link>
        )}
      </div>
    </main>
  );
}
