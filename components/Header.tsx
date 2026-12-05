"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/la-mission", label: "La mission" },
  { href: "/nos-mentors", label: "Nos mentors" },
  { href: "/nos-jeunes", label: "Nos jeunes" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="top">
      <div className="pbar" aria-hidden="true">
        <i id="pbar" />
      </div>
      <div className="wrap">
        <Link className="logo" href="/" aria-label="Les Passeurs d'Avenir, accueil">
          <img src="/img/logo.png" alt="Les Passeurs d'Avenir" width={139} height={52} />
        </Link>
        <button
          className="burger"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
        <nav className={open ? "nav open" : "nav"} id="nav" aria-label="Navigation principale">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)}>
              {n.label}
            </Link>
          ))}
          <Link className="btn b-lime" href="/nous-soutenir" aria-current={current("/nous-soutenir")}>
            Nous soutenir
          </Link>
        </nav>
      </div>
    </header>
  );
}
