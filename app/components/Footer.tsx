import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink-900 bg-[#0E0E0E] text-white/70 pt-20 pb-10">
      <div className="section container-px">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Logo variant="light" />
            <p className="mt-6 text-sm leading-relaxed max-w-xs">
              Vancouver&apos;s premier exterior cleaning & outdoor lighting
              installation company. Licensed, insured, and WorkSafeBC compliant.
            </p>
          </div>

          <div>
            <h4 className="text-gold font-semibold uppercase tracking-widest text-xs mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "About", href: "/#about" },
                { label: "FAQ", href: "/#faq" },
                { label: "Contact", href: "/#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-semibold uppercase tracking-widest text-xs mb-5">
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                "Outdoor Track Lighting",
                "Pressure Washing",
                "House Washing",
                "Window Cleaning",
                "Gutter Cleaning",
                "Roof Cleaning",
              ].map((s) => (
                <li key={s}>
                  <Link href="/services" className="hover:text-gold transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-semibold uppercase tracking-widest text-xs mb-5">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <a href="tel:+16048126655" className="hover:text-gold">
                  (604) 812-6655
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@powerhouseexteriors.ca"
                  className="hover:text-gold"
                >
                  info@powerhouseexteriors.ca
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span>3521 West 39th Avenue, Vancouver BC V6N 3A4</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-xs text-white/50">
          © {new Date().getFullYear()} Powerhouse Exteriors. All rights reserved.
          Vancouver, BC.
        </div>
      </div>
    </footer>
  );
}
