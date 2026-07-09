import React, { useState, useEffect } from "react";
import { X, Sparkles, ChevronRight, MessageSquare, Flame, Droplet, Sun, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface WelcomePopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const HEALTH_TIPS = [
  {
    icon: <Droplet className="h-5 w-5 text-emerald-600" />,
    title: "Copper-Infused Water",
    text: "Store water in a pure copper vessel overnight. Sip it first thing in the morning to balance your doshas, alkaline your pH, and support gut health.",
  },
  {
    icon: <Flame className="h-5 w-5 text-amber-600" />,
    title: "Ignite Your Digestive Fire (Agni)",
    text: "Drink a cup of warm water with ginger and fresh lemon juice 15 minutes before meals. This prepares your enzymatic pathways for optimal nutrient absorption.",
  },
  {
    icon: <Sun className="h-5 w-5 text-orange-600" />,
    title: "Circadian Eating Principle",
    text: "Consume your largest, most nourishing meal between 12:00 PM and 2:00 PM, when solar energy matches your body's peak metabolic activity.",
  },
  {
    icon: <Leaf className="h-5 w-5 text-emerald-600" />,
    title: "Herbal Triphala Detox",
    text: "A gentle blend of three organic forest fruits taken before rest. It stimulates healthy peristalsis and flushes out heavy toxins safely.",
  },
];

export default function WelcomePopup({ isOpen, onClose }: WelcomePopupProps) {
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    // Rotate tips automatically every 10 seconds unless manually toggled
    const timer = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % HEALTH_TIPS.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [isOpen]);

  const currentTip = HEALTH_TIPS[tipIndex];

  const handleStartJourney = () => {
    onClose();
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleWhatsAppSubscribe = () => {
    const text = encodeURIComponent(
      "Hello Dr. Kitchen! I'd like to subscribe to the Daily Health Tips on my WhatsApp."
    );
    window.open(`https://wa.me/15550199?text=${text}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl border border-emerald-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Decorative Top Accent */}
            <div className="h-2 bg-emerald-700" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full text-emerald-950/40 hover:text-emerald-950 hover:bg-emerald-50 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-6 sm:p-8">
              {/* Logo / Spark */}
              <div className="flex justify-center mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <Sparkles className="h-6 w-6 animate-pulse" />
                </div>
              </div>

              {/* Modal Header */}
              <div className="text-center mb-6">
                <h2 className="font-display text-2xl font-bold text-emerald-950 tracking-tight">
                  Welcome to Dr. Kitchen
                </h2>
                <p className="mt-2 text-sm text-emerald-900/70 font-sans leading-relaxed">
                  Bridging ancient ayurvedic wisdom with modern clinical science to create personalized health solutions.
                </p>
              </div>

              {/* Daily Health Tip Section */}
              <div className="bg-emerald-50/50 rounded-2xl border border-emerald-100/50 p-5 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-sans text-[10px] font-bold tracking-widest text-emerald-700 uppercase flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    Daily Health Tip
                  </span>
                  <button
                    onClick={() => setTipIndex((prev) => (prev + 1) % HEALTH_TIPS.length)}
                    className="text-xs text-emerald-700 hover:text-emerald-950 flex items-center gap-0.5 font-medium transition-colors"
                  >
                    Next Tip <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={tipIndex}
                    initial={{ x: 10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -10, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm border border-emerald-100/30 text-emerald-700">
                      {currentTip.icon}
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-semibold text-emerald-950">
                        {currentTip.title}
                      </h4>
                      <p className="mt-1 font-sans text-xs text-emerald-900/80 leading-relaxed">
                        {currentTip.text}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleStartJourney}
                  className="w-full rounded-2xl bg-emerald-700 py-3.5 px-4 text-center font-display text-sm font-semibold text-white shadow-md hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2"
                >
                  Start Your Journey
                  <ChevronRight className="h-4 w-4" />
                </button>
                
                <button
                  onClick={handleWhatsAppSubscribe}
                  className="w-full rounded-2xl bg-white py-3 px-4 text-center font-sans text-xs font-semibold text-emerald-800 border border-emerald-200 hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-600 fill-emerald-600/10" />
                  Get Tips on WhatsApp
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
