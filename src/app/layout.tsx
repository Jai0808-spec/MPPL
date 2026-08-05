import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Marudhar Polysacks Pvt. Ltd. | PP & HDPE Woven Sacks Manufacturer, Jaipur",
  description:
    "Marudhar Polysacks Pvt. Ltd. is a quality manufacturer of PP & HDPE woven fabrics and bags, PP woven sacks with or without liner, and cement bags, based in Jaipur, Rajasthan, with a capacity of upto 225 MT per month.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sourceSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
