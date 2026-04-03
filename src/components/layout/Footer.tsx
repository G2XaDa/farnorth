import { MapPin, Phone, Mail } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-charcoal-dark text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white font-heading mb-4">
              Far North Construction
            </h3>
            <p className="text-sm leading-relaxed mb-6">
              Your trusted partner for home renovations and interior remodels in
              Anchorage and Eagle River, Alaska. Licensed, bonded, and insured.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm hover:text-white hover:translate-x-1 transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact Us
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <span className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-accent-brass shrink-0" />
                <span>
                  {BUSINESS.address}
                  <br />
                  Serving {BUSINESS.serviceAreas}
                </span>
              </span>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="group flex items-center gap-2.5 hover:text-white transition-all duration-200"
              >
                <Phone className="w-4 h-4 text-accent-brass shrink-0 transition-transform duration-200 group-hover:scale-110" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="group flex items-center gap-2.5 hover:text-white transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-accent-brass shrink-0 transition-transform duration-200 group-hover:scale-110" />
                {BUSINESS.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>&copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</span>
          <span>Anchorage, Alaska</span>
        </div>
      </div>
    </footer>
  );
}
