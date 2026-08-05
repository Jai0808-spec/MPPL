import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { company } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Marudhar Polysacks Pvt. Ltd.",
  description: `Contact ${company.name} in Jaipur, Rajasthan — ${company.phone} — ${company.email}.`,
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader title="Contact Us" subtitle="Reach out for pricing, samples, or any question about our products." />
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-navy">Office</h2>
            <address className="mt-4 space-y-1 not-italic leading-relaxed text-black/70">
              <p className="font-semibold text-navy">{company.name}</p>
              <p>{company.address.line1}</p>
              <p>{company.address.line2}</p>
              <p>{company.address.line3}</p>
              <p>{company.address.line4}</p>
              <p className="pt-3">
                Phone:{" "}
                <a href={`tel:${company.phone.replace(/\s+/g, "")}`} className="font-semibold text-orange">
                  {company.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${company.email}`} className="font-semibold text-orange">
                  {company.email}
                </a>
              </p>
            </address>

            <div className="mt-8 overflow-hidden rounded-xl border border-black/10">
              <iframe
                title="Marudhar Polysacks location"
                src="https://maps.google.com/maps?q=F-300%2C%20New%20Sanganer%20Road%2C%20Sodala%2C%20Jaipur%20302019&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-xl border border-black/5 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-bold text-navy">Send Us a Message</h2>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
