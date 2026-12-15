import type { Metadata } from "next";
import { connection } from "next/server";
import { SingaporeEasterLanding } from "@/components/marketplace/singapore-easter-landing";

export const metadata: Metadata = {
  title: "Singapore Easter Package 2027 from Nigeria | TBIL",
  description: "6 days, 5 nights in Singapore, 26–31 March 2027. Visa, return flight, 4-star hotel and tours included. Chat with TBIL on WhatsApp.",
};

export default async function SingaporeEasterPage() {
  await connection();
  return <SingaporeEasterLanding serverNow={new Date().toISOString()} />;
}
