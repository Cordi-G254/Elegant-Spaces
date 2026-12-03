// app/components/Navbar.tsx
// This is the navbar for the whole site. We build it ONCE here and
// import it into any page that needs it.

// "use client" is needed because this component uses useState (the mobile
// menu opens and closes) and usePathname (it reads the current URL).
// Components that react to clicks or state must be "client" components.
"use client";

import { useState } from "react";
import Link from "next/link"; // moves between pages without a full reload
import { usePathname } from "next/navigation"; // tells us which page we're on
import { Menu, X } from "lucide-react"; // the hamburger and close icons

// All links live in ONE array. To add, rename, or remove a page, we only
// change this list. Before, the menu was written twice (desktop + mobile),
// so every change had to be made twice.
// Each href matches a folder in the app/ directory:
// "/portfolio" -> app/portfolio/page.tsx
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  // State = memory for the component. menuOpen remembers whether the
  // mobile menu is showing. setMenuOpen is how we change it.
  const [menuOpen, setMenuOpen] = useState(false);

  // The current URL path, e.g. "/about". We use it to highlight the
  // link of the page the visitor is on.
  const pathname = usePathname();

  return (
    <header className="absolute top-0 left-0 z-30 w-full px-4 py-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/20 bg-black/20 px-6 py-4 backdrop-blur-xl">

        {/* Logo: now a link back home instead of an <h1>.
            A page should only have ONE <h1> (the hero title), because
            Google uses it to understand what the page is about. */}
        <Link
          href="/"
          className="text-xl font-bold tracking-widest text-white md:text-2xl"
        >
          Elegant Spaces
        </Link>

        {/* DESKTOP MENU
            "hidden md:flex" = invisible on phones, a row on larger screens. */}
        <ul className="hidden items-center gap-10 text-white md:flex">
          {/* .map() loops over navLinks and builds one <li> per link.
              "key" lets React track each item in the list. */}
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                // If this link's address is the page we're on, show it in
                // amber. Otherwise white, turning amber on hover.
                className={`transition hover:text-amber-400 ${
                  pathname === link.href ? "text-amber-400" : ""
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* LOGIN BUTTON (desktop)
            Moved to the far right as a small outlined button, and it's no
            longer inside the <ul>. A <ul> should only hold <li> items. */}
        <Link
          href="/login"
          className="hidden rounded-full border border-white px-5 py-2 text-white transition hover:bg-white hover:text-black md:block"
        >
          Login
        </Link>

        {/* MOBILE BUTTON: only visible below the md breakpoint.
            aria-label gives screen readers a name for an icon-only button.
            aria-expanded tells them whether the menu is open. */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="rounded-full p-2 text-white transition hover:bg-white/10 md:hidden"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* MOBILE MENU
          It slides open by animating max-height and opacity. */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <div className="rounded-3xl border border-white/20 bg-black/40 p-6 backdrop-blur-xl">
          <ul className="space-y-6 text-center text-lg text-white">
            {/* The SAME navLinks array feeds this menu too, so desktop and
                mobile can never get out of sync. */}
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  // Close the menu after tapping a link, so it doesn't
                  // stay open on top of the new page.
                  onClick={() => setMenuOpen(false)}
                  className={`block transition hover:text-amber-400 ${
                    pathname === link.href ? "text-amber-400" : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <li>
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="block rounded-full border border-white py-3 transition hover:bg-white hover:text-black"
              >
                Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}