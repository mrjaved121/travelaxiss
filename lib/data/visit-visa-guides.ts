/**
 * Long-form guides shown on visit visa landing pages (the /visit-visa/ pillar, the
 * UK and Australia pages, and every /visit-visa/<country>/ page).
 *
 * Keys: "pillar" for /visit-visa/, otherwise the country slug used in the URL
 * ("uk", "australia", "france", "italy" …). A page with no entry shows no guide.
 *
 * Text fields support inline links written as [label](url), the same as blog posts.
 * The scheduled content task adds entries right after the `visitVisaGuides` line below.
 */

import { KEEP_INDEXED_WITHOUT_GUIDE } from "@/lib/data/visit-visa-destinations";

export type GuideSubsection =
  | { title: string; content: string }
  | { title: string; items: string[] };

export type GuideSection = {
  heading: string;
  /** One or more paragraphs; separate paragraphs with a blank line ("\n\n"). */
  content?: string;
  subsections?: GuideSubsection[];
  /** Numbered steps, e.g. "How to apply — step by step". */
  steps?: string[];
};

export type VisitVisaGuide = {
  /** Overrides the page's <title> on /visit-visa/<country>/ pages (≤ 60 characters). */
  metaTitle?: string;
  /** Overrides the meta description on /visit-visa/<country>/ pages (≤ 155 characters). */
  metaDescription?: string;
  /** Shown as "Last updated …", e.g. "December 2026". */
  updated: string;
  /** Answer-first opening paragraph: the direct answer to the page's main question. */
  intro: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
};

export const visitVisaGuides: Record<string, VisitVisaGuide> = {
  "lithuania": {
    "metaTitle": "Lithuania Visa from Pakistan 2026: Fee, Documents, Steps",
    "metaDescription": "Lithuania visa from Pakistan: apply through Hungary's embassy via Gerry's, PKR 27,982 fee, documents, processing time, and how UAE residents apply.",
    "updated": "December 2026",
    "intro": "To get a Lithuania visa from Pakistan for a visit, you apply to the Embassy of Hungary in Islamabad, which [issues short-stay Schengen (C) visas on Lithuania's behalf](https://islamabad.mfa.gov.hu/en/general-information-c), and you hand in the file at a Gerry's Visa office in Islamabad, Lahore or Karachi. The official visa fee is [PKR 27,982 for an adult and PKR 14,942 for a child aged 6 to 12](https://islamabad.mfa.gov.hu/en/consular-fees), paid in cash on the day you submit. You need your passport, six months of stamped bank statements, tax and job papers, a NADRA Family Registration Certificate, travel insurance, and flight and hotel reservations. Pakistanis who live in the UAE apply at the Lithuanian visa centre in Dubai or Abu Dhabi instead, for AED 384 plus a service fee.",
    "sections": [
      {
        "heading": "What are the key facts about a Lithuania visa from Pakistan?",
        "content": "These are the points most applicants look for first. Each one was checked on an official page in December 2026.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "Visa type: Pakistani passport holders visiting Lithuania need a Schengen short-stay (C) visa, which allows [up to 90 days in any 180-day period](https://islamabad.mfa.gov.hu/en/general-information-c).",
              "Where to apply in Pakistan: the Embassy of Hungary in Islamabad represents Lithuania, and applications are [submitted at Gerry's Visa offices in Islamabad, Lahore or Karachi](https://islamabad.mfa.gov.hu/en/announcement-visa-registration-to-be-outsorced).",
              "Official fee in Pakistan: PKR 27,982 for adults, PKR 14,942 for children aged 6 to 12 and PKR 0 for children under 6, [as of 1 August 2026](https://islamabad.mfa.gov.hu/en/consular-fees).",
              "Processing time: normally [15 calendar days, and up to 45 days](https://islamabad.mfa.gov.hu/en/general-information-c) in individual cases.",
              "When to apply: [up to six months before travel and at least 20 calendar days before](https://islamabad.mfa.gov.hu/en/appointment-booking) the trip.",
              "Money to show: Lithuania's official reference amount is [EUR 50 per person for each day of the stay](https://eur-lex.europa.eu/eli/C/2025/3952/oj/eng/pdf)."
            ]
          }
        ]
      },
      {
        "heading": "Where do Pakistanis apply for a Lithuania visa?",
        "content": "Lithuania does not process visas in Pakistan. Its ambassador for Pakistan is based at the embassy in Türkiye, and that embassy says clearly that it does not accept Schengen applications and that [residents of Pakistan have to apply at the Embassy of Hungary in Islamabad](https://tr.mfa.lt/en/travel-and-residence/coming-to-lithuania/visas/115).\n\nThe Hungarian embassy confirms the same arrangement on its side: its consular section issues C-type visas representing Lithuania and Estonia for people living in Pakistan. Since November 2024 it has passed the reception of files to Gerry's Visa Services. You book online, choose the office in Islamabad, Lahore or Karachi, and submit there. Gerry's only receives the file. The consul makes the decision.\n\nThe embassy lists [three exceptions](https://islamabad.mfa.gov.hu/en/announcement-visa-registration-to-be-outsorced) who do not use Gerry's: applications under Directive 2004/38/EC (family members of EU citizens), official visits on a diplomatic passport, and Stipendium Hungaricum scholarship holders. If your husband, wife or parent is an EU citizen, read that page before you book with Gerry's.",
        "subsections": [
          {
            "title": "Who counts as a resident of Pakistan?",
            "content": "Pakistani citizens living in Pakistan show a copy of the CNIC. Other nationals can also use this route if they live here legally, with proof such as a [long-stay visa, residence permit or work permit](https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf). Pakistanis who live abroad should apply in the country where they legally live, not during a holiday at home."
          },
          {
            "title": "Where are the Gerry's offices?",
            "content": "The booking page shows the address for your slot, and that is the one to follow. For planning, the Belgian embassy, which uses the same company, [listed these centres in July 2026](https://pakistan.diplomatie.belgium.be/en/travel-belgium/visa-belgium-and-grand-duchy-luxembourg/addresses-vfsgerrys-international-visa-drop-box): Park Road, Chak Shahzad in Islamabad; Madina Corporate Tower, 8 Queens Road in Lahore; and Bahria Complex IV, Clifton in Karachi. Lahore moved to that address on 29 June 2026, so older guides and map pins may be wrong."
          }
        ]
      },
      {
        "heading": "Is Lithuania the right country for your application?",
        "content": "You can only use this route if Lithuania is your real main destination. The Lithuanian foreign ministry explains that its visa authorities handle a trip when Lithuania is the only stop, or when it is the [main destination by length of stay or purpose](https://keliauk.urm.lt/en/entry-to-lithuania/visas/visa-authority-competent-for-examining-and-deciding-on-applications-). If no main destination can be worked out, the country whose outer border you cross first is responsible.",
        "subsections": [
          {
            "title": "Three example itineraries",
            "items": [
              "Five nights in Vilnius and Kaunas, two nights in Riga: Lithuania is the main destination, so you apply through Hungary for Lithuania.",
              "Two nights in Vilnius, six nights in Warsaw: Poland is the main destination, so you apply to the Polish embassy. Our [Poland visit visa guide](/blog/poland-visit-visa-from-pakistan-requirements/) explains that process.",
              "Three nights each in Vilnius, Riga and Tallinn for tourism: the days are equal, so the first Schengen country you enter decides. If your flight lands in Frankfurt and you pass border control there, ask the consulate before booking."
            ]
          },
          {
            "title": "Why this matters",
            "content": "Do not name Lithuania only to find an earlier appointment. Your hotel nights, flights and cover letter sit in the same file, so a mismatch puts the purpose of the trip in doubt. Our [Schengen visa page](/visit-visa/schengen/) covers the rules that all member countries share."
          }
        ]
      },
      {
        "heading": "How much is the Lithuania visa fee in Pakistan in 2026?",
        "content": "The Hungarian embassy publishes the price in rupees, so you do not need to convert euros yourself. Its table, [valid from 1 August 2026](https://islamabad.mfa.gov.hu/en/consular-fees), says the fee is paid in PKR cash at the Gerry's office on the day of submission and asks applicants not to make any payment beforehand. Some older embassy text mentions a UBL bank deposit slip; the dated fee page is the newer instruction. The fee stays with the embassy if the visa is refused.",
        "subsections": [
          {
            "title": "Official fees side by side",
            "items": [
              "Adult, applying in Pakistan: PKR 27,982.",
              "Child aged 6 to 12, applying in Pakistan: PKR 14,942.",
              "Child under 6, applying in Pakistan: PKR 0.",
              "Appeal after a refusal in Pakistan: PKR 49,745.",
              "Adult, applying in the UAE: [AED 384 visa fee plus AED 76.43 service fee](https://visa.vfsglobal.com/one-pager/lithuania/uae/english/).",
              "Child aged 6 to under 12, applying in the UAE: AED 190, with no service fee for children under 12."
            ]
          },
          {
            "title": "Worked example: a family of four",
            "content": "Take two parents with children aged 8 and 4. In Pakistan the visa fees are 27,982 + 27,982 + 14,942 + 0, which makes PKR 70,906. In the UAE the same family pays 384 + 384 + 190 in visa fees and 76.43 twice in service fees, a total of AED 1,110.86."
          },
          {
            "title": "What is not included",
            "content": "Gerry's may add its own service charge. The embassy's fee page does not give that amount, so check it on the booking page before your visit and carry extra cash. Budget separately for travel insurance, English translations, photos, courier costs and travel to the centre. Do not buy a non-refundable air ticket for the application, because the checklist asks for a flight reservation."
          }
        ]
      },
      {
        "heading": "What documents are required for a Lithuania visit visa?",
        "content": "Two lists matter when you prepare a Lithuania visa from Pakistan. One is the [Hungarian embassy's short-stay checklist](https://islamabad.mfa.gov.hu/storage/9bd1c387-4ce5-4973-868f-72d288bc08c3/attachments/a59c1e8bbd2fd8f2fcebe7b0e05d4fad.pdf), which says only original documents are accepted. The other is the [European Commission's list for applicants in Pakistan](https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf), agreed in 2018, which sets the common evidence for Schengen consulates here. They match on nearly every point.",
        "subsections": [
          {
            "title": "Every applicant",
            "items": [
              "Application form, fully completed and signed.",
              "Passport issued within the last 10 years, with at least two blank pages, [valid for three months after you leave the Schengen area](https://islamabad.mfa.gov.hu/en/general-information-c). Bring your old passports too.",
              "Two passport-size colour photos, not older than six months.",
              "Covering letter that explains the trip.",
              "Return flight reservation, plus trains, flights or car hire between Schengen countries if you will visit more than one.",
              "Hotel confirmation for every night, or proof of private accommodation from your host.",
              "Valid travel insurance. The Schengen minimum is [EUR 30,000 for medical costs and repatriation](https://uae.mfa.lt/en/travel-and-residence/coming-to-lithuania/visas/59), and the Hungarian embassy's [information page](https://islamabad.mfa.gov.hu/en/general-information-c) links to a list of insurance companies.",
              "NADRA Family Registration Certificate (FRC) issued in English.",
              "Copy of your CNIC.",
              "Bank statements for the last six months, signed and stamped by the bank.",
              "National Tax Number certificate and FBR acknowledgement of tax returns for the last two fiscal years."
            ]
          },
          {
            "title": "Employees",
            "content": "Add payslips for the last three months, a copy of your contract and a leave letter. The letter must give your position, salary, length of service, the dates and reason for your absence, and a contact number for the employer."
          },
          {
            "title": "Business owners and self-employed people",
            "content": "Add the company registration certificate. For a business trip the embassy's checklist also asks for a freshly printed company bank statement showing six months of transactions, and a letterhead invitation with your name, position, purpose, dates and itinerary. Proof that the two companies deal with each other, such as invoices or correspondence, belongs here as well."
          },
          {
            "title": "Government employees and pensioners",
            "content": "Government staff need a No Objection Certificate from their department that states the dates of the private visit. Retired applicants show pension statements for the last six months."
          },
          {
            "title": "Housewives, students and other dependants",
            "content": "If a relative pays, include proof of sponsorship and an affidavit, together with that person's bank and income papers. The FRC shows the family link. If it cannot, use civil status records. A wife joining her husband adds the nikah nama or the marriage registration certificate in English from the Union Council. University students add proof of enrolment and a student card."
          },
          {
            "title": "Children travelling with one parent or alone",
            "content": "The parent who stays behind signs a consent affidavit with the trip details, and you attach a copy of that parent's CNIC and passport. Both parents sign if neither is travelling. The lists also ask for proof of school enrolment and a court order about guardianship for the trip. Because a court order takes time, ask in writing whether your case needs one as soon as you have travel dates."
          }
        ]
      },
      {
        "heading": "Do you need an invitation letter to visit family or friends in Lithuania?",
        "content": "For a private visit, yes. Lithuania uses its own [official invitation, called a mediation letter](https://uae.mfa.lt/en/travel-and-residence/coming-to-lithuania/visas/59) (tarpininkavimo raštas). Your host completes it in [MIGRIS](https://www.migracija.lt/en/noriu-pateikti-tarpininkavimo-ra%C5%A1t%C4%85-kvietim%C4%85-sengeno-vizai-gauti), the online system of the Lithuanian Migration Department. A plain signed letter or an affidavit from your cousin in Vilnius is not the same thing.\n\nThrough this letter, the host [takes responsibility for your accommodation and financial support](https://eur-lex.europa.eu/eli/C/2025/3952/oj/eng/pdf). Lithuania's [May 2026 checklist for applicants in India](https://visa.vfsglobal.com/one-pager/lithuania/india/english/pdf/May_2026_Checklist.pdf) shows how it is used: the invitation number goes with your application, along with the host's address, contact details and your period of stay, a copy of the host's passport or residence permit, and proof of the family tie. That list was written for India, so treat it as a guide and ask the Hungarian consular section how it wants the Lithuanian invitation presented in Pakistan."
      },
      {
        "heading": "How much bank balance do you need for a Lithuania visa?",
        "content": "Lithuania has notified the EU of a clear figure: [EUR 50 per day of the intended stay](https://eur-lex.europa.eu/eli/C/2025/3952/oj/eng/pdf). It does not apply to a minor who travels with an adult family member. At the interbank selling rate of PKR 296.82 per euro shown by [forex.pk on 18 December 2026](https://www.forex.pk/inter_bank_rates.asp), that is approximately PKR 14,841 a day.",
        "subsections": [
          {
            "title": "Worked examples (approximate PKR)",
            "items": [
              "One person for 5 days: EUR 250, about PKR 74,200.",
              "One person for 8 days: EUR 400, about PKR 118,700.",
              "A couple for 10 days: EUR 1,000, about PKR 296,800."
            ]
          },
          {
            "title": "How to read these numbers",
            "content": "The daily amount is a floor for living costs during the stay. It is not a target balance, and neither embassy publishes a closing balance that secures a visa. Flights, hotels and insurance come on top."
          },
          {
            "title": "How to present the statement",
            "content": "Show the account where your salary or business income really arrives, for all six months. If a large deposit came in recently, explain it in one or two sentences and attach the paper behind it, such as a property sale deed, a bonus letter or a matured savings certificate. Check that your salary credits, payslips and FBR return tell the same story, because these three papers sit side by side in the file."
          }
        ]
      },
      {
        "heading": "How to apply for a Lithuania visa from Pakistan — step by step",
        "content": "You can apply for a Lithuania visa from Pakistan directly, through the official pages below. You do not need an agent, and nobody can sell you a faster decision.",
        "steps": [
          "Fix your dates and route. Confirm that Lithuania is the main destination and that you stay no longer than 90 days in any 180-day period.",
          "If you are visiting family or friends, ask your host to start the mediation letter in MIGRIS now, before you book an appointment.",
          "Order the slow papers first: the English FRC from NADRA, the tax return acknowledgements, your employer's leave letter or NOC, and English translations of Urdu documents.",
          "Book a slot on the [Gerry's/VFS page for Hungary](https://visa.vfsglobal.com/pak/en/hun/), the link given by the [Hungarian embassy](https://islamabad.mfa.gov.hu/en/appointment-booking). Choose Islamabad, Lahore or Karachi. If the page asks for a destination or visa category and Lithuania is not obvious, email consulate.isl@mfa.gov.hu before you confirm.",
          "Download the application form from the [embassy's C visa page](https://islamabad.mfa.gov.hu/en/general-information-c), complete every box and sign it. Enter Lithuania as your main destination.",
          "Get stamped bank statements close to the appointment so that they cover the latest six months. Arrange insurance, the flight reservation and the hotel confirmation for the same dates.",
          "Go to the centre with originals and a full set of copies. Pay PKR 27,982 in cash, or the child rate, and keep the receipt. Expect to give fingerprints if you are 12 or older.",
          "Wait for the decision, normally 15 calendar days. Answer any request for extra documents quickly, because the consul may ask for more.",
          "When the passport returns, check the spelling of your name, the passport number, the validity dates, the number of entries and the number of days before you leave the counter."
        ]
      },
      {
        "heading": "How long does a Lithuania visa take, and when should you apply?",
        "content": "For a Lithuania visa from Pakistan, the Hungarian embassy gives a processing time of 15 calendar days, and says a case can run to a maximum of 45 days. There is no fast-track. You can lodge from six months before travel, and the embassy asks for [at least 20 calendar days before the trip](https://islamabad.mfa.gov.hu/en/appointment-booking). It also warns that neither it nor the visa centre has to accept a file less than 15 days before travel.\n\nPlan for the long end. If you fly on 1 June 2027, the earliest filing date is about 1 December 2026, the latest is 12 May 2027, and a file lodged by 17 April leaves the full 45 days. Allow extra time around Pakistani and Hungarian public holidays, when the consular section is closed."
      },
      {
        "heading": "If you live in the UAE, how do you apply for a Lithuania visa?",
        "content": "Pakistanis with UAE residence do not use the Hungarian route. Lithuania has its own [embassy in Abu Dhabi](https://uae.mfa.lt/en/travel-and-residence/coming-to-lithuania/visas/59), which decides applications from people legally living in its area, and VFS Global receives the files. Your first application must be made in person.",
        "subsections": [
          {
            "title": "Visa centres in the UAE",
            "items": [
              "Dubai: Joint Visa Application Centre, Level 2, Falcon, Phase 2, Wafi Mall, Umm Hurair 2.",
              "Abu Dhabi: Joint Visa Application Centre, Level B2, The Mall, World Trade Centre, Khalifa Bin Zayed the 1st Street.",
              "Booking: use the [VFS Global page for Lithuania in the UAE](https://visa.vfsglobal.com/are/en/ltu)."
            ]
          },
          {
            "title": "What is different from applying in Pakistan",
            "items": [
              "Bank statements: the [UAE checklist](https://visa.vfsglobal.com/one-pager/lithuania/uae/english/pdf/Lithuania-Checklist-Short-stay-updated-04.04.2025.pdf) accepts the last three months, compared with six months in Pakistan.",
              "Residence visa: it must stay valid for at least three months after you leave the Schengen area. Renew it first if it expires sooner.",
              "Job papers: an original employer letter with your status, position, contract length and salary, plus a copy of the work contract. Self-employed people show a valid original trade licence.",
              "Children under 18: both parents sign the form, and the file includes their passport copies and a no-objection letter.",
              "Interview: the embassy may call you to Abu Dhabi, and you must then attend in person."
            ]
          },
          {
            "title": "Visiting the UAE only as a tourist?",
            "content": "A UAE visit visa is not residence. The embassy accepts visitors only when their home country has no Lithuanian embassy or visa service provider, and it asks people who are not residents to justify the request first. Since Pakistan residents have the Hungarian route, plan to apply at home."
          }
        ]
      },
      {
        "heading": "Why are Lithuania visas refused, and how can you avoid it?",
        "content": "Refusals are given on a standard EU form that lists the reason. The usual problems with a Lithuania visa from Pakistan can be fixed while you are still building the file.",
        "subsections": [
          {
            "title": "Common problems and fixes",
            "items": [
              "Purpose is unclear: write a one-page letter with a simple day plan, and make the hotel, flights and leave dates agree. See our [cover letter sample](/blog/cover-letter-for-visit-visa-sample-pakistan/).",
              "Doubt that you will return: include the leave letter, business registration, family documents and any property papers that tie you to Pakistan.",
              "Host papers are missing: use the MIGRIS invitation for private visits, with the host's ID."
            ]
          },
          {
            "title": "Can you appeal in Pakistan?",
            "content": "Yes. The appeal goes to the Hungarian consular section, [in person and in writing, within 8 calendar days](https://islamabad.mfa.gov.hu/en/general-information-c) of receiving the refusal. You book it by email at reservation.isl@mfa.gov.hu. The appeal fee is PKR 49,745, more than a new application, and it is not returned even if you win. The embassy also says an earlier refusal has no legal effect on later applications. So an appeal suits a clear mistake by the consulate, while a new, stronger file usually suits missing evidence. Our guide to [Schengen refusal reasons](/blog/schengen-visa-rejection-reasons-pakistani-applicants/) explains each ground on the form."
          },
          {
            "title": "Can you appeal in the UAE?",
            "content": "The rule is different because Lithuania decides these files itself. An appeal goes to the [Regional Administrative Court in Vilnius within 14 days](https://uae.mfa.lt/en/travel-and-residence/coming-to-lithuania/visas/59), in Lithuanian, with a EUR 30 stamp duty."
          }
        ]
      },
      {
        "heading": "What should you check before you submit and before you fly?",
        "subsections": [
          {
            "title": "Final checklist",
            "items": [
              "Lithuania has the most nights, or is the clear purpose of the trip.",
              "Every date matches across the form, letter, tickets, hotel, insurance and leave letter.",
              "Your name is spelled the same way on the passport, FRC and bank statement.",
              "Urdu papers have English translations.",
              "Originals and copies are in the same order as the checklist."
            ]
          },
          {
            "title": "Avoid scams",
            "content": "The Hungarian embassy has [warned about fake phone numbers](https://iszlamabad.mfa.gov.hu/eng/news/warning-fraudulent-phone-numbers-published-online) shown online under its name, where callers promise appointments for an advance payment. Embassy appointments are free. Never pay anyone who promises a visa, and use only the links on the embassy's own website."
          },
          {
            "title": "At the border",
            "content": "A visa lets you travel to the border; officers can still ask for your bookings, funds and insurance, so keep copies in your hand luggage. The EU [Entry/Exit System has been fully working since 10 April 2026](https://home-affairs.ec.europa.eu/news/entryexit-system-ees-fully-operational-2026-04-10_en) and records your face image, fingerprints and travel dates in place of a passport stamp. Overstays are therefore easy to detect. Read our [Entry/Exit System guide](/blog/eu-entry-exit-system-ees-pakistan-travelers/) before you travel."
          },
          {
            "title": "Need help with the paperwork?",
            "content": "Travelaxis is a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8). We help you organise the form, cover letter, bank papers and sponsor documents, and the consulate alone decides the visa. [Message us on WhatsApp](https://wa.me/971589867555) with your travel dates and job details. Last updated December 2026: fees and rules change, so confirm them on the [embassy fee page](https://islamabad.mfa.gov.hu/en/consular-fees) before you pay."
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is there a Lithuanian embassy in Pakistan?",
        "answer": "No Lithuanian embassy handles visas in Pakistan. The Embassy of Hungary in Islamabad represents Lithuania and issues its short-stay Schengen visas for people living in Pakistan. You submit the application at a Gerry's Visa office in Islamabad, Lahore or Karachi. For stays longer than 90 days, the Hungarian embassy tells applicants to contact the nearest Lithuanian embassy directly."
      },
      {
        "question": "What is the Lithuania visa fee for Pakistani citizens?",
        "answer": "The Lithuania visa fee in Pakistan is PKR 27,982 for adults and PKR 14,942 for children aged 6 to 12, as of 1 August 2026. Children under 6 pay nothing. You pay in cash when you submit the file. Gerry's may add a service charge, and the visa fee is not returned after a refusal."
      },
      {
        "question": "How long does a Lithuania visa take from Pakistan?",
        "answer": "A decision normally takes 15 calendar days after the file is accepted, and it can take up to 45 days in individual cases. No fast-track service exists. Lodge the application at least 20 calendar days before travel, and earlier if you can. The earliest date is six months before the trip."
      },
      {
        "question": "How much bank statement is required for a Lithuania visa?",
        "answer": "Applicants in Pakistan need six months of bank statements, signed and stamped by the bank. Lithuania's reference amount is EUR 50 per day, about PKR 14,841 at the 18 December 2026 rate, so eight days means roughly PKR 118,700 for living costs. UAE residents can show three months of statements. No official minimum closing balance is published."
      },
      {
        "question": "Can I apply for a Lithuania visa from Dubai with a Pakistani passport?",
        "answer": "Yes, if you hold UAE residence. You apply in person at the VFS Global centre in Wafi Mall, Dubai, or in the World Trade Centre mall, Abu Dhabi. The cost is AED 384 plus an AED 76.43 service fee. Your residence visa must stay valid for three months after you leave the Schengen area."
      },
      {
        "question": "Do I need an invitation letter for a Lithuania visit visa?",
        "answer": "You need one for a private visit to family or friends. The host in Lithuania completes an official mediation letter through MIGRIS, the Migration Department's online system, and sends you its details. Tourists staying in hotels do not need an invitation. They show hotel confirmations, a return flight reservation and a day-by-day travel plan instead."
      },
      {
        "question": "Can I visit other countries with a Lithuania Schengen visa?",
        "answer": "Yes. A normal Schengen C visa lets you travel across the Schengen area, as long as it is valid and you stay within the days printed on the sticker. Lithuania should still be your main destination. Check the territory, entries and number of days on the visa before booking a trip to Latvia, Poland or Estonia."
      },
      {
        "question": "Can I work in Lithuania on a visit visa?",
        "answer": "A visit visa is for tourism, family visits and short business trips, and it is not a route to a job. Work needs a separate national visa or residence permit, which the Hungarian embassy does not process for Lithuania. Be careful with anyone who offers to turn a visit visa into a work permit for money."
      }
    ]
  },
};

export function getVisitVisaGuide(key: string): VisitVisaGuide | undefined {
  return visitVisaGuides[key];
}

/**
 * A /visit-visa/<country>/ page is indexable when it has a guide or is on the
 * keep-list; otherwise it is noindex and left out of the sitemap until its guide is added.
 */
export function isVisitVisaCountryIndexable(slug: string): boolean {
  return Boolean(getVisitVisaGuide(slug)) || KEEP_INDEXED_WITHOUT_GUIDE.includes(slug);
}
