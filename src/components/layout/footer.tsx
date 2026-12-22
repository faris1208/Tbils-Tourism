"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

const groups = [
  { title: "Explore", links: ["Holiday Packages", "Tours", "Experiences", "Destinations"] },
  { title: "Plan your trip", links: ["Flights", "Hotels", "Transfers", "Visa Assistance"] },
  { title: "TBIL", links: ["About", "Contact", "Blog", "Careers"] },
];

const whatsappUrl = "https://wa.me/2348132656354?text=Hello%20TBIL%2C%20I%27d%20like%20help%20planning%20a%20trip.";

export function Footer() {
  const pathname = usePathname();
  const slug = (label: string) => `/${label.toLowerCase().replaceAll(" ", "-")}`;

  if (pathname === "/qatar" || pathname === "/packages/singapore-easter-2027") return null;

  return <footer className="market-footer">
    <div className="market-footer__grid">
      <div className="market-footer__brand">
        <p className="market-footer__eyebrow">Travel, thoughtfully arranged</p>
        <Link href="/" className="market-footer__logo">T<span>B</span>ILS</Link>
        <p>Thoughtful travel plans, clear guidance and a real team to help you feel ready to go.</p>
        <a className="market-footer__chat" href={whatsappUrl}><WhatsAppIcon />Chat with TBIL on WhatsApp <span aria-hidden="true">↗</span></a>
        <small>+234 813 265 6354</small>
      </div>
      {groups.map((group) => <div key={group.title} className="market-footer__group">
        <h2>{group.title}</h2>
        {group.links.map((label) => <Link key={label} href={label === "Holiday Packages" ? "/holidays" : slug(label)}>{label}</Link>)}
      </div>)}
    </div>
    <div className="market-footer__bottom">
      <span>© 2026 TBILS. All rights reserved.</span>
      <span><Link href="/terms">Terms</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/cookies">Cookies</Link></span>
    </div>
  </footer>;
}
