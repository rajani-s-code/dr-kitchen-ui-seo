import React, { useState } from "react";
import { Activity, ClipboardCheck, Sparkles, AlertCircle, Heart, HeartPulse } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import nadiPulseImage from "../assets/images/nadi_pulse_diagnosis.jpg";
import metabolicConsultImage from "../assets/images/metabolic_consultation.jpg";
import reflexologyImage from "../assets/images/reflexology_session.jpg";
import clinicalLabImage from "../assets/images/clinical_lab_diagnostics.jpg";

const SERVICES_DATA = [
  {
    id: "nadi",
    title: "Nadi Pariksha (Pulse Analysis)",
    subtitle: "Ayurvedic Diagnostic Art",
    desc: "An ancient non-invasive diagnostic technique that captures the radial arterial pulse at three distinct points on the wrist to identify vibrational blockages and dosha imbalances.",
  },
  {
    id: "metabolic",
    title: "Metabolic Nutrition",
    subtitle: "Precision Meal Calibration",
    desc: "A scientific mapping of your cellular calorie, macronutrient, and micronutrient tolerances. We construct custom therapeutic recipes that sync with your biological clock.",
  },
  {
    id: "reflexology",
    title: "Reflexology & Detox",
    subtitle: "Marma Point Revitalization",
    desc: "Activating major somatic nervous clusters (Marma points) and executing lymphatic stimulation to guide chemical deposits and heavy toxins out of peripheral tissues.",
  },
  {
    id: "clinical",
    title: "Clinical Diagnostics",
    subtitle: "Vast Biomarker Mapping",
    desc: "State-of-the-art laboratory assays tracking hormone panels, blood counts, inflammatory enzymes, genetic mutations, and food allergy indicators.",
  },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState<"nadi" | "metabolic" | "reflexology" | "clinical">("nadi");

  const fillFormWithResults = () => {
    const messageField = document.getElementById("contact-message") as HTMLTextAreaElement;
    const subjectField = document.getElementById("contact-subject") as HTMLSelectElement;
    if (messageField && subjectField) {
      subjectField.value = "Ayurvedic Pulse Diagnosis Review";
      messageField.value = "I would love to book an in-person Nadi Pariksha pulse diagnosis session with your medical doctors and receive a customized metabolic nutrition protocol!";
    }
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const serviceIcon = (id: string, className: string) => {
    if (id === "nadi") return <HeartPulse className={className} />;
    if (id === "metabolic") return <Sparkles className={className} />;
    if (id === "reflexology") return <Heart className={className} />;
    return <Activity className={className} />;
  };

  return (
    <section className="border-y border-emerald-100 bg-emerald-50/15 py-20" id="services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-emerald-700">
            Clinical Care
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">
            Our Integrated Services
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-emerald-900/70">
            By mapping biological chemical records against age-old somatic techniques, we build
            complete therapies targeting the roots of gut inflammation, physical burnout, and
            vascular stress.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Services List (Left Column) */}
          <div className="space-y-3 lg:col-span-5">
            {SERVICES_DATA.map((srv) => (
              <button
                key={srv.id}
                onClick={() => setActiveTab(srv.id as any)}
                className={`relative flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-5 text-left transition-all sm:p-6 ${
                  activeTab === srv.id
                    ? "border-emerald-200 bg-white shadow-md"
                    : "border-transparent bg-transparent hover:bg-white/60"
                }`}
              >
                {activeTab === srv.id && (
                  <motion.div
                    layoutId="active-service-bg"
                    className="absolute inset-0 -z-10 rounded-2xl border border-emerald-200 bg-white shadow-md ring-1 ring-emerald-50"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                    activeTab === srv.id
                      ? "bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow-sm"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {serviceIcon(srv.id, "h-5 w-5")}
                </div>
                <div className="min-w-0">
                  <h4 className="font-display text-sm font-bold text-emerald-950">{srv.title}</h4>
                  <span className="mt-0.5 block font-sans text-[10px] font-medium tracking-wide text-emerald-600">
                    {srv.subtitle}
                  </span>
                  <AnimatePresence>
                    {activeTab === srv.id && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 overflow-hidden font-sans text-xs leading-relaxed text-emerald-900/70"
                      >
                        {srv.desc}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </button>
            ))}
          </div>

          {/* Interactive Feature Stage (Right Column) */}
          <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-emerald-600 to-amber-500"
            />

            <AnimatePresence mode="wait">
              {activeTab === "nadi" ? (
                <motion.div
                  key="nadi-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {/* Header of Module */}
                  <div className="flex items-center justify-between border-b border-emerald-50 pb-4">
                    <div className="text-left">
                      <h3 className="flex items-center gap-2 font-display text-lg font-bold text-emerald-950">
                        <HeartPulse className="h-5 w-5 text-emerald-700" />
                        Nadi Pariksha — Pulse Diagnosis
                      </h3>
                      <p className="font-sans text-xs text-emerald-900/60">
                        A hands-on Ayurvedic reading performed in-clinic by our practitioners
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-700">
                      In-Clinic
                    </span>
                  </div>

                  {/* Real clinic photo */}
                  <div className="overflow-hidden rounded-2xl border-4 border-white shadow-lg shadow-emerald-950/10">
                    <img
                      src={nadiPulseImage}
                      alt="A practitioner performing a Nadi Pariksha pulse reading on a patient's wrist at Dr. Kitchen clinic"
                      className="h-64 w-full object-cover sm:h-80"
                      loading="lazy"
                    />
                  </div>

                  <p className="text-left font-sans text-sm leading-relaxed text-emerald-900/80">
                    Our practitioners read the radial pulse at three distinct points on the
                    wrist to assess Vata, Pitta, and Kapha balance — the same technique shown
                    above at our clinic. This reading, paired with your clinical biomarkers,
                    forms the foundation of your personalized nutrition plan.
                  </p>

                  {/* Final Action integration */}
                  <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-100/30 bg-emerald-50/40 p-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2 text-left">
                      <AlertCircle className="h-4 w-4 shrink-0 text-emerald-700" />
                      <span className="font-sans text-[11px] leading-tight text-emerald-900/70">
                        Pulse diagnosis is performed in person by our practitioners — book a
                        visit to get your reading.
                      </span>
                    </div>
                    <button
                      onClick={fillFormWithResults}
                      className="shrink-0 cursor-pointer rounded-lg bg-gradient-to-r from-emerald-700 to-emerald-600 px-4 py-2 font-display text-[10px] font-bold text-white shadow-sm transition-shadow hover:shadow-md"
                    >
                      Book a Pulse Diagnosis Session
                    </button>
                  </div>
                </motion.div>
              ) : activeTab === "metabolic" ? (
                <motion.div
                  key="metabolic-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6 text-left"
                >
                  <h3 className="font-display text-lg font-bold text-emerald-950">
                    Precision Metabolic Nutrition Plan
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-emerald-900/80">
                    Unlike generic diets, our plans treat food as a molecular compound. By
                    testing continuous glucose clearance, cellular mineral ratios, and gut lipid
                    responses, we generate highly targeted recipes.
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 transition-all hover:-translate-y-0.5 hover:shadow-sm">
                      <h4 className="mb-2 font-display text-xs font-bold uppercase tracking-wider text-emerald-950">
                        Veda-Circadian Alignment
                      </h4>
                      <p className="font-sans text-xs leading-relaxed text-emerald-900/70">
                        Meal timing calibrated perfectly against biological organ clock cycles
                        and core circadian rhythms to maximize digestion.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-amber-100/50 bg-amber-50/30 p-4 transition-all hover:-translate-y-0.5 hover:shadow-sm">
                      <h4 className="mb-2 font-display text-xs font-bold uppercase tracking-wider text-amber-950">
                        Macronutrient Chemistry
                      </h4>
                      <p className="font-sans text-xs leading-relaxed text-amber-900/70">
                        Ratios computed directly based on metabolic testing data, mitigating
                        thyroid fatigue and hormone disruptions.
                      </p>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-2xl border-4 border-white shadow-lg shadow-emerald-950/10">
                    <img
                      src={metabolicConsultImage}
                      alt="Doctor and clinical team reviewing a patient's nutrition consultation at Dr. Kitchen clinic"
                      className="h-64 w-full object-cover sm:h-80"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              ) : activeTab === "reflexology" ? (
                <motion.div
                  key="reflexology-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6 text-left"
                >
                  <h3 className="font-display text-lg font-bold text-emerald-950">
                    Reflexology & Marma Point Detox
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-emerald-900/80">
                    Somatic points act as bio-electrical terminal gates. Our clinicians combine
                    manual marma point stimulation with deep heat herbal pouches to relieve
                    neural patterns of chronic inflammation.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 font-display text-[10px] font-bold text-emerald-700">
                        1
                      </div>
                      <p className="font-sans text-xs leading-normal text-emerald-900/70">
                        <strong>Marma Energy Balancing:</strong> Targets 107 major energy centers
                        in the physical body to clear static physical stress.
                      </p>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 font-display text-[10px] font-bold text-emerald-700">
                        2
                      </div>
                      <p className="font-sans text-xs leading-normal text-emerald-900/70">
                        <strong>Lymphatic Fluid Flush:</strong> Encourages optimal transport and
                        clearing of metabolised heavy toxins out of muscle tissues.
                      </p>
                    </li>
                  </ul>
                  <div className="overflow-hidden rounded-2xl border-4 border-white shadow-lg shadow-emerald-950/10">
                    <img
                      src={reflexologyImage}
                      alt="Reflexology station at Dr. Kitchen clinic with patients waiting"
                      className="h-64 w-full object-cover sm:h-80"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="clinical-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6 text-left"
                >
                  <h3 className="font-display text-lg font-bold text-emerald-950">
                    Comprehensive Clinical Diagnostics
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-emerald-900/80">
                    To eliminate guesswork, we analyze deep physical biomarkers. We coordinate
                    extensive diagnostic work with our premium network partners to confirm your
                    hormonal and biochemical baselines.
                  </p>
                  <div className="divide-y divide-emerald-50 overflow-hidden rounded-2xl border border-emerald-100">
                    <div className="flex justify-between bg-emerald-50/20 p-3 font-sans text-xs font-medium text-emerald-950 sm:p-4">
                      <span>Clinical Assays & Genetic Screens</span>
                      <span className="text-emerald-700">96% Precision Rate</span>
                    </div>
                    <div className="flex justify-between bg-white p-3 font-sans text-xs text-emerald-900/70 sm:p-4">
                      <span>Thyroid, Liver & Lipid Biomarkers</span>
                      <span>Standard Panel</span>
                    </div>
                    <div className="flex justify-between bg-white p-3 font-sans text-xs text-emerald-900/70 sm:p-4">
                      <span>Gut Microbiome Diversity Assay</span>
                      <span>Advanced DNA Screen</span>
                    </div>
                    <div className="flex justify-between bg-white p-3 font-sans text-xs text-emerald-900/70 sm:p-4">
                      <span>IGG/IGE Food Sensitivity Screen</span>
                      <span>Immunological Assay</span>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-2xl border-4 border-white shadow-lg shadow-emerald-950/10">
                    <img
                      src={clinicalLabImage}
                      alt="Clinical diagnostics lab partner counter inside Dr. Kitchen clinic"
                      className="h-64 w-full object-cover sm:h-80"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
