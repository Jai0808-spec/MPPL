"use client";

import { FormEvent, useState } from "react";
import { company } from "@/lib/content";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Website Enquiry from ${form.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nPhone: ${form.get("phone")}\nEmail: ${form.get("email")}\n\nMessage:\n${form.get("message")}`
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Phone" name="phone" type="tel" required />
      </div>
      <Field label="Email" name="email" type="email" required />
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-navy">Message</label>
        <textarea
          name="message"
          rows={5}
          required
          className="w-full rounded-lg border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-orange"
        />
      </div>
      <div>
        <button
          type="submit"
          className="rounded-full bg-orange px-7 py-3 text-sm font-semibold text-white transition hover:bg-orange-dark"
        >
          Send Message
        </button>
        {submitted && (
          <p className="mt-3 text-sm text-black/60">
            Opening your email client to send this to us — if nothing opens, please email
            us directly at{" "}
            <a href={`mailto:${company.email}`} className="font-semibold text-orange">
              {company.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-orange"
      />
    </div>
  );
}
