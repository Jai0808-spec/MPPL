import Link from "next/link";
import Container from "@/components/Container";
import ClientLogos from "@/components/ClientLogos";
import { aboutSections, company, products } from "@/lib/content";

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-br from-navy via-navy to-[#3f3f46] py-24 text-white">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-orange">
              {company.shortName}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              PP Woven Sacks / Bags <br /> with or without Liner
            </h1>
            <p className="mt-6 max-w-xl text-white/70">
              We are the quality manufacturers of PP &amp; HDPE woven fabrics and bags, with
              the capacity of producing upto {company.capacity}. Quality means doing the
              detail from the beginning, thus preventing failures in the end.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-full bg-orange px-7 py-3 text-sm font-semibold text-white transition hover:bg-orange-dark"
              >
                View Our Products
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Get in touch now
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <Stat value="225 MT" label="Production per month" />
            <Stat value="3+" label="Product ranges" />
            <Stat value="Jaipur" label="Manufactured in Rajasthan" />
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionIntro
            eyebrow="Why Marudhar Polysacks"
            title="Built on quality, infrastructure and control"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <InfoCard
              title="Company Profile"
              body={`We are the Quality Manufacturers of PP & HDPE Woven Fabrics and Bags, with the capacity of producing upto ${company.capacity}.`}
              href="/about"
            />
            {aboutSections
              .filter((s) => s.slug === "quality-control" || s.slug === "infrastructure")
              .map((s) => (
                <InfoCard key={s.slug} title={s.title} body={s.summary} href={`/about#${s.slug}`} />
              ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#f7f8fa] py-20">
        <Container>
          <SectionIntro eyebrow="What We Make" title="Our Products" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {products.map((p) => (
              <Link
                key={p.slug}
                href={`/products#${p.slug}`}
                className="group flex flex-col rounded-xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="text-lg font-bold text-navy group-hover:text-orange">{p.name}</h3>
                <p className="mt-3 flex-1 text-sm text-black/60">{p.short}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionIntro eyebrow="Trusted By" title="Our Clients" />
          <div className="mt-10">
            <ClientLogos />
          </div>
        </Container>
      </section>

      <section className="bg-navy py-16 text-white">
        <Container className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-2xl font-bold">Ready to work with us?</h2>
            <p className="mt-2 text-white/70">
              Reach out for pricing, samples or vendor registration.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-orange px-7 py-3 text-sm font-semibold text-white transition hover:bg-orange-dark"
          >
            Contact Us
          </Link>
        </Container>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <p className="text-2xl font-bold text-orange">{value}</p>
      <p className="mt-1 text-xs text-white/60">{label}</p>
    </div>
  );
}

function SectionIntro({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-widest text-orange">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold text-navy">{title}</h2>
    </div>
  );
}

function InfoCard({ title, body, href }: { title: string; body: string; href: string }) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <h3 className="text-lg font-bold text-navy">{title}</h3>
      <p className="mt-3 text-sm text-black/60">{body}</p>
    </Link>
  );
}
