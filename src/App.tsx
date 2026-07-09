/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import DualPillar from "./components/DualPillar";
import Services from "./components/Services";
import RedcliffePartnership from "./components/RedcliffePartnership";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import WelcomePopup from "./components/WelcomePopup";
import WhatsAppButton from "./components/WhatsAppButton";
import heroImage from "../assets/images/dr_kitchen_hero_1783328120439.jpg";


const SEO = {
  title: "Dr. Kitchen | Ayurvedic Nutrition & Clinical Wellness",
  description:
    "Dr. Kitchen blends Vedic pulse diagnostics (Nadi Pariksha) with clinical assays and metabolic profiling to build personalized Ayurvedic wellness plans. Book a consultation today.",
  siteUrl: "https://www.drkitchen.example", // TODO: replace with real domain
<img
  src={heroImage}
  alt="Dr. Kitchen"
  className="..."
/> // TODO: absolute URL in production
};

function useDocumentSEO() {
  useEffect(() => {
    document.title = SEO.title;

    const upsertMeta = (attr: "name" | "property", key: string, content: string) => {
      let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    upsertMeta("name", "description", SEO.description);
    upsertMeta("property", "og:title", SEO.title);
    upsertMeta("property", "og:description", SEO.description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:url", SEO.siteUrl);
    upsertMeta("property", "og:image", SEO.image);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", SEO.title);
    upsertMeta("name", "twitter:description", SEO.description);

    // Canonical link
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", SEO.siteUrl);

    // JSON-LD structured data (helps rich results / knowledge panel)
    const scriptId = "structured-data-medicalbusiness";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      name: "Dr. Kitchen",
      description: SEO.description,
      image: SEO.image,
      url: SEO.siteUrl,
     
    });
  }, []);
}

export default function App() {
  const [popupOpen, setPopupOpen] = useState(false);

  useDocumentSEO();

  useEffect(() => {
    // Open the health tip popup automatically on first landing
    const timer = setTimeout(() => {
      setPopupOpen(true);
    }, 1500); // Trigger 1.5 seconds after loading for a premium, non-jarring entrance
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white text-emerald-950 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Skip link: first focusable element, invisible until tabbed to.
          Helps keyboard users bypass the header, and signals good a11y practice. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Top Header */}
      <Header onOpenPopup={() => setPopupOpen(true)} />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* Hero Section */}
        <Hero onOpenPopup={() => setPopupOpen(true)} />

        {/* Dual Pillar Approach */}
        <DualPillar />

        {/* Services & Treatment (with integrated pulse diagnostic) */}
        <Services />

        {/* Redcliffe Partnership Section */}
        <RedcliffePartnership />

        {/* Contact Form & Location */}
        <ContactForm />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Popups & Floatings */}
      <WelcomePopup isOpen={popupOpen} onClose={() => setPopupOpen(false)} />
      <WhatsAppButton />
    </div>
  );
}
