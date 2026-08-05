"use client";

import { FormEvent, useState } from "react";
import { company } from "@/lib/content";

export default function VendorForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Vendor Registration - ${form.get("company")}`);
    const body = encodeURIComponent(
      `Contact Person: ${form.get("name")}\nCompany: ${form.get("company")}\nPhone: ${form.get("phone")}\nEmail: ${form.get("email")}\nProduct/Material Supplied: ${form.get("supply")}\n\nMessage:\n${form.get("message")}`
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field label="Contact Person" name="name" required />
      <Field label="Company Name" name="company" required />
      <Field label="Phone" name="phone" type="tel" required />
      <Field label="Email" name="email" type="email" required />
      <div className="sm:col-span-2">
        <Field label="Product / Material You Supply" name="supply" required />
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1.5 block text-sm font-semibold text-navy">Message</label>
        <textarea
          name="message"
          rows={4}
          className="w-full rounded-lg border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-orange"
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="rounded-full bg-orange px-7 py-3 text-sm font-semibold text-white transition hover:bg-orange-dark"
        >
          Submit Registration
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
