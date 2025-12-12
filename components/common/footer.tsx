import { Leaf, Phone, Mail, MapPin, Clock, Shield } from "lucide-react";
import { SiWhatsapp, SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";
import { centerInfo } from "@/lib/data";
import Link from "next/link";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/ivf-timeline", label: "IVF Journey" },
  { href: "/cost", label: "Pricing" },
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact Us" },
];

const serviceLinks = [
  { href: "/services/ivf", label: "IVF Treatment" },
  { href: "/services/icsi", label: "ICSI" },
  { href: "/services/iui", label: "IUI" },
  { href: "/services/egg-freezing", label: "Egg Freezing" },
];

export function Footer() {
  return (
    <footer className="bg-brand-green-deep text-white">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                <Leaf className="h-5 w-5 text-brand-green-leaf" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg font-bold text-white">Prakriti</span>
                <span className="text-xs text-white/70 -mt-1">Fertility Center</span>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              {centerInfo.tagline}. Providing world-class fertility care with compassion and expertise in Pushkar, India.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                aria-label="Facebook"
                data-testid="link-social-facebook"
              >
                <SiFacebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                aria-label="Instagram"
                data-testid="link-social-instagram"
              >
                <SiInstagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                aria-label="YouTube"
                data-testid="link-social-youtube"
              >
                <SiYoutube className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${centerInfo.whatsapp}`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                aria-label="WhatsApp"
                data-testid="link-social-whatsapp"
              >
                <SiWhatsapp className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-white">Our Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                    data-testid={`link-footer-service-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-brand-green-leaf" />
                <span>{centerInfo.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Phone className="h-4 w-4 shrink-0 text-brand-green-leaf" />
                <a href={`tel:${centerInfo.phone}`} className="hover:text-white transition-colors">
                  {centerInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Mail className="h-4 w-4 shrink-0 text-brand-green-leaf" />
                <a href={`mailto:${centerInfo.email}`} className="hover:text-white transition-colors">
                  {centerInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Clock className="h-4 w-4 shrink-0 text-brand-green-leaf" />
                <span>{centerInfo.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-4">
              {centerInfo.certifications.map((cert:any) => (
                <div
                  key={cert}
                  className="flex items-center gap-1.5 text-xs text-white/60"
                  data-testid={`badge-cert-${cert.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <Shield className="h-3.5 w-3.5 text-brand-green-leaf" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-white/50 text-center md:text-right">
              © {new Date().getFullYear()} Prakriti Fertility Center. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
