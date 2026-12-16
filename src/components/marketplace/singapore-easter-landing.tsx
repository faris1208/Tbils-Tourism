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
    const inactivityDelay = 60_000;
    let redirectTimer: number | undefined;
    let countdownTimer: number | undefined;

    const redirectToWhatsApp = () => window.location.assign(bookingUrl);

    const resetInactivityTimer = () => {
      window.clearTimeout(redirectTimer);
      window.clearInterval(countdownTimer);

      const deadline = Date.now() + inactivityDelay;
      setSecondsRemaining(60);
      countdownTimer = window.setInterval(() => {
        setSecondsRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
      }, 250);
      redirectTimer = window.setTimeout(redirectToWhatsApp, inactivityDelay);
    };

    const activityEvents = ["pointerdown", "keydown", "touchstart"] as const;
    resetInactivityTimer();
    activityEvents.forEach((eventName) => window.addEventListener(eventName, resetInactivityTimer, { passive: true }));

    return () => {
      window.clearTimeout(redirectTimer);
      window.clearInterval(countdownTimer);
      activityEvents.forEach((eventName) => window.removeEventListener(eventName, resetInactivityTimer));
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
        <span>Reserve your Singapore spot</span>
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
          <a href={doubleBookingUrl} className="singapore-campaign__price-cta">Book double occupancy</a>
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
      <a href={finalBookingUrl} className="singapore-campaign__final-cta">Reserve my Singapore spot</a>
    </section>
  </main>;
}
