// app/components/PageHero.tsx
// A reusable banner for the top of inner pages. Instead of copying the
// same 15 lines of code onto every page, we build it once and give it
// different "props" (inputs) each time we use it.

import Navbar from "./Navbar";

// This describes the inputs the component accepts. TypeScript will warn
// us if we forget one or pass the wrong kind of thing.
type PageHeroProps = {
  eyebrow: string;  // the small gold text above the title
  title: string;    // the big heading
  subtitle: string; // the paragraph under it
  image: string;    // path to the background image
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: PageHeroProps) {
  return (
    // "relative" matters: the Navbar is positioned "absolute", so it
    // sticks to the nearest relative parent, which is this banner.
    <section
      className="relative flex min-h-[60vh] items-center justify-center bg-cover bg-center px-6"
      style={{ backgroundImage: `url('${image}')` }}
    >
      {/* Dark layer so the white text stays readable over the photo */}
      <div className="absolute inset-0 bg-black/60"></div>

      <Navbar />

      {/* pt-24 pushes the text down so the navbar doesn't cover it */}
      <div className="relative z-10 max-w-3xl pt-24 text-center text-white">
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-amber-400">
          {eyebrow}
        </p>
        {/* Every page gets exactly one h1, and this is it */}
        <h1 className="text-5xl font-extrabold md:text-6xl">{title}</h1>
        <p className="mt-6 text-lg leading-8 text-gray-200">{subtitle}</p>
      </div>
    </section>
  );
}