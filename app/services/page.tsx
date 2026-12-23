import type { Metadata } from "next";
import ServicesPage from "@/components/pages/ServicesPage";
import VisitVisaGuide from "@/components/VisitVisaGuide";
import { JsonLd } from "@/components/seo/JsonLd";
import { getVisitVisaGuide } from "@/lib/data/visit-visa-guides";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

const serviceGuide = getVisitVisaGuide("service-overview");
const serviceTitle = serviceGuide?.metaTitle ?? "Our Visit Visa Services: UAE, UK, USA, Schengen";

export const metadata: Metadata = {
  title: serviceGuide?.metaTitle && serviceTitle.length > 52 ? { absolute: serviceTitle } : serviceTitle,
  description:
    serviceGuide?.metaDescription ??
    "Visit visa documentation for applicants in Pakistan and the UAE: Dubai, UK, USA, Schengen, Australia and more, prepared for each official channel.",
  keywords: [
    "visa services",
    "dubai visit visa from pakistan",
    "uk visa from pakistan",
    "usa visa from pakistan",
    "schengen visa from pakistan",
    "australia visa from pakistan",
  ],
  alternates: {
    canonical: `${SITE_URL}/services/`,
  },
  openGraph: {
    title: "Visit Visa Services | Travelaxis",
    description:
      "Visit visa documentation for Dubai, the UK, USA, Schengen/Germany, Australia and more.",
    url: `${SITE_URL}/services/`,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])} />
      <ServicesPage guide={<VisitVisaGuide guideKey="service-overview" />} />
    </>
  );
}
