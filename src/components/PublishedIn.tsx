"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { publications } from "@/data/publications";

// Shared "Published In" list (articles + book), used on Home, About and Insights.
export default function PublishedIn({ id = "published", className = "" }: { id?: string; className?: string }) {
  const [showAllPublications, setShowAllPublications] = useState(false);

  return (
    <section id={id} className={`scroll-mt-24 py-24 px-6 border-t border-[#262626] ${className}`}>
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase mb-6"
        >
          Published In
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl mb-12"
        >
          Industry analysis and regulatory perspectives—
          <span className="italic text-[#D4AF37]">featured in leading publications.</span>
        </motion.h2>

        <div className="grid gap-0">
          {(showAllPublications ? publications : publications.slice(0, 3)).map((pub, index) => (
            <motion.a
              key={`${pub.outlet}-${index}`}
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index, 3) * 0.05 }}
              className="group flex items-start justify-between gap-8 py-6 border-b border-[#262626] hover:border-[#D4AF37] transition-colors"
            >
              <div className="flex-1">
                <p className="text-[#D4AF37] text-sm font-medium mb-1">{pub.outlet}</p>
                <p className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl group-hover:text-[#D4AF37] transition-colors">
                  {pub.title}
                </p>
                <p className="text-[#8B8B94] text-sm mt-2">{pub.date}</p>
              </div>
              <svg
                className="w-5 h-5 text-[#A1A1AA] group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all mt-2 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <button
            onClick={() => setShowAllPublications(!showAllPublications)}
            className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-[#F5D77A] transition-colors text-sm font-medium"
          >
            {showAllPublications ? (
              <>
                Show Less
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </>
            ) : (
              <>
                Show All {publications.length} Publications
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </>
            )}
          </button>
        </motion.div>

        {/* Book — title and subtitle only (Beth's words, from the cover) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 pt-12 border-t border-[#262626] flex flex-col sm:flex-row gap-8 sm:gap-12 items-start"
        >
          <a
            href="https://www.amazon.com/dp/159932945X"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-40 sm:w-48 flex-shrink-0"
          >
            <Image
              src="/images/beth/book-triple-bottom-line-compliance.jpg"
              alt="Triple Bottom-Line Compliance by Beth Haddock, book cover"
              width={658}
              height={1026}
              className="w-full h-auto shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            />
          </a>
          <div>
            <p className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase mb-4">
              Book
            </p>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl mb-2">
              Triple Bottom-Line Compliance
            </h3>
            <p className="text-[#A1A1AA] text-lg mb-6">
              How to Deliver Protection, Productivity, and Impact
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <a
                href="https://www.amazon.com/dp/159932945X"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] hover:text-[#F5D77A] transition-colors"
              >
                Amazon
              </a>
              <a
                href="https://www.barnesandnoble.com/w/triple-bottom-line-compliance-beth-haddock/1132447730"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] hover:text-[#F5D77A] transition-colors"
              >
                Barnes &amp; Noble
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
