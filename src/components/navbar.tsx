"use client";

import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { navigation } from "@/lib/data";
export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Carnevale di Erbusco home">
        <span className="brand-mark">
          <Sparkles size={21} />
        </span>
        <span>
          CARNEVALE <b>ERBUSCO</b>
        </span>
      </a>
      <nav className="desktop-nav">
        {navigation.map(item => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href="#partecipa">
        Partecipa <span>↗</span>
      </a>
      <button
        className="mobile-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Apri menu"
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <nav className="mobile-nav">
          {navigation.map(item => (
            <a href={item.href} key={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="#partecipa" onClick={() => setOpen(false)}>
            Partecipa ↗
          </a>
        </nav>
      )}
    </header>
  );
}
