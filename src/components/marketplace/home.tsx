import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { CurrentDeals } from "./current-deals";
import { HeroSlideshow } from "./hero-slideshow";
import { TripEnquiryForm } from "./trip-enquiry-form";
import styles from "./home.module.css";

const destinations = ["Dubai", "Doha", "Singapore", "London", "Cape Town", "Istanbul", "Bali"];

const services = [
  ["01", "Flight booking", "Smart domestic and international flight options, coordinated around your itinerary."],
  ["02", "Hotel stays", "The right room, location and pace for the way you want to travel."],
  ["03", "Holiday packages", "Thoughtful escapes that bring your stay, transfers and experiences together."],
  ["04", "Visa support", "Clear guidance through the documents, timing and next steps for your destination."],
  ["05", "Tours & experiences", "City days, local culture and memorable moments planned around your group."],
  ["06", "Travel insurance", "Practical cover to help you travel with more confidence."],
];

const faqs = [
  ["What is included in a TBIL holiday package?", "Each package clearly lists what is included — typically accommodation, breakfast, transfers and the activities named. Flights and visa support are included only where the package says so."],
  ["Can you help with visas?", "Yes. Share your destination and travel dates in the enquiry form and the TBIL team will explain the documents and timeline for your trip."],
  ["Can I pay for my trip in instalments?", "Flexible payment guidance is available for eligible trips. Ask the team for a plan based on your destination, dates and traveller details."],
  ["I have not chosen a destination yet. Can I still enquire?", "Absolutely. Select Other, tell us the kind of trip you want in the notes, and TBIL will help you narrow down the options."],
];

const contactOptions = [
  ["WhatsApp", "0813 265 6354", "https://wa.me/2348132656354"],
  ["Plan with an expert", "Start your trip conversation", "https://wa.me/2348132656354?text=Hello%20TBIL%2C%20I%27d%20like%20help%20planning%20a%20trip."],
  ["Travel support", "Clear answers before you book", "https://wa.me/2348132656354?text=Hello%20TBIL%2C%20I%20have%20a%20travel%20question."],
];

export function Home() {
  return <div className={styles.page}>
    <section className={`${styles.hero} concierge-hero`}>
      <HeroSlideshow />
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Holiday packages from Nigeria</p>
          <h1>The world is yours to explore.</h1>
          <p className={styles.heroLead}>Premium travel packages, seamless booking and memorable holiday experiences — thoughtfully planned around the way you want to see the world.</p>
          <div className={styles.heroActions}>
            <Link href="/holidays">Explore live packages <span aria-hidden="true">↗</span></Link>
            <a href="#plan-your-trip">Plan a custom trip</a>
          </div>
          <dl className={styles.heroProof}>
            <div><dt>Visa</dt><dd>Guidance from start to finish</dd></div>
            <div><dt>Travel</dt><dd>Flights, stays and experiences</dd></div>
            <div><dt>People</dt><dd>Real help on WhatsApp</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section className={`${styles.ticker} concierge-ticker`} aria-label="Destinations TBIL can help you explore">
      <p className={styles.screenReader}>Destinations: {destinations.join(", ")}.</p>
      <div className={styles.tickerViewport} aria-hidden="true">
        <div className={styles.tickerTrack}>{[...destinations, ...destinations].map((destination, index) => <span className={index >= destinations.length ? styles.tickerDuplicate : undefined} key={`${destination}-${index}`}>✦ {destination}</span>)}</div>
      </div>
    </section>

    <CurrentDeals />

    <section className={styles.introduction}>
      <div className={styles.narrow}>
        <p className={styles.kicker}>A travel partner, not just a booking link</p>
        <h2>Every part of the journey, covered.</h2>
        <p>From the first question to your return home, TBIL brings flights, stays, visas and experiences into one considered plan.</p>
      </div>
      <div className={styles.trustStrip}>
        <p><b>Clear planning</b><span>Know what comes next before you commit.</span></p>
        <p><b>Flexible guidance</b><span>Shape the trip around your timing and budget.</span></p>
        <p><b>Human support</b><span>Speak directly with a TBIL travel expert.</span></p>
      </div>
    </section>

    <section className={`${styles.services} concierge-services`} aria-labelledby="services-title">
      <div className={styles.servicesLead}>
        <div>
          <p className={styles.kicker}>The TBIL difference</p>
          <h2 id="services-title">Travel should feel effortless.</h2>
        </div>
        <div className={styles.servicesMessage}>
          <span>01 — Travel concierge</span>
          <p>Tell us where you want to go. We bring the right flights, stays and experiences into one clear plan — then stay with you through the journey.</p>
          <a href="#plan-your-trip">Start planning <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className={styles.serviceGrid}>
        {services.map(([number, title, copy]) => <article key={title}>
          <span>{number}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>)}
      </div>
    </section>

    <section className={styles.spotlight}>
      <div className={styles.spotlightImage} role="img" aria-label="Singapore skyline beside Marina Bay at sunset" />
      <div className={styles.spotlightCopy}>
        <p className={styles.kicker}>Featured departure · March 2027</p>
        <h2>Singapore is calling.</h2>
        <p>Six days of city lights, iconic sights, easy visa support and a clear itinerary — arranged by one travel team.</p>
        <div className={styles.spotlightMeta}><span>6 days · 5 nights</span><b>From ₦3,200,000</b></div>
        <Link href="/packages/singapore-easter-2027">View the Singapore package <span aria-hidden="true">↗</span></Link>
      </div>
    </section>

    <section className={`${styles.faq} concierge-faq`} aria-labelledby="faq-title">
      <div className={styles.faqIntro}>
        <p className={styles.kicker}>Useful to know</p>
        <h2 id="faq-title">Questions before you book.</h2>
        <p>Not sure where to begin? Start with these, then share the rest of your plans with TBIL.</p>
      </div>
      <div className={styles.faqList}>{faqs.map(([question, answer]) => <details key={question}>
        <summary>{question}<span aria-hidden="true">+</span></summary>
        <p>{answer}</p>
      </details>)}</div>
    </section>

    <section id="plan-your-trip" className={`${styles.close} concierge-close`} aria-labelledby="close-title">
      <div className={styles.closeCopy}>
        <p className={styles.kicker}>Get in touch</p>
        <h2 id="close-title">Let’s plan your <em>next</em> adventure.</h2>
        <p>Our travel experts are ready to turn an idea into a clear, considered journey — from quick bookings to tailored holiday plans.</p>
        <div className={styles.closeContacts}>
          {contactOptions.map(([label, value, href], index) => <a href={href} key={label} target="_blank" rel="noreferrer">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p><b>{label}</b><strong>{value}</strong></p>
            <i aria-hidden="true"><WhatsAppIcon /></i>
          </a>)}
        </div>
      </div>
      <TripEnquiryForm idPrefix="closing-trip" title="Plan a custom trip." />
    </section>
  </div>;
}
