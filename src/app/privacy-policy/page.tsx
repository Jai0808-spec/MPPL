import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import { company } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Marudhar Polysacks Pvt. Ltd.",
  description: "Privacy policy for the Marudhar Polysacks Pvt. Ltd. website.",
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader title="Privacy Policy" />
      <Container className="py-16">
        <div className="max-w-3xl space-y-6 leading-relaxed text-black/70">
          <p>
            {company.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy.
            This page explains, in plain terms, what information we collect through this
            website and how it is used.
          </p>
          <div>
            <h2 className="text-lg font-bold text-navy">Information We Collect</h2>
            <p className="mt-2">
              When you submit the Contact or Vendor Registration forms, we receive the
              details you provide — such as your name, company, phone number, email
              address and message — via email to our team. We do not use tracking
              cookies or analytics scripts beyond what is required for the site to
              function.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy">How We Use It</h2>
            <p className="mt-2">
              Information submitted is used only to respond to your enquiry or vendor
              registration request. We do not sell or share your information with third
              parties.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy">Contact</h2>
            <p className="mt-2">
              Questions about this policy can be sent to{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-orange">
                {company.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
