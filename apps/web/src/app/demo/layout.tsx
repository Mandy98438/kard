import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Demo",
  description: "See a live example of a Kard. Change its look, save the contact, or scan the QR code.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
