// app/portfolio/page.tsx
// A server component (no "use client"), so it can export metadata.

import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../components/PageHero";
import PortfolioGallery from "./PortfolioGallery";

// This page's own title for the browser tab and Google.
export const metadata: Metadata = {
  title: "Portfolio | Elegant Spaces",
  description:
    "Browse our luxury interior design projects: living rooms, bedrooms and commercial spaces.",
};

export default function PortfolioPage() {
  return (
    <main>
      {/* The reusable banner, filled in with this page's text */}
      <PageHero
        eyebrow="Our Work"
        title="Portfolio"
        subtitle="A selection of spaces we've designed, from cozy bedrooms to inspiring offices."
        image="/images/hero.jpg"
      />

      {/* The interactive gallery */}
      <PortfolioGallery />

      {/* Closing call to action */}
      <section className="bg-[#1F1F1F] px-6 py-20 text-center text-white">
        <h2 className="text-3xl font-bold md:text-4xl">
          Like what you see?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-300">
          Let&apos;s talk about your space.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full bg-[#C9A227] px-8 py-4 font-semibold text-white transition hover:bg-[#b08b1f]"
        >
          Book a Consultation
        </Link>
      </section>
    </main>
  );
}