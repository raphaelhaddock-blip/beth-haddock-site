import Link from "next/link";
import { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactButton from "@/components/ContactButton";

export const metadata: Metadata = {
  title: "About | Beth Haddock — Chief Legal Officer, Board Director & Strategic Advisor",
  description:
    "Beth Haddock is Chief Legal Officer of Mesh Connect, a board director and strategic advisor. Over 25 years she has helped build, govern and grow financial businesses across global financial institutions, stablecoins, digital assets and decentralized finance.",
  keywords: [
    "Beth Haddock",
    "chief legal officer digital finance",
    "board director stablecoin",
    "financial services compliance",
    "digital asset governance",
    "regulatory strategy advisor",
  ],
  alternates: {
    canonical: "https://bethhaddock.com/about",
  },
  openGraph: {
    title: "About | Beth Haddock",
    description:
      "Chief Legal Officer, board director and strategic advisor. Building the foundations for a more open and trustworthy financial system.",
    type: "profile",
    url: "https://bethhaddock.com/about",
  },
};

const roles: { role: string; org: string; url?: string }[] = [
  {
    role: "Chief Legal Officer",
    org: "Mesh Connect",
    url: "https://www.meshpay.com/about-us",
  },
  {
    role: "Former Chief Legal Officer",
    org: "Franklin Templeton",
  },
  {
    role: "Former Chief Compliance Officer",
    org: "Guggenheim",
  },
  {
    role: "Advisor",
    org: "Andreessen Horowitz (a16z) portfolio companies",
  },
  {
    role: "Board Director",
    org: "Regulated stablecoin issuers",
  },
];

const expertise = [
  "Financial services compliance architecture",
  "Regulatory strategy for emerging technology",
  "SEC, FINRA, and NYDFS frameworks",
  "Institutional adoption of new asset classes",
  "Stablecoin regulation",
  "DeFi compliance",
];

const press: { name: string; detail: string; url?: string }[] = [
  {
    name: "Stablecon",
    detail: "Stablecoins Most Influential 2026",
    url: "https://content.stablecon.com/stablecoins-most-influential-list",
  },
  { name: "TEDx", detail: "Speaker" },
  { name: "CCN", detail: "Featured interview" },
  { name: "NIESR", detail: "Digital money panel" },
  { name: "Stablecoin Standard", detail: "Advisor & contributor" },
];

export default function AboutPage() {
  return (
    <div className="bg-[#0A0A0A] text-[#FAFAFA] min-h-screen">
      <Nav active="about" alwaysVisible />

      {/* Intro */}
      <section className="pt-32 md:pt-48 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#a88b63] text-sm tracking-[0.3em] uppercase mb-6">
            About
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.1] mb-10">
            Building the foundations for a{" "}
            <span className="italic text-[#D4AF37]">more open and trustworthy financial system.</span>
          </h1>
          <div className="space-y-6 text-[#A1A1AA] text-lg md:text-xl leading-relaxed">
            <p>
              Over 25 years, I have helped build, govern and grow financial
              businesses. My experience spans global financial institutions,
              stablecoins, digital assets, decentralized finance and emerging
              technologies.
            </p>
            <p>
              As a Chief Legal Officer, experienced board director and strategic
              advisor, I bring commercial judgment, legal expertise and
              independent perspective to consequential business decisions.
            </p>
            <p>
              I believe responsible innovation requires more than regulatory
              compliance. Financial markets thrive when sound legal frameworks,
              effective self-regulation and well-designed economic incentives
              encourage responsible conduct.
            </p>
            <p>
              I advocate for financial privacy, proportionate regulation and
              accountable leadership. My work is grounded in the belief that
              innovation, individual freedom and market integrity can reinforce
              one another.
            </p>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-20 px-6 border-t border-[#262626] bg-[#141414]">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#a88b63] text-sm tracking-[0.2em] uppercase mb-10">
            Roles
          </p>
          <div className="divide-y divide-[#262626]">
            {roles.map((r) => (
              <div
                key={`${r.role}-${r.org}`}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-8 py-6"
              >
                <h2 className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl text-[#FAFAFA]">
                  {r.role}
                </h2>
                {r.url ? (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors sm:text-right"
                  >
                    {r.org}
                  </a>
                ) : (
                  <p className="text-[#A1A1AA] sm:text-right">{r.org}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of Expertise */}
      <section className="py-20 px-6 border-t border-[#262626]">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#a88b63] text-sm tracking-[0.2em] uppercase mb-10">
            Areas of Expertise
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {expertise.map((area) => (
              <div
                key={area}
                className="flex items-start gap-3 border border-[#262626] p-5"
              >
                <span className="text-[#D4AF37] mt-1">—</span>
                <p className="text-[#FAFAFA]">{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Speaking & Press */}
      <section className="py-20 px-6 border-t border-[#262626] bg-[#141414]">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#a88b63] text-sm tracking-[0.2em] uppercase mb-10">
            Recognition, Speaking &amp; Press
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-4 mb-10">
            {press.map((p) =>
              p.url ? (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <p className="font-[family-name:var(--font-playfair)] text-lg text-[#FAFAFA] group-hover:text-[#D4AF37] transition-colors">
                    {p.name}
                  </p>
                  <p className="text-[#8B8B94] text-sm">{p.detail}</p>
                </a>
              ) : (
                <div key={p.name}>
                  <p className="font-[family-name:var(--font-playfair)] text-lg text-[#FAFAFA]">
                    {p.name}
                  </p>
                  <p className="text-[#8B8B94] text-sm">{p.detail}</p>
                </div>
              )
            )}
          </div>
          <p className="text-[#A1A1AA] text-lg leading-relaxed">
            42 published articles and interviews on crypto regulation, stablecoins,
            and compliance across outlets including CoinDesk, Decrypt, Nasdaq, and
            Forbes.{" "}
            <Link
              href="/insights"
              className="text-[#D4AF37] hover:text-[#F5D77A] transition-colors link-gold"
            >
              Read the writing
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 border-t border-[#262626]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl mb-6">
            Moving finance{" "}
            <span className="italic text-[#D4AF37]">forward.</span>
          </h2>
          <p className="text-[#A1A1AA] text-lg mb-10 max-w-xl mx-auto">
            I welcome dialogue with leaders, boards and policymakers shaping the
            next generation of financial markets.
          </p>
          <ContactButton
            location="about-cta"
            className="btn-gold inline-flex items-center justify-center gap-3 min-h-[48px]"
          >
            Connect with me
          </ContactButton>
        </div>
      </section>

      <Footer />
    </div>
  );
}
