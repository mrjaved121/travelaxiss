export type VisitVisaDestination = {
  slug: string;
  name: string;
  region: "Europe" | "Asia" | "Middle East" | "Oceania" | "Africa";
  description: string;
  officialLabel: string;
  officialUrl?: string;
};

export const newVisitVisaDestinations: VisitVisaDestination[] = [
  { slug: "austria", name: "Austria", region: "Europe", description: "Visit-visa application support for travel to Austria.", officialLabel: "Austrian authorities", officialUrl: "https://www.bmeia.gv.at/en/" },
  { slug: "belgium", name: "Belgium", region: "Europe", description: "Visit-visa application support for travel to Belgium.", officialLabel: "Belgian authorities", officialUrl: "https://dofi.ibz.be/en/themes/third-country-nationals/short-stay" },
  { slug: "bulgaria", name: "Bulgaria", region: "Europe", description: "Visit-visa application support for travel to Bulgaria.", officialLabel: "Bulgarian authorities", officialUrl: "https://www.mfa.bg/en/services-travel/consular-services/travel-bulgaria/visa-bulgaria" },
  { slug: "croatia", name: "Croatia", region: "Europe", description: "Visit-visa application support for travel to Croatia.", officialLabel: "Croatian authorities", officialUrl: "https://mvep.gov.hr/en" },
  { slug: "czechia", name: "Czechia", region: "Europe", description: "Visit-visa application support for travel to Czechia.", officialLabel: "Czech authorities", officialUrl: "https://mzv.gov.cz/islamabad/en/" },
  { slug: "denmark", name: "Denmark", region: "Europe", description: "Visit-visa application support for travel to Denmark.", officialLabel: "Danish authorities", officialUrl: "https://www.nyidanmark.dk/en-GB/You-want-to-apply/Visit" },
  { slug: "estonia", name: "Estonia", region: "Europe", description: "Visit-visa application support for travel to Estonia.", officialLabel: "Estonian authorities", officialUrl: "https://vm.ee/en" },
  { slug: "finland", name: "Finland", region: "Europe", description: "Visit-visa application support for travel to Finland.", officialLabel: "Finnish authorities", officialUrl: "https://um.fi/visa-to-visit-finland" },
  { slug: "france", name: "France", region: "Europe", description: "Visit-visa application support for travel to France.", officialLabel: "French authorities", officialUrl: "https://france-visas.gouv.fr/en/" },
  { slug: "germany", name: "Germany", region: "Europe", description: "Visit-visa application support for travel to Germany.", officialLabel: "German authorities", officialUrl: "https://pakistan.diplo.de/pk-en" },
  { slug: "greece", name: "Greece", region: "Europe", description: "Visit-visa application support for travel to Greece.", officialLabel: "Greek authorities", officialUrl: "https://www.mfa.gr/en/visas/" },
  { slug: "hungary", name: "Hungary", region: "Europe", description: "Visit-visa application support for travel to Hungary.", officialLabel: "Hungarian authorities", officialUrl: "https://konzinfo.mfa.gov.hu/en" },
  { slug: "iceland", name: "Iceland", region: "Europe", description: "Visit-visa application support for travel to Iceland.", officialLabel: "Icelandic authorities", officialUrl: "https://island.is/en/o/directorate-of-immigration" },
  { slug: "italy", name: "Italy", region: "Europe", description: "Visit-visa application support for travel to Italy.", officialLabel: "Italian authorities", officialUrl: "https://vistoperitalia.esteri.it/" },
  { slug: "latvia", name: "Latvia", region: "Europe", description: "Visit-visa application support for travel to Latvia.", officialLabel: "Latvian authorities", officialUrl: "https://www.mfa.gov.lv/en" },
  { slug: "liechtenstein", name: "Liechtenstein", region: "Europe", description: "Visit-visa application support for travel to Liechtenstein.", officialLabel: "Liechtenstein authorities", officialUrl: "https://www.llv.li/en" },
  { slug: "lithuania", name: "Lithuania", region: "Europe", description: "Visit-visa application support for travel to Lithuania.", officialLabel: "Lithuanian authorities", officialUrl: "https://keliauk.urm.lt/en/" },
  { slug: "luxembourg", name: "Luxembourg", region: "Europe", description: "Visit-visa application support for travel to Luxembourg.", officialLabel: "Luxembourg authorities", officialUrl: "https://maee.gouvernement.lu/en/services-aux-citoyens/visa-immigration.html" },
  { slug: "malta", name: "Malta", region: "Europe", description: "Visit-visa application support for travel to Malta.", officialLabel: "Maltese authorities", officialUrl: "https://identita.gov.mt/" },
  { slug: "netherlands", name: "Netherlands", region: "Europe", description: "Visit-visa application support for travel to the Netherlands.", officialLabel: "Dutch authorities", officialUrl: "https://www.netherlandsworldwide.nl/visa-the-netherlands" },
  { slug: "norway", name: "Norway", region: "Europe", description: "Visit-visa application support for travel to Norway.", officialLabel: "Norwegian authorities", officialUrl: "https://www.udi.no/en/want-to-apply/visit-and-holiday/" },
  { slug: "poland", name: "Poland", region: "Europe", description: "Visit-visa application support for travel to Poland.", officialLabel: "Polish authorities", officialUrl: "https://www.gov.pl/web/diplomacy/visas" },
  { slug: "portugal", name: "Portugal", region: "Europe", description: "Visit-visa application support for travel to Portugal.", officialLabel: "Portuguese authorities", officialUrl: "https://vistos.mne.gov.pt/en/" },
  { slug: "romania", name: "Romania", region: "Europe", description: "Visit-visa application support for travel to Romania.", officialLabel: "Romanian authorities", officialUrl: "https://evisa.mae.ro/" },
  { slug: "slovakia", name: "Slovakia", region: "Europe", description: "Visit-visa application support for travel to Slovakia.", officialLabel: "Slovak authorities", officialUrl: "https://www.mzv.sk/en/web/en/consular-info/visa" },
  { slug: "slovenia", name: "Slovenia", region: "Europe", description: "Visit-visa application support for travel to Slovenia.", officialLabel: "Slovenian authorities", officialUrl: "https://www.gov.si/en/topics/entry-and-residence/" },
  { slug: "spain", name: "Spain", region: "Europe", description: "Visit-visa application support for travel to Spain.", officialLabel: "Spanish authorities", officialUrl: "https://www.exteriores.gob.es/en/Paginas/index.aspx" },
  { slug: "sweden", name: "Sweden", region: "Europe", description: "Visit-visa application support for travel to Sweden.", officialLabel: "Swedish authorities", officialUrl: "https://www.migrationsverket.se/en/you-want-to-apply/visiting-sweden.html" },
  { slug: "switzerland", name: "Switzerland", region: "Europe", description: "Visit-visa application support for travel to Switzerland.", officialLabel: "Swiss authorities", officialUrl: "https://www.sem.admin.ch/" },
  { slug: "ireland", name: "Ireland", region: "Europe", description: "Visit-visa application support for travel to Ireland.", officialLabel: "Irish authorities", officialUrl: "https://www.irishimmigration.ie/coming-to-visit-ireland/" },
  { slug: "china", name: "China", region: "Asia", description: "Visit-visa application support for travel to China.", officialLabel: "Chinese authorities", officialUrl: "https://www.visaforchina.cn/" },
  { slug: "japan", name: "Japan", region: "Asia", description: "Visit-visa application support for travel to Japan.", officialLabel: "Japanese authorities", officialUrl: "https://www.pk.emb-japan.go.jp/" },
  { slug: "hong-kong", name: "Hong Kong", region: "Asia", description: "Visit-visa application support for travel to Hong Kong.", officialLabel: "Hong Kong authorities", officialUrl: "https://www.immd.gov.hk/eng/services/visas/visit-transit/visit-visa-entry-permit.html" },
  { slug: "vietnam", name: "Vietnam", region: "Asia", description: "Visit-visa application support for travel to Vietnam.", officialLabel: "Vietnamese authorities", officialUrl: "https://evisa.gov.vn/" },
  { slug: "turkey", name: "Turkey", region: "Asia", description: "Visit-visa application support for travel to Turkey.", officialLabel: "Turkish authorities", officialUrl: "https://www.evisa.gov.tr/en/" },
  { slug: "south-korea", name: "South Korea", region: "Asia", description: "Visit-visa application support for travel to South Korea.", officialLabel: "South Korean authorities", officialUrl: "https://www.visa.go.kr/" },
  { slug: "cyprus", name: "Cyprus", region: "Asia", description: "Visit-visa application support for travel to Cyprus.", officialLabel: "Cypriot authorities", officialUrl: "https://www.gov.cy/mfa/" },
  { slug: "malaysia", name: "Malaysia", region: "Asia", description: "Visit-visa application support for travel to Malaysia.", officialLabel: "Malaysian authorities", officialUrl: "https://malaysiavisa.imi.gov.my/evisa/evisa.jsp" },
  { slug: "saudi-arabia", name: "Saudi Arabia", region: "Middle East", description: "Visit-visa application support for travel to Saudi Arabia.", officialLabel: "Saudi authorities", officialUrl: "https://visa.mofa.gov.sa/" },
  { slug: "qatar", name: "Qatar", region: "Middle East", description: "Visit-visa application support for travel to Qatar.", officialLabel: "Qatari authorities", officialUrl: "https://www.moi.gov.qa/" },
  { slug: "new-zealand", name: "New Zealand", region: "Oceania", description: "Visit-visa application support for travel to New Zealand.", officialLabel: "New Zealand authorities", officialUrl: "https://www.immigration.govt.nz/visas/" },
  { slug: "south-africa", name: "South Africa", region: "Africa", description: "Visit-visa application support for travel to South Africa.", officialLabel: "South African authorities", officialUrl: "https://www.dha.gov.za/index.php/immigration-services/types-of-visas" },
  { slug: "morocco", name: "Morocco", region: "Africa", description: "Visit-visa application support for travel to Morocco.", officialLabel: "Moroccan authorities", officialUrl: "https://www.acces-maroc.ma/" },
  { slug: "philippines", name: "Philippines", region: "Asia", description: "Visit-visa application support for travel to the Philippines.", officialLabel: "Philippine authorities", officialUrl: "https://dfa.gov.ph/" },
];

/**
 * Country pages that stay indexable even without a long-form guide, because they
 * already get Google Search Console impressions (last 90 days, checked 19 Dec 2026).
 * Every other /visit-visa/<country>/ page without a guide is noindex and left out of
 * the sitemap. A slug can be removed from this list once its guide is live (a page
 * with a guide is always indexable).
 */
export const KEEP_INDEXED_WITHOUT_GUIDE: readonly string[] = [
  "canada",
  "schengen",
  "lithuania",
  "uae",
  "usa",
  "australia",
  "ireland",
  "south-korea",
  "cyprus",
  "finland",
  "morocco",
  "croatia",
  "estonia",
  "belgium",
  "denmark",
  "china",
  "qatar",
];

export function getNewVisitVisaDestination(slug: string) {
  return newVisitVisaDestinations.find((destination) => destination.slug === slug);
}
