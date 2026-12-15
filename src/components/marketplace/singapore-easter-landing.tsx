import { campaign, whatsappUrl } from "@/lib/singapore-campaign.mjs";

export function SingaporeEasterLanding({ serverNow }: { serverNow: string }) {
  const bookingUrl = whatsappUrl({
    line: "line-1",
    code: "SG-CAMPAIGN",
    now: new Date(serverNow),
    soldOut: campaign.soldOut,
  });

  return <main className="singapore-campaign" aria-label="Singapore Easter 2027 travel package">
    <section className="singapore-campaign__creative" aria-label="Singapore Easter 2027 campaign details">
      <picture>
        <source media="(max-width: 767px)" srcSet="/singapore/singapore-easter-2027-travel-package-mobile.webp" />
        <source media="(min-width: 768px) and (max-width: 1199px) and (orientation: landscape)" srcSet="/singapore/singapore-easter-2027-travel-package-tablet-landscape.webp" />
        <source media="(max-width: 1199px)" srcSet="/singapore/singapore-easter-2027-travel-package-tablet.webp" />
        <img src="/singapore/singapore-easter-2027-travel-package-desktop.webp" alt="TBIL Singapore Easter 2027 travel package with dates, rates and inclusions" />
      </picture>
    </section>
    <section className="singapore-campaign__booking" aria-label="Book the Singapore Easter package">
      <a href={bookingUrl} className="singapore-campaign__cta">
        <span>Reserve your Singapore spot</span>
        <small>Chat with TBIL on WhatsApp · {campaign.lines["line-1"].display}</small>
      </a>
    </section>
  </main>;
}
