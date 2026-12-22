"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./home.module.css";

const heroImages = [
  "/herosection-image/tbil-maldives-luxury-resort-hero.jpg",
  "/herosection-image/tbil-sydney-harbour-sunset-hero.jpg",
  "/herosection-image/tbil-singapore-marina-bay-night-hero.jpg",
  "/herosection-image/tbil-dubai-skyline-sunset-hero.jpg",
  "/herosection-image/tbil-egypt-pyramids-desert-hero.jpg",
];

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroImages.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, []);

  return <div className={styles.heroSlideshow} aria-hidden="true">
    {heroImages.map((src, index) => <Image
      alt=""
      className={`${styles.heroSlide} ${index === activeIndex ? styles.heroSlideActive : ""}`}
      fill
      key={src}
      priority={index === 0}
      sizes="100vw"
      src={src}
    />)}
  </div>;
}
