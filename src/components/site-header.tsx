"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { NAV_LINKS } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-night/75 backdrop-blur-xl">
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-6">
        <a href="#top" aria-label="OTC home" onClick={close}>
          <Logo />
        </a>

        <nav aria-label="Main" className="max-md:hidden">
          <ul className="flex items-center gap-8 text-[0.9375rem] text-mute">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn btn-primary !py-2.5 max-sm:hidden">
            Book a consultation
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/10 text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-white/[0.06] md:hidden"
        >
          <ul className="wrap flex flex-col py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={close}
                  className="block py-3 text-lg text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3 pb-2">
              <a href="#contact" onClick={close} className="btn btn-primary w-full">
                Book a consultation
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
