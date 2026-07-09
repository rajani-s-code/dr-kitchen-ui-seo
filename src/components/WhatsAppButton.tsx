import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleWhatsAppRedirect = () => {
    const phoneNumber = "15550199"; // Clinical booking number
    const text = encodeURIComponent(
      "Hello Dr. Kitchen! I visited your clinical website and would love to schedule a consultation with your medical experts."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
      className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5"
    >
      
      {/* Tooltip dialog */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div 
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="relative max-w-[220px] rounded-2xl bg-white p-3.5 shadow-xl border border-emerald-100 text-left"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="absolute top-1.5 right-1.5 p-0.5 text-emerald-950/30 hover:text-emerald-950 rounded-full cursor-pointer"
              title="Dismiss"
            >
              <X className="h-3 w-3" />
            </button>
            
            <span className="block font-sans text-[9px] font-bold tracking-wider text-emerald-700 uppercase">
              Clinical Support
            </span>
            <p className="font-sans text-xs text-emerald-950/80 mt-1 leading-normal pr-3">
              Need help booking? Chat with our experts directly.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating pulsing button */}
      <motion.button
        onClick={handleWhatsAppRedirect}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          y: [0, -5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-2xl transition-all group focus:outline-none cursor-pointer"
        title="Chat with Dr. Kitchen on WhatsApp"
        aria-label="WhatsApp Chat"
      >
        {/* Glow pulsing ring */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping opacity-75 group-hover:animate-none" />
        
        {/* Real-time indicator dot */}
        <span className="absolute top-0 right-0 h-3.5 w-3.5 rounded-full bg-amber-500 border-2 border-white" title="Online now" />

        <MessageCircle className="h-7 w-7 fill-white/10" />
      </motion.button>

    </motion.div>
  );
}
