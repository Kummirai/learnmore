import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import HelpSections from "@/components/HelpSections";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "H.E.L.P",
  description:
    "H.E.L.P — Helping Every Life Prosper. We step in where people are struggling, serve the whole person, and help people grow toward their goals.",
  alternates: { canonical: "/help" },
};

export default function HelpPage() {
  return (
    <>
      <PageHero
        bgImage="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1600&q=80"
        title="H.E.L.P"
        mobileTitle="H.E.L.P"
        tagline="Helping Every Life Prosper"
        description="We step in where people are struggling, serve the whole person, and help people grow — not just get through today."
        meta={[
          { label: "Focus", value: "Whole-person care" },
          { label: "Approach", value: "Dignity first" },
          { label: "Goal", value: "Prosperity" },
        ]}
        actions={
          <>
            <Link href="#pillars" className="btn-pill btn-light">
              Explore H.E.L.P
            </Link>
            <Link href="/requests" className="btn-pill btn-outline-light">
              Give or get help <LuArrowRight />
            </Link>
          </>
        }
      />
      <HelpSections />
    </>
  );
}
