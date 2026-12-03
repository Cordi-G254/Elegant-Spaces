// app/contact/ContactForm.tsx
// A client component because it remembers whether the form was sent.
"use client";

import { useState } from "react";

export default function ContactForm() {
  // false until the visitor submits, then we show a thank-you message
  const [sent, setSent] = useState(false);

  // Runs when the form is submitted.
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    // By default a browser form reloads the whole page. This stops that,
    // so we stay in control.
    e.preventDefault();

    // TODO (next step): send the form data to our backend here.
    // Right now we only switch to the thank-you message.
    setSent(true);
  }

  // Once sent, show a message instead of the form
  if (sent) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-lg">
        <h3 className="text-2xl font-bold text-[#1F1F1F]">Thank you!</h3>
        <p className="mt-3 text-gray-600">
          We&apos;ve received your message and will be in touch soon.
        </p>
      </div>
    );
  }

  // Shared styling, so we don't repeat this long string on every field
  const inputStyle =
    "w-full rounded-xl border border-slate-400 bg-slate-50 px-4 py-3 text-gray-900 outline-none transition focus:border-[#C9A227] focus:bg-white focus:ring-4 focus:ring-[#C9A227]/20";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl bg-white p-8 shadow-lg"
    >
      <div>
        {/* htmlFor must match the input's id. This links the two, so
            clicking the label focuses the field and screen readers
            announce it properly. */}
        <label htmlFor="name" className="mb-2 block font-medium">
          Full Name
        </label>
        {/* "required" makes the browser block empty submissions for us */}
        <input id="name" name="name" type="text" required className={inputStyle} />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block font-medium">
          Email Address
        </label>
        <input id="email" name="email" type="email" required className={inputStyle} />
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block font-medium">
          Phone (optional)
        </label>
        <input id="phone" name="phone" type="tel" className={inputStyle} />
      </div>

      <div>
        <label htmlFor="type" className="mb-2 block font-medium">
          Project Type
        </label>
        <select id="type" name="type" className={inputStyle}>
          <option>Residential</option>
          <option>Commercial</option>
          <option>Not sure yet</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-medium">
          Tell us about your project
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={inputStyle}
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#C9A227] py-3 text-lg font-semibold text-white transition hover:bg-[#b08b1f]"
      >
        Send Message
      </button>
    </form>
  );
}