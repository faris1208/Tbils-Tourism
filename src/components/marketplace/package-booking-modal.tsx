"use client";

import { FormEvent, useEffect, useId, useState } from "react";
import type { CurrentDeal } from "@/lib/current-deals";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import styles from "./package-booking-modal.module.css";

type PackageBookingModalProps = {
  deal: CurrentDeal;
  onClose: () => void;
};

const bookingLine = "2348132656354";

export function PackageBookingModal({ deal, onClose }: PackageBookingModalProps) {
  const titleId = useId();
  const [isPreparing, setIsPreparing] = useState(false);

  useEffect(() => {
    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", closeWithEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeWithEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsPreparing(true);
    const form = new FormData(event.currentTarget);
    const message = [
      "Hello TBIL, I would like to plan this package.",
      `Package: ${deal.title}`,
      `Destination: ${deal.destination}`,
      `Package dates: ${deal.dates}`,
      `Rate: ${deal.doublePrice}${deal.priceLabel ? ` (${deal.priceLabel})` : ""}`,
      "",
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Email: ${form.get("email") || "Not provided"}`,
      `Travellers: ${form.get("travellers")}`,
      `Preferred travel date: ${form.get("travelDate") || deal.dates}`,
      `Budget: ${form.get("budget") || "Not specified"}`,
      `Notes: ${form.get("notes") || "None"}`,
    ].join("\n");

    window.open(`https://wa.me/${bookingLine}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setIsPreparing(false);
  };

  return <div className={styles.backdrop} role="presentation" onMouseDown={onClose}>
    <section className={styles.modal} role="dialog" aria-modal="true" aria-labelledby={titleId} onMouseDown={(event) => event.stopPropagation()}>
      <button className={styles.close} type="button" onClick={onClose} aria-label="Close booking form">×</button>
      <div className={styles.heading}>
        <p>TBIL · package planning</p>
        <h2 id={titleId}>Plan this journey.</h2>
        <span>Share a few details and a TBIL travel expert will continue the conversation on WhatsApp.</span>
      </div>

      <div className={styles.packageSummary}>
        <span>Selected package</span>
        <strong>{deal.title}</strong>
        <small>{deal.destination} · {deal.duration} · {deal.dates}</small>
        <b>{deal.priceLabel ?? "From"} <em>{deal.doublePrice}</em></b>
      </div>

      <form className={styles.form} onSubmit={submit}>
        <label className={styles.full}>Full name<input name="name" autoComplete="name" required placeholder="Ada Ojo" /></label>
        <label>Phone / WhatsApp<input name="phone" autoComplete="tel" inputMode="tel" required placeholder="0801 234 5678" /></label>
        <label>Email <i>Optional</i><input name="email" autoComplete="email" inputMode="email" placeholder="you@email.com" /></label>
        <label>Number of travellers<input name="travellers" type="number" inputMode="numeric" min="1" required defaultValue="2" /></label>
        <label>Preferred travel date<input name="travelDate" placeholder={deal.dates} /></label>
        <label className={styles.full}>Budget range <i>Optional</i><select name="budget" defaultValue=""><option value="">Prefer not to say</option><option>Under ₦1,000,000</option><option>₦1,000,000–₦2,000,000</option><option>₦2,000,000–₦4,000,000</option><option>₦4,000,000+</option></select></label>
        <label className={`${styles.full} ${styles.notes}`}>Notes <i>Optional</i><textarea name="notes" rows={3} placeholder="Special requests, room preferences or questions…" /></label>
        <button className={styles.submit} type="submit" disabled={isPreparing}><WhatsAppIcon />{isPreparing ? "Opening WhatsApp…" : "Continue on WhatsApp"}<span aria-hidden="true">↗</span></button>
      </form>
    </section>
  </div>;
}
