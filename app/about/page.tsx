// app/about/page.tsx
// The About page, rebuilt to match Portfolio, Services and Contact.
// Changes from before:
//  - the hero + navbar now come from the shared PageHero component
//  - styling is Tailwind, so we no longer need about.css
//  - repeated sections are built from data (arrays) instead of copy-paste

import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react"; // the checkmark icon
import PageHero from "../components/PageHero";

// This page's own title and description for the browser tab and Google.
export const metadata: Metadata = {
  title: "About | Elegant Spaces",
  description:
    "Learn how Elegant Spaces designs luxury interiors that balance beauty, comfort, and function.",
};

// The two image-and-text sections as data. The page loops over this list,
// so adding a third one later means adding one object here.
const storySections = [
  {
    title: "Designed Around You",
    text: "Every project starts with understanding your vision. Whether it's a cozy family home or a luxury apartment, our designers carefully combine color, lighting, furniture, and space planning to create interiors you'll love for years to come.",
    image: "/images/living-room.jpg",
    alt: "Luxury living room",
  },
  {
    title: "Luxury Meets Comfort",
    text: "True luxury is more than appearance. We focus on comfort, functionality, and quality craftsmanship to ensure every design is both beautiful and practical.",
    image: "/images/bedroom.jpg",
    alt: "Modern bedroom",
  },
];

// The "why choose us" list, also as data.
const reasons = [
  "Personalized interior designs",
  "Premium quality materials",
  "Experienced design team",
  "Modern and timeless concepts",
  "Attention to every detail",
  "Customer satisfaction first",
];

export default function AboutPage() {
  return (
    <main>
      {/* The shared banner. It already contains the Navbar, so we don't
          import or place the Navbar separately on this page. */}
      <PageHero
        eyebrow="Our Story"
        title="About Elegant Spaces"
        subtitle="We don't just decorate interiors. We design experiences that inspire luxury, comfort, and timeless beauty."
        image="/images/hero.jpg"
      />

      {/* ---------- INTRODUCTION ---------- */}
      <section className="bg-[#F5F5F5] px-6 py-24 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-[#1F1F1F] md:text-5xl">
            Beautiful Design Begins Here
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            At Elegant Spaces, every room tells a story. We specialize in
            creating interiors that combine functionality with elegance,
            ensuring every project reflects the personality and lifestyle of
            our clients.
          </p>
        </div>
      </section>

      {/* ---------- STORY SECTIONS (image + text) ---------- */}
      <section className="bg-[#F5F5F5] px-6 pb-12">
        <div className="mx-auto max-w-6xl space-y-24">
          {/* .map() gives us each section plus its position (index) in the
              list: 0 for the first, 1 for the second, and so on. */}
          {storySections.map((section, index) => (
            <div
              key={section.title}
              // On phones: stacked (flex-col). On desktop: side by side.
              // index % 2 is the remainder after dividing by 2, so it
              // alternates 0, 1, 0, 1... Odd sections get "md:flex-row-reverse",
              // which swaps the image to the other side. That replaces the
              // old "reverse" CSS class.
              className={`flex flex-col items-center gap-12 md:flex-row ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* "flex-1" makes the image and text share the width equally */}
              <div className="flex-1 overflow-hidden rounded-3xl shadow-xl">
                <img
                  src={section.image}
                  alt={section.alt}
                  className="h-80 w-full object-cover transition duration-500 hover:scale-105 md:h-96"
                />
              </div>

              <div className="flex-1">
                <h2 className="text-3xl font-bold text-[#C9A227] md:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-5 text-lg leading-8 text-gray-600">
                  {section.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- WHY CHOOSE US ---------- */}
      <section className="bg-[#F5F5F5] px-6 pb-24 pt-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 md:flex-row">
          <div className="flex-1 overflow-hidden rounded-3xl shadow-xl">
            <img
              src="/images/office.jpg"
              alt="Office interior"
              className="h-80 w-full object-cover transition duration-500 hover:scale-105 md:h-96"
            />
          </div>

          <div className="flex-1">
            <h2 className="text-3xl font-bold text-[#C9A227] md:text-4xl">
              Why Choose Elegant Spaces?
            </h2>

            {/* A list of reasons, each with a gold check icon. The icon
                is a real component now, not a typed "✔" character. */}
            <ul className="mt-6 space-y-4">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-center gap-3 text-lg">
                  <Check className="shrink-0 text-[#C9A227]" size={22} />
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- CALL TO ACTION ---------- */}
      <section className="bg-[#1F1F1F] px-6 py-24 text-center text-white">
        <h2 className="text-3xl font-bold md:text-5xl">
          Ready to Transform Your Space?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-gray-300">
          Let&apos;s create an interior that perfectly reflects your vision and
          lifestyle.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-5 sm:flex-row">
          {/* FIXED: this used to point to "/" (home). It now goes to the
              real portfolio page. */}
          <Link
            href="/portfolio"
            className="rounded-full bg-[#C9A227] px-8 py-4 font-semibold text-white transition hover:bg-[#b08b1f]"
          >
            View Portfolio
          </Link>

          <Link
            href="/contact"
            className="rounded-full border-2 border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#1F1F1F]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}