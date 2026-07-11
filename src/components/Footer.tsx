import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Youtube, ArrowUp, Phone, Mail } from "lucide-react";
import logo from "../assets/images/amms-heal-logo.png";
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Facebook className="h-4 w-4" />, href: "https://facebook.com/drkitchen", label: "Facebook" },
    { icon: <Twitter className="h-4 w-4" />, href: "https://twitter.com/drkitchen", label: "Twitter" },
    { icon: <Instagram className="h-4 w-4" />, href: "https://instagram.com/drkitchen", label: "Instagram" },
    { icon: <Linkedin className="h-4 w-4" />, href: "https://linkedin.com/company/drkitchen", label: "LinkedIn" },
    { icon: <Youtube className="h-4 w-4" />, href: "https://youtube.com/drkitchen", label: "YouTube" },
  ];

  const servicesLinks = [
    { label: "Nadi Pulse Diagnostics", href: "#services" },
    { label: "Precision Metabolic Nutrition", href: "#services" },
    { label: "Reflexology & Marma Detox", href: "#services" },
    { label: "Clinical Biomarker Assays", href: "#services" },
  ];

  const supportLinks = [
    { label: "Book Consultation", href: "#contact" },
    { label: "Patient Portal", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Medical Disclaimer", href: "#" },
  ];

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="border-t border-emerald-900 bg-emerald-950 pb-12 pt-20 text-emerald-100/80"
      itemScope
      itemType="https://schema.org/Organization"
    >
      {/* Structured data for search engines: name, logo, and social profiles
          (sameAs) help establish an entity presence / knowledge panel. */}
      <meta itemProp="name" content="AMMS Heal" />
      <meta itemProp="url" content="https://www.drkitchen.example" />
      <meta itemProp="logo" content="/amms-heal-logo.png" />
      <meta itemProp="telephone" content="+91 9118619118" />
      <meta itemProp="email" content="amms.healthcare@gmail.com" />
      {socialLinks.map((social) => (
        <meta key={`sameAs-${social.label}`} itemProp="sameAs" content={social.href} />
      ))}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Grid Links */}
        <div className="grid grid-cols-1 gap-12 border-b border-emerald-900/60 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand details */}
          <div className="space-y-6 lg:col-span-5">
            <a href="#" onClick={handleLogoClick} className="group flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-emerald-800 bg-emerald-900 transition-colors group-hover:bg-emerald-800">
                <img
  src={logo}
  alt="Dr. Kitchen Logo"
  className="h-12 w-12 object-contain"
/>
              </div>
              <div className="flex flex-col text-left">
                <span className="font-display text-xl font-bold tracking-tight text-white">
                  AMMS Heal
                </span>
                <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-emerald-400">
                  Ancient Wisdom • Modern Science
                </span>
              </div>
            </a>

            <p className="max-w-sm font-sans text-xs leading-relaxed text-emerald-100/60 sm:text-sm">
              We merge millennia-old diagnostic sciences with contemporary microscopic
              biochemical assays to build highly structured, fully personalized recovery plans.
            </p>

            {/* Contact details */}
            <div className="space-y-2 pt-1">
              <a
                href="tel:+918280001234"
                className="flex items-center gap-2 font-sans text-xs text-emerald-100/70 transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                8280001234
              </a>
              <a
                href="tel:+919118619118"
                className="flex items-center gap-2 font-sans text-xs text-emerald-100/70 transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                +91 9118619118
              </a>
              <a
                href="mailto:amms.healthcare@gmail.com"
                className="flex items-center gap-2 font-sans text-xs text-emerald-100/70 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-emerald-400" />
                amms.healthcare@gmail.com
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-900 text-emerald-300 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gradient-to-br hover:from-emerald-600 hover:to-emerald-700 hover:text-white hover:shadow-md hover:shadow-emerald-950/40"
                  aria-label={social.label}
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <nav aria-label="Footer services" className="space-y-4 text-left lg:col-span-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="space-y-2.5">
              {servicesLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-xs text-emerald-100/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Support */}
          <nav aria-label="Footer support and legal" className="space-y-4 text-left lg:col-span-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Support & Legal
            </h4>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-xs text-emerald-100/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Hours */}
          <div className="space-y-4 text-left lg:col-span-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Clinical Hours
            </h4>
            <div className="space-y-3 font-sans text-xs text-emerald-100/60">
              <div className="flex justify-between border-b border-emerald-900/30 pb-1.5">
                <span>Monday – Friday</span>
                <span className="font-mono text-white">8:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-emerald-900/30 pb-1.5">
                <span>Saturday</span>
                <span className="font-mono text-white">10:00 AM – 2:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="font-semibold text-emerald-400">Emergencies Only</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="space-y-2 pb-6 pt-8 text-left text-[10px] leading-relaxed text-emerald-100/40">
          <p>
            <strong>Disclaimer:</strong> The entire contents of this website are based upon the
            opinions of AMMS Heal clinical professionals, unless otherwise noted. The
            information on this website is not intended to replace a one-on-one relationship
            with a qualified health care professional and is not intended as medical advice. It
            is intended as a sharing of knowledge and information from the research and
            experience of AMMS Heal diagnostics.
          </p>
          <p>
            * These statements have not been evaluated by the Food and Drug Administration.
            These products or services are not intended to diagnose, treat, cure or prevent any
            disease.
          </p>
        </div>

        {/* Copyright & back-to-top */}
        <div className="flex flex-col items-center gap-5 border-t border-emerald-900/30 pt-6 text-left text-[10px] text-emerald-100/40 sm:flex-row sm:justify-between">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <p>&copy; {currentYear} AMMS Heal — Ancient & Modern Medical Sciences. All rights reserved.</p>
            <p className="flex items-center gap-1">
              <span>Powered by</span>
              <span className="font-semibold text-emerald-300">Vedic Clinical Science Network</span>
            </p>
          </div>

          <button
            onClick={handleBackToTop}
            className="group flex items-center gap-2 rounded-full border border-emerald-800 bg-emerald-900/60 px-4 py-2 text-[11px] font-semibold text-emerald-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-700 hover:bg-emerald-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
