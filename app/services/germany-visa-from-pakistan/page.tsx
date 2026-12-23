import type { Metadata } from "next";
import GermanyVisaFromPakistanPage from "@/components/pages/GermanyVisaFromPakistanPage";
import VisitVisaGuide from "@/components/VisitVisaGuide";
import { germanyVisaFaqs } from "@/components/data/germanyVisaFaqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { getVisitVisaGuide } from "@/lib/data/visit-visa-guides";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

const serviceGuide = getVisitVisaGuide("service-germany");
const serviceTitle = serviceGuide?.metaTitle ?? "Germany Visa from Pakistan – Study, Visit & Family";

export const metadata: Metadata = {
  title: serviceGuide?.metaTitle && serviceTitle.length > 52 ? { absolute: serviceTitle } : serviceTitle,
  description:
    serviceGuide?.metaDescription ??
    "Germany visa from Pakistan: Schengen visit visa documents and how to apply, plus free information on student, Ausbildung and family reunification routes.",
  keywords: [
    "germany visa from pakistan",
    "germany family reunification visa pakistan",
  ],
  alternates: {
    canonical: `${SITE_URL}/services/germany-visa-from-pakistan/`,
  },
  openGraph: {
    url: `${SITE_URL}/services/germany-visa-from-pakistan/`,
    title: "Germany Visa from Pakistan | Travelaxis",
    description:
      "Document preparation for Germany visit visa (Schengen) applicants in Pakistan.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Services", path: "/services" },
            { name: "Germany Visa from Pakistan", path: "/services/germany-visa-from-pakistan" },
          ]),
          serviceJsonLd({
            name: "Germany Visa Documentation from Pakistan",
            description:
              "Document preparation and application support for Germany visit visa (Schengen) applicants in Pakistan.",
            path: "/services/germany-visa-from-pakistan",
            serviceType: "Germany visa documentation consultancy",
          }),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: germanyVisaFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          },
        ]}
      />
      <GermanyVisaFromPakistanPage guide={<VisitVisaGuide guideKey="service-germany" faqSchema={false} />} />
    </>
  );
}
