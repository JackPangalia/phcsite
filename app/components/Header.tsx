"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";

const NAV = [
  { label: "Home", href: "/", key: "home" },
  { label: "Services", href: "/services", key: "services" },
  { label: "About", href: "/#about", key: "about" },
  { label: "FAQ", href: "/#faq", key: "faq" },
  { label: "Contact", href: "/#contact", key: "contact" },
];

type HeaderProps = {
  currentPage?: "home" | "services";
  theme?: "overlay" | "solid";
};

export function Header({
  currentPage = "home",
  theme = "overlay",
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (theme === "solid") {
      setScrolled(true);
      return;
    }

    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [theme]);

  const solid = theme === "solid" || scrolled || open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        solid ? "bg-white/95 backdrop-blur shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="section container-px flex items-center justify-between h-20">
        <Logo variant={solid ? "dark" : "light"} />

        <nav className="hidden lg:flex items-center gap-10">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-xs font-semibold uppercase tracking-widest transition-colors ${
                solid
                  ? "text-ink hover:text-gold"
                  : "text-white/90 hover:text-gold"
              } ${item.key === currentPage ? "text-gold" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a
            href="tel:+16048126655"
            className={`flex items-center gap-2 text-sm font-semibold ${
              solid ? "text-ink" : "text-white"
            }`}
          >
            <Phone className="w-4 h-4 text-gold" />
            (604) 812-6655
          </a>
          <Link href="/#contact" className="btn-gold">
            Free Quote
          </Link>
        </div>

        <button
          className={`lg:hidden ${solid ? "text-ink" : "text-white"}`}
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-ink/10 bg-white">
          <div className="container-px py-6 flex flex-col gap-5">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold uppercase tracking-widest text-ink hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:+16048126655"
              className="flex items-center gap-2 text-sm font-semibold text-ink"
            >
              <Phone className="w-4 h-4 text-gold" /> (604) 812-6655
            </a>
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="btn-gold w-fit"
            >
              Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
