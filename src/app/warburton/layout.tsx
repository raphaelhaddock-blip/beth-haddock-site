import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Warburton Advisers | Beth Haddock",
  description: "Advancing responsible innovation in digital finance.",
  keywords: ["warburton advisers", "Beth Haddock"],
  alternates: { canonical: "/warburton" },
  openGraph: {
    title: "Warburton Advisers | Beth Haddock",
    description: "Advancing responsible innovation in digital finance.",
    type: "website",
  },
};

export default function WarburtonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
