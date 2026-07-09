import React from "react";
import { Handshake, Microscope, HeartPulse, ShieldCheck, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function RedcliffePartnership() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-emerald-50/10 overflow-hidden" id="modern-science">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Partnership Card Container */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", stiffness: 50, damping: 18 }}
          className="relative overflow-hidden rounded-[32px] border border-emerald-100 bg-white p-8 sm:p-14 lg:p-20 shadow-xl shadow-emerald-950/[0.02]"
        >
          {/* High-end ambient blur background shapes */}
          <div className="absolute top-0 right-0 -mt-20 -mr-20 h-96 w-96 rounded-full bg-gradient-to-br from-emerald-100/30 to-teal-50/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-96 w-96 rounded-full bg-gradient-to-tr from-amber-100/20 to-emerald-50/30 blur-3xl" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column Text */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-emerald-50/80 px-4 py-2 border border-emerald-100/60 shadow-sm backdrop-blur-sm">
                <Handshake className="h-4 w-4 text-emerald-700" />
                <span className="font-sans text-xs font-bold tracking-wider uppercase text-emerald-800">
                  Clinic & Lab Synergy
                </span>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-emerald-950 leading-[1.15]">
                  Community Care: <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-800 to-teal-700">
                    The Redcliffe Diagnostics Partnership
                  </span>
                </h2>

                <p className="font-sans text-base sm:text-lg text-emerald-900/70 leading-relaxed max-w-2xl">
                  We believe that premium, integrative healthcare should be an accessible human right. Through our specialized clinical network, Dr. Kitchen partners with world-class diagnostics providers like Redcliffe Labs to deliver medical-grade blood panels, lipid assays, and genetic testing.
                </p>
              </div>

              {/* Enhanced Capability Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-emerald-100/60">
                <div className="flex gap-4 items-start group">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 shadow-inner border border-emerald-100/50 shrink-0 transition-transform group-hover:scale-105">
                    <Microscope className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display text-sm font-bold text-emerald-950 tracking-wide">
                      Standardized Labs
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-emerald-900/60 leading-normal">
                      Fully accredited clinical setups matching global diagnostic standards.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start group">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 shadow-inner border border-emerald-100/50 shrink-0 transition-transform group-hover:scale-105">
                    <HeartPulse className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display text-sm font-bold text-emerald-950 tracking-wide">
                      Direct-to-Doctor Reports
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-emerald-900/60 leading-normal">
                      Your test reports sync automatically with our clinical ayurvedic specialists.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column Premium Stats & Brand Matrix */}
            <div className="lg:col-span-5 w-full">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, delay: 0.2 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="rounded-3xl bg-white p-8 border border-emerald-100/70 shadow-xl shadow-emerald-950/[0.03] text-left relative overflow-hidden"
              >
                {/* Brand Intersect Header */}
                <div className="flex items-center justify-between pb-6 border-b border-emerald-100/50 mb-8">
                  <div>
                    <span className="block font-sans text-[10px] font-bold tracking-widest text-emerald-600 uppercase mb-0.5">
                      Clinical Node
                    </span>
                    <span className="font-display text-lg font-bold text-emerald-950">
                      Dr. Kitchen
                    </span>
                  </div>
                  <div className="flex items-center px-2">
                    <div className="h-[2px] w-8 bg-gradient-to-r from-emerald-200 to-transparent" />
                    <div className="p-1.5 bg-emerald-50 rounded-full border border-emerald-100">
                      <ShieldCheck className="h-4 w-4 text-emerald-700" />
                    </div>
                    <div className="h-[2px] w-8 bg-gradient-to-l from-emerald-200 to-transparent" />
                  </div>
                  <div className="text-right">
                    <span className="block font-sans text-[10px] font-bold tracking-widest text-emerald-600 uppercase mb-0.5">
                      Lab Partner
                    </span>
                    <span className="font-display text-lg font-bold text-emerald-950">
                      Redcliffe Labs
                    </span>
                  </div>
                </div>

                {/* Premium Metrics Matrix */}
                <div className="space-y-5">
                  <div className="flex justify-between items-end border-b border-dashed border-emerald-100/70 pb-3">
                    <span className="text-sm font-sans font-medium text-emerald-900/60">Coordinated Clinics</span>
                    <span className="font-display text-base font-extrabold text-emerald-950">14+ Metros</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-dashed border-emerald-100/70 pb-3">
                    <span className="text-sm font-sans font-medium text-emerald-900/60">Diagnostic Accuracy</span>
                    <span className="font-display text-base font-extrabold text-emerald-700">99.8% Certified</span>
                  </div>
                  <div className="flex justify-between items-end pb-1">
                    <span className="text-sm font-sans font-medium text-emerald-900/60">Average Turnaround</span>
                    <span className="font-display text-base font-extrabold text-emerald-950">Within 24 Hours</span>
                  </div>
                </div>

                {/* Premium Action Button */}
                <motion.button
                  whileHover={{ scale: 1.01, y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => {
                    const contactSection = document.querySelector("#contact");
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="w-full mt-8 group inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-900 py-4 px-6 text-center font-display text-sm font-bold text-white shadow-lg shadow-emerald-900/10 hover:bg-emerald-950 transition-all cursor-pointer"
                >
                  Locate Near Me
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>

              </motion.div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}