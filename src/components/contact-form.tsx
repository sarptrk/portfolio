"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { contactForm as copy } from "@/content/contact";

// Contact form on /contact. No backend of our own (see contactForm in src/content/contact.ts):
// without an access key it opens the visitor's mail app; with one it posts to Web3Forms.
type Status = "idle" | "sending" | "sent" | "failed";

const FIELD =
  "mt-2 w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-[16px] text-ink placeholder:text-muted/60 focus:border-accent/60";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const viaMail = copy.accessKey === "";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name"));
    const email = String(data.get("email"));
    const message = String(data.get("message"));

    if (viaMail) {
      // Hand the message to the visitor's mail app; they press send there.
      const body = `${message}\n\n${name} (${email})`;
      window.location.href = `mailto:${copy.to}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    // The hidden "botcheck" box is a honeypot: people never tick it, simple spam bots do.
    if (data.get("botcheck")) return;
    setStatus("sending");
    try {
      const response = await fetch(copy.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: copy.accessKey, subject: copy.subject, name, email, message }),
      });
      setStatus(response.ok ? "sent" : "failed");
      if (response.ok) form.reset();
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="mt-16 max-w-xl text-lg text-ink">
        {copy.sent}
      </p>
    );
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
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="pressable rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium text-graphite hover:bg-white disabled:opacity-60"
        >
          {status === "sending" ? copy.sending : copy.send}
        </button>
        <p id="contact-form-note" className="text-[14px] text-muted">
          {viaMail ? (
            copy.mailtoNote
          ) : (
            <>
              {copy.privacyNote}{" "}
              <Link href={copy.privacyLink.href} className="underline underline-offset-4 hover:text-ink">
                {copy.privacyLink.label}
              </Link>
            </>
          )}
        </p>
      </div>
      {status === "failed" && (
        <p role="alert" className="mt-4 text-[15px] text-ink">
          {copy.failed}
        </p>
      )}
    </form>
  );
}
