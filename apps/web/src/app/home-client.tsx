"use client";

import Link from "next/link";
import { KardLogo } from "@/components/kard/kard-logo";
import { TextLoop } from "@/components/core/text-loop";
import { InView } from "@/components/core/in-view";
import { Spotlight } from "@/components/core/spotlight";
import KardDemoCarousel from "@/components/kard/kard-demo-carousel";
import { Kard } from "@/components/kard/Kard";
import { SAMPLES } from "@/components/kard/samples";
import { KARD_MODES, type KardMode } from "@/components/kard/kardModes";
import { motion } from "motion/react";
import {
  Contact,
  Eye,
  Link2,
  QrCode,
  ShieldCheck,
  SunMoon,
} from "lucide-react";

const steps = [
  { step: "01", title: "Build your Kard", desc: "Add a photo, what you do, and the links you want people to have." },
  { step: "02", title: "Share it", desc: "Show the QR code in person, or send the link." },
  { step: "03", title: "Keep it current", desc: "Change it once. The link and the QR code stay the same." },
];

const features = [
  { title: "One link", text: "Your card has its own address. It opens in any browser, so nobody needs an app.", icon: Link2, tone: "bg-[#f6f3ee]" },
  { title: "QR and short code", text: "Scan it with a phone camera. Every card also has a short KRD code.", icon: QrCode, tone: "bg-[#ebfef6]" },
  { title: "Save contact", text: "One tap downloads a contact file that phones and computers can open.", icon: Contact, tone: "bg-[#fff7ed]" },
  { title: "Choose what shows", text: "Minimal shows one link, Professional shows them all, and Personal adds email and phone to the saved contact.", icon: Eye, tone: "bg-white" },
  { title: "Verified badge", text: "Connect an account such as GitHub or Google and the card shows a badge.", icon: ShieldCheck, tone: "bg-[#f6f1fe]" },
  { title: "Three looks", text: "Dark, light, or glass, which takes its colours from your photo.", icon: SunMoon, tone: "bg-[#eef7ff]" },
];

const LOOKS: { mode: KardMode; sample: (typeof SAMPLES)[number] }[] = [
  { mode: "dark", sample: SAMPLES[2] },
  { mode: "light", sample: SAMPLES[4] },
  { mode: "glass", sample: SAMPLES[5] },
];

export default function HomeClient({ accountsOpen }: { accountsOpen: boolean }) {
  const start = accountsOpen ? { href: "/auth/signin", label: "Create your Kard" } : { href: "/demo", label: "See the demo" };
  return (
    <main className="page-reveal min-h-screen bg-black text-black pt-24 md:pt-28">

      {/* ── Hero ── */}
      <section className="overflow-hidden bg-black px-5 py-16 text-white md:px-12 md:py-24 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex min-w-0 max-w-xl flex-col">
              <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
                One card. Every connection.
              </h1>
              <div className="mt-7 text-base text-white/70 md:text-lg flex items-center gap-1.5 justify-start">
                <span>Built for</span>
                <TextLoop
                  className="font-medium text-white overflow-y-clip h-7"
                  transition={{ type: "spring", stiffness: 900, damping: 80, mass: 10 }}
                  variants={{
                    initial: { y: 20, rotateX: 90, opacity: 0, filter: "blur(4px)" },
                    animate: { y: 0, rotateX: 0, opacity: 1, filter: "blur(0px)" },
                    exit: { y: -20, rotateX: -90, opacity: 0, filter: "blur(4px)" },
                  }}
                >
                  <span>meetups</span>
                  <span>interviews</span>
                  <span>hackathons</span>
                  <span>first handshakes</span>
                </TextLoop>
              </div>
              <p className="mt-3 max-w-md text-base md:text-lg text-white/70 leading-relaxed">
                A digital identity card you share with one link or QR code, and update in one place.
              </p>
              <div className="mt-10 flex gap-4 items-center flex-wrap">
                <Link href={start.href} className="glow-cta inline-flex items-center justify-center rounded-full bg-[#ff6600] px-8 py-3 text-base font-semibold text-black">
                  {start.label}
                </Link>
                <Link href={accountsOpen ? "/demo" : "#how-it-works"} className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3 text-base font-medium text-white hover:border-white">
                  {accountsOpen ? "See the demo" : "How it works"}
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full min-w-0 max-w-[430px]">
              <div className="absolute -right-8 -top-8 h-44 w-44 rounded-full border border-[#aa8855]/40" />
              <div className="absolute -bottom-10 -left-10 h-56 w-56 rounded-full border border-[#5c2999]/35" />
              <div className="spotlight-card inview-pop relative rounded-[24px] bg-[#f6f3ee] p-4 text-black sm:p-6 shadow-[rgba(0,0,0,0.5)_0px_16px_32px_0px] overflow-hidden">
                <Spotlight
                  className="from-orange-500/10 via-orange-600/5 to-transparent blur-2xl"
                  size={140}
                />
                <KardDemoCarousel />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="px-5 md:px-12 lg:px-24 py-20 md:py-28 bg-[#f6f3ee]">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-10 text-3xl font-bold tracking-tight md:text-4xl">How it works</h2>
          <InView
            viewOptions={{ once: true, margin: "0px 0px -150px 0px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {steps.map((item) => (
                <motion.div
                  key={item.step}
                  variants={{
                    hidden: { opacity: 0, scale: 0.9, y: 30, filter: "blur(8px)" },
                    visible: { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col gap-3 rounded-2xl bg-white p-7"
                >
                  <p className="text-sm font-bold text-[#b34700]">{item.step}</p>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="leading-relaxed text-[#555]">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </InView>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="px-5 md:px-12 lg:px-24 py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-10 text-3xl font-bold tracking-tight md:text-4xl">What you get</h2>
          <InView
            viewOptions={{ once: true, margin: "0px 0px -150px 0px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={{
                    hidden: { opacity: 0, scale: 0.92, y: 25, filter: "blur(6px)" },
                    visible: { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }
                  }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={`${feature.tone} feature-reveal-card relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-[#e5e5e5] p-6`}
                >
                  <Spotlight
                    className="from-orange-500/10 via-orange-600/5 to-transparent blur-xl"
                    size={120}
                  />
                  <div className="feature-icon flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#555] shadow-[var(--shadow-sm)] relative z-10">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="relative z-10 text-lg font-semibold">{feature.title}</h3>
                  <p className="relative z-10 leading-relaxed text-[#555]">{feature.text}</p>
                </motion.div>
              ))}
            </div>
          </InView>
        </div>
      </section>

      {/* ── Looks ── */}
      <section className="overflow-hidden bg-[#f6f3ee] px-5 py-20 md:px-12 md:py-28 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Dark, light or glass</h2>
          <p className="mt-3 text-[#555]">These are sample cards with made-up people.</p>
        </div>
        <div className="-mx-5 mt-10 flex max-w-6xl snap-x scroll-px-5 gap-6 overflow-x-auto px-5 pb-16 md:-mx-12 md:px-12 xl:mx-auto xl:justify-between xl:overflow-visible xl:px-0 xl:pb-0">
          {LOOKS.map(({ mode, sample }) => (
            <figure key={mode} className="w-[300px] shrink-0 snap-start sm:w-[320px]">
              <Kard mode={mode} imageUrl={sample.photo} name={sample.name} title={sample.role} company={sample.company} barcodeId={sample.kardId} />
              <figcaption className="mt-4 text-sm font-medium">{KARD_MODES[mode].label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── Privacy ── */}
      <section className="bg-black px-5 py-20 text-white md:px-12 md:py-28 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">No ads, and no tracking cookies.</h2>
          <p className="mt-5 max-w-xl leading-relaxed text-white/70 md:text-lg">
            Opening a card adds one to its view count. That count doesn&apos;t say who looked.{" "}
            <Link href="/privacy" className="text-white underline underline-offset-4">Read the privacy policy</Link>
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#ff6600] px-5 py-20 text-black md:px-12 md:py-24 lg:px-24">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">{accountsOpen ? "Make your own" : "Try a working card"}</h2>
            <p className="mt-3 text-lg">{accountsOpen ? "It's free, for up to 2 cards." : "Change its look, save the contact, or scan its QR code."}</p>
          </div>
          <Link href={start.href} className="inline-flex rounded-full bg-black px-8 py-3 text-base font-semibold text-white hover:bg-[#222]">{start.label}</Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="px-5 md:px-12 lg:px-24 py-8 bg-black text-white">
        <div className="max-w-6xl mx-auto flex flex-col items-center justify-between gap-4 sm:flex-row">
          <KardLogo size="sm" isDark />
          <div className="flex items-center gap-5 text-sm text-gray-400">
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <a href="https://mayankumrey.pages.dev" className="hover:text-white">Made by Mayank</a>
          </div>
        </div>
      </footer>

    </main>
  );
}