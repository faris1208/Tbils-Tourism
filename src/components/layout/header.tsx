"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AuthModal } from "./auth-modal";

const navigation = [
  { label: "Holidays", href: "/holidays" },
  { label: "Qatar", href: "/qatar" },
  { label: "Singapore", href: "/packages/singapore-easter-2027" },
];
const exploreNavigation = [{ label: "Tours", href: "/tours" }, { label: "Experiences", href: "/experiences" }, { label: "Destinations", href: "/destinations" }, { label: "Deals", href: "/deals" }];

export function Header() {
  const [notice, setNotice] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false); const [explore, setExplore] = useState(false); const [auth,setAuth]=useState(false); const pathname=usePathname();
  useEffect(() => { const close = (event: KeyboardEvent) => { if (event.key === "Escape") setExplore(false); }; window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close); }, []);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 56); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  const overlaysHero = pathname === "/" || pathname === "/qatar";
  if (pathname === "/qatar" || pathname === "/packages/singapore-easter-2027") return null;
  return <><header className={`site-header${scrolled || !overlaysHero ? " is-scrolled" : ""}`}><div className="site-header__inner"><Link className="site-logo" href="/" aria-label="TBILS home">TBILS</Link><nav aria-label="Primary navigation"><ul className={`site-nav${menu?" open":""}`}>{navigation.map(({ label, href })=><li key={label}><Link onClick={()=>setMenu(false)} href={href}>{label}</Link></li>)}<li className="explore-nav"><button aria-controls="explore-menu" aria-expanded={explore} onClick={()=>setExplore(!explore)}>Explore <span aria-hidden="true">⌄</span></button>{explore&&<div id="explore-menu" className="explore-menu">{exploreNavigation.map(({label,href})=><Link key={label} onClick={()=>{setExplore(false);setMenu(false)}} href={href}>{label}</Link>)}</div>}</li></ul></nav><div className="nav-actions"><Link className="wish" aria-label="Wishlist" href="/holidays">♡</Link><button className="login" onClick={()=>setAuth(true)}>Log in</button><Link className="site-header__cta" href="/#plan-your-trip">Plan My Trip</Link><button className="menu-button" aria-expanded={menu} onClick={()=>setMenu(!menu)}>☰</button></div></div>{notice&&<button className="nav-toast" onClick={()=>setNotice(null)}>{notice}</button>}</header>{auth&&<AuthModal onClose={()=>setAuth(false)}/>}</>;
}
