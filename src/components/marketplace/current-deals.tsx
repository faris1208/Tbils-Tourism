"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { currentDeals, type CurrentDeal } from "@/lib/current-deals";
import { PackageBookingModal } from "./package-booking-modal";

const whatsappUrl = (title: string) => `https://wa.me/2348132656354?text=${encodeURIComponent(`Hello TBIL, I'm interested in ${title}. Please send me the details.`)}`;

export function CurrentDeals() {
  const [selectedDeal, setSelectedDeal] = useState<CurrentDeal | null>(null);

  return <>
    <section className="current-deals bg-[#061f43] px-6 py-24 text-white" aria-labelledby="current-deals-title">
    <div className="current-deals__intro mx-auto max-w-3xl text-center">
      <p className="flex items-center justify-center gap-3 text-xs font-black uppercase tracking-[.22em] text-[#edc86f]"><span className="h-px w-9 bg-current" />TBIL · Current deals<span className="h-px w-9 bg-current" /></p>
      <h2 id="current-deals-title" className="mt-5 font-serif text-[clamp(2.45rem,11vw,3.25rem)] leading-[.9] tracking-[-.065em] sm:text-[clamp(2.9rem,4.8vw,4.8rem)] sm:leading-[.88]">Journeys worth <em className="text-[#f28a23]">taking.</em></h2>
      <span className="mx-auto mt-5 block max-w-xl text-base leading-relaxed text-slate-200">Clear naira prices, considered inclusions and dates worth planning for.</span>
    </div>
    <div className="current-deals__grid mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
      {currentDeals.map((deal) => <article className="current-deal-card overflow-hidden rounded-2xl border border-[#d8923d]/60 bg-[#083d74] shadow-2xl shadow-black/20" key={deal.slug}>
        <img className="h-64 w-full object-cover" src={deal.image} alt="" />
        <div className="current-deal-card__body p-6">
          <p className="current-deal-card__tag text-xs font-black uppercase tracking-[.18em] text-[#f4a244]">{deal.destination}</p>
          <h3 className="mt-3 font-serif text-3xl leading-none">{deal.title}</h3>
          <small className="mt-4 block border-y border-white/15 py-4 text-sm text-slate-200">{deal.duration}<br />{deal.dates}</small>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-200">{deal.inclusions.map((item) => <li key={item}>✓ {item}</li>)}</ul>
          <p className="current-deal-card__price mt-6 text-4xl font-black"><span className="mb-1 block text-xs font-bold uppercase tracking-[.12em] text-slate-300">{deal.priceLabel ?? "Double occupancy"}</span>{deal.doublePrice}<small className="mt-2 block text-sm font-medium text-slate-300">{deal.priceDetail ?? `Single occupancy ${deal.singlePrice}`}</small></p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2"><a className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f28a23] px-3 py-4 text-center text-sm font-black text-[#061f43]" href={whatsappUrl(deal.title)}><WhatsAppIcon className="size-4" />Book now</a><button type="button" className="rounded-xl border border-white/30 px-3 py-4 text-center text-sm font-black text-white transition hover:border-[#f4a244] hover:text-[#f4a244]" onClick={() => setSelectedDeal(deal)} aria-haspopup="dialog">Plan a trip</button></div>
        </div>
      </article>)}
    </div>
    </section>
    {selectedDeal && <PackageBookingModal deal={selectedDeal} onClose={() => setSelectedDeal(null)} />}
  </>;
}
