import Link from "next/link";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import { company, products } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Marudhar Polysacks Pvt. Ltd.",
  description:
    "PP woven sacks/bags, PP woven sacks with or without liner, and cement bags manufactured by Marudhar Polysacks Pvt. Ltd.",
};

export default function ProductsPage() {
  return (
    <div>
      <PageHeader
        title="Our Products"
        subtitle="PP & HDPE woven packaging built for cement, chemicals, agriculture and more."
      />
      <Container className="py-16">
        <nav className="flex flex-wrap gap-3 border-b border-black/10 pb-6 text-sm font-semibold text-navy/70">
          {products.map((p) => (
            <a key={p.slug} href={`#${p.slug}`} className="hover:text-orange">
              {p.name}
            </a>
          ))}
        </nav>

        <div className="divide-y divide-black/10">
          {products.map((p) => (
            <section key={p.slug} id={p.slug} className="scroll-mt-24 py-12">
              <h2 className="text-2xl font-bold text-navy">{p.name}</h2>
              <p className="mt-3 max-w-3xl text-black/60">{p.short}</p>

              <ul className="mt-6 max-w-3xl space-y-4">
                {p.details.map((d, i) => (
                  <li key={i} className="flex gap-3 text-black/70">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange" />
                    <span className="leading-relaxed">{d}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-black/10 bg-[#f7f8fa] p-6">
          <h3 className="font-bold text-navy">Need a custom specification?</h3>
          <p className="mt-2 text-sm text-black/60">
            GSM, size, print and liner requirements vary by application — share your
            requirement and we&rsquo;ll get back with the right specification and
            pricing.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-block rounded-full bg-orange px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-dark"
          >
            Request a Quote
          </Link>
          <p className="mt-3 text-sm text-black/60">
            Or call us at{" "}
            <a href={`tel:${company.phone.replace(/\s+/g, "")}`} className="font-semibold text-orange">
              {company.phone}
            </a>
          </p>
        </div>
      </Container>
    </div>
  );
}
