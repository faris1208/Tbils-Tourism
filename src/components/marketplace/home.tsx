import Link from "next/link";
import { PackageCard } from "./package-card";
import { TripEnquiryForm } from "./trip-enquiry-form";
import { packages } from "@/lib/packages";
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

const guides = [
  ["Before you choose a destination", "How to match your trip to the kind of break you actually need."],
  ["Planning your visa timeline", "Why starting early makes a world of difference to your travel plans."],
  ["Travelling well as a group", "A few decisions that make group travel feel effortless for everyone."],
];

const faqs = [
  ["What is included in a TBIL holiday package?", "Each package clearly lists what is included — typically accommodation, breakfast, transfers and the activities named. Flights and visa support are included only where the package says so."],
  ["Can you help with visas?", "Yes. Share your destination and travel dates in the enquiry form and the TBIL team will explain the documents and timeline for your trip."],
  ["Can I pay for my trip in instalments?", "Flexible payment guidance is available for eligible trips. Ask the team for a plan based on your destination, dates and traveller details."],
  ["I have not chosen a destination yet. Can I still enquire?", "Absolutely. Select Other, tell us the kind of trip you want in the notes, and TBIL will help you narrow down the options."],
];

const whatsappUpdatesUrl = "https://wa.me/2348132656354?text=Hello%20TBIL%2C%20I%27d%20like%20to%20receive%20your%20travel%20updates%20on%20WhatsApp.";

export function Home() {
  return <div className={styles.page}>
    <section className={`${styles.hero} concierge-hero`}>
      <div className={styles.heroBackdrop} />
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Travel, made personal</p>
          <h1>The world is closer than you think.</h1>
          <p className={styles.heroLead}>From your first question to your return flight, TBIL handles the details that turn a good idea into a well-planned journey.</p>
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
        <div className={styles.heroForm}>
          <TripEnquiryForm idPrefix="hero-trip" title="Let’s plan your next escape." compact />
        </div>
      </div>
    </section>

    <section className={`${styles.ticker} concierge-ticker`} aria-label="Destinations TBIL can help you explore">
      <p className={styles.screenReader}>Destinations: {destinations.join(", ")}.</p>
      <div className={styles.tickerViewport} aria-hidden="true">
        <div className={styles.tickerTrack}>{[...destinations, ...destinations].map((destination, index) => <span className={index >= destinations.length ? styles.tickerDuplicate : undefined} key={`${destination}-${index}`}>✦ {destination}</span>)}</div>
      </div>
    </section>

    <section className={styles.introduction}>
      <div className={styles.narrow}>
        <p className={styles.kicker}>A travel partner, not just a booking link</p>
        <h2>Every part of the journey, covered.</h2>
        <p>TBIL brings flights, stays, visas and experiences into one considered plan — so your trip feels exciting long before it feels complicated.</p>
      </div>
      <div className={styles.trustStrip}>
        <p><b>Clear planning</b><span>Know what comes next before you commit.</span></p>
        <p><b>Flexible guidance</b><span>Shape the trip around your timing and budget.</span></p>
        <p><b>Human support</b><span>Speak directly with a TBIL travel expert.</span></p>
      </div>
    </section>

    <section className={`${styles.services} concierge-services`} aria-labelledby="services-title">
      <div className={styles.sectionHeading}>
        <p className={styles.kicker}>What TBIL takes care of</p>
        <h2 id="services-title">A smoother way to see more.</h2>
      </div>
      <div className={styles.serviceGrid}>
        {services.map(([number, title, copy]) => <article key={title}>
          <span>{number}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>)}
      </div>
    </section>

    <section className={`${styles.packages} concierge-packages`} aria-labelledby="packages-title">
      <div className={styles.sectionHeadingRow}>
        <div>
          <p className={styles.kicker}>A few places to begin</p>
          <h2 id="packages-title">Journeys worth making time for.</h2>
        </div>
        <Link href="/holidays">See all holiday packages <span aria-hidden="true">↗</span></Link>
      </div>
      <div className={styles.packageGrid}>{packages.slice(0, 3).map((item) => <PackageCard key={item.slug} item={item} />)}</div>
    </section>

    <section className={styles.spotlight}>
      <div className={styles.spotlightImage} role="img" aria-label="Singapore skyline beside Marina Bay at sunset" />
      <div className={styles.spotlightCopy}>
        <p className={styles.kicker}>TBIL travel dispatch</p>
        <h2>Singapore is calling this Easter.</h2>
        <p>Six days of city lights, iconic sights, easy visa support and thoughtful travel planning — all arranged in one package.</p>
        <Link href="/packages/singapore-easter-2027">Explore Singapore Easter 2027 <span aria-hidden="true">↗</span></Link>
      </div>
    </section>

    <section className={`${styles.guides} concierge-guides`} aria-labelledby="guides-title">
      <div className={styles.sectionHeadingRow}>
        <div>
          <p className={styles.kicker}>TBIL field notes</p>
          <h2 id="guides-title">Travel better before you take off.</h2>
        </div>
        <a href={whatsappUpdatesUrl}>Get travel updates on WhatsApp <span aria-hidden="true">↗</span></a>
      </div>
      <div className={styles.guideGrid}>{guides.map(([title, copy], index) => <article key={title}>
        <span>0{index + 1}</span>
        <h3>{title}</h3>
        <p>{copy}</p>
        <a href="#plan-your-trip">Talk it through with TBIL <span aria-hidden="true">↗</span></a>
      </article>)}</div>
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
        <p className={styles.kicker}>Your next chapter starts here</p>
        <h2 id="close-title">Tell us where you want to go.</h2>
        <p>Whether you have every detail mapped out or only a feeling you want to follow, TBIL will help build the trip around you.</p>
      </div>
      <TripEnquiryForm idPrefix="closing-trip" title="Start your travel conversation." />
    </section>
  </div>;
}
