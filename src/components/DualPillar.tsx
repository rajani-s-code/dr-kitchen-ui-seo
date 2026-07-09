import React from "react";
import { Leaf, Compass, Sparkles, Activity, Dna, Microscope, Zap, ArrowLeftRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const sectionHeaderVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const leftCardVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 60, damping: 18 } },
};

const rightCardVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 60, damping: 18 } },
};

const connectorVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 80, damping: 15, delay: 0.3 },
  },
};

export default function DualPillar() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden bg-gradient-to-b from-white to-gray-50/50 py-24" id="ancient-wisdom">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionHeaderVariants}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100/50">
            Our Philosophy
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-emerald-950">
            A Dual-Pillar Clinical Approach
          </h2>
          <p className="mt-5 font-sans text-base sm:text-lg leading-relaxed text-emerald-900/70">
            We do not choose between traditional medicine and cutting-edge science. We fuse
            them. Our protocols reconcile millennia of herbal research with microscopic
            cellular analytics.
          </p>
        </motion.div>

        {/* Core Layout Grid */}
        <div className="relative grid grid-cols-1 items-stretch gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-0">
          
          {/* Pillar 1: Ancient Nutritional Wisdom */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={leftCardVariants}
            whileHover={reduceMotion ? undefined : { y: -8, scale: 1.01 }}
            className="group relative overflow-hidden rounded-[32px] border border-emerald-100/70 bg-white p-8 sm:p-12 shadow-md shadow-emerald-950/[0.01] hover:shadow-2xl hover:shadow-emerald-950/[0.04] transition-all duration-300 lg:rounded-r-none"
          >
            <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-emerald-100/30 blur-3xl" />

            <div className="mb-8 flex items-center gap-5">
              <motion.div
                whileHover={reduceMotion ? undefined : { rotate: 15, scale: 1.05 }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-800 text-white shadow-md shadow-emerald-900/20"
              >
                <Leaf className="h-6 w-6" />
              </motion.div>
              <div className="text-left">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-emerald-950">
                  Ancient Nutritional Wisdom
                </h3>
                <span className="font-sans text-[11px] font-bold uppercase tracking-widest text-emerald-700 block mt-0.5">
                  Vedic & Ayurvedic Foundations
                </span>
              </div>
            </div>

            <p className="mb-10 text-left font-sans text-sm sm:text-base leading-relaxed text-emerald-900/70">
              Drawing from classical Ayurveda and Oriental natural sciences, we calibrate
              individuals to understand their unique constitution (Prakriti). Food is
              administered as a living pharmacopeia to rebalance internal energy flows.
            </p>

            {/* Bullet List Area with custom margins/typography */}
            <div className="space-y-6 text-left border-t border-emerald-50 pt-8">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100/50">
                  <Compass className="h-3.5 w-3.5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-sm sm:text-base font-bold text-emerald-950">
                    Prakriti (Constitutional) Balancing
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-emerald-900/60 leading-normal">
                    Customizing lifestyle and flavor regimes to balance Vata, Pitta, and Kapha energies.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100/50">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-sm sm:text-base font-bold text-emerald-950">
                    Ritucharya (Seasonal Synchronization)
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-emerald-900/60 leading-normal">
                    Modifying nutritional profiles to match seasonal transformations and geographic shifts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100/50">
                  <Leaf className="h-3.5 w-3.5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-sm sm:text-base font-bold text-emerald-950">
                    Synergistic Herbal Formulations
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-emerald-900/60 leading-normal">
                    Using copper vessels, therapeutic spices, and whole organic extracts for natural cellular detox.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Center Connector Node */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={connectorVariants}
            className="relative z-10 flex items-center justify-center py-4 lg:w-24 lg:py-0"
          >
            <div aria-hidden="true" className="absolute hidden h-px w-full bg-gradient-to-r from-emerald-200 via-amber-300 to-amber-200 lg:block" />
            <div aria-hidden="true" className="absolute h-full w-px bg-gradient-to-b from-emerald-200 via-amber-300 to-amber-200 lg:hidden" />

            <motion.div
              whileHover={reduceMotion ? undefined : { scale: 1.1, rotate: 90 }}
              transition={{ duration: 0.3 }}
              className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-[6px] border-white bg-gradient-to-br from-emerald-800 to-amber-700 text-white shadow-xl shadow-emerald-950/20 cursor-pointer"
              title="Where Ancient Wisdom meets Modern Science"
            >
              <ArrowLeftRight className="h-5 w-5" aria-hidden="true" />
            </motion.div>
          </motion.div>

          {/* Pillar 2: Modern Clinical Rigor */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={rightCardVariants}
            whileHover={reduceMotion ? undefined : { y: -8, scale: 1.01 }}
            className="group relative overflow-hidden rounded-[32px] border border-amber-100/70 bg-white p-8 sm:p-12 shadow-md shadow-amber-950/[0.01] hover:shadow-2xl hover:shadow-amber-950/[0.04] transition-all duration-300 lg:rounded-l-none"
            id="modern-science"
          >
            <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-amber-100/20 blur-3xl" />

            <div className="mb-8 flex items-center gap-5">
              <motion.div
                whileHover={reduceMotion ? undefined : { rotate: -15, scale: 1.05 }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-700 to-amber-800 text-white shadow-md shadow-amber-900/20"
              >
                <Microscope className="h-6 w-6" />
              </motion.div>
              <div className="text-left">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-amber-950">
                  Modern Clinical Rigor
                </h3>
                <span className="font-sans text-[11px] font-bold uppercase tracking-widest text-amber-800 block mt-0.5">
                  Evidence-Based Diagnostics
                </span>
              </div>
            </div>

            <p className="mb-10 text-left font-sans text-sm sm:text-base leading-relaxed text-amber-950/70">
              We bridge traditional insights with advanced medical analytics. By running
              state-of-the-art laboratory panels, genetic maps, and gut microbiome assays, we
              validate and map clinical protocols with extreme chemical precision.
            </p>

            {/* Bullet List Area with custom margins/typography */}
            <div className="space-y-6 text-left border-t border-amber-50 pt-8">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-800 border border-amber-100/50">
                  <Dna className="h-3.5 w-3.5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-sm sm:text-base font-bold text-amber-950">
                    Gut Microbiome Sequencing
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-amber-950/70 leading-normal">
                    Deconstructing individual gut flora profiles to understand chronic inflammatory root causes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-800 border border-amber-100/50">
                  <Activity className="h-3.5 w-3.5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-sm sm:text-base font-bold text-amber-950">
                    Cellular Metabolic Profiling
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-amber-950/70 leading-normal">
                    Assessing metabolic and endocrine markers to tailor carbohydrate and lipid clearance.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-800 border border-amber-100/50">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-sm sm:text-base font-bold text-amber-950">
                    Epigenetic Wellness Assays
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-amber-950/70 leading-normal">
                    Targeting DNA vulnerabilities with clinical-grade precision nutrition to slow biological aging.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}