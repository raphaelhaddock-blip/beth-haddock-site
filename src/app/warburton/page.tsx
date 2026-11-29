"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { track } from "@vercel/analytics";

// Beth's retitles (her notes, verbatim). Titles only: she supplied no card copy.
const engagementRoles = [
  "Executive Leadership",
  "Board Governance",
  "Strategic Advisory",
  "Policy & Industry Initiatives",
];

export default function WarburtonPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = (location: string) => {
    track("contact_cta_click", { location });
    setIsContactOpen(true);
  };

  return (
    <div className="bg-[#0A0A0A] text-[#FAFAFA] min-h-screen">
      <Nav active="warburton" alwaysVisible />

      {/* Hero */}
      <section className="pt-32 md:pt-48 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.1]"
          >
            Warburton Advisers
          </motion.h1>
        </div>
      </section>

      {/* Leadership & Engagement */}
      <section className="py-24 px-6 border-t border-[#262626]">
        <div className="max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase mb-16"
          >
            Leadership &amp; Engagement
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {engagementRoles.map((r, index) => (
              <motion.div
                key={r}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-[#141414] border border-[#262626]"
              >
                <h3 className="font-[family-name:var(--font-playfair)] text-xl">
                  {r}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-32 px-6 border-t border-[#262626]">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl mb-6"
          >
            Moving finance{" "}
            <span className="italic text-[#D4AF37]">forward.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#A1A1AA] text-lg mb-10 max-w-xl mx-auto"
          >
            I welcome dialogue with leaders, boards and policymakers shaping the
            next generation of financial markets.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <button
              onClick={() => openContact("warburton-closing-connect")}
              className="btn-gold inline-flex items-center justify-center gap-3 min-h-[48px]"
            >
              Connect
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />

      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
