import { type NextRequest, NextResponse } from "next/server";
import QRCode from "qrcode";
import { prisma } from "@/lib/db";
import { accountsOpen } from "@/lib/accounts";
import { isDemoUsername } from "@/lib/demo-kard";
import { SITE_URL } from "@/lib/site";

export async function GET(req: NextRequest, { params }: { params: { username: string } }) {
  const username = params.username.toLowerCase();
  const found = isDemoUsername(username) || (accountsOpen() && (await prisma.kard.findUnique({ where: { username, active: true }, select: { id: true } })));
  if (!found) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const url = `${SITE_URL}/${username}`;
  try {
    const buf = await QRCode.toBuffer(url, { errorCorrectionLevel: "M", type: "png", width: 400, margin: 2, color: { dark: "#000000", light: "#FFFFFF" } });
    return new NextResponse(new Uint8Array(buf), {
      headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400", "Content-Disposition": `inline; filename="${username}-qr.png"` },
    });
  } catch { return NextResponse.json({ error: "QR generation failed" }, { status: 500 }); }
}
