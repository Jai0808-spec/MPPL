import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import ClientLogos from "@/components/ClientLogos";
import { aboutSections, company } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Marudhar Polysacks Pvt. Ltd.",
  description:
    "About Marudhar Polysacks Pvt. Ltd. — company profile, infrastructure, quality control, business codes and clients.",
};

const codes = [{ label: "GSTIN" }, { label: "IEC Code" }, { label: "PAN" }, { label: "CIN" }];

export default function AboutPage() {
  return (
    <div>
      <PageHeader title="About Us" subtitle={`${company.name} — ${company.tagline}.`} />

      <Container className="py-16">
        {/* Jump nav */}
        <nav className="flex flex-wrap gap-3 border-b border-black/10 pb-6 text-sm font-semibold text-navy/70">
          {aboutSections.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="hover:text-orange">
              {s.title}
            </a>
          ))}
        </nav>

        {/* Company Profile */}
        <div className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold text-navy">Company Profile</h2>
          <p className="mt-4 leading-relaxed text-black/70">
            We are the Quality Manufacturers of PP &amp; HDPE Woven Fabrics and Bags, with
            the capacity of producing upto {company.capacity}. Quality means doing the
            detail from the beginning, thus preventing failures in the end. Continuous
            improvement of the quality of our processes lowers costs and increases
            productivity — a philosophy that runs through every bag we produce.
          </p>
        </div>

        {/* Infrastructure */}
        <section id="infrastructure" className="mt-16 scroll-mt-24 border-t border-black/10 pt-12">
          <h2 className="text-2xl font-bold text-navy">Infrastructure</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-black/70">
            Company has installed latest machines like most modern Extruders, Cheese
            Winders, Looms of &lsquo;Lohia Starlinger&rsquo; &amp; other additional
            facilities to support the same. This equipment base lets us run consistent
            tape extrusion, weaving and finishing in-house, giving us tighter control
            over strength, weight and finish on every batch of PP &amp; HDPE woven
            fabric we produce.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { title: "Extrusion", body: "Modern extruders for consistent PP/HDPE tape quality." },
              { title: "Weaving", body: "Looms of Lohia Starlinger for high-strength woven fabric." },
              { title: "Winding & Finishing", body: "Cheese winders and supporting facilities for finishing." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-black/60">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quality Control */}
        <section id="quality-control" className="mt-16 scroll-mt-24 border-t border-black/10 pt-12">
          <h2 className="text-2xl font-bold text-navy">Quality Control</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-black/70">
            Quality means doing the detail from the beginning, thus preventing failures
            in the end. Continuous improvement of the quality of processes lowers costs
            and increases productivity. Every batch is checked against consistent
            parameters for tape strength, fabric GSM, stitching and print quality before
            it leaves our facility, so what reaches you matches what was ordered.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { title: "Raw Material", body: "Incoming PP/HDPE granules checked before production." },
              { title: "In-Process Checks", body: "Tape, fabric and stitching monitored at every stage." },
              { title: "Final Inspection", body: "Finished bags inspected before packing and dispatch." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-black/60">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Business Codes */}
        <section id="business-codes" className="mt-16 scroll-mt-24 border-t border-black/10 pt-12">
          <h2 className="text-2xl font-bold text-navy">Business Codes</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-black/70">
            Our registration and statutory business codes are available on request for
            vendor onboarding and client verification. Please contact us at{" "}
            <a href={`mailto:${company.email}`} className="font-semibold text-orange">
              {company.email}
            </a>{" "}
            or call {company.phone} and we will share the relevant documentation.
          </p>
          <div className="mt-8 max-w-2xl divide-y divide-black/10 rounded-xl border border-black/10 bg-white">
            {codes.map((c) => (
              <div key={c.label} className="flex items-center justify-between px-6 py-4">
                <span className="font-semibold text-navy">{c.label}</span>
                <span className="text-sm text-black/40">Provided on request</span>
              </div>
            ))}
          </div>
        </section>

        {/* Our Clients */}
        <section id="clients" className="mt-16 scroll-mt-24 border-t border-black/10 pt-12">
          <h2 className="text-2xl font-bold text-navy">Our Clients</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-black/70">
            We are proud to supply leading names in the cement and packaging industry.
          </p>
          <div className="mt-8">
            <ClientLogos />
          </div>
        </section>
      </Container>
    </div>
  );
}
