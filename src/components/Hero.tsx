import React from "react";
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Heart, Leaf } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

interface HeroProps {
  onOpenPopup: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { y: 22, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 90, damping: 16 },
  },
};

export default function Hero({ onOpenPopup }: HeroProps) {
  // Respect OS-level "reduce motion" — framer-motion doesn't do this
  // automatically, so ambient/looping animations are skipped for these users.
  const reduceMotion = useReducedMotion();

  const handleScroll = (target: string) => {
    const element = document.querySelector(target);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const ambientFloat = (range: number, duration: number) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -range, 0] },
          transition: { duration, repeat: Infinity, ease: "easeInOut" as const },
        };

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/40 to-white py-20 lg:py-32"
      id="hero"
      aria-labelledby="hero-heading"
      itemScope
      itemType="https://schema.org/MedicalBusiness"
    >
      {/* Subtle dot-grid texture, faded at the edges — adds depth without noise */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(6,95,70,0.12) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 35%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 35%, black 30%, transparent 75%)",
        }}
      />

      {/* Ambient gradient blobs */}
      <motion.div
        aria-hidden="true"
        {...ambientFloat(18, 9)}
        className="pointer-events-none absolute top-0 left-1/4 -z-10 h-96 w-96 rounded-full bg-emerald-200/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        {...(reduceMotion
          ? {}
          : {
              animate: { y: [0, 16, 0], x: [0, -12, 0] },
              transition: { duration: 11, repeat: Infinity, ease: "easeInOut" as const },
            })}
        className="pointer-events-none absolute bottom-0 right-1/4 -z-10 h-96 w-96 rounded-full bg-amber-100/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        {...(reduceMotion
          ? {}
          : {
              animate: { opacity: [0.15, 0.3, 0.15] },
              transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const },
            })}
        className="pointer-events-none absolute top-1/3 right-1/3 -z-10 h-64 w-64 rounded-full bg-teal-200/20 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-center">
          {/* Left Text Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 space-y-9 text-left"
          >
            {/* Tagline */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/80 px-4 py-1.5 shadow-sm backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-800">
                A Scientific Revolution in Wellness
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              id="hero-heading"
              itemProp="name"
              variants={itemVariants}
              className="font-display text-[2.75rem] font-extrabold tracking-tight text-emerald-950 leading-[1.05] sm:text-6xl md:text-[4.25rem]"
            >
              Ayurvedic Nutrition
              <br />
              Meets{" "}
              <span className="relative inline-block bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent">
                Clinical Science
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 12"
                  className="absolute -bottom-1 left-0 w-full text-emerald-300/70"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9C60 2 240 2 298 9"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              itemProp="description"
              variants={itemVariants}
              className="max-w-xl font-sans text-base leading-relaxed text-emerald-900/75 sm:text-lg"
            >
              At Dr. Kitchen, we combine Vedic pulse diagnostics (Nadi Pariksha) and
              nutritional wisdom with advanced clinical assays and metabolic profiling
              to design personalized wellness paths — rooted in tradition, backed by data.
            </motion.p>

            {/* Trust cards */}
            <motion.div
              variants={itemVariants}
              className="grid max-w-xl grid-cols-2 gap-3 pt-2 sm:grid-cols-3"
            >
              {[
                { icon: ShieldCheck, label: "96% Clinical Accuracy" },
                { icon: Heart, label: "100% Personalized Care" },
                { icon: Leaf, label: "10,000+ Patients Guided" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="group flex items-center gap-2.5 rounded-2xl border border-emerald-100 bg-white/70 p-3 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <span className="font-sans text-xs font-semibold leading-tight text-emerald-950">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Actions */}
            <motion.div variants={itemVariants} className="flex flex-col gap-4 pt-3 sm:flex-row">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll("#contact");
                }}
                className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-700 to-emerald-600 px-7 py-4 text-center font-display text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition-shadow hover:shadow-xl hover:shadow-emerald-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                {/* Shine sweep on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span className="relative">Book Your Consultation</span>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleScroll("#services")}
                className="flex items-center justify-center gap-1.5 rounded-2xl border border-emerald-200 bg-white/70 px-7 py-4 text-center font-sans text-sm font-semibold text-emerald-950 backdrop-blur-sm transition-all hover:border-emerald-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                Explore Treatments
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Image/Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.3 }}
            className="relative flex justify-center lg:col-span-6"
          >
            {/* Offset backing card for depth */}
            <div
              aria-hidden="true"
              className="absolute inset-0 mx-auto max-w-lg translate-x-3 translate-y-3 rounded-[2rem] bg-gradient-to-br from-emerald-200/50 to-amber-100/50 sm:translate-x-4 sm:translate-y-4"
            />

            {/* Visual Container Frame */}
            <div className="group relative aspect-[16/9] w-full max-w-lg overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl shadow-emerald-950/15 md:aspect-[4/3]">
              <img
                src="/src/assets/images/dr_kitchen_hero_1783328120439.jpg"
                alt="Ayurvedic herbs and bowls alongside modern clinical lab equipment, representing Dr. Kitchen's blended approach to wellness"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                referrerPolicy="no-referrer"
                width={800}
                height={600}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                itemProp="image"
              />
              {/* Gentle gradient for legibility under the badge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-emerald-950/35 to-transparent"
              />

              {/* Overlay Interactive Badge */}
              <motion.button
                type="button"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenPopup}
                aria-label="Open today's Ayurvedic health tip: ancient cell rejuvenation methods"
                className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/40 bg-white/90 p-4 text-left shadow-lg backdrop-blur-md transition-all hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow-sm">
                    <Sparkles className="h-5 w-5 animate-pulse" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      New Health Tip Available
                    </span>
                    <span className="block font-display text-xs font-bold text-emerald-950 transition-colors group-hover:text-emerald-700">
                      Unlocks ancient cell rejuvenation methods.
                    </span>
                  </div>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-emerald-700 transition-transform group-hover:translate-x-1"
                />
              </motion.button>
            </div>

            {/* Backing decorative circles */}
            <motion.div
              aria-hidden="true"
              {...(reduceMotion
                ? {}
                : {
                    animate: { scale: [1, 1.1, 1], y: [0, -6, 0] },
                    transition: { duration: 7, repeat: Infinity, ease: "easeInOut" as const },
                  })}
              className="pointer-events-none absolute -top-6 -right-6 -z-10 h-24 w-24 rounded-full bg-amber-400/25 blur-xl"
            />
            <motion.div
              aria-hidden="true"
              {...(reduceMotion
                ? {}
                : {
                    animate: { scale: [1, 1.15, 1], y: [0, 8, 0] },
                    transition: { duration: 9, repeat: Infinity, ease: "easeInOut" as const },
                  })}
              className="pointer-events-none absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full bg-emerald-400/25 blur-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
