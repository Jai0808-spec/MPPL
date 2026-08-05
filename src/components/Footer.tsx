import Link from "next/link";
import Container from "./Container";
import { company, navLinks, products } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white/80">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="text-lg font-bold text-white">{company.name}</h3>
          <p className="mt-3 text-sm leading-relaxed">
            {company.tagline}, with the capacity of producing upto {company.capacity}.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-orange">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy-policy" className="hover:text-orange">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Products</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products#${p.slug}`} className="hover:text-orange">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Office</h4>
          <address className="mt-4 space-y-1 text-sm not-italic">
            <p>{company.address.line1}</p>
            <p>{company.address.line2}</p>
            <p>{company.address.line3}</p>
            <p>{company.address.line4}</p>
            <p className="pt-2">
              Phone:{" "}
              <a href={`tel:${company.phone.replace(/\s+/g, "")}`} className="hover:text-orange">
                {company.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${company.email}`} className="hover:text-orange">
                {company.email}
              </a>
            </p>
          </address>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </footer>
  );
}
