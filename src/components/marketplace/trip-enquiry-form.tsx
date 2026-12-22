"use client";

import { ChangeEvent, FormEvent, useState, useSyncExternalStore } from "react";
import {
  HOME_WHATSAPP_NUMBER,
  tripEnquiryWhatsAppUrl,
  validateTripEnquiry,
  type TripEnquiryInput,
} from "@/lib/trip-enquiry.mjs";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import styles from "./trip-enquiry-form.module.css";

type TripEnquiryFormProps = {
  idPrefix: string;
  title: string;
  compact?: boolean;
};

const initialValues: Required<TripEnquiryInput> = {
  name: "",
  phone: "",
  email: "",
  destination: "",
  travelType: "",
  travelDates: "",
  travellers: "",
  budget: "",
  notes: "",
};

const destinations = ["Dubai", "Doha", "Singapore", "Cape Town", "Istanbul", "Bali", "London", "Other"];
const travelTypes = ["Holiday package", "Flights", "Hotel stay", "Visa support", "Group trip", "Custom itinerary"];
const budgets = ["Under ₦1,000,000", "₦1,000,000–₦2,000,000", "₦2,000,000–₦4,000,000", "₦4,000,000+", "I need guidance"];
const subscribeToHydration = () => () => {};
const getClientHydrationState = () => true;
const getServerHydrationState = () => false;

export function TripEnquiryForm({ idPrefix, title, compact = false }: TripEnquiryFormProps) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);
  const hydrated = useSyncExternalStore(subscribeToHydration, getClientHydrationState, getServerHydrationState);

  const updateValue = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const field = event.target.name as keyof TripEnquiryInput;
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const remaining = { ...current };
      delete remaining[field];
      return remaining;
    });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateTripEnquiry(values);
    setErrors(validation.errors);

    if (validation.valid) {
      const whatsappUrl = tripEnquiryWhatsAppUrl(values);
      setPreparedWhatsAppUrl(whatsappUrl);
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  };

  const fieldProps = (field: keyof TripEnquiryInput) => ({
    id: `${idPrefix}-${field}`,
    name: field,
    value: values[field],
    onChange: updateValue,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${idPrefix}-${field}-error` : undefined,
  });

  const error = (field: keyof TripEnquiryInput) => errors[field] && (
    <span id={`${idPrefix}-${field}-error`} className={styles.error} role="alert">{errors[field]}</span>
  );

  return <section className={`${styles.shell} ${compact ? styles.compact : ""}`} aria-labelledby={`${idPrefix}-title`}>
    <div className={styles.intro}>
      <p>Tailored travel, clearly planned</p>
      <h2 id={`${idPrefix}-title`}>{title}</h2>
      {!compact && <span>Tell us where you want to go. A TBIL travel expert will guide the next step on WhatsApp.</span>}
    </div>
    <p className={styles.status} aria-live="polite">{preparedWhatsAppUrl ? <>Your message is ready. If WhatsApp did not open, use the retry link below.</> : <>Need a quick answer? TBIL is on WhatsApp at <b>+234 813 265 6354</b>.</>}</p>
    <form className={styles.form} method="post" noValidate onSubmit={submit}>
      <fieldset className={styles.fieldset} disabled={!hydrated}>
      <div className={styles.grid}>
        <label className={styles.field}>Your name<input autoComplete="name" placeholder="Ada Ojo" {...fieldProps("name")} />{error("name")}</label>
        <label className={styles.field}>WhatsApp number<input autoComplete="tel" inputMode="tel" placeholder="0801 234 5678" {...fieldProps("phone")} />{error("phone")}</label>
        <label className={styles.field}>Email address <em>Optional</em><input autoComplete="email" inputMode="email" placeholder="you@example.com" {...fieldProps("email")} /></label>
        <label className={styles.field}>Destination<select {...fieldProps("destination")}><option value="">Select destination</option>{destinations.map((destination) => <option key={destination}>{destination}</option>)}</select>{error("destination")}</label>
        <label className={styles.field}>What do you need?<select {...fieldProps("travelType")}><option value="">Select travel type</option>{travelTypes.map((travelType) => <option key={travelType}>{travelType}</option>)}</select>{error("travelType")}</label>
        <label className={styles.field}>When would you like to travel?<input placeholder="e.g. 26–31 March 2027" {...fieldProps("travelDates")} />{error("travelDates")}</label>
        <label className={styles.field}>How many are travelling?<input inputMode="numeric" min="1" placeholder="2" type="number" {...fieldProps("travellers")} />{error("travellers")}</label>
        <label className={styles.field}>Your budget <em>Optional</em><select {...fieldProps("budget")}><option value="">Select a range</option>{budgets.map((budget) => <option key={budget}>{budget}</option>)}</select></label>
        <label className={`${styles.field} ${styles.notes}`}>Anything else we should know? <em>Optional</em><textarea rows={3} placeholder="Interests, hotel preference, group details…" {...fieldProps("notes")} /></label>
      </div>
      <div className={styles.actions}>
        <button type="submit">Send my trip enquiry <span aria-hidden="true">↗</span></button>
      </div>
      </fieldset>
      <a className={styles.whatsappFallback} href={preparedWhatsAppUrl ?? `https://wa.me/${HOME_WHATSAPP_NUMBER}`}><WhatsAppIcon />{preparedWhatsAppUrl ? "Retry your prepared WhatsApp message" : "Chat directly on WhatsApp"}</a>
    </form>
  </section>;
}
