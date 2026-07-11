import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertTriangle, RefreshCw, Landmark, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ContactFormInput, ContactResponse } from "../types";

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 18 },
  },
};

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<ContactResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setResponse(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setResponse(data);
        // Clear form on success
        setFormData({
          name: "",
          email: "",
          subject: "General Inquiry",
          message: "",
        });
      } else {
        setErrorMsg(data.error || "Something went wrong during SMTP submission.");
      }
    } catch (err: any) {
      setErrorMsg("Failed to communicate with full-stack SMTP server endpoint. Make sure the dev server is active.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-white border-b border-emerald-100 overflow-hidden" id="contact">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Contact Form Column (Left 7 Columns) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={sectionVariants}
            className="lg:col-span-7 space-y-8"
          >
            <motion.div variants={childVariants} className="space-y-4 text-left">
              <span className="font-sans text-xs font-bold tracking-widest text-emerald-700 uppercase">
                Reach Out
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">
                How can we help your journey?
              </h2>
              <p className="font-sans text-sm sm:text-base text-emerald-900/70 leading-relaxed max-w-2xl">
                Connect with our clinical team to explore how nutritional science, Vedic diagnostics, and medical biomarkers can address your specific medical needs.
              </p>
            </motion.div>

            {/* Response Alerts */}
            <AnimatePresence mode="wait">
              {response && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 space-y-3 text-left overflow-hidden"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display text-sm font-bold text-emerald-950">
                        Message Received Successfully!
                      </h4>
                      <p className="font-sans text-xs text-emerald-900/80 mt-1 leading-relaxed">
                        {response.message}
                      </p>
                    </div>
                  </div>

                  {response.mode === "simulation" && (
                    <div className="rounded-xl bg-white p-4 border border-emerald-100/50 flex gap-2.5 items-start">
                      <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <div className="text-left">
                        <span className="block font-sans text-[10px] font-bold text-amber-800 uppercase tracking-wide">
                          SMTP Simulation Note
                        </span>
                        <p className="font-sans text-[11px] text-emerald-900/70 mt-0.5 leading-relaxed">
                          The backend received this request and logged its details (including HTML templates) to the console server logs. To test actual email delivery, you can configure your custom SMTP details (host, username, password) inside your AI Studio environment settings.
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {errorMsg && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-red-100 bg-red-50 p-6 flex gap-3 items-start text-left overflow-hidden"
                >
                  <AlertTriangle className="h-6 w-6 text-red-700 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm font-bold text-red-950">
                      SMTP Transmission Failed
                    </h4>
                    <p className="font-sans text-xs text-red-900/80 mt-1 leading-relaxed">
                      {errorMsg}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <motion.form variants={childVariants} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block font-sans text-xs font-bold text-emerald-950 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-emerald-100 bg-emerald-50/10 px-4 py-3 font-sans text-sm text-emerald-950 placeholder-emerald-900/30 focus:border-emerald-600 focus:bg-white focus:outline-none transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block font-sans text-xs font-bold text-emerald-950 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-emerald-100 bg-emerald-50/10 px-4 py-3 font-sans text-sm text-emerald-950 placeholder-emerald-900/30 focus:border-emerald-600 focus:bg-white focus:outline-none transition-all"
                  />
                </div>

              </div>

              {/* Subject Select */}
              <div className="space-y-2 text-left">
                <label htmlFor="contact-subject" className="block font-sans text-xs font-bold text-emerald-950 uppercase tracking-wider">
                  Subject
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-emerald-100 bg-emerald-50/10 px-4 py-3 font-sans text-sm text-emerald-950 focus:border-emerald-600 focus:bg-white focus:outline-none transition-all appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23047857' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'/></svg>")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 16px center',
                    backgroundSize: '16px'
                  }}
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Ayurvedic Pulse Diagnosis Review">Ayurvedic Pulse Diagnosis Review</option>
                  <option value="Metabolic Nutrition Protocol">Metabolic Nutrition Protocol</option>
                  <option value="Reflexology & Detox Session">Reflexology & Detox Session</option>
                  <option value="Lab Diagnostics Partnership">Lab Diagnostics Partnership</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-2 text-left">
                <label htmlFor="contact-message" className="block font-sans text-xs font-bold text-emerald-950 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="How can we assist you today?"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-emerald-100 bg-emerald-50/10 px-4 py-3 font-sans text-sm text-emerald-950 placeholder-emerald-900/30 focus:border-emerald-600 focus:bg-white focus:outline-none transition-all resize-none"
                />
              </div>

              {/* Disclaimer */}
              <div className="font-sans text-[10px] text-emerald-900/50 leading-relaxed flex gap-2 items-start bg-emerald-50/30 p-3 rounded-lg border border-emerald-100/30 text-left">
                <AlertTriangle className="h-4 w-4 text-emerald-700 shrink-0" />
                <span><strong>Clinical Note:</strong> All personal health information is processed securely under rigorous confidentiality standards. Medical issues are diagnosed exclusively by certified clinical nutritionists and medical experts.</span>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-emerald-700 py-4 px-6 font-display text-sm font-bold text-white shadow-md hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2 disabled:bg-emerald-700/50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Transmitting Secure Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Secure Message
                  </>
                )}
              </motion.button>
            </motion.form>
          </motion.div>

          {/* Details Sidebar Column (Right 5 Columns) */}
          <div className="lg:col-span-5 space-y-8 lg:pl-4">
            
            {/* Cards section */}
            <div className="space-y-6">
              
              {/* Card 1: Address */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                whileHover={{ y: -4, shadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
                className="rounded-2xl border border-emerald-100 p-6 flex items-start gap-4 shadow-sm bg-white text-left transition-all"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-emerald-950">
                    Visit Our Clinic
                  </h4>
                  <p className="font-sans text-xs text-emerald-900/70 mt-1 leading-relaxed">
                    108 Ancient Healing Way,<br />
                    Medical District, Golden City, NY 11110
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Quick Contact */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
                whileHover={{ y: -4, shadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
                className="rounded-2xl border border-emerald-100 p-6 flex items-start gap-4 shadow-sm bg-white text-left transition-all"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-sm font-bold text-emerald-950">
                    Quick Contact
                  </h4>
                  <div className="space-y-0.5">
                    <a href="tel:+918280001234" className="block font-mono text-xs text-emerald-900 hover:text-emerald-700">
                      P: 8280001234
                    </a>
                    <a href="tel:+919118619118" className="block font-mono text-xs text-emerald-900 hover:text-emerald-700">
                      P: +91 9118619118
                    </a>
                    <a href="mailto:amms.healthcare@gmail.com" className="block font-mono text-xs text-emerald-900 hover:text-emerald-700">
                      E: amms.healthcare@gmail.com
                    </a>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Interactive/Styled Custom Map Illustration */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden border border-emerald-100 aspect-square sm:aspect-[4/3] lg:aspect-square bg-emerald-50/30 flex flex-col justify-between p-6"
            >
              
              {/* Graphic background representing local grid of medical park */}
              <div className="absolute inset-0 -z-10 opacity-60 flex flex-col justify-around">
                <div className="h-0.5 w-full bg-emerald-100/50" />
                <div className="h-0.5 w-full bg-emerald-100/50" />
                <div className="h-0.5 w-full bg-emerald-100/50" />
                <div className="h-0.5 w-full bg-emerald-100/50" />
              </div>
              <div className="absolute inset-0 -z-10 opacity-60 flex justify-around">
                <div className="w-0.5 h-full bg-emerald-100/50" />
                <div className="w-0.5 h-full bg-emerald-100/50" />
                <div className="w-0.5 h-full bg-emerald-100/50" />
                <div className="w-0.5 h-full bg-emerald-100/50" />
              </div>

              {/* Map Accent Items */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="absolute top-1/4 left-1/3 bg-emerald-700 text-white px-2.5 py-1.5 rounded-lg shadow-md font-display text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-default"
              >
                <Landmark className="h-3 w-3" />
                AMMS Heal Clinic
              </motion.div>
              
              {/* Park Vector */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="absolute bottom-10 right-10 bg-white border border-emerald-200/50 px-3 py-1.5 rounded-xl text-[9px] font-sans text-emerald-800 flex items-center gap-1.5 shadow-sm cursor-default"
              >
                <Heart className="h-3.5 w-3.5 text-emerald-700 fill-emerald-700/10" />
                Vedic Healing Garden
              </motion.div>

              {/* Pin indicator */}
              <div className="absolute top-[45%] left-[43%] flex h-6 w-6 items-center justify-center">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-40 animate-ping" />
                <div className="h-3.5 w-3.5 rounded-full bg-emerald-700 border-2 border-white shadow" />
              </div>

              {/* Header inside map */}
              <div className="text-left">
                <span className="font-sans text-[10px] font-bold tracking-widest text-emerald-700 uppercase">
                  Location Matrix
                </span>
                <h4 className="font-display text-sm font-bold text-emerald-950 mt-0.5">
                  Medical District Center
                </h4>
              </div>

              {/* Bottom tag */}
              <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-emerald-50/50 text-left">
                <span className="block font-sans text-[8px] font-bold text-emerald-700 uppercase tracking-wide">
                  Transit access
                </span>
                <p className="font-sans text-[10px] text-emerald-900/70 mt-0.5">
                  Direct shuttle and valet service available at Central Entrance.
                </p>
              </div>

            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
