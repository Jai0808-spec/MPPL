import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import VendorForm from "@/components/VendorForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vendor Registration | Marudhar Polysacks Pvt. Ltd.",
  description: "Register as a raw material or service vendor with Marudhar Polysacks Pvt. Ltd.",
};

export default function VendorRegistrationPage() {
  return (
    <div>
      <PageHeader
        title="Vendor Registration"
        subtitle="Supply raw material, machinery or services to our manufacturing operation? Register below."
      />
      <Container className="py-16">
        <div className="mx-auto max-w-2xl rounded-xl border border-black/5 bg-white p-8 shadow-sm">
          <VendorForm />
        </div>
      </Container>
    </div>
  );
}
