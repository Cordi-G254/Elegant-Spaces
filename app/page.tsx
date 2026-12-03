// app/page.tsx
// The homepage. Notice there's no "use client" anymore: this page
// doesn't need state, because the Navbar component handles that itself.

import Link from "next/link";
import Navbar from "./components/Navbar"; // our shared navbar

export default function Home() {
  return (
    <main
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hero.jpg')" }}
    >
      {/* Dark layer over the photo so the white text stays readable */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* One line replaces ~90 lines of menu code */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div className="max-w-4xl text-center text-white">
          <p className="mb-4 text-lg uppercase tracking-[0.4em] text-amber-400">
            Luxury Interior Design
          </p>

          {/* The ONLY <h1> on the page */}
          <h1 className="text-6xl font-extrabold leading-tight md:text-8xl">
            Elegant Spaces
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-gray-200 md:text-2xl">
            Transforming interiors into timeless, functional, and beautiful
            spaces. From modern living rooms to luxurious commercial interiors,
            we bring your vision to life through thoughtful design and
            exceptional craftsmanship.
          </p>

          <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">
            {/* CHANGED: <button> to <Link>. A button does an action on the
                page; a link takes you to another page. These navigate,
                so they should be links. Same styling, now they work. */}
            <Link
              href="/portfolio"
              className="rounded-full bg-amber-500 px-8 py-4 text-lg font-semibold text-white transition duration-300 hover:scale-105 hover:bg-amber-600"
            >
              Explore Designs
            </Link>

            <Link
              href="/contact"
              className="rounded-full border-2 border-white px-8 py-4 text-lg font-semibold text-white transition duration-300 hover:scale-105 hover:bg-white hover:text-black"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Bouncing arrow. aria-hidden = screen readers skip it, since it's
          purely decorative. */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white"
      >
        ↓
      </div>
    </main>
  );
}