"use client";

import { useEffect, useState } from "react";
import { campaign, whatsappUrl } from "@/lib/singapore-campaign.mjs";

const inclusions = [
  "Visa",
  "4-star hotel",
  "Airport transfer",
  "Return flight",
  "Breakfast",
  "Half-day city tour",
  "Gardens by the Bay",
  "Universal Studios tour",
];

const bookingSteps = [
  ["Step 1", "Send us a WhatsApp message"],
  ["Step 2", "Confirm your room and traveller details"],
  ["Step 3", "Receive your payment and document guide"],
];

function WhatsAppIcon() {
  return <svg className="singapore-campaign__whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M20.52 3.48A11.88 11.88 0 0 0 12.08 0C5.54 0 .23 5.3.23 11.84c0 2.09.55 4.13 1.59 5.92L.13 23.88l6.26-1.64a11.8 11.8 0 0 0 5.68 1.45h.01c6.53 0 11.84-5.3 11.84-11.84 0-3.16-1.23-6.12-3.4-8.37ZM12.08 21.7a9.85 9.85 0 0 1-5.03-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.84 9.84 0 1 1 8.36 4.61Zm5.4-7.37c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.46a9.08 9.08 0 0 1-1.66-2.06c-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.08 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.08-.12-.27-.2-.57-.35Z" />
  </svg>;
}

export function SingaporeEasterLanding({ serverNow }: { serverNow: string }) {
  const [secondsRemaining, setSecondsRemaining] = useState(60);
  const now = new Date(serverNow);
  const earlyBird = now.getTime() <= new Date(campaign.deadline).getTime();
  const doublePrice = campaign.prices.double[earlyBird ? "early" : "normal"];
  const singlePrice = campaign.prices.single[earlyBird ? "early" : "normal"];
  const bookingUrl = whatsappUrl({
    line: "line-1",
    code: "SG-CAMPAIGN",
    now,
    soldOut: campaign.soldOut,
  });
  const doubleBookingUrl = whatsappUrl({ line: "line-1", code: "SG-DOUBLE", room: "double", now, soldOut: campaign.soldOut });
  const singleBookingUrl = whatsappUrl({ line: "line-1", code: "SG-SINGLE", room: "single", now, soldOut: campaign.soldOut });
  const finalBookingUrl = whatsappUrl({ line: "line-1", code: "SG-FINAL", now, soldOut: campaign.soldOut });

  useEffect(() => {
    const redirectDelay = 60_000;
    const deadline = Date.now() + redirectDelay;
    const countdownTimer = window.setInterval(() => {
      setSecondsRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    }, 250);
    const redirectTimer = window.setTimeout(() => {
      setSecondsRemaining(0);
      window.location.assign(bookingUrl);
    }, redirectDelay);

    return () => {
      window.clearTimeout(redirectTimer);
      window.clearInterval(countdownTimer);
    };
  }, [bookingUrl]);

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
        <span className="singapore-campaign__cta-title"><WhatsAppIcon /><span>Reserve your Singapore spot</span></span>
        <small>Chat with TBIL on WhatsApp · {campaign.lines["line-1"].display}</small>
      </a>
    </section>
    <p className="singapore-campaign__redirect-notice" role="status" aria-live="polite">Need help booking? We’ll open WhatsApp in <b>{secondsRemaining}</b>s.</p>
    <section className="singapore-campaign__offer" aria-labelledby="singapore-offer-title">
      <div className="singapore-campaign__offer-inner">
        <div className="singapore-campaign__offer-copy">
          <p className="singapore-campaign__eyebrow">Lagos departure · 26–31 March 2027</p>
          <h1 id="singapore-offer-title">Easter in <em>Singapore.</em></h1>
          <p>Six days of city lights, iconic sights and easy travel planning — arranged by TBIL from your visa application to your return flight.</p>
        </div>
        <div className="singapore-campaign__price-card">
          <p>{earlyBird ? "Early bird from" : "Package price from"}</p>
          <strong>₦{doublePrice.toLocaleString("en-NG")}</strong>
          <span>double occupancy</span>
          {earlyBird && <div><b>₦{campaign.prices.double.normal.toLocaleString("en-NG")}</b> normal price</div>}
          <small>{earlyBird ? "Early bird ends 31 January 2027" : "Travel dates: 26–31 March 2027"}</small>
          <a href={doubleBookingUrl} className="singapore-campaign__price-cta"><WhatsAppIcon /><span>Book double occupancy</span></a>
          <a href={singleBookingUrl} className="singapore-campaign__secondary-link">Prefer a single room? From ₦{singlePrice.toLocaleString("en-NG")}</a>
        </div>
      </div>
    </section>
    <section className="singapore-campaign__details" aria-label="Singapore package details">
      <div className="singapore-campaign__details-inner">
        <article>
          <p className="singapore-campaign__eyebrow">Your package includes</p>
          <h2>Everything taken care of.</h2>
          <ul>{inclusions.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article>
          <p className="singapore-campaign__eyebrow">A simple booking journey</p>
          <h2>From message to boarding.</h2>
          <ol>{bookingSteps.map(([step, detail]) => <li key={step}><span>{step}</span>{detail}</li>)}</ol>
        </article>
      </div>
    </section>
    <section className="singapore-campaign__final">
      <p>Ready for an Easter to remember?</p>
      <h2>Your Singapore story starts here.</h2>
      <a href={finalBookingUrl} className="singapore-campaign__final-cta"><WhatsAppIcon /><span>Reserve my Singapore spot</span></a>
    </section>
  </main>;
}
