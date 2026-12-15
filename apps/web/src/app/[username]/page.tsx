import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { generateCardMetadata } from "@/lib/metadata";
import { accountsOpen } from "@/lib/accounts";
import { isUsername } from "@/lib/validations";
import { SaveContactButton } from "@/components/kard/save-contact-button";
import { VerifiedBadge } from "@/components/kard/verified-badge";
import { type KardMode } from "@/components/kard/kardModes";
import { KardCard } from "@/components/kard/kard-card";

interface Props { params: { username: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return generateCardMetadata(params.username);
}

async function getKard(username: string) {
  // Anything that could never be a card (favicon.ico, a stray path) is a plain 404.
  if (!isUsername(username) || !accountsOpen()) return null;
  const normalized = username.toLowerCase();

  const kard = await prisma.kard.findUnique({
    where: { username: normalized, active: true },
    include: {
      links: { orderBy: { order: "asc" } },
      user: { include: { verification: true } },
    },
  });

  if (!kard) return null;
  void incrementViewCount(kard.id).catch(() => {});
  return kard;
}

async function incrementViewCount(kardId: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const analytics = await prisma.kardAnalytics.upsert({
    where: { kardId },
    update: { totalViews: { increment: 1 } },
    create: { kardId, totalViews: 1 },
  });

  await prisma.dailyView.upsert({
    where: {
      analyticsId_date: {
        analyticsId: analytics.id,
        date: today,
      },
    },
    update: { views: { increment: 1 } },
    create: {
      analyticsId: analytics.id,
      date: today,
      views: 1,
    },
  });
}

export default async function KardViewerPage({ params }: Props) {
  const kard = await getKard(params.username);
  if (!kard) notFound();

  // Check if session user is the owner
  const session = await getServerSession(authOptions);
  const isOwner = session?.user?.id === kard.user?.id;

  // Minimal shows one link. Only Personal cards hand over email and phone.
  const links = kard.mode === "MINIMAL" ? kard.links.slice(0, 1) : kard.links;
  const personal = kard.mode === "PERSONAL";
  const theme = kard.theme.toLowerCase() as KardMode;

  const socials = {
    linkedin: links.find((l) => l.type.toLowerCase() === "linkedin")?.url,
    twitter: links.find((l) => l.type.toLowerCase() === "twitter" || l.type.toLowerCase() === "x")?.url,
    github: links.find((l) => l.type.toLowerCase() === "github")?.url,
    instagram: links.find((l) => l.type === "INSTAGRAM")?.url,
    custom: links.find((l) => l.type === "CUSTOM")?.url,
  };

  return (
    <main className="page-reveal min-h-screen bg-[#f6f3ee] p-4 text-black">
      <div className="kard-container flex min-h-screen flex-col items-center justify-center gap-5 py-10">
        <KardCard
          name={`${kard.firstName} ${kard.lastName}`}
          role={kard.headline}
          company={kard.company ?? ""}
          photoUrl={kard.avatarUrl ?? undefined}
          kardId={kard.username}
          socials={socials}
          showEdit={isOwner}
          theme={theme}
          badge={<VerifiedBadge level={kard.user?.verification?.level ?? 0} isDark={theme !== "light"} />}
        />
        <SaveContactButton
          className="max-w-[320px]"
          isDark={false}
          kard={{ firstName: kard.firstName, lastName: kard.lastName, headline: kard.headline, company: kard.company, avatarUrl: kard.avatarUrl, email: personal ? kard.email : null, phone: personal ? kard.phone : null, links }}
        />
      </div>
    </main>
  );
}

