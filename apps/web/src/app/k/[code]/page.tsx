import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { accountsOpen } from "@/lib/accounts";
export default async function ShortCodePage({ params }: { params: { code: string } }) {
  if (!accountsOpen()) notFound();
  const kard = await prisma.kard.findUnique({ where: { shortCode: params.code.toUpperCase(), active: true }, select: { username: true } });
  if (!kard) notFound();
  redirect(`/${kard.username}`);
}
