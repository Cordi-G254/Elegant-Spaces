// app/portfolio/PortfolioGallery.tsx
// "use client" is required because this component remembers which
// category is selected (state) and reacts to clicks.
"use client";

import { useState } from "react";
import { projects, type Category } from "./projects";

// The buttons we show. "All" isn't a real category, it means "no filter".
const filters: ("All" | Category)[] = [
  "All",
  "Living Rooms",
  "Bedrooms",
  "Commercial",
];

export default function PortfolioGallery() {
  // State: remembers the selected filter. Starts on "All".
  // "active" is the current value, "setActive" changes it.
  // When it changes, React redraws this component automatically.
  const [active, setActive] = useState<"All" | Category>("All");

  // If "All", show everything. Otherwise, keep only the projects whose
  // category matches. .filter() builds a new list and leaves the original
  // untouched.
  const visibleProjects =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <section className="bg-[#F5F5F5] px-6 py-20">
      <div className="mx-auto max-w-7xl">

        {/* FILTER BUTTONS: one per entry in the filters list */}
        <div className="mb-14 flex flex-wrap justify-center gap-4">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              // The selected button is gold and filled, the others are
              // outlined. aria-pressed tells screen readers which is on.
              aria-pressed={active === filter}
              className={`rounded-full border px-6 py-2 font-medium transition ${
                active === filter
                  ? "border-[#C9A227] bg-[#C9A227] text-white"
                  : "border-gray-400 text-gray-700 hover:border-[#C9A227] hover:text-[#C9A227]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* THE GRID: 1 column on phones, 2 on tablets, 3 on desktops */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg"
            >
              {/* "overflow-hidden" crops the image when it zooms on hover */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <p className="text-sm uppercase tracking-widest text-[#C9A227]">
                  {project.category}
                </p>
                <h3 className="mt-2 text-xl font-bold text-[#1F1F1F]">
                  {project.title}
                </h3>
                <p className="mt-3 text-gray-600">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}