// app/contact/page.tsx
import type { Metadata } from "next";
import { Mail, Phone, Clock } from "lucide-react";
import PageHero from "../components/PageHero";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact | Elegant Spaces",
  description:
    "Book a consultation with Elegant Spaces and tell us about your project.",
};

// PLACEHOLDERS: replace with your real details.
const details = [
  { icon: Mail, label: "Email", value: "elegantspaces@gmail.com" },
  { icon: Phone, label: "Phone", value: "+254 794 547 752" },
  { icon: Clock, label: "Hours", value: "Mon – Sat, 9am – 6pm" },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Get In Touch"
        title="Book a Consultation"
        subtitle="Tell us about your space and we'll get back to you within two working days."
        image="/images/bedroom.jpg"
      />

      <section className="bg-[#F5F5F5] px-6 py-20">
        {/* Two columns on desktop: details left, form right */}
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-[#1F1F1F]">
              Let&apos;s design something beautiful
            </h2>
            <p className="mt-4 text-gray-600">
              Share a few details and we&apos;ll arrange a free first chat.
            </p>

            <ul className="mt-10 space-y-6">
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex items-center gap-4">
                    <Icon className="text-[#C9A227]" size={26} />
                    <div>
                      <p className="text-sm text-gray-500">{item.label}</p>
                      <p className="font-medium">{item.value}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}