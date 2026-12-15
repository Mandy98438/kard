import { landingMetadata } from "@/lib/metadata";
import { accountsOpen } from "@/lib/accounts";
import HomeClient from "./home-client";
import KardNav from "@/components/core/KardNav";

export const metadata = landingMetadata;

export default function HomePage() {
  const open = accountsOpen();
  return (
    <>
      <KardNav accountsOpen={open} />
      <HomeClient accountsOpen={open} />
    </>
  );
}
