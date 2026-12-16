import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";
import { newVisitVisaDestinations } from "@/lib/data/visit-visa-destinations";

const description =
  "Official government visa websites for Pakistani and UAE-based travellers: UAE ICP and GDRFA, Pakistan passport and NADRA, UK, USA, Canada, Australia and 44 more countries.";

export const metadata: Metadata = {
  title: "Official Visa Websites – UAE, Pakistan & 50 Countries",
  description,
  alternates: { canonical: `${SITE_URL}/official-visa-websites/` },
  openGraph: {
    url: `${SITE_URL}/official-visa-websites/`,
    title: "Official Visa Websites | Travelaxis",
    description,
    images: [DEFAULT_OG_IMAGE],
  },
};

type OfficialLink = { name: string; url: string; note: string; page?: string };

const groups: { title: string; intro: string; links: OfficialLink[] }[] = [
  {
    title: "United Arab Emirates",
    intro: "UAE visit visas, residence, Emirates ID and work permits are issued only by these government bodies.",
    links: [
      { name: "ICP – Federal Authority for Identity, Citizenship, Customs & Port Security", url: "https://icp.gov.ae/", note: "Visas and Emirates ID for Abu Dhabi, Sharjah and the northern emirates", page: "/visit-visa/uae/" },
      { name: "ICP Smart Services", url: "https://smartservices.icp.gov.ae/", note: "Online visa applications and status checks" },
      { name: "GDRFA Dubai", url: "https://gdrfad.gov.ae/en", note: "Dubai visas, extensions and entry permits" },
      { name: "u.ae – UAE Government portal", url: "https://u.ae/en/information-and-services/visa-and-emirates-id", note: "Official overview of every UAE visa type" },
      { name: "MOHRE – Ministry of Human Resources & Emiratisation", url: "https://www.mohre.gov.ae/en/", note: "Work permits and labour contracts" },
      { name: "UAE Ministry of Foreign Affairs", url: "https://www.mofa.gov.ae/en", note: "Document attestation and missions abroad" },
    ],
  },
  {
    title: "Pakistan",
    intro: "Passport, identity documents and overseas employment registration for Pakistani citizens.",
    links: [
      { name: "Directorate General of Immigration & Passports", url: "https://dgip.gov.pk/", note: "Passport applications and renewals" },
      { name: "NADRA", url: "https://www.nadra.gov.pk/", note: "CNIC, NICOP and family registration certificates" },
      { name: "Pakistan Online Visa System", url: "https://visa.nadra.gov.pk/", note: "Visas for foreigners visiting Pakistan" },
      { name: "Ministry of Foreign Affairs, Pakistan", url: "https://mofa.gov.pk/", note: "Document attestation and Pakistan's missions abroad" },
      { name: "Bureau of Emigration & Overseas Employment", url: "https://beoe.gov.pk/", note: "Protector of Emigrants registration for overseas jobs" },
    ],
  },
  {
    title: "UK, USA, Canada, Australia, New Zealand and Schengen",
    intro: "The official application pages for the most requested visit visas.",
    links: [
      { name: "GOV.UK – Standard Visitor visa", url: "https://www.gov.uk/standard-visitor", note: "UK visit visa rules, fees and online application", page: "/visit-visa/uk/" },
      { name: "U.S. Department of State – Visitor visa", url: "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html", note: "B1/B2 visa rules and the DS-160 form", page: "/visit-visa/usa/" },
      { name: "U.S. Embassy Pakistan – Visas", url: "https://pk.usembassy.gov/visas/", note: "Interview and appointment information for Pakistan" },
      { name: "U.S. visa appointment scheduling", url: "https://www.usvisascheduling.com/", note: "Official fee payment and interview booking" },
      { name: "Government of Canada – Visit Canada", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html", note: "Visitor visa and IRCC online application", page: "/visit-visa/canada/" },
      { name: "Australian Department of Home Affairs – Visitor visa (600)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600", note: "Subclass 600 rules and ImmiAccount", page: "/visit-visa/australia/" },
      { name: "Immigration New Zealand", url: "https://www.immigration.govt.nz/visas/", note: "Visitor visa options and online application", page: "/visit-visa/new-zealand/" },
      { name: "European Commission – Schengen visa policy", url: "https://home-affairs.ec.europa.eu/", note: "Common Schengen visa rules", page: "/visit-visa/schengen/" },
    ],
  },
];

const regions = ["Europe", "Asia", "Middle East", "Oceania", "Africa"] as const;

function ExternalItem({ link }: { link: OfficialLink }) {
  return (
    <li className="rounded-xl border border-line bg-white p-4">
      <a href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 font-semibold text-teal-700 underline underline-offset-2">
        {link.name}
        <ExternalLink className="mt-1 size-3.5 shrink-0" aria-hidden />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      <p className="mt-1 text-sm text-slate">{link.note}</p>
      <p className="mt-1 break-all text-xs text-slate">{new URL(link.url).hostname.replace(/^www\./, "")}</p>
      {link.page && (
        <Link href={link.page} className="mt-2 inline-block text-sm font-medium text-navy underline underline-offset-2">
          Travelaxis guide
        </Link>
      )}
    </li>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd([{ name: "Official Visa Websites", path: "/official-visa-websites" }])]} />
      <section className="bg-bg-wash py-14 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs trail={[{ name: "Official Visa Websites" }]} />
          <p className="eyebrow mb-3">Free resource</p>
          <h1 className="page-title mb-5">Official Government Visa Websites</h1>
          <p className="lead max-w-3xl text-slate">
            Every visa is decided by a government, never by an agent. These are the official websites where Pakistani and UAE-based
            travellers apply, pay government fees and check visa rules. You can always apply directly on these sites.
          </p>
          <div className="mt-6 flex max-w-3xl gap-3 rounded-xl border border-line bg-white p-4 text-sm text-slate">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden />
            <p>
              Scam warning: no one can sell a guaranteed visa. Pay government fees only on the official website or at the official
              visa centre, and check that the web address matches the one listed here. Last checked: December 2026.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="section-title mb-2">{group.title}</h2>
            <p className="mb-5 text-slate">{group.intro}</p>
            <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
              {group.links.map((link) => (
                <ExternalItem key={link.url} link={link} />
              ))}
            </ul>
          </section>
        ))}

        {regions.map((region) => {
          const list = newVisitVisaDestinations.filter((d) => d.region === region && d.officialUrl);
          if (!list.length) return null;
          return (
            <section key={region}>
              <h2 className="section-title mb-5">{region}: official visa websites</h2>
              <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((d) => (
                  <ExternalItem
                    key={d.slug}
                    link={{ name: `${d.name} – official visa information`, url: d.officialUrl!, note: `From the ${d.officialLabel}`, page: `/visit-visa/${d.slug}/` }}
                  />
                ))}
              </ul>
            </section>
          );
        })}

        <section className="rounded-2xl border border-line bg-bg-wash p-6">
          <h2 className="section-title mb-2">Want help preparing your documents?</h2>
          <p className="mb-4 text-slate">
            Travelaxis prepares visit visa documentation for applicants in Pakistan and the UAE. The visa decision always stays with the
            government.
          </p>
          <Link href="/visit-visa/" className="font-semibold text-teal-700 underline underline-offset-2">
            See visit visa support
          </Link>
        </section>
      </div>
    </>
  );
}
