"use client";

import type { FormEvent } from "react";
import { contactForm as copy } from "@/content/contact";

// Contact form on /contact. No backend: on submit it opens the visitor's own mail app
// with the message filled in, and they press send there.
const FIELD =
  "mt-2 w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-[16px] text-ink placeholder:text-muted/60 focus:border-accent/60";

export function ContactForm() {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`;
    // encodeURIComponent keeps spaces, line breaks and "&" in the message intact inside the link.
    window.location.href = `mailto:${copy.to}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={onSubmit} className="mt-16 max-w-xl" aria-describedby="contact-form-note">
      <p className="type-label text-muted">{copy.label}</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-[15px] text-muted">
          {copy.name}
          <input name="name" required autoComplete="name" className={FIELD} />
        </label>
        <label className="block text-[15px] text-muted">
          {copy.email}
          <input name="email" type="email" required autoComplete="email" className={FIELD} />
        </label>
      </div>
      <label className="mt-5 block text-[15px] text-muted">
        {copy.message}
        <textarea name="message" required rows={5} className={`${FIELD} resize-y`} />
      </label>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          className="pressable rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium text-graphite hover:bg-white"
        >
          {copy.send}
        </button>
        <p id="contact-form-note" className="text-[14px] text-muted">
          {copy.mailtoNote}
        </p>
      </div>
    </form>
  );
}
