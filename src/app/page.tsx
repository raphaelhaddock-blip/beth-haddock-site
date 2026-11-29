"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { track } from "@vercel/analytics";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import PublishedIn from "@/components/PublishedIn";
import Link from "next/link";


const credentials = [
  { name: "Franklin Templeton", logo: "/logos/franklin-templeton.svg", width: 160, height: 40, url: "https://www.franklintempleton.com" },
  { name: "Guggenheim", logo: "/logos/guggenheim.svg", width: 180, height: 36, url: "https://www.guggenheimpartners.com" },
  { name: "T. Rowe Price", logo: "/logos/t-rowe-price.svg", width: 180, height: 44, url: "https://www.troweprice.com" },
  { name: "Brown Brothers Harriman", logo: "/logos/bbh.svg", width: 80, height: 40, url: "https://www.bbh.com" },
  { name: "Grayscale", logo: "/logos/grayscale.svg", width: 180, height: 32, url: "https://www.grayscale.com" },
  { name: "a16z", logo: "/logos/a16z.svg", width: 100, height: 32, url: "https://a16z.com" },
  { name: "Ondo", logo: "/logos/ondo.svg", width: 100, height: 32, url: "https://ondo.finance" },
  { name: "Balancer", logo: "/logos/balancer.svg", width: 160, height: 30, url: "https://balancer.fi" },
  { name: "Orca", logo: "/logos/orca.svg", width: 100, height: 32, url: "https://www.orca.so" },
];

const headlineFocus = [
  {
    title: "Leadership & Governance",
    description:
      "Bringing legal expertise, commercial judgment and independent perspective to executive leadership, board governance and strategic decisions.",
  },
  {
    title: "The Evolution of Finance",
    description:
      "Advancing the integration of traditional and decentralized financial markets, including stablecoins, tokenization and emerging technologies.",
  },
  {
    title: "Policy & Principles",
    description:
      "Advocating for financial privacy, proportionate regulation and market incentives that encourage responsible conduct.",
  },
];

const engagementRoles = [
  "Executive Leadership",
  "Board Governance",
  "Strategic Advisory",
  "Policy & Industry Initiatives",
];

const focusAreas = [
  {
    title: "The Evolution of Finance",
    description:
      "The convergence of traditional, centralized and decentralized financial markets.",
  },
  {
    title: "Financial Privacy",
    description:
      "Protecting individual autonomy while preserving financial integrity.",
  },
  {
    title: "Intelligent Regulation",
    description:
      "Proportionate legal frameworks, effective self-regulation and responsible market incentives.",
  },
  {
    title: "Leadership & Governance",
    description:
      "Accountable leadership, independent judgment and sustainable enterprise growth.",
  },
];


export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = (location: string) => {
    track("contact_cta_click", { location });
    setIsContactOpen(true);
  };

  return (
    <div className="bg-[#0A0A0A] text-[#FAFAFA] min-h-screen">
      <Nav alwaysVisible />

      {/* Hero - Split Screen with Large Portrait */}
      <section className="min-h-screen relative">
        <div className="grid lg:grid-cols-2 min-h-screen">
          {/* Left: Text Content */}
          <div className="flex flex-col justify-center px-6 lg:px-12 xl:px-20 py-24 lg:pt-28 lg:pb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[#a88b63] text-sm tracking-[0.3em] uppercase mb-8"
            >
              Chief Legal Officer · Board Director · Strategic Advisor
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-normal leading-[1.1]"
            >
              Advancing{" "}
              <span className="italic text-[#D4AF37]">responsible innovation</span>{" "}
              in digital finance.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-[#A1A1AA] text-lg md:text-xl mt-10 max-w-lg leading-relaxed"
            >
              I work at the convergence of traditional, centralized and decentralized finance, championing sustainable growth, financial privacy and market integrity.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-10"
            >
              <Link
                href="/about"
                className="btn-gold w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3"
              >
                Explore my work
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </motion.div>
          </div>

          {/* Right: Large Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0">
              <Image
                src="/images/beth/headshot-2026.jpg"
                alt="Beth Haddock"
                fill
                className="object-cover object-top"
                priority
              />
              {/* Subtle gradient overlay on left edge for text readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-transparent w-1/4" />
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-6 lg:left-12 xl:left-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-[#A1A1AA]"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Headline Focus Areas */}
      <section id="focus" className="py-24 px-6 border-t border-[#262626]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10 md:gap-12">
          {headlineFocus.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border-t border-[#D4AF37]/40 pt-6"
            >
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl mb-4">
                {area.title}
              </h2>
              <p className="text-[#A1A1AA] leading-relaxed">{area.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leadership & Engagement */}
      <section id="leadership" className="py-32 px-6 border-t border-[#262626]">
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

      {/* Credentials */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-16 px-6 border-t border-[#262626]"
      >
        <div className="max-w-6xl mx-auto">
          <p className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase mb-10 text-center">
            Professional Experience
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6 md:gap-x-12 lg:gap-x-16">
            {credentials.map((cred, index) => (
              <motion.a
                key={cred.name}
                href={cred.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex-shrink-0 opacity-80 hover:opacity-100 transition-opacity"
              >
                <Image
                  src={cred.logo}
                  alt={cred.name}
                  width={cred.width}
                  height={cred.height}
                  className="h-10 md:h-14 w-auto"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </motion.section>

      <PublishedIn />

      {/* Speaking - 4 Events Collage */}
      <section className="border-t border-[#262626]">
        {/* TEDx Banner - Cropped to show Beth only */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative w-full aspect-[1.6/1] overflow-hidden"
        >
          <Image
            src="/images/beth/tedx-banner-cropped.png"
            alt="Beth Haddock TEDx talk"
            fill
            sizes="100vw"
            quality={95}
            className="object-cover"
          />
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase mb-6"
            >
              On the Stage
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight max-w-3xl mx-auto"
            >
              Building infrastructure isn&apos;t just boardroom work.
              <span className="text-[#D4AF37] italic"> It&apos;s sharing what I&apos;ve learned.</span>
            </motion.h2>
          </div>

          {/* Stablecon Award - Stablecoins' Most Influential */}
          <motion.a
            href="https://content.stablecon.com/stablecoins-most-influential-list"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="group block mb-8 relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 hover:border-[#D4AF37] transition-colors"
          >
            <div className="relative w-full aspect-[16/9]">
              <Image
                src="/images/beth/speaking-stablecon.png"
                alt="Beth Haddock on main stage at Stablecon — named to the Stablecoins' Most Influential list"
                fill
                sizes="100vw"
                quality={95}
                className="object-cover object-left transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="inline-flex items-center gap-2 text-[#D4AF37] text-xs tracking-[0.2em] uppercase mb-2">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l2.4 4.86 5.36.78-3.88 3.78.92 5.34L12 14.24l-4.8 2.52.92-5.34-3.88-3.78 5.36-.78L12 2z" />
                  </svg>
                  Stablecon · 2026 List
                </p>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl lg:text-4xl mb-3 text-white">
                  Stablecoins Most Influential 2026
                </h3>
                <p className="text-white/80 text-sm md:text-base mb-4 max-w-2xl">
                  Named to Stablecon&apos;s Stablecoins Most Influential 2026 list
                  among &ldquo;Researchers, Standards &amp; Ecosystem Voices&rdquo; —
                  recognizing leaders shaping the future of the global stablecoin
                  ecosystem.
                </p>
                <span className="inline-flex items-center gap-2 text-[#D4AF37] text-sm font-medium group-hover:gap-3 transition-all">
                  View the List
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </div>
          </motion.a>

          {/* CCN Feature - Stablecoins Enter a New Era */}
          <motion.a
            href="https://www.ccn.com/education/crypto/stablecoins-new-era-beth-haddock-defi-safety-standards/"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="group block mb-8 relative rounded-2xl overflow-hidden"
          >
            <div className="relative w-full aspect-[16/9]">
              <Image
                src="/images/press/ccn-stablecoins-new-era.webp"
                alt="Beth Haddock featured on CCN — Stablecoins Enter a New Era"
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-[#D4AF37] text-xs tracking-[0.2em] uppercase mb-2">
                  CCN · April 2026
                </p>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl lg:text-4xl mb-3 text-white">
                  Stablecoins Enter a New Era
                </h3>
                <p className="text-white/80 text-sm md:text-base mb-4 max-w-2xl">
                  On DeFi safety, transparency and voluntary standards — how the Stablecoin Standard&apos;s three pillars are pushing stablecoin issuers to self-correct before regulators intervene.
                </p>
                <span className="inline-flex items-center gap-2 text-[#D4AF37] text-sm font-medium group-hover:gap-3 transition-all">
                  Read the Interview
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </div>
          </motion.a>

          {/* NIESR Digital Money Panel - Watch Recording */}
          <motion.a
            href="https://youtu.be/n39iV4iSfn4?si=mJLDa6N-eILKGtJ0"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="group block mb-8 relative rounded-2xl overflow-hidden"
          >
            <div className="relative w-full aspect-[16/9]">
              <Image
                src="/images/events/niesr-digital-money-2026.png"
                alt="NIESR Digital Money & Financial Stability Panel"
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-[#D4AF37] text-xs tracking-[0.2em] uppercase mb-2">
                  NIESR · January 2026
                </p>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl lg:text-4xl mb-3 text-white">
                  Digital Money &amp; Financial Stability
                </h3>
                <p className="text-white/80 text-sm md:text-base mb-4 max-w-2xl">
                  Panel hosted by the UK&apos;s National Institute of Economic and Social Research (NIESR) on &ldquo;Financing Growth, Safeguarding Stability: How Should the Financial System Evolve?&rdquo; — exploring the future of digital money, monetary sovereignty, and financial fragmentation.
                </p>
                <span className="inline-flex items-center gap-2 text-[#D4AF37] text-sm font-medium group-hover:gap-3 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Watch the Discussion
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </div>
          </motion.a>

          {/* Efi Pylarinou Interview - Programmable Compliance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 rounded-2xl bg-[#141414] border border-[#262626] p-8 md:p-10"
          >
            <p className="text-[#D4AF37] text-xs tracking-[0.2em] uppercase mb-3">
              Stablecoin Standard · 2026
            </p>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl lg:text-4xl mb-4 text-white">
              Programmable Compliance: Balancing Privacy and Enforcement
            </h3>
            <p className="text-white/80 text-sm md:text-base mb-6 max-w-2xl">
              Interviewed by Dr. Efi Pylarinou to discuss the white paper with the Stablecoin Standard: Programmable Compliance for Digital Money and Assets — a framework to prevent illicit finance without compromising financial privacy.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="https://youtu.be/irtlteRv3SA?si=VfnR5WkP37WZzTzC"
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta inline-flex items-center gap-2 text-[#D4AF37] text-sm font-medium hover:text-[#F5D77A] transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch the Interview
                <svg className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="https://www.stablecoinstandard.com/s/Whitepaper-Programmable-Compliance-for-Digital-Money-and-Assets.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta inline-flex items-center gap-2 text-[#D4AF37] text-sm font-medium hover:text-[#F5D77A] transition-colors"
              >
                Read the White Paper
                <svg className="w-4 h-4 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* 3-Photo Grid */}
          <div className="grid md:grid-cols-3 gap-4">
            {/* DC Blockchain Summit */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <Image
                src="/images/beth/speaking-dc-summit-1.png"
                alt="Beth Haddock speaking at DC Blockchain Summit"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                quality={95}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white text-xl font-medium">DC Blockchain Summit</p>
                <p className="text-white/60 text-sm mt-1">2025</p>
              </div>
            </motion.div>

            {/* Stablecoin Standard / State Street */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <Image
                src="/images/beth/speaking-stablecoin-standard.jpg"
                alt="Beth Haddock at Stablecoin Standard with State Street and Solana"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                quality={95}
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white text-xl font-medium">Stablecoin Standard</p>
                <p className="text-white/60 text-sm mt-1">State Street · Solana</p>
              </div>
            </motion.div>

            {/* Stablecon */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <Image
                src="/images/beth/speaking-stablecon.png"
                alt="Beth Haddock on main stage at Stablecon"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                quality={95}
                className="object-cover object-left transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white text-xl font-medium">Stablecon</p>
                <p className="text-white/60 text-sm mt-1">
                  Main Stage · Stablecoins Most Influential 2026
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-32 px-6 border-t border-[#262626]">
        <div className="max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase mb-16"
          >
            Perspectives &amp; Priorities
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {focusAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-hover p-8 bg-[#141414]"
              >
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl mb-4">
                  {area.title}
                </h3>
                <p className="text-[#A1A1AA] leading-relaxed">
                  {area.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-32 px-6 border-t border-[#262626]"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-20 items-start">
            <div>
              <p className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl text-[#D4AF37] italic leading-tight">
                Deep<br />Experience
              </p>
            </div>
            <div className="space-y-8">
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl leading-tight">
                Over 25 years, I have helped build, govern and grow financial businesses.
              </h2>
              <p className="text-[#A1A1AA] text-xl leading-relaxed">
                My experience spans global financial institutions, stablecoins,
                digital assets, decentralized finance and emerging technologies.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA */}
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
            I welcome dialogue with leaders, boards and policymakers shaping the next generation of financial markets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <button
              onClick={() => openContact("home-closing-connect")}
              className="btn-gold inline-flex items-center gap-3 min-h-[48px]"
            >
              Connect
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* Contact Form Modal */}
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}

