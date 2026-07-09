import React, { useState } from "react";
import { Activity, ShieldCheck, ClipboardCheck, Sparkles, AlertCircle, Copy, HelpCircle, Heart, HeartPulse } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { DiagnosticResult } from "../types";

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

const SIMULATED_PROFILES: DiagnosticResult[] = [
  {
    vata: 55,
    pitta: 25,
    kapha: 20,
    prakriti: "Vata-Dominant Prakriti",
    description: "Your pulse indicates an excess of Air and Ether elements. This usually manifests as high creativity and sensitivity, but can lead to physical fatigue, cold extremities, dry skin, and irregular digestion when imbalanced.",
    recommendations: [
      "Favor warm, moist, well-cooked meals. Avoid raw, dry, cold salads.",
      "Incorporate healthy fats like grass-fed ghee, sesame oil, and warm soups.",
      "Spice your food with warming herbs: fresh ginger, cardamom, cumin, and a pinch of rock salt.",
      "Prioritize consistent, restful sleep and gentle, grounding exercises (like restorative yoga)."
    ]
  },
  {
    vata: 20,
    pitta: 60,
    kapha: 20,
    prakriti: "Pitta-Dominant Prakriti",
    description: "Your pulse indicates a concentration of Fire and Water elements. This gives you strong metabolism, natural charisma, and sharp intelligence, but can cause acidity, hot flushes, skin rashes, and irritability when aggravated.",
    recommendations: [
      "Favor cooling, refreshing foods. Limit spicy, sour, fried, and fermented dishes.",
      "Sip room-temperature coconut water or mint-infused water to soothe internal heat.",
      "Incorporate cooling oils like coconut oil or olive oil in your food preparation.",
      "Use sweet, mild spices: coriander, fennel, cardamom, and fresh cilantro."
    ]
  },
  {
    vata: 20,
    pitta: 20,
    kapha: 60,
    prakriti: "Kapha-Dominant Prakriti",
    description: "Your pulse indicates a prominence of Earth and Water elements. This lends you excellent physical strength, endurance, and a calm, loyal temperament, but can lead to slow metabolism, weight retention, congestion, and lethargy when imbalanced.",
    recommendations: [
      "Favor light, warm, dry, and stimulating meals. Avoid heavy, oily, sugary dairy.",
      "Enjoy bitter, astringent, and highly spiced foods to stimulate your cellular fire.",
      "Drink warm water with honey and black pepper early in the morning.",
      "Engage in vigorous daily exercise and seek out exciting, warm environments."
    ]
  }
];

export default function Services() {
  const [activeTab, setActiveTab] = useState<"nadi" | "metabolic" | "reflexology" | "clinical">("nadi");
  const [simulationState, setSimulationState] = useState<"idle" | "measuring" | "completed">("idle");
  const [pulseNodePressed, setPulseNodePressed] = useState<boolean[]>([false, false, false]);
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  const startMeasuring = () => {
    setSimulationState("measuring");
    setPulseNodePressed([false, false, false]);
    setDiagnosticResult(null);

    // Simulate measuring steps
    setTimeout(() => {
      setPulseNodePressed([true, false, false]);
    }, 1200);

    setTimeout(() => {
      setPulseNodePressed([true, true, false]);
    }, 2400);

    setTimeout(() => {
      setPulseNodePressed([true, true, true]);
    }, 3600);

    setTimeout(() => {
      // Pick a random profile
      const randomIdx = Math.floor(Math.random() * SIMULATED_PROFILES.length);
      setDiagnosticResult(SIMULATED_PROFILES[randomIdx]);
      setSimulationState("completed");
    }, 4800);
  };

  const resetMeasuring = () => {
    setSimulationState("idle");
    setPulseNodePressed([false, false, false]);
    setDiagnosticResult(null);
  };

  const handleCopyResults = () => {
    if (!diagnosticResult) return;
    const text = `Dr. Kitchen Diagnostic Report:\nProfile: ${diagnosticResult.prakriti}\n- Vata: ${diagnosticResult.vata}%\n- Pitta: ${diagnosticResult.pitta}%\n- Kapha: ${diagnosticResult.kapha}%\nRecommendations:\n${diagnosticResult.recommendations.map(r => `* ${r}`).join("\n")}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const fillFormWithResults = () => {
    if (!diagnosticResult) return;
    const messageField = document.getElementById("contact-message") as HTMLTextAreaElement;
    const subjectField = document.getElementById("contact-subject") as HTMLInputElement;
    if (messageField && subjectField) {
      subjectField.value = "Ayurvedic Pulse Diagnosis Review";
      messageField.value = `I just ran the Dr. Kitchen Ayurvedic Pulse Diagnosis Simulator! My profile was: ${diagnosticResult.prakriti} (Vata: ${diagnosticResult.vata}%, Pitta: ${diagnosticResult.pitta}%, Kapha: ${diagnosticResult.kapha}%).\n\nI would love to arrange a formal consultation to validate this pulse reading with your medical doctors and receive a customized metabolic nutrition protocol!`;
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
                onClick={() => {
                  setActiveTab(srv.id as any);
                  if (srv.id !== "nadi") resetMeasuring();
                }}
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
                  {/* Header of Interactive Module */}
                  <div className="flex items-center justify-between border-b border-emerald-50 pb-4">
                    <div className="text-left">
                      <h3 className="flex items-center gap-2 font-display text-lg font-bold text-emerald-950">
                        <HeartPulse className="h-5 w-5 animate-pulse text-emerald-700" />
                        Nadi Pulse Diagnostic Engine
                      </h3>
                      <p className="font-sans text-xs text-emerald-900/60">
                        Ayurvedic pulse analysis simulation
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-700">
                      Interactive
                    </span>
                  </div>

                  {/* Simulated Device Body */}
                  {simulationState === "idle" && (
                    <div className="space-y-6 py-12 text-center">
                      <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-700">
                        <HeartPulse className="h-10 w-10 text-emerald-700" />
                        {!reduceMotion && (
                          <motion.span
                            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute inset-0 rounded-full border-2 border-emerald-500"
                          />
                        )}
                      </div>
                      <div className="mx-auto max-w-md space-y-2">
                        <h4 className="font-display text-base font-bold text-emerald-950">
                          Check Your Dosha Balance
                        </h4>
                        <p className="font-sans text-xs leading-relaxed text-emerald-900/70">
                          To run the Vedic pulse diagnostic simulator, we will analyze standard
                          energetic frequencies. Place your wrist near the sensor array, then
                          click "Begin Pulse Analysis" below.
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.04, y: -1 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={startMeasuring}
                        className="cursor-pointer rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-600 px-6 py-3 font-display text-xs font-bold text-white shadow-md shadow-emerald-900/20 transition-shadow hover:shadow-lg"
                      >
                        Begin Pulse Analysis
                      </motion.button>
                    </div>
                  )}

                  {simulationState === "measuring" && (
                    <div className="space-y-8 py-10">
                      {/* Pulsing Waves Graphics */}
                      <div className="flex h-16 items-end justify-center gap-1.5">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((i) => (
                          <motion.div
                            key={i}
                            animate={reduceMotion ? undefined : { height: ["15%", "90%", "15%"] }}
                            transition={{
                              duration: 0.8 + Math.sin(i) * 0.3,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: i * 0.05,
                            }}
                            className="w-1.5 rounded-full bg-gradient-to-t from-emerald-700 to-emerald-500"
                          />
                        ))}
                      </div>

                      {/* Sensor Touch Indicators */}
                      <div className="mx-auto max-w-md">
                        <h4 className="mb-4 text-center font-display text-xs font-bold text-emerald-950">
                          Calibrating Wrist Radial Sensor Points
                        </h4>
                        <div className="grid grid-cols-3 gap-3 sm:gap-4">
                          {[
                            { pressed: pulseNodePressed[0], label: "Vata Point", waiting: "Calibrating..." },
                            { pressed: pulseNodePressed[1], label: "Pitta Point", waiting: "Waiting..." },
                            { pressed: pulseNodePressed[2], label: "Kapha Point", waiting: "Waiting..." },
                          ].map((node) => (
                            <div
                              key={node.label}
                              className={`rounded-xl border p-3 text-center transition-all ${
                                node.pressed
                                  ? "border-emerald-200 bg-emerald-50"
                                  : "border-emerald-50 bg-transparent"
                              }`}
                            >
                              <div className="relative mx-auto mb-2 h-3 w-3">
                                {node.pressed && !reduceMotion && (
                                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
                                )}
                                <div
                                  className={`h-3 w-3 rounded-full ${
                                    node.pressed ? "bg-emerald-700" : "bg-emerald-200"
                                  }`}
                                />
                              </div>
                              <span className="block font-display text-[10px] font-bold text-emerald-950">
                                {node.label}
                              </span>
                              <span className="block font-sans text-[8px] text-emerald-900/60">
                                {node.pressed ? "Synchronized" : node.waiting}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <p className="animate-pulse text-center font-sans text-[10px] uppercase tracking-widest text-emerald-900/50">
                        Analyzing harmonic cardiac frequencies...
                      </p>
                    </div>
                  )}

                  {simulationState === "completed" && diagnosticResult && (
                    <div aria-live="polite" className="space-y-6 text-left">
                      {/* Header Summary */}
                      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-5 sm:flex-row sm:items-center">
                        <div className="text-left">
                          <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-emerald-700">
                            Pulse Analysis Report
                          </span>
                          <h4 className="mt-1 font-display text-lg font-bold text-emerald-950">
                            {diagnosticResult.prakriti}
                          </h4>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={handleCopyResults}
                            className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-100 bg-white px-3 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
                            title="Copy Report Details"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            {copied ? "Copied" : "Copy"}
                          </button>
                          <button
                            onClick={resetMeasuring}
                            className="cursor-pointer rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition-shadow hover:shadow-md"
                          >
                            Measure Again
                          </button>
                        </div>
                      </div>

                      {/* Dosha Progress Bars */}
                      <div className="space-y-3">
                        <h5 className="text-left font-display text-xs font-bold uppercase tracking-wider text-emerald-950">
                          Dosha Profile Distribution
                        </h5>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                          {/* Vata Bar */}
                          <div>
                            <div className="mb-1 flex justify-between font-sans text-xs font-medium text-emerald-950">
                              <span>Vata (Air/Ether)</span>
                              <span className="font-mono text-emerald-700">{diagnosticResult.vata}%</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-50">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${diagnosticResult.vata}%` }}
                                transition={{ duration: 1.2, ease: "easeOut" }}
                                className="h-full rounded-full bg-emerald-700"
                              />
                            </div>
                          </div>

                          {/* Pitta Bar */}
                          <div>
                            <div className="mb-1 flex justify-between font-sans text-xs font-medium text-emerald-950">
                              <span>Pitta (Fire/Water)</span>
                              <span className="font-mono text-amber-700">{diagnosticResult.pitta}%</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-amber-50">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${diagnosticResult.pitta}%` }}
                                transition={{ duration: 1.2, ease: "easeOut", delay: 0.15 }}
                                className="h-full rounded-full bg-amber-600"
                              />
                            </div>
                          </div>

                          {/* Kapha Bar */}
                          <div>
                            <div className="mb-1 flex justify-between font-sans text-xs font-medium text-emerald-950">
                              <span>Kapha (Earth/Water)</span>
                              <span className="font-mono text-blue-700">{diagnosticResult.kapha}%</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-blue-50">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${diagnosticResult.kapha}%` }}
                                transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                                className="h-full rounded-full bg-blue-500"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Description Paragraph */}
                      <p className="border-t border-emerald-50 pt-4 text-left font-sans text-xs leading-relaxed text-emerald-900/80 sm:text-sm">
                        {diagnosticResult.description}
                      </p>

                      {/* Diet recommendations */}
                      <div className="space-y-2 text-left">
                        <h5 className="font-display text-xs font-bold uppercase tracking-wider text-emerald-950">
                          Initial Cellular Nutrition Advice
                        </h5>
                        <ul className="space-y-1.5">
                          {diagnosticResult.recommendations.map((rec, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 font-sans text-xs leading-relaxed text-emerald-900/75">
                              <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Final Action integration */}
                      <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-100/30 bg-emerald-50/40 p-4 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-2 text-left">
                          <AlertCircle className="h-4 w-4 shrink-0 text-emerald-700" />
                          <span className="font-sans text-[11px] leading-tight text-emerald-900/70">
                            This is a simulation. Consult our medical experts to secure precise
                            clinical laboratory assays.
                          </span>
                        </div>
                        <button
                          onClick={fillFormWithResults}
                          className="shrink-0 cursor-pointer rounded-lg bg-gradient-to-r from-emerald-700 to-emerald-600 px-4 py-2 font-display text-[10px] font-bold text-white shadow-sm transition-shadow hover:shadow-md"
                        >
                          Consult Doctor with these Results
                        </button>
                      </div>
                    </div>
                  )}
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
