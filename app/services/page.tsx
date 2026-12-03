// app/services/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
// Icons from the lucide-react package you already use for the eye icon
import { Home, Building2, Palette, Ruler, Lightbulb, Sparkles } from "lucide-react";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "Services | Elegant Spaces",
  description:
    "Residential and commercial interior design, space planning, lighting and styling.",
};

// The services as data. EDIT the wording to match what you really offer.
// "icon" stores the icon component itself so we can render it below.
const services = [
  {
    icon: Home,
    title: "Residential Design",
    text: "Complete interiors for homes and apartments, shaped around how you live.",
  },
  {
    icon: Building2,
    title: "Commercial Interiors",
    text: "Offices, hotels and shops designed to impress clients and support teams.",
  },
  {
    icon: Ruler,
    title: "Space Planning",
    text: "Smart layouts that make every square metre work harder.",
  },
  {
    icon: Palette,
    title: "Colour & Materials",
    text: "Carefully chosen palettes, finishes and fabrics that feel cohesive.",
  },
  {
    icon: Lightbulb,
    title: "Lighting Design",
    text: "Layered lighting that sets the mood and highlights the details.",
  },
  {
    icon: Sparkles,
    title: "Styling & Finishing",
    text: "The final touches (art, accessories and furniture) that complete a room.",
  },
];

// The steps of how you work with a client. Also just data.
const process = [
  { step: "01", title: "Consultation", text: "We listen to your vision, needs and budget." },
  { step: "02", title: "Concept", text: "We present mood boards and layout ideas." },
  { step: "03", title: "Design", text: "We refine every detail until you love it." },
  { step: "04", title: "Delivery", text: "We bring it all to life, on time." },
];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="What We Do"
        title="Our Services"
        subtitle="Thoughtful design from first sketch to final detail."
        image="/images/living-room.jpg"
      />

      {/* SERVICES GRID */}
      <section className="bg-[#F5F5F5] px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            // Rename the icon to a capitalised name so React treats it
            // as a component we can draw: <Icon />
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="rounded-3xl bg-white p-8 shadow-lg transition hover:-translate-y-1"
              >
                <Icon className="text-[#C9A227]" size={36} />
                <h3 className="mt-5 text-xl font-bold text-[#1F1F1F]">
                  {service.title}
                </h3>
                <p className="mt-3 text-gray-600">{service.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="bg-white px-6 py-20">
        <h2 className="text-center text-3xl font-bold text-[#1F1F1F] md:text-4xl">
          How We Work
        </h2>
        <div className="mx-auto mt-14 grid max-w-6xl gap-10 md:grid-cols-4">
          {process.map((item) => (
            <div key={item.step} className="text-center">
              <p className="text-5xl font-extrabold text-[#C9A227]/40">
                {item.step}
              </p>
              <h3 className="mt-3 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-[#1F1F1F] px-6 py-20 text-center text-white">
        <h2 className="text-3xl font-bold md:text-4xl">
          Ready to start your project?
        </h2>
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