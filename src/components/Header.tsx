import React, { useState, useEffect, useCallback } from "react";
import { Sparkles, Menu, X, ArrowRight, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
 import logo from "../assets/images/amms-heal-logo.png";
interface HeaderProps {
  onOpenPopup: () => void;
}

const navItems = [
  { label: "Ancient Wisdom", target: "#ancient-wisdom" },
  { label: "Modern Science", target: "#modern-science" },
  { label: "Treatments & Services", target: "#services" },
  { label: "Contact Us", target: "#contact" },
];

export default function Header({ onOpenPopup }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(navItems[0].target);
  const reduceMotion = useReducedMotion();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(target);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Sticky shadow + active-section tracking as the page scrolls.
  const updateScrollState = useCallback(() => {
    setIsScrolled(window.scrollY > 8);

    const scrollPos = window.scrollY + 150; // offset for header height + breathing room
    let current = navItems[0].target;
    for (const item of navItems) {
      const el = document.querySelector(item.target) as HTMLElement | null;
      if (el && el.offsetTop <= scrollPos) {
        current = item.target;
      }
    }
    setActiveSection(current);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, [updateScrollState]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b bg-white/85 backdrop-blur-md transition-shadow duration-300 ${
        isScrolled
          ? "border-emerald-100 shadow-[0_10px_30px_-10px_rgba(6,95,70,0.28)]"
          : "border-transparent shadow-none"
      }`}
    >
      {/* Top contact strip */}
      <div className="hidden w-full bg-emerald-950 py-1.5 text-[11px] font-sans text-emerald-100/90 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-5 px-4 sm:px-6 lg:px-8">
          <a href="tel:+918280001234" className="flex items-center gap-1.5 transition-colors hover:text-white">
            <Phone className="h-3 w-3" />
            8280001234
          </a>
          <a href="tel:+919118619118" className="flex items-center gap-1.5 transition-colors hover:text-white">
            <Phone className="h-3 w-3" />
            +91 9118619118
          </a>
          <a
            href="mailto:amms.healthcare@gmail.com"
            className="flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Mail className="h-3 w-3" />
            amms.healthcare@gmail.com
          </a>
        </div>
      </div>

      <div className="mx-auto flex h-[92px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo / Brand */}
        <a href="#" aria-label="AMMS Heal — back to top" className="group flex items-center gap-3">
          <motion.div
            whileHover={reduceMotion ? undefined : { scale: 1.06, rotate: -6 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl shadow-md shadow-emerald-900/20"
          >
          
           <img
  src={logo}
  alt="Dr. Kitchen Logo"
  className="h-full w-full object-contain"
/>
          </motion.div>
          <div className="flex flex-col text-left">
            <span className="font-display text-[26px] font-bold leading-tight tracking-tight text-emerald-950 sm:text-[28px]">
              AMMS Heal
            </span>
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-600 sm:text-[11px]">
              Ancient Wisdom • Modern Science
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex lg:gap-9">
          {navItems.map((item) => {
            const isActive = activeSection === item.target;
            return (
              <a
                key={item.label}
                href={item.target}
                onClick={(e) => handleScroll(e, item.target)}
                aria-current={isActive ? "true" : undefined}
                className={`group/link relative py-2 font-sans text-[14px] font-semibold tracking-wide transition-colors duration-300 lg:text-[15px] ${
                  isActive ? "text-emerald-800" : "text-emerald-900/70 hover:text-emerald-700"
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute -bottom-1 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500"
                  />
                ) : (
                  <span className="absolute -bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-emerald-300 transition-all duration-300 ease-out group-hover/link:w-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden items-center gap-2.5 md:flex lg:gap-3.5">
          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenPopup}
            className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 transition-colors hover:border-emerald-300 hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 lg:px-4"
            title="Read Daily Health Tip"
          >
            <Sparkles className="h-4 w-4 animate-pulse" />
            <span className="hidden lg:inline">Daily Tip</span>
          </motion.button>

          <motion.a
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            href="#contact"
            onClick={(e) => handleScroll(e, "#contact")}
            className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/25 ring-1 ring-emerald-900/10 transition-shadow duration-300 hover:shadow-xl hover:shadow-emerald-900/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 lg:px-6 lg:py-3"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <span className="relative">Book Appointment</span>
            <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </motion.a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onOpenPopup}
            className="rounded-xl border border-emerald-100 bg-emerald-50 p-2.5 text-emerald-700 transition-colors active:bg-emerald-100"
            title="Read Daily Health Tip"
            aria-label="Read Daily Health Tip"
          >
            <Sparkles className="h-4 w-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-xl p-2.5 text-emerald-950 transition-colors hover:bg-emerald-50 active:bg-emerald-100"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="block"
                >
                  <X className="h-6 w-6" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="block"
                >
                  <Menu className="h-6 w-6" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu backdrop + panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 top-[92px] z-30 bg-emerald-950/25 backdrop-blur-[2px] md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-40 space-y-6 overflow-hidden border-t border-emerald-100 bg-white px-5 py-7 shadow-xl md:hidden"
            >
              <nav aria-label="Mobile" className="flex flex-col space-y-1.5 text-left">
                {navItems.map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.target}
                    onClick={(e) => handleScroll(e, item.target)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.22, ease: "easeOut" }}
                    className={`block rounded-xl px-4 py-3.5 font-sans text-base font-semibold transition-colors ${
                      activeSection === item.target
                        ? "bg-emerald-50 text-emerald-800"
                        : "text-emerald-950 hover:bg-emerald-50/60"
                    }`}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>

              {/* Mobile contact info */}
              <div className="flex flex-col gap-2 border-t border-emerald-50 pt-5 text-left">
                <a
                  href="tel:+918280001234"
                  className="flex items-center gap-2 font-sans text-sm text-emerald-900/80"
                >
                  <Phone className="h-4 w-4 text-emerald-700" />
                  8280001234
                </a>
                <a
                  href="tel:+919118619118"
                  className="flex items-center gap-2 font-sans text-sm text-emerald-900/80"
                >
                  <Phone className="h-4 w-4 text-emerald-700" />
                  +91 9118619118
                </a>
                <a
                  href="mailto:amms.healthcare@gmail.com"
                  className="flex items-center gap-2 font-sans text-sm text-emerald-900/80"
                >
                  <Mail className="h-4 w-4 text-emerald-700" />
                  amms.healthcare@gmail.com
                </a>
              </div>

              <div className="flex flex-col gap-3 border-t border-emerald-50 pt-5">
                <motion.button
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.22 }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenPopup();
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm font-semibold text-emerald-700"
                >
                  <Sparkles className="h-4 w-4" />
                  Daily Tip
                </motion.button>
                <motion.a
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28, duration: 0.22 }}
                  href="#contact"
                  onClick={(e) => handleScroll(e, "#contact")}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-600 px-4 py-3.5 text-center text-sm font-bold text-white shadow-md shadow-emerald-900/20"
                >
                  Book Appointment
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
