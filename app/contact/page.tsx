import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, professionalServiceJsonLd, pakistanOfficeJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Contact Us – Visit Visa Help, Dubai & Lahore",
  description:
    "Contact our Dubai (Al Qusais) and Lahore (DHA Phase 8) team about visit visa documentation by WhatsApp, phone or email, Monday to Friday 9AM to 6PM.",
  keywords: [
    "contact visa consultancy UAE",
    "UAE visa documentation",
    "visa application support UAE",
    "Travelaxis contact",
  ],
  alternates: {
    canonical: `${SITE_URL}/contact/`,
  },
  openGraph: {
    title: "Contact Travelaxis | Dubai",
    description:
      "Get in touch about visit visa documentation support.",
    url: `${SITE_URL}/contact/`,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Contact", path: "/contact" }]),
          professionalServiceJsonLd,
          pakistanOfficeJsonLd,
        ]}
      />
      <ContactPage />
    </>
  );
}
