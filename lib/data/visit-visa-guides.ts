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
  /** Exact day the guide was added or last revised (yyyy-MM-dd); used as the sitemap lastmod. */
  updatedIso?: string;
  /** Answer-first opening paragraph: the direct answer to the page's main question. */
  intro: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
};

export const visitVisaGuides: Record<string, VisitVisaGuide> = {
  "service-germany": {
    "metaTitle": "Germany Visit Visa Consultant in Pakistan 2027",
    "metaDescription": "Germany visit visa consultant in Pakistan: what a documentation service does, the EUR 90 fee, waiting list steps and scam checks, for Pakistan and UAE.",
    "updated": "January 2027",
    "updatedIso": "2027-01-02",
    "intro": "A Germany visit visa consultant in Pakistan can help you prepare a Schengen short-stay file, but you register yourself, free of charge, on the German Embassy Islamabad or Consulate General Karachi [appointment waiting list](https://pakistan.diplo.de/pk-en/service/visa-shortterm-1673126), fill in the Videx form, and hand in your documents at the mission, where the [visa fee of EUR 90 for an adult and EUR 45 for a child aged 6 to 12](https://pakistan.diplo.de/pk-en/service/2208622-2208622) is paid in rupees in cash at the counter. Travelaxis, a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8), reviews your papers, builds a checklist for your profile and organises the file in the order the mission asks for, while the decision belongs to the German mission alone. The mission itself says you do not need an agent to register, so you can do every step on your own, and nobody can sell you a faster appointment or a guaranteed German visa.",
    "sections": [
      {
        "heading": "What does a Germany visit visa consultant in Pakistan actually do?",
        "content": "Last updated January 2027. Every fee and rule on this page was checked on 2 January 2027 on pages of the German Missions in Pakistan, the German Federal Foreign Office, the European Commission, the EU's official law database and the State Bank of Pakistan. Embassy pages change without notice, so open each official link again on the day you register. For the visa itself, including which Schengen country to apply to and the core documents, read our [Schengen visa from Pakistan guide](/visit-visa/schengen/); for the full document list when you visit relatives, read the [Germany family visit visa from Pakistan guide](/blog/germany-family-visit-visa-from-pakistan/). This page explains the documentation service: what it covers, what it does not, and how you can do the same work yourself.\n\nMany people in Pakistan still picture an agent who takes the passport away and returns it with a visa. A German Schengen visa does not work like that. The application is yours: you register on the mission's online waiting list in your own name, you sign the Videx form, you give your fingerprints, and you hand your file to the visa section. A documentation service never owns any of those steps.\n\nWhat a useful service does is quieter. It tells you which category fits your trip (visiting family or friends, tourism, or business) and which mission is responsible for your province. It turns the mission's published checklist into a list for your own job, business and family, then compares every paper with the others, because a salary on the employer letter that differs from the credits in your bank statement raises more doubt than a modest salary shown honestly. Finally, it puts the file in the order the mission asks for, so the visa officer can follow your story quickly: who you are, why you are going, who pays, and why you will come back.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "The Schengen visa fee at the German Missions in Pakistan is EUR 90 for an adult and EUR 45 for a child aged 6 to 12 as of January 2027, [due in Pakistani rupees at the current exchange rate and paid in cash at the counter](https://pakistan.diplo.de/pk-en/service/2208622-2208622).",
              "At the State Bank of Pakistan's [average interbank rate for November 2026](https://www.sbp.org.pk/assets/document/IBF_Rates.pdf) of about PKR 306 per euro, EUR 90 is roughly PKR 27,600 and EUR 45 roughly PKR 13,800; the mission charges its own rate on the day you apply.",
              "Applicants from Islamabad Capital Territory, Punjab, Khyber Pakhtunkhwa and Azad Jammu and Kashmir register on the [German Embassy Islamabad waiting list](https://service2.diplo.de/rktermin/extern/choose_category.do?locationCode=isla&realmId=108&categoryId=3102&request_locale=en), and applicants from Sindh and Balochistan on the [Consulate General Karachi waiting list](https://service2.diplo.de/rktermin/extern/choose_realmList.do?locationCode=kara&request_locale=en); registration is free.",
              "The German Missions in Pakistan say a Schengen visa usually takes [fourteen calendar days from the day you apply](https://pakistan.diplo.de/pk-en/service/visa-shortterm-1673126), longer in peak seasons, and that you may apply up to six months before your journey.",
              "Travel health insurance for a German Schengen visa must cover at least EUR 30,000 and all Schengen states, according to the [German Missions' visitor checklist](https://pakistan.diplo.de/pk-en/service/2-visitors-visa-seite/1673128).",
              "Germany abolished the remonstration (objection) procedure for refused visas worldwide from 1 July 2025; the [Federal Foreign Office](https://www.auswaertiges-amt.de/en/2716462-2716462) says a refused applicant may submit a new application at any time."
            ]
          }
        ]
      },
      {
        "heading": "Which Germany visas does Travelaxis help with, and which does it not?",
        "content": "Our paid help covers Schengen short-stay visits only: trips of up to 90 days in any 180-day period, which the [European Commission](https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy/applying-schengen-visa_en) sets as the limit of a Schengen visa. Within that, the German Missions in Pakistan sort applications by purpose when you register, and their [business page](https://pakistan.diplo.de/pk-en/service/1673894-1673894) lists four business-type categories: business, trade-fair exhibitor, cultural or sports event, and other events. Trade-fair visitors are told to register under the general business category. We help you pick the right category before you register, because a file built for the wrong purpose is weak from the start.\n\nLonger stays are national visas with their own procedure, and Travelaxis does not prepare them. That includes study, Ausbildung (vocational training), work, the Opportunity Card for job seekers and family reunification to live with a spouse or parent in Germany. The site has some free information articles on those routes, but we do not sell any service for them and we do not take on those files.",
        "subsections": [
          {
            "title": "Inside our scope (Schengen short-stay visa for Germany)",
            "items": [
              "Visiting family or friends in Germany, with either a formal letter of obligation from the host or an informal invitation with the host's papers.",
              "Tourism and sightseeing in Germany, including trips where Germany is the country of the longest stay in a multi-country itinerary.",
              "Parents visiting children who study or work in Germany, including graduations, weddings and the birth of a grandchild.",
              "Short business visits, meetings, trade fairs and exhibitions, with the invitation and company papers the mission lists.",
              "Repeat travellers who held a Schengen visa before and want a clean, consistent new file."
            ]
          },
          {
            "title": "Outside our scope",
            "items": [
              "National (category D) visas for study, Ausbildung, work, the Opportunity Card, self-employment or family reunification.",
              "Legal action in a German court after a refusal; for that you need a lawyer qualified in German law.",
              "Registering on the waiting list in our name, attending your appointment for you or signing any form on your behalf.",
              "Buying or 'fixing' appointments: the mission says anyone asking for money to register you is a fraudster.",
              "Any plan to work during the visit; a Schengen visitor visa does not allow employment."
            ]
          }
        ]
      },
      {
        "heading": "How does the Germany visit visa documentation service work, step by step?",
        "content": "This is how a file moves from your first message to the decision. You stay in control of every official step: the waiting-list registration is in your name, the form carries your signature, and the visa fee goes straight to the mission.",
        "steps": [
          "First conversation: tell us who is travelling, why, for how long, who pays and where you live (which province in Pakistan, or the UAE). We confirm that Germany is the right country to apply to under the [EU main-destination rule](https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy/applying-schengen-visa_en) and which mission covers you: Islamabad for Islamabad Capital Territory, Punjab, Khyber Pakhtunkhwa, Gilgit-Baltistan and Azad Jammu and Kashmir, Karachi for Sindh and Balochistan, as the [missions' address page](https://pakistan.diplo.de/pk-en/vertretungen/1511516-1511516) sets out.",
          "Passport check: your passport must be valid at least three months beyond the end of the visa you want and must be signed, as the [visitor checklist](https://pakistan.diplo.de/pk-en/service/2-visitors-visa-seite/1673128) says; the [general information page](https://pakistan.diplo.de/pk-en/service/2208622-2208622) adds that the mission cannot print a visa in an unsigned passport. Bring your previous passports too.",
          "Waiting-list registration: you register yourself on the [Islamabad](https://service2.diplo.de/rktermin/extern/choose_category.do?locationCode=isla&realmId=108&categoryId=3102&request_locale=en) or [Karachi](https://service2.diplo.de/rktermin/extern/choose_realmList.do?locationCode=kara&request_locale=en) waiting list with complete and correct travel details. Registration is free, one registration per person is allowed and duplicates are cancelled. You receive an email with a waiting-list number, and the mission sends the appointment when it is allocated. We can sit with you while you fill it in, but we never register you under our email address.",
          "Document review while you wait: the waiting period is the best time to build the file. You share your job or business papers, bank statements, salary slips, family documents and travel history, and we mark every gap or mismatch, such as an NOC that does not mention the travel dates or a bank statement that stops two months before the appointment.",
          "Videx form: you complete the [Videx online form](https://videx.diplo.de/), print the version with the barcode and sign it. We check each answer against your documents, especially employment details, addresses and the list of previous visas and refusals.",
          "Insurance and bookings: you buy Schengen travel health insurance of at least EUR 30,000 for all Schengen states from an insurer on the [mission's list of health insurance companies in Pakistan](https://pakistan.diplo.de/pk-en/service/6-health-insurances-seite-1673134), and a confirmed round-trip flight reservation, plus hotel bookings if you will not stay with your host. We check that the dates match the form and the invitation.",
          "File order: we arrange copies on A4 paper in the order of the mission's checklist, with English translations attached behind any Urdu document, and a covering index so nothing is missed at the counter.",
          "Appointment: you attend the visa section yourself with the originals, the printed appointment email and cash in rupees for the fee. Under the [EU rules](https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy/applying-schengen-visa_en), your fingerprints are taken when you submit the application. Keep the receipt.",
          "Decision: the mission usually decides in about 14 calendar days, longer in peak seasons; EU law allows up to 15 days, extendable to 45 days in individual cases, under the [Visa Code](https://eur-lex.europa.eu/legal-content/en/ALL/?uri=CELEX%3A02009R0810-20240611). If you are refused, you receive the reasons in writing, and we help you understand them before you decide whether to re-apply."
        ]
      },
      {
        "heading": "What do you give us, and what does Travelaxis prepare?",
        "content": "The split is simple: every document that proves a fact about you comes from you or from the person or body that issued it, and we never create, alter or 'arrange' a document. What we add is review, order and explanation. The mission's [visitor checklist](https://pakistan.diplo.de/pk-en/service/2-visitors-visa-seite/1673128) warns that a missing document can lead to immediate rejection and that the officer may ask for more at any time, so completeness matters more than volume.",
        "subsections": [
          {
            "title": "What you provide",
            "items": [
              "Current and all previous passports, signed, with copies of the first two pages of the current one.",
              "CNIC copy, NADRA Family Registration Certificate in English, marriage certificate if married and birth certificates for children.",
              "Employment confirmation with NOC (or university confirmation with NOC for students) stating position, length of service and permission for the trip.",
              "Bank statements for the past six months and salary slips for the last three months, plus any pension, investment or property papers you want to add.",
              "The invitation: a letter of obligation (Verpflichtungserklärung) not older than six months, or an informal signed invitation with copies of the host's passport, residence permit and certificate of residence.",
              "Copies of all previous visas and of every previous visa refusal from any country.",
              "Two recent biometric photos, the insurance policy, the flight reservation and any hotel bookings."
            ]
          },
          {
            "title": "What Travelaxis prepares",
            "items": [
              "A personal checklist based on the mission's published list and your situation, with a note against each item saying why it matters.",
              "A consistency check across the form, the invitation, the bank statement, the employment papers and the bookings.",
              "The list of children and the list of relatives living abroad in the mission's template format, filled in from your information for you to sign.",
              "A short cover note that explains the trip and points the officer to the evidence, written from your facts and signed by you.",
              "A file index and the order of documents for the counter, plus a reminder list for the appointment day."
            ]
          }
        ]
      },
      {
        "heading": "How much does a Germany visit visa cost from Pakistan, and what is not a government fee?",
        "content": "The only government charge is the Schengen visa fee. The [German Missions in Pakistan](https://pakistan.diplo.de/pk-en/service/2208622-2208622) list EUR 90 for a category C visa and EUR 45 for a child aged 6 to 12, with dependants of EU citizens exempt. The EU's [Visa Code](https://eur-lex.europa.eu/legal-content/en/ALL/?uri=CELEX%3A02009R0810-20240611) waives the fee for children under six. The fee rose from EUR 80 to EUR 90 on 11 June 2024, as the [European Commission announced](https://home-affairs.ec.europa.eu/news/schengen-visa-fee-increased-11-june-2024-2024-06-13_en), so older blogs that still quote EUR 80 are out of date. The fee is paid in rupees in cash, at the mission's own exchange rate on the day. The mission's 2020 [business visa leaflet](https://pakistan.diplo.de/resource/blob/2433920/a37b0639afa8947a24dce28fe2ddb154/business-visa-required-documents-data.pdf) also states that the fee is not refunded if the visa is refused, whatever the reason.\n\nThe rupee figures below use the State Bank of Pakistan's [average interbank rate for November 2026](https://www.sbp.org.pk/assets/document/IBF_Rates.pdf), about PKR 306.17 per euro and PKR 75.39 per UAE dirham. They are approximate: the counter rate will differ, so carry a little more cash than the estimate.",
        "subsections": [
          {
            "title": "Visa fee in worked examples (approximate, November 2026 SBP rate)",
            "items": [
              "One adult visiting a brother in Germany: EUR 90, roughly PKR 27,600 (about AED 365).",
              "A married couple travelling together: 2 × EUR 90 = EUR 180, roughly PKR 55,100.",
              "Parents visiting a son who studies in Germany: EUR 180, roughly PKR 55,100, each parent with a separate application.",
              "A family of four with children aged 9 and 4: EUR 90 + EUR 90 + EUR 45 + EUR 0 = EUR 225, roughly PKR 68,900.",
              "A business traveller and a colleague attending a trade fair: EUR 180, roughly PKR 55,100, with a separate invitation naming each person."
            ]
          },
          {
            "title": "Costs that are never part of the visa fee",
            "items": [
              "Travel health insurance, which you buy from an insurer; the price depends on age and trip length.",
              "The flight, hotels and any translation of Urdu documents into English.",
              "Copies and printing: the mission says it does not offer a copy service.",
              "Any charge from a documentation service such as ours, which is a separate private service charge agreed with you in advance and never collected as a 'visa fee'.",
              "Payments for appointments: waiting-list registration is free, and anyone charging for it is not acting for the mission."
            ]
          }
        ]
      },
      {
        "heading": "How long does a Germany visit visa take from Pakistan?",
        "content": "There are two waits. The first is the waiting list: the [short-stay page](https://pakistan.diplo.de/pk-en/service/visa-shortterm-1673126) explains that both Islamabad and Karachi now run waiting lists and that you cannot book a slot directly. The mission allocates an appointment only when your registration data is complete and correct, and it does not publish a fixed waiting time, so register as soon as your trip is certain. The second wait is processing: usually 14 calendar days from submission, longer in peak seasons.\n\nYou may apply up to six months before the journey, and the [European Commission](https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy/applying-schengen-visa_en) says an application should be lodged at least 15 days before travel. Because the waiting list adds an unknown delay, the 15-day minimum is rarely enough in practice for Pakistan; plan backwards from your travel date and keep flight bookings flexible until the visa is in your hand.",
        "subsections": [
          {
            "title": "Practical timing advice",
            "items": [
              "Register on the waiting list first, then prepare documents during the wait, rather than the other way round.",
              "For summer trips and December holidays, register several months ahead, because the mission warns that processing takes longer in peak seasons.",
              "Keep your bank statement current: print the six months ending close to your appointment date, not the date you registered.",
              "Do not buy non-refundable tickets before the decision; a reservation is enough for the file.",
              "Islamabad visa enquiries go to the email address on the [address page]({P5}), and the mission says it does not answer status questions, so wait for the decision rather than chasing it."
            ]
          }
        ]
      },
      {
        "heading": "What mistakes do self-prepared Germany visa files usually contain?",
        "content": "Most weak files are not dishonest; they are inconsistent or incomplete. The list below reflects the mission's own published requirements and the refusal grounds we explain in our [Schengen visa rejection reasons guide](/blog/schengen-visa-rejection-reasons-pakistani-applicants/), which covers how to respond to each standard refusal reason.",
        "subsections": [
          {
            "title": "Common mistakes and how to fix them",
            "items": [
              "Hiding an earlier refusal: the mission says failing to disclose a previous refusal is fraud and grounds for refusal, so include a copy of every refusal from any country.",
              "An unsigned passport: sign it before the appointment, because the mission cannot print a visa in an unsigned passport.",
              "Insurance that covers only Germany or less than EUR 30,000: buy cover for all Schengen states for the whole trip.",
              "A bank statement with sudden large deposits just before applying: explain the source with documents, or apply once the balance reflects your normal income.",
              "An NOC without dates or position: ask the employer to state your role, years of service and approved leave for the trip.",
              "An invitation older than the mission accepts: a letter of obligation must not be older than six months, and a business invitation not older than three months.",
              "Urdu documents without English translations, or copies on paper other than A4.",
              "Duplicate waiting-list registrations, which the mission cancels or refuses at the appointment."
            ]
          }
        ]
      },
      {
        "heading": "What should your file show for your situation?",
        "content": "The mission's checklist is the same for everyone, but the evidence that answers an officer's real questions (who pays, and why you will return) differs by profile. These notes explain what usually carries weight for each type of applicant; they add to the official list and never replace it.",
        "subsections": [
          {
            "title": "Salaried employee",
            "content": "The employment confirmation and NOC, three months of salary slips and six months of bank statements should tell one story: the salary on the letter matches the credits in the account. If part of your pay arrives in cash, say so in the cover note instead of leaving the officer to guess. Approved leave dates should match the flight reservation."
          },
          {
            "title": "Business owner or self-employed",
            "content": "You have no employer to issue an NOC, so the file has to show the business instead. For business trips the mission's [business page](https://pakistan.diplo.de/pk-en/service/1673894-1673894) asks for company bank statements for the past six months and Federal Board of Revenue acknowledgements of tax returns for the last two fiscal years; a tourist or family visitor who owns a business can use the same kind of papers to show income and ties, alongside personal bank statements."
          },
          {
            "title": "Housewife or homemaker",
            "content": "A wife without her own income is usually financed by her husband or by the host. The Family Registration Certificate and marriage certificate link her to the person who pays, and that person's employment and bank papers then show the means. If the husband stays in Pakistan, his papers also show why the family will return."
          },
          {
            "title": "Student in Pakistan",
            "content": "The visitor checklist accepts a university confirmation with NOC in place of employment papers. A parent who pays should add their own bank statements and income evidence, with the FRC showing the relationship, and the trip dates should fit the academic calendar."
          },
          {
            "title": "Parents visiting children in Germany",
            "content": "Parents are often invited by a son or daughter who studies or works in Germany. The host can give a formal letter of obligation from the local foreigners' authority, or an informal invitation with copies of their passport, residence permit and certificate of residence; our [Germany family visit guide](/blog/germany-family-visit-visa-from-pakistan/) explains the difference. Pensioners can add a pension book in place of salary slips, as the business leaflet also allows."
          },
          {
            "title": "Family with children under 18",
            "content": "Each child needs a separate application, a birth certificate and the FRC. The mission's [business leaflet](https://pakistan.diplo.de/resource/blob/2433920/a37b0639afa8947a24dce28fe2ddb154/business-visa-required-documents-data.pdf) says minors need the signatures or written consent of both parents, and school confirmation for school-age children is a sensible addition. Children under six pay no visa fee."
          }
        ]
      },
      {
        "heading": "Can you apply for a Germany visit visa directly without a consultant?",
        "content": "Yes. The German Missions in Pakistan say on their [short-stay page](https://pakistan.diplo.de/pk-en/service/visa-shortterm-1673126) that you do not need an agent to register on the waiting list, and everything else (Videx, the documents, the appointment) is designed for applicants to do themselves. Many people with a simple profile, such as a salaried employee visiting a sibling with a formal letter of obligation, prepare a good file on their own by following the [visitor checklist](https://pakistan.diplo.de/pk-en/service/2-visitors-visa-seite/1673128) line by line.\n\nA documentation service is worth it mainly when your file is complicated: a business owner with mixed income, a family with several children, a previous refusal, or an invitation that is informal rather than formal. Even then, you should be able to see every document and every answer before anything is signed.\n\nScam warning: the mission says fraudulent agents pretend to be embassies, sell false registrations and promise faster appointments, and that anyone asking for money at the registration stage is a fraudster who should be reported to the Pakistani police. Never pay anyone for an appointment, a 'guaranteed' visa or an invitation from a stranger.",
        "subsections": [
          {
            "title": "How to choose Germany visa help safely",
            "items": [
              "The helper explains the official steps and links the mission's own pages, rather than asking you to trust them blindly.",
              "You register on the waiting list under your own name and email address.",
              "The visa fee is paid by you, in cash, at the mission counter, never to the helper as a 'visa fee'.",
              "Nobody offers to make bank statements, invitations, NOCs or bookings for you; false documents can lead to refusal and worse.",
              "Nobody promises approval or a date: only the German mission decides, on your file."
            ]
          }
        ]
      },
      {
        "heading": "What if your Germany visa is refused?",
        "content": "Since 1 July 2025 there is no remonstration (written objection) to the German mission after a refusal. The [Federal Foreign Office](https://www.auswaertiges-amt.de/en/2716462-2716462) says it abolished the procedure worldwide, that you can submit a new application at any time, and that the right to judicial review in court is not limited by the change. The [general information page](https://pakistan.diplo.de/pk-en/service/2208622-2208622) for Pakistan confirms that remonstration was cancelled from that date. EU law also gives every refused applicant a [right to appeal](https://eur-lex.europa.eu/legal-content/en/ALL/?uri=CELEX%3A02009R0810-20240611) under the law of the country that refused.\n\nIn practice, most Pakistani applicants re-apply with a stronger file rather than going to court. Read the refusal reasons carefully, fix the actual weakness (for example by adding evidence of income or ties, or a formal letter of obligation in place of an informal invitation), and disclose the refusal in the new application. Do not re-apply with the same papers and hope for a different result. Our [Schengen visa rejection reasons guide](/blog/schengen-visa-rejection-reasons-pakistani-applicants/) explains each standard reason and what usually answers it."
      },
      {
        "heading": "If you live in the UAE",
        "content": "Pakistani passport holders who live legally in the UAE generally apply in the UAE, not in Pakistan. The [European Commission](https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy/applying-schengen-visa_en) says that where you apply depends on the consulate responsible for the country where you are legally resident, so a Dubai or Abu Dhabi resident normally applies through the German mission for the UAE rather than through Islamabad or Karachi. The procedure, fees and the visa centre differ from the Pakistan route described here, so read our [Germany visa from Dubai guide](/blog/germany-visa-from-dubai/) and the wider [Schengen visa from Dubai guide](/blog/schengen-visa-from-dubai/) instead. Our Dubai office in Al Qusais prepares those files, and our Lahore office in DHA Phase 8 handles applicants in Pakistan."
      },
      {
        "heading": "Final checklist before your Germany visa appointment",
        "content": "Go through this list the evening before the appointment. If any line is not true, fix it first.",
        "subsections": [
          {
            "title": "Check these before you go",
            "items": [
              "The appointment email is printed, and the name and passport number match your passport exactly.",
              "Your current passport is signed, valid at least three months beyond the visa, and your old passports are with you.",
              "The Videx form is the printed version with the barcode, and it is signed.",
              "Two recent biometric photos: one stapled to the form and one attached with a paper clip.",
              "Insurance covers at least EUR 30,000 and all Schengen states for the whole trip, with the signed original and one copy.",
              "The invitation or letter of obligation is within its validity period and the dates match the flights.",
              "Six months of bank statements, three months of salary slips, and the employment or university letter with NOC are in the file.",
              "Every earlier refusal and every previous visa is copied and included.",
              "Urdu documents have English translations, and all copies are on A4 paper.",
              "You have enough rupees in cash for every applicant's fee, with a margin for the exchange rate."
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Do I need a Germany visa consultant in Pakistan to apply?",
        "answer": "No. The German Missions in Pakistan say you do not need an agent to register on the free waiting list, and the Videx form and documents are meant for applicants to complete themselves. A documentation service such as Travelaxis can help organise and check a complicated file, but it cannot apply, register or sign for you."
      },
      {
        "question": "How much is the Germany visit visa fee from Pakistan in rupees?",
        "answer": "The fee is EUR 90 for an adult and EUR 45 for a child aged 6 to 12, paid in rupees in cash at the mission at its own rate. At the State Bank of Pakistan's November 2026 average of about PKR 306 per euro, that is roughly PKR 27,600 and PKR 13,800. Children under six pay nothing."
      },
      {
        "question": "How do I get a German embassy appointment in Pakistan?",
        "answer": "You register yourself on the online waiting list: Islamabad for Islamabad, Punjab, Khyber Pakhtunkhwa and Azad Jammu and Kashmir, and Karachi for Sindh and Balochistan. Registration is free, one per person, and the mission emails an appointment when your turn comes. Nobody can legally sell you a faster slot."
      },
      {
        "question": "How long does a German Schengen visa take in Pakistan?",
        "answer": "Processing usually takes about 14 calendar days from the day you submit your application, longer in peak seasons, according to the German Missions in Pakistan. The wait for an appointment on the waiting list comes before that and is not published, so register as soon as your travel plans are firm, up to six months ahead."
      },
      {
        "question": "Does Travelaxis guarantee a Germany visa?",
        "answer": "No. Travelaxis is a visit visa documentation service that reviews and organises your file; the German mission alone decides every application. Anyone who guarantees a German visa, an appointment date or approval for a fee is not telling the truth, and the mission warns that such agents are fraudsters who should be reported."
      },
      {
        "question": "Can I appeal a German visa refusal from Pakistan?",
        "answer": "Germany abolished the remonstration (objection) procedure worldwide from 1 July 2025. You can submit a new application at any time, and judicial review in court remains possible. Most applicants do better by fixing the weakness named in the refusal, disclosing the refusal and re-applying with a stronger, consistent file."
      },
      {
        "question": "Does Travelaxis help with a Germany student or work visa?",
        "answer": "No. Our paid help covers Schengen short-stay visits to Germany only: family and friend visits, tourism and short business trips. Study, Ausbildung, work, Opportunity Card and family reunification visas are national visas that we do not prepare; use the German Missions in Pakistan's own pages for those routes."
      },
      {
        "question": "Can Pakistanis living in Dubai apply for a German visa in Pakistan?",
        "answer": "Usually not. EU rules say you apply at the consulate responsible for the country where you legally live, so a UAE resident normally applies through the German mission for the UAE. Our Germany visa from Dubai guide explains that route, and our Al Qusais office prepares those files."
      }
    ]
  },
  "service-australia": {
    "metaTitle": "Australia Visa Consultant in Pakistan 2027: 600 Help",
    "metaDescription": "Australia visa consultant in Pakistan: who may legally help, how a subclass 600 file is prepared, the AUD 250 fee and scam checks, for Pakistan and UAE.",
    "updated": "January 2027",
    "updatedIso": "2027-01-01",
    "intro": "An Australia visa consultant in Pakistan can help you organise a Visitor visa (subclass 600) file, but you lodge the application yourself online in [ImmiAccount](https://online.immi.gov.au/), pay the [AUD 250 base charge](https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/text/original/epub/OEBPS/document_1/document_1.html) for an applicant outside Australia (about PKR 45,000 as of December 2026), give biometrics when Home Affairs asks, and the Australian Department of Home Affairs alone decides. Travelaxis, a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8), is not a registered migration agent: we review your documents, build a checklist for your profile, organise the file and explain each official step, while the application stays in your own account. The [Australian High Commission in Pakistan](https://pakistan.embassy.gov.au/ISLM/Visas_and_Migration.html) says you are not required to use a visa agent, so you can do every step yourself, and nobody can sell you a guaranteed Australian visa.",
    "sections": [
      {
        "heading": "What does an Australia visa consultant in Pakistan actually do?",
        "content": "Last updated January 2027. Every fee and rule on this page was checked in late December 2026 and on 1 January 2027 on pages of the Australian Department of Home Affairs, the Australian High Commission in Islamabad, the Office of the Migration Agents Registration Authority (OMARA), Australia's Federal Register of Legislation and the State Bank of Pakistan. Australian visa pages change often, so open each official link again on the day you apply. For the visa itself (streams, conditions, refusal reasons and the full application steps), read our [Australia visitor visa subclass 600 from Pakistan guide](/visit-visa/australia/). This page explains the documentation service: what it covers, what it cannot legally cover, and how to do the same work on your own.\n\nMost people in Pakistan expect an 'agent' to take their passport and return with a visa. That is not how an Australian visitor visa works. There is no counter where a consultant hands in your file, no embassy interview to book and no paper form that the High Commission accepts from a middleman. You create an ImmiAccount, answer the online form, attach scanned documents, pay the charge online, and then wait for a request for biometrics or more information. The decision is made by a Home Affairs officer on what your application and documents show.\n\nSo a useful consultant does three practical things. First, it helps you choose the right stream and tells you honestly when your profile is weak. Second, it turns a generic checklist into a list for your own job, business, family and trip, and checks every paper against the others. Third, it organises scans so an officer can follow your story quickly: who you are, why you are going, who pays, and why you will come back. Everything else, including the form, the declarations and the payment, remains yours.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "The base application charge for an Australia Visitor visa (subclass 600) applicant outside Australia, in every stream except Frequent Traveller, is AUD 250 as of January 2027, set by [regulations that commenced on 1 July 2026](https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/text/original/epub/OEBPS/document_1/document_1.html).",
              "AUD 250 is roughly PKR 45,000 or AED 599 using the State Bank of Pakistan's [weighted average customer selling rates of 24 December 2026](https://www.sbp.org.pk/assets/document/weighted-average-customer-exchange-rates-24-Decemeber-2026.pdf) (PKR 180.10 per Australian dollar and PKR 75.21 per dirham); your card rate will differ.",
              "The [Australian High Commission in Pakistan](https://pakistan.embassy.gov.au/ISLM/Visas_and_Migration.html) says most Australian visas are applied for online through ImmiAccount and that applicants are not required to use a visa agent.",
              "Home Affairs says only a [registered migration agent, a legal practitioner or an exempt person](https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application) may be appointed to give immigration assistance, and [Form 956](https://www.abf.gov.au/form-listing/forms/956.pdf) says migration agents operating in Australia must be registered with OMARA.",
              "Since 1 October 2026, Home Affairs has [stopped charging surcharges on card, PayPal and UnionPay payments](https://immi.homeaffairs.gov.au/Visa-subsite/Pages/Fees-and-charges/surcharges-for-visa-payments.aspx) for visa applications, as of January 2027.",
              "The Australian High Commission's scam advice says that giving false information or documents in a visa application is a serious offence that can lead to [a ban from Australia for up to 10 years](https://pakistan.embassy.gov.au/files/islm/260811_StayVisaScamSafe-FAQs-English-Pakistan.pdf)."
            ]
          }
        ]
      },
      {
        "heading": "Who is allowed to help with an Australian visa application?",
        "content": "Australia regulates help with visa applications more tightly than most countries, and it is worth understanding before you pay anyone. Home Affairs calls this help 'immigration assistance'. On its page [who can help with your application](https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application), it defines it as using knowledge of migration procedure to prepare or help prepare a visa application or other document, to advise about a visa application, or to represent someone before a court or review authority. If you appoint someone to give you immigration assistance, Home Affairs says that person must be a registered migration agent, a legal practitioner or an exempt person.\n\nThe appointment is made on [Form 956](https://www.abf.gov.au/form-listing/forms/956.pdf), which states that it can only be used by those three groups and that migration agents operating in Australia must be registered with OMARA. An agent appointed this way can deal with Home Affairs on your behalf. Travelaxis is not a registered migration agent or a legal practitioner, so we are never appointed on Form 956, we do not speak to Home Affairs about your case, and we do not lodge in your name. Our work is documentation support that you use in your own application.\n\nOMARA's help pages make two further points that every applicant should know. You [do not have to use a registered migration agent](https://portal.mara.gov.au/enquiry/knowledgebase/article/KA-01009/en-us) to apply for a visa, and registered agents must follow a Code of Conduct that includes keeping your money in a separate account until they provide the service. If you want advice on a complex case, such as an earlier refusal with a 'no further stay' condition, a character issue or a dispute, OMARA says you [should use a registered migration agent](https://portal.mara.gov.au/enquiry/knowledgebase/article/KA-01013/en-us), and you can check any agent's registration number (MARN) on its online register. If a person says they are registered but does not appear there, OMARA says they are not able to provide immigration assistance in Australia.",
        "subsections": [
          {
            "title": "Who can help, in plain terms",
            "items": [
              "Registered migration agent: listed on the OMARA register with a MARN, bound by a Code of Conduct, and can be appointed on [Form 956](https://www.abf.gov.au/form-listing/forms/956.pdf) to deal with Home Affairs for you.",
              "Legal practitioner: an Australian lawyer, who can also be appointed on Form 956.",
              "Exempt person: the forms list close family members (spouse, child, adopted child, parent, brother or sister), your sponsor or nominator, members of parliament or their staff, certain officials, and members of diplomatic missions or international organisations; OMARA says an exempt person [must not charge you](https://www.mara.gov.au/get-help-with-a-visa/helpers-not-registered) for their help.",
              "Authorised recipient: anyone you name on [Form 956A](https://immi.homeaffairs.gov.au/form-listing/forms/956A.pdf) to receive Home Affairs letters for you; the form says Home Affairs cannot discuss your case with that person unless they are also your agent, lawyer or exempt person, or you have given separate consent.",
              "Documentation service such as Travelaxis: not appointed on any form; helps you understand the checklist and organise your own documents, while you submit and sign everything yourself."
            ]
          }
        ]
      },
      {
        "heading": "Which Australian visas does Travelaxis help with, and which does it not?",
        "content": "Our paid help covers the Visitor visa (subclass 600) only, for Pakistani passport holders living in Pakistan or in the UAE. Within that visa, Home Affairs has separate streams, each with its own page: the [Tourist stream (apply outside Australia)](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas) for holidays, cruises and visits to family and friends, the [Business Visitor stream](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/business-visitor-stream) for short business visits, and the [Sponsored Family stream](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/sponsored-family-stream) for visitors sponsored, usually by a family member in Australia. We tell you which one fits, but the choice is yours and is made in your own ImmiAccount.",
        "subsections": [
          {
            "title": "Inside our scope (Visitor visa subclass 600)",
            "items": [
              "Holidays and sightseeing, including trips combined with a visit to relatives.",
              "Parents visiting children who study, work or live in Australia, including graduations and the birth of a grandchild.",
              "Short business visits such as meetings, conferences and contract talks, with the invitation from the Australian business.",
              "Sponsored Family stream files, where the relative in Australia completes the sponsorship and we help the visitor organise their side of the documents.",
              "Repeat visitors who have held an Australian visa before and want a clean, consistent new file."
            ]
          },
          {
            "title": "Outside our scope",
            "items": [
              "Skilled, employer-sponsored and points-tested visas, including skills assessments and points claims.",
              "Student visas, partner visas, parent migration and any permanent visa.",
              "Appeals and reviews of refusals before a tribunal or court.",
              "Being appointed on Form 956, speaking to Home Affairs for you, or lodging an application in our name.",
              "Any plan to work on a visitor visa: the High Commission's scam advice says that [working on a Visitor visa is illegal](https://pakistan.embassy.gov.au/files/islm/260811_StayVisaScamSafe-FAQs-English-Pakistan.pdf)."
            ]
          }
        ]
      },
      {
        "heading": "How does the Australia visitor visa documentation service work, step by step?",
        "content": "This is how a file moves from your first message to the decision. You stay in control of every official step: the account is yours, the declarations are yours and the payment goes straight to Home Affairs.",
        "steps": [
          "First conversation: you tell us who is travelling, the purpose, the dates, who pays and where you live (Pakistan or the UAE). We tell you which subclass 600 stream fits and whether anything in your history, such as an earlier refusal from any country, needs a registered migration agent instead of us.",
          "Passport check: make sure your passport is valid well beyond your trip. The High Commission's own tourist checklist for Pakistan asks for a passport with at least six months left before expiry, and the details you enter online are tied to that passport.",
          "Document review: you share your job or business papers, bank statements, tax records, family documents and travel history. We compare them with each other and mark anything that does not fit, such as a salary in the employer letter that differs from the credits in the bank statement.",
          "Translations and copies: documents not in English, such as an Urdu Nikah Nama or a property paper, need an English translation. We list which of your papers need translating; you use a translator and attach the translation with a scan of the original.",
          "ImmiAccount: you create your own account at [ImmiAccount](https://online.immi.gov.au/) and keep the login. We never ask for your password and never create the account in our name.",
          "Form and attachments: you complete the online form, or we sit with you while you fill it in and check each answer against your documents. We then help you name and group the scans so each attachment is clear.",
          "Payment: you pay the charge inside ImmiAccount. We tell you what the Visa Pricing Estimator shows for your family before you pay, and we never collect the government charge through our own account.",
          "Biometrics: if Home Affairs sends you a biometrics letter, you go to an Australia Biometrics Collection Centre with your photo ID, passport and that letter, as the High Commission explains; in Pakistan no appointment is needed.",
          "After you apply: if Home Affairs asks for more information or a health check, you answer it in ImmiAccount within the time stated in the request. We help you understand the request and gather what it asks for.",
          "Decision: Home Affairs sends the grant or refusal letter to you (or to an authorised recipient you named). If the visa is granted, we go through its conditions and the latest date to enter Australia with you before you book."
        ]
      },
      {
        "heading": "What do you give us, and what does Travelaxis prepare?",
        "content": "A clear split of work keeps the process honest. The official form and the statements in it are yours; our part is checking, organising and explaining. The document types below come from the High Commission's [subclass 600 Tourist and Business checklist for Pakistan](https://www.vfsglobal.com/Australia/Pakistan/pdf/Checklist-600-Tourist-and-Business-stream.pdf) and its [tourist checklist](https://www.vfsglobal.com/Australia/Pakistan/pdf/Tourist-checklist-Pakistan-Latest.pdf), which we use as a base and then adjust to your profile.",
        "subsections": [
          {
            "title": "What you provide",
            "items": [
              "Scans of every page of your current passport, and the pages of old passports that carry visas or travel stamps.",
              "NADRA Family Registration Certificate, and the NADRA Marriage Registration Certificate or Nikah Nama if you are married.",
              "Bank account maintenance letter and bank statements for the last three months, stamped by the bank, plus any long-term savings or investments.",
              "Proof of work: three months of salary slips, an employer letter giving your position, income and approved leave; or, for a business, its registration, business bank statements and the certified NTN certificate from the Federal Board of Revenue (FBR).",
              "If someone else pays: their letter stating their name, date of birth, relationship to you and what they will cover, with their bank statements and income proof.",
              "Evidence of what you leave behind in Pakistan or the UAE: property papers, a business, family, a job or studies you return to.",
              "A simple travel plan with the places you will stay; the High Commission advises against buying tickets before a decision."
            ]
          },
          {
            "title": "What Travelaxis prepares",
            "items": [
              "A checklist written for your profile and stream, instead of a generic list copied from social media.",
              "A consistency check that compares your online answers with every attached document.",
              "Notes on points an officer may ask about, such as a recent large deposit, a career gap or a trip that is longer than your leave, and how to explain them truthfully.",
              "A clear order and naming for your attachments, grouped by identity, purpose, money and ties.",
              "A short cover note in your own words, if your case needs one to explain the trip, which you review and sign.",
              "A reminder list of dates: biometrics, any request for information, and the entry date shown on a grant."
            ]
          }
        ]
      },
      {
        "heading": "How much does an Australia visit visa cost from Pakistan, and what is not a government fee?",
        "content": "The Home Affairs charge for a visitor applying from outside Australia is AUD 250 per application in every subclass 600 stream except Frequent Traveller, under the [Home Affairs Legislation Amendment (2026 Measures No. 1) Regulations 2026](https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/text/original/epub/OEBPS/document_1/document_1.html), which commenced on 1 July 2026. The Frequent Traveller stream costs AUD 1,845 for most passport holders under the same instrument. The [explanatory statement](https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/es/original/epub/OEBPS/document_1/document_1.html) describes a general increase of 25 per cent to the first instalment of most visa charges from that date, which is why older blogs still quote lower figures. Home Affairs' [visa pricing page](https://immi.homeaffairs.gov.au/visas/getting-a-visa/fees-and-charges/current-visa-pricing) links to its Visa Pricing Estimator, which gives the exact total for your family before you pay.\n\nThe rupee and dirham figures below are approximate. They use the State Bank of Pakistan's [weighted average customer selling rates of 24 December 2026](https://www.sbp.org.pk/assets/document/weighted-average-customer-exchange-rates-24-Decemeber-2026.pdf): PKR 180.10 per Australian dollar and PKR 75.21 per dirham. Your bank or card will use its own rate on the day. Since 1 October 2026 Home Affairs says it has [stopped adding card surcharges](https://immi.homeaffairs.gov.au/Visa-subsite/Pages/Fees-and-charges/surcharges-for-visa-payments.aspx), so the amount shown in ImmiAccount is the amount charged in Australian dollars.",
        "subsections": [
          {
            "title": "Government charge in worked examples (approximate, December 2026 rates)",
            "items": [
              "One adult applying from Pakistan or the UAE: AUD 250, about PKR 45,000 or about AED 599.",
              "A husband and wife who each lodge a separate application: AUD 500, about PKR 90,050 or about AED 1,197.",
              "A family applying together: run the Visa Pricing Estimator with every family member, because the total depends on how the applicants are combined.",
              "A refused applicant who applies again: a new application means a new charge; the first one is not returned."
            ]
          },
          {
            "title": "Costs that are never part of the visa charge",
            "content": "Translations of Urdu documents, certified copies, travel to a biometrics centre, a health examination if Home Affairs asks for one, travel insurance and any consultant's charge are your own costs. A consultant's charge must always be shown separately from the Home Affairs charge, and you should pay the government charge only inside ImmiAccount. The High Commission's scam advice lists a helper who charges more than the Home Affairs price for the visa as a warning sign, so ask for any service charge in writing before work starts and check that it is separate."
          }
        ]
      },
      {
        "heading": "How long does an Australian visitor visa take from Pakistan?",
        "content": "Home Affairs publishes median processing times on its [processing times overview](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/overview). For November 2026 it showed 'Less than 1 Day' for the Visitor group, but that figure combines subclasses 600, 601 and 651, and the same page warns that subclass 600 times can vary significantly compared with the other two, which are usually faster. It also says some processing locations are experiencing delays and that a request for more information adds time. In practice, a Pakistani passport holder should not plan around the headline median.\n\nThe time is driven mostly by three things you can influence: how complete the file is when you submit, how quickly you give biometrics after the request, and how quickly you answer any request for more information. A missing bank letter or a passport scan with cut-off pages can turn a simple case into a longer one.",
        "subsections": [
          {
            "title": "Practical timing advice",
            "items": [
              "Start collecting documents at least two to three months before travel, especially bank letters and employer leave letters, which take time to issue.",
              "Give biometrics as soon as the letter arrives; the High Commission says no appointment is needed in Pakistan.",
              "For a graduation, a wedding or a birth, apply early and keep your dates flexible rather than relying on a fast decision.",
              "Do not book non-refundable flights or hotels before the grant; the High Commission's visa pages advise against making travel commitments before you have a visa.",
              "Check the processing times page again on the day you apply, because the figures are updated each month."
            ]
          }
        ]
      },
      {
        "heading": "What mistakes do self-prepared Australian visa files usually contain?",
        "content": "Most problems we see are not missing documents but documents that do not tell one clear story. An officer reads your online answers and your attachments together, so any gap between them draws attention.",
        "subsections": [
          {
            "title": "Common mistakes and how to fix them",
            "items": [
              "Old paper checklists followed word for word: some lists still circulating mention paper forms and bank drafts in rupees. Fix: apply online in ImmiAccount as the High Commission now explains, and use old lists only as a guide to the types of documents.",
              "Three months of statements with a large deposit just before applying: money that appears suddenly raises questions about where it came from. Fix: show steady salary or business credits and keep proof of any genuine large receipt, such as a sale deed.",
              "An employer letter without approved leave dates: the officer cannot see when you will return. Fix: ask for a letter that states your position, income, leave dates and that your job continues.",
              "Business owners who attach only personal statements: Fix: add business registration, business bank statements and the certified NTN certificate.",
              "Untranslated Urdu documents: Fix: attach an English translation with a scan of the original.",
              "Hiding an earlier refusal from any country: the form asks about visa history, and false answers are a serious offence. Fix: disclose it and show what has changed since.",
              "Unclear scans: phone photos with cut-off edges or several pages in one blurred image. Fix: scan each page flat and name files so an officer knows what they are.",
              "A trip far longer than the purpose needs: a long stay that does not fit your leave or business duties makes the visit look like a move. Fix: plan dates that match your leave and the event you are attending."
            ]
          }
        ]
      },
      {
        "heading": "What should your file show for your situation?",
        "content": "The officer wants to understand the purpose of your trip, that you can pay for it, and that you have reasons to return. Here is how that looks for the profiles we see most. For the full document list, see our [Australia visit visa documents from Pakistan post](/blog/australia-visit-visa-documents-required-from-pakistan/).",
        "subsections": [
          {
            "title": "Salaried employee",
            "content": "Show a stable job you will return to: an employer letter with position, salary, joining date and approved leave, three months of salary slips, and the account the salary is paid into. The strongest point is usually how long you have worked there and that the leave has a fixed end date."
          },
          {
            "title": "Business owner or self-employed",
            "content": "Show that the business is real and active: registration with the Securities and Exchange Commission of Pakistan (SECP) or a chamber, the certified NTN certificate, business bank statements with regular activity and tax returns. Be ready to explain who runs the business while you are away."
          },
          {
            "title": "Housewife or homemaker",
            "content": "A homemaker usually travels with, or is supported by, her husband. Attach the NADRA marriage certificate, the husband's job or business documents and bank statement, and his letter if he pays but does not travel. Children staying in Pakistan are a genuine tie worth mentioning."
          },
          {
            "title": "Student in Pakistan",
            "content": "The High Commission's checklist asks students for evidence of enrolment. Add the parent's financial documents and a letter showing the trip falls within the holidays, because a short trip inside a break is easier to explain than one that cuts into term time."
          },
          {
            "title": "Parents visiting children in Australia",
            "content": "Show pension or other income, property and family in Pakistan, and the child's status in Australia and address. The High Commission's tourist checklist asks applicants over 75 for medical insurance covering the stay, and asks some parents visiting a child who is an Australian permanent resident or citizen for health insurance, so check that point for your case."
          },
          {
            "title": "Family with children under 18",
            "content": "Attach each child's birth certificate. If a child travels without one or both parents, the High Commission's checklists ask for consent from the parent who is not travelling (a statutory declaration or Form 1229) and copies of the parents' identity documents."
          }
        ]
      },
      {
        "heading": "Can you apply for an Australian visa directly without a consultant?",
        "content": "Yes. The [Australian High Commission in Pakistan](https://pakistan.embassy.gov.au/ISLM/Visas_and_Migration.html) says you are not required to use a visa agent, and every step happens online in ImmiAccount. Many applicants with a simple profile, such as a salaried employee with earlier travel to the UK, Europe or the Gulf, apply alone. OMARA also notes that close family members can help you free of charge as exempt persons. A documentation service is most useful when your case needs careful organisation: a first-time traveller, a business paid partly in cash, a family of several applicants whose details must match, or parents with complex finances.\n\nWhoever helps you, the application is your legal statement. Read every answer before you submit, and keep your ImmiAccount login to yourself. If a helper will not show you your application inside ImmiAccount, the High Commission lists that as a warning sign.\n\nScam warning: the High Commission's [Stay Visa Scam Safe advice](https://pakistan.embassy.gov.au/files/islm/260811_StayVisaScamSafe-FAQs-English-Pakistan.pdf) says there are no shortcuts outside the official visa pathways. Its warning signs include guaranteed visas, large upfront payments, pressure to act quickly, requests to hold your passport, advice to lie, offers of work on a visitor visa, promises that you can switch visas after arrival, and unsolicited contact through WhatsApp or social media. If someone tries to scam you, it advises reporting it to the local police.",
        "subsections": [
          {
            "title": "How to choose Australian visa help safely",
            "items": [
              "The helper says clearly whether they are a registered migration agent, and if they claim to be, you find their MARN on the OMARA register.",
              "The helper explains that Home Affairs alone decides, and does not promise approval or quote a 'success rate' as a guarantee.",
              "Any service charge is written down and kept separate from the AUD 250 Home Affairs charge.",
              "You keep your passport, your ImmiAccount login and a copy of every document submitted.",
              "The helper never asks you to change a job title, borrow money for a statement or hide a refusal.",
              "The helper has a real address you can visit; Travelaxis works from Dubai (Al Qusais) and Lahore (DHA Phase 8)."
            ]
          }
        ]
      },
      {
        "heading": "If you live in the UAE",
        "content": "Pakistani passport holders who live in the UAE apply for the same subclass 600 visa online and pay the same AUD 250 charge. According to the [Australian Embassy in the UAE](https://uae.embassy.gov.au/abud/Visas_and_Migration.html), the embassy in Abu Dhabi has no visa department, and visa matters for the UAE are handled by the Australian Consulate-General in Dubai, with VFS Global as its service partner for pre-lodgement enquiries and biometrics collection. The embassy lists Australian visa application centres in Dubai and Abu Dhabi. The Consulate-General's [travel page](https://uae.embassy.gov.au/abud/visiting_australia.html) also advises against booking flights or making travel commitments before you receive the outcome.\n\nFor a UAE resident, the file should show the UAE side of your life: an employer letter and salary certificate, UAE bank statements, a valid Emirates ID and a residence visa that stays valid beyond the trip, plus any family, property or business ties in Pakistan. Our Dubai office in Al Qusais prepares these files the same way as our Lahore office. For other destinations, see our [visit visa hub](/visit-visa/), and compare the UK process on our [UK visa from Pakistan service page](/services/uk-visa-from-pakistan/)."
      },
      {
        "heading": "Final checklist before you submit your Australian visitor visa",
        "content": "Use this list the evening before you press submit in ImmiAccount.",
        "subsections": [
          {
            "title": "Check these before you submit",
            "items": [
              "Passport with at least six months of validity left, scanned page by page, and old passports with visas.",
              "Online answers re-read so dates, employer, income and travel history match your documents.",
              "Bank letter and three months of stamped statements, with an explanation for any large deposit.",
              "English translations attached for every Urdu document.",
              "Consent and birth documents for any child travelling without both parents.",
              "The Visa Pricing Estimator total checked, and the payment made only inside ImmiAccount."
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Do I need an Australia visa consultant in Pakistan to apply?",
        "answer": "No. The Australian High Commission in Pakistan says you are not required to use a visa agent. You can create your own ImmiAccount, complete the visitor visa form, attach documents and pay the AUD 250 charge yourself. A consultant is optional and helps mainly with organising documents so your file tells one clear story."
      },
      {
        "question": "Is Travelaxis a registered migration agent?",
        "answer": "No. Travelaxis is a visit visa documentation service with offices in Dubai and Lahore. We are not a registered migration agent or a lawyer, so we are never appointed on Form 956 and do not deal with Home Affairs for you. You lodge in your own ImmiAccount, and we help you prepare and check the documents."
      },
      {
        "question": "How much is the Australia visit visa fee from Pakistan in rupees?",
        "answer": "The Home Affairs base charge for a visitor applying from outside Australia is AUD 250 as of January 2027, about PKR 45,000 at the State Bank of Pakistan selling rate of 24 December 2026. Use the Visa Pricing Estimator for your family's exact total, and expect your bank's rate to differ slightly."
      },
      {
        "question": "How can I check if an Australian migration agent is genuine?",
        "answer": "Search the agent's name or Migration Agent Registration Number (MARN) on the OMARA register linked from Home Affairs. OMARA says a person who does not appear there is not registered and cannot provide immigration assistance in Australia. Be careful with anyone who claims registration but gives no MARN."
      },
      {
        "question": "Can a family member help with my Australian visa application?",
        "answer": "Yes. Close family members, such as a spouse, child, parent, brother or sister, are exempt persons under Home Affairs rules and may help with your application. OMARA says an exempt person must not charge you for their help. Your sponsor in the Sponsored Family stream is also an exempt person."
      },
      {
        "question": "Does Travelaxis guarantee an Australian visa?",
        "answer": "No. Nobody can guarantee an Australian visa. The Department of Home Affairs decides every application on what it shows. Travelaxis prepares and checks visit visa documentation, but the decision is never ours. The High Commission warns that anyone promising a guaranteed visa is showing a common sign of a scam."
      },
      {
        "question": "Can I work in Australia on a visitor visa?",
        "answer": "No. The Australian High Commission's scam advice says working on a Visitor visa is illegal, and it warns against anyone who promises that you can switch visas after you arrive. The subclass 600 visa is for tourism, family visits and short business visits, not for jobs in Australia."
      },
      {
        "question": "Do Pakistanis living in Dubai apply differently for an Australian visa?",
        "answer": "The visa and the AUD 250 charge are the same, and you apply online. In the UAE, visa matters are handled by the Australian Consulate-General in Dubai, with VFS Global collecting biometrics. Your file should show your UAE job, Emirates ID and a residence visa valid beyond the trip."
      }
    ]
  },
  "service-usa": {
    "metaTitle": "US Visa Consultant in Pakistan 2027: B1/B2 Help",
    "metaDescription": "US visa consultant in Pakistan: how a B1/B2 file is prepared, DS-160 checks, the USD 185 fee, interview prep and refusal fixes, for Pakistan and UAE.",
    "updated": "December 2026",
    "updatedIso": "2026-12-31",
    "intro": "A US visa consultant in Pakistan can help you prepare a B1/B2 visitor visa file, but cannot apply in your place or influence the result: you fill in and sign the [DS-160 form](https://ceac.state.gov/genniv/) yourself, pay the [USD 185 application fee](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html) (about PKR 51,100 as of December 2026), book an interview through [ustraveldocs.com/pk](https://ustraveldocs.com/pk/en/), and a consular officer at the US Embassy in Islamabad or the Consulate General in Karachi decides. Travelaxis, a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8), checks your DS-160 against your documents, organises your file and prepares you for the interview questions. You can do every step yourself on the official sites, and nobody can sell you a guaranteed US visa.",
    "sections": [
      {
        "heading": "What does a US visa consultant in Pakistan actually do?",
        "content": "Last updated December 2026. Every fee, rule and step on this page was checked on US State Department and US Embassy pages in December 2026. US rules have changed often since 2025, so confirm them on the official pages on the day you pay or book. For the full requirements of the visa itself, read our [US B1/B2 visa from Pakistan guide](/visit-visa/usa/); this page explains the documentation service and how to use it, or how to do the same work on your own.\n\nThe honest answer is that a consultant's job for a US visitor visa is narrower than for most other countries. There is no attestation chain, no document submission at a visa centre and no paper file that the officer must accept. According to the [US Embassy in Pakistan](https://pk.usembassy.gov/nonimmigrant-visas/), there is no specific list of supporting documents for visitor visas, and the officer may or may not look at the papers you bring. The decision rests mostly on your DS-160 answers and on what you say in a short interview. That is why our work focuses on three things: making sure the DS-160 is accurate and matches your real documents, putting together a small file that proves what you say, and helping you explain your trip clearly in your own words.\n\nOur service covers the B1/B2 visitor visa only: tourism, visiting family, short business trips and similar visits. We are not a US immigration attorney or accredited representative. We do not file petitions with US Citizenship and Immigration Services (USCIS), we do not represent anyone before US authorities, and we cannot speak to the embassy for you.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "The US B1/B2 visitor visa application fee is [USD 185 per person](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html) as of December 2026, and the State Department describes it as non-refundable.",
              "Pakistani citizens pay [no visa issuance fee for B-1, B-2 or B1/B2 visas](https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country/Pakistan.html), and these visas can be issued for up to 60 months with multiple entries, as of December 2026.",
              "In Pakistan, the DS-160, fee payment and interview booking all start from [ustraveldocs.com/pk](https://ustraveldocs.com/pk/en/), the site named by the [US Embassy in Pakistan](https://pk.usembassy.gov/nonimmigrant-visas/), and a fee receipt is valid for 365 days from the date it is issued.",
              "Since 1 October 2025, almost every visitor visa applicant, [including children under 14 and adults over 79](https://travel.state.gov/en/newsroom/visas/2025/interview-waiver-update-sept-18-2025.html), generally needs an in-person interview with a consular officer.",
              "The State Department says a [letter of invitation or affidavit of support is not needed](https://travel.state.gov/content/visas/en/visit/visitor.html) for a US visitor visa and is not one of the factors used to decide it.",
              "The [DS-160 must be signed by the applicant](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/forms/ds-160-online-nonimmigrant-visa-application/ds-160-faqs.html); anyone who helps fill it in must be named on the form's 'Sign and Submit' page, and false answers can lead to a permanent refusal."
            ]
          }
        ]
      },
      {
        "heading": "Which US visas do we help with, and which do we not?",
        "content": "We prepare documentation for the B1/B2 visitor visa for Pakistani passport holders living in Pakistan or in the UAE. Other US routes need a petition filed in the United States or a lottery entry, and those stages are outside what a documentation service can do.",
        "subsections": [
          {
            "title": "Inside our scope (B1/B2 visitor visa)",
            "items": [
              "Tourism and holidays, including trips combined with a visit to relatives, which the State Department lists among [B-2 purposes](https://travel.state.gov/content/visas/en/visit/visitor.html).",
              "Visiting children, parents or siblings who study, work or live in the US, including graduations and weddings.",
              "Short business visits such as meeting business associates, negotiating a contract or attending a conference, which fall under B-1.",
              "Medical treatment in the US, supported by the hospital's letter and proof of how the treatment will be paid for.",
              "Renewals of an earlier B1/B2 visa, including checking whether you may qualify for the interview waiver renewal route."
            ]
          },
          {
            "title": "Outside our scope",
            "items": [
              "H-1B and other employment petitions, which a US employer files with USCIS.",
              "Family-based immigrant visas, which start with a US citizen or permanent resident filing Form I-130.",
              "Diversity Visa (DV) lottery entries, whose eligibility and rules are set by the State Department.",
              "Any work or study in the US on a visitor visa: the State Department says study and employment are [not permitted on a visitor visa](https://travel.state.gov/content/visas/en/visit/visitor.html).",
              "Representing you before US authorities, or contacting the embassy about your case on your behalf."
            ]
          }
        ]
      },
      {
        "heading": "How does the B1/B2 documentation service work, step by step?",
        "content": "This is how a file moves from your first message to the interview day. You stay in control of every official step: the forms are yours, the payment is made on the official site, and you attend the interview yourself.",
        "steps": [
          "First conversation: you tell us who is travelling, why, for how long, who pays and where you live (Pakistan or the UAE). We tell you whether a B1/B2 visa is the right category and whether anything in your history, such as an earlier refusal or an overstay anywhere, needs to be addressed first.",
          "Passport check: your passport must be valid for at least [six months beyond your intended stay](https://travel.state.gov/content/visas/en/visit/visitor.html) unless an exemption applies. If it expires soon, renew it before you start, because the DS-160 and the fee receipt are tied to the passport details you enter.",
          "Document review: you share your job or business papers, bank statements, tax records, family documents and travel history. We compare them with each other and point out anything that does not fit, such as a salary on the employer letter that differs from the credits in the bank statement.",
          "DS-160: you fill in the [online DS-160](https://ceac.state.gov/genniv/) in English, or we review a draft with you line by line. You keep the application ID so you can return to the form; the [DS-160 FAQs](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/forms/ds-160-online-nonimmigrant-visa-application/ds-160-faqs.html) say a partly completed form can be retrieved for 30 days. You click 'Sign Application' yourself, and anyone who assisted is named on the 'Sign and Submit' page.",
          "Fee and booking: you create your own account on [ustraveldocs.com/pk](https://ustraveldocs.com/pk/en/), pay USD 185 per applicant through the payment options shown there, and book the interview at the post you choose. We never take your login details or pay the government fee through our own account.",
          "Final file: we put your documents in a simple order (identity, purpose, money, ties to Pakistan or the UAE) so you can hand over any paper the officer asks for within seconds.",
          "Interview preparation: we go through the questions a visitor is usually asked, such as why you are going, who you will see, who pays, what you do in Pakistan and when you will come back, and help you answer briefly, truthfully and in your own words. We do not give scripts.",
          "Interview day: arrive about [15 minutes before your appointment](https://pk.usembassy.gov/nonimmigrant-visas/) with your passport, DS-160 confirmation page with the barcode, appointment letter and supporting documents. The officer usually tells you the outcome at the window.",
          "After the decision: if the visa is approved, your passport is returned through the document delivery service of the embassy's contractor. If you are refused under section 214(b) or asked for more information under section 221(g), we explain what the [official denials page](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/visa-denials.html) says about your next step."
        ]
      },
      {
        "heading": "What do you give us, and what do we prepare?",
        "content": "A clear split of work keeps the process honest. The official forms and statements are yours; our part is checking, organising and explaining.",
        "subsections": [
          {
            "title": "What you provide",
            "items": [
              "Your current passport and any old passports with earlier visas and travel stamps.",
              "Proof of your work or business: employer letter, salary slips, business registration, NTN certificate or tax returns filed with the Federal Board of Revenue (FBR).",
              "Personal bank statements, and business statements if you run a business, covering a period that shows normal activity.",
              "Family documents where relevant: NADRA marriage certificate, children's birth certificates (B-form or CRC) and the US relative's status document if you are visiting family.",
              "Details of the trip: dates, the address where you will stay and the reason for the visit."
            ]
          },
          {
            "title": "What Travelaxis prepares",
            "items": [
              "A checklist written for your profile rather than a generic list copied from the internet.",
              "A consistency review comparing your DS-160 answers with every supporting document.",
              "Notes on the gaps an officer may ask about, such as a recent large deposit or a career change, and how to explain them truthfully.",
              "A short interview practice session based on your own trip and documents.",
              "A timing plan for your booking, with a reminder of the embassy's advice not to buy non-refundable tickets before the visa is issued."
            ]
          }
        ]
      },
      {
        "heading": "How much does a US visit visa cost from Pakistan, and what is not a government fee?",
        "content": "The only US government charge for a Pakistani B1/B2 applicant is the USD 185 application fee listed on the [State Department fees page](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html); the [reciprocity table for Pakistan](https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country/Pakistan.html) shows no issuance fee for B visas. The fee is charged per applicant, children included, and is not refunded if the visa is refused. When we checked the official fees page in December 2026 it listed no separate 'visa integrity fee' for visitor visas, although such a fee has been widely reported in the news; check the fees page again before you pay.\n\nThe rupee figures below are approximate. They use the State Bank of Pakistan's [weighted average customer selling rate of PKR 276.25 per US dollar on 24 December 2026](https://www.sbp.org.pk/assets/document/weighted-average-customer-exchange-rates-24-Decemeber-2026.pdf); dirham figures are worked out from the same table (PKR 75.21 per dirham). The amount you actually pay depends on the payment channel and the rate on the day.",
        "subsections": [
          {
            "title": "Official fee in worked examples (approximate, December 2026)",
            "items": [
              "One adult: USD 185, about PKR 51,100 or about AED 680.",
              "A married couple: USD 370, about PKR 102,200 or about AED 1,360.",
              "Parents and two children: USD 740, about PKR 204,400 or about AED 2,720.",
              "One applicant refused and reapplying: a second USD 185, because every new application needs a new fee."
            ]
          },
          {
            "title": "Costs that are never part of the visa fee",
            "content": "Travel to Islamabad or Karachi for the interview, a hotel night if you live far away, photos, translations of Urdu documents, travel insurance and any consultant's charge are your own costs. A consultant's charge must always be shown separately from the USD 185 government fee, and you should pay the government fee only on the official site. Ask for any service charge in writing before work starts."
          }
        ]
      },
      {
        "heading": "How long does a US visa take from Pakistan?",
        "content": "The longest part is usually the wait for an interview date, not the decision. The State Department's [global visa wait times tool](https://travel.state.gov/global-visa-wait-times) is updated monthly and was last updated on 18 December 2026 when we checked it; look up Islamabad and Karachi there before you plan dates, because the figures move from month to month. The [US Embassy in Pakistan](https://pk.usembassy.gov/nonimmigrant-visas/) recommends applying at least three months before travel.\n\nAt the interview, the officer usually gives a decision on the spot. Some cases need administrative processing, which the officer tells you about at the end of the interview. The State Department says its duration [varies with each case](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/administrative-processing-information.html) and is not included in the published wait times; the embassy in Pakistan says most such cases are resolved within 60 days and asks applicants to wait at least 90 days from the interview, or from sending extra documents, before asking about status.",
        "subsections": [
          {
            "title": "Practical timing advice",
            "items": [
              "For a graduation, wedding or summer visit, book the earliest slot as soon as your dates are fixed, then keep checking ustraveldocs.com/pk for earlier slots that open when others cancel.",
              "Pay the fee only when you are ready to book: the receipt is valid for 365 days and you must schedule within that time.",
              "If you face a real emergency, such as a relative's serious illness, the embassy allows [expedited appointment requests](https://pk.usembassy.gov/nonimmigrant-visas/) under strict rules, after you have booked the first available date.",
              "Do not book non-refundable flights or hotels until the visa is in your passport, as the embassy itself advises."
            ]
          }
        ]
      },
      {
        "heading": "What mistakes do self-prepared US visa files usually contain?",
        "content": "Most problems we see are not missing documents but answers that do not match. Because the officer has your DS-160 on screen, any difference between the form, your papers and what you say at the window draws questions.",
        "subsections": [
          {
            "title": "Common mistakes and how to fix them",
            "items": [
              "DS-160 filled in by an agent who guessed details: dates of earlier trips, employer address or salary differ from your documents. Fix: check every answer against the real paper before signing.",
              "Previous refusals left out: hiding a refusal from any country is a serious problem. The DS-160 FAQs warn that false or misleading answers may lead to a permanent refusal. Fix: disclose it and be ready to say what changed.",
              "A large deposit just before the interview: money that suddenly appears raises questions about its source. Fix: rely on steady salary or business credits and keep proof of any genuine large receipt, such as a property sale deed.",
              "An open-ended or very long trip: a stay that does not fit your leave or business duties makes the visit look like a move. Fix: plan dates that match your approved leave.",
              "Memorised answers: officers hear the same agent scripts every day. Fix: know your own plan and answer in one or two plain sentences.",
              "Wrong photo: a photo that fails the upload means bringing a printed photo that meets the rules. Fix: take a recent photo that meets the State Department's photo rules before you start the form.",
              "Applying from the wrong country: since July 2026 the State Department expects applicants to book in their country of nationality or residence. Fix: apply in Pakistan, or in the UAE if you live there and can prove it."
            ]
          }
        ]
      },
      {
        "heading": "What should your file show for your situation?",
        "content": "The [State Department](https://travel.state.gov/content/visas/en/visit/visitor.html) says you may be asked for evidence of three things: the purpose of your trip, your intent to leave the US afterwards, and your ability to pay all costs of the trip. Here is how that looks for the profiles we see most. For the full document list, use our [US visa from Pakistan blog post](/blog/usa-visa-from-pakistan/).",
        "subsections": [
          {
            "title": "Salaried employee",
            "content": "Show a stable job you will return to: an employer letter with your position, salary, joining date and approved leave, recent salary slips and the bank account the salary is paid into. The strongest point is usually how long you have been in the job and that the leave has a fixed end date."
          },
          {
            "title": "Business owner or self-employed",
            "content": "Show that the business is real and running: registration with the Securities and Exchange Commission of Pakistan (SECP) or a chamber, NTN certificate, business bank statements with regular activity, and tax returns. Be ready to explain in a sentence what the business does, how many people work there and who runs it while you are away."
          },
          {
            "title": "Housewife or homemaker",
            "content": "A homemaker usually travels with or is supported by her husband. Bring the NADRA marriage certificate, the husband's job or business documents and bank statement, and his letter if he pays but is not travelling. Children staying in Pakistan and family responsibilities are ties worth mentioning honestly."
          },
          {
            "title": "Student in Pakistan",
            "content": "Show current enrolment and when the next term starts: an enrolment letter, a holiday or leave confirmation from the college or university, and the parent's financial documents. A short trip inside the academic break is easier to explain than one that cuts into term time."
          },
          {
            "title": "Retired parents visiting children",
            "content": "Parents visiting a son or daughter in the US should show their pension or other income, property or family in Pakistan, and the child's US status document and address. The State Department does not require an invitation letter, but a short note from the child explaining the visit and the dates can help you answer questions consistently."
          },
          {
            "title": "Family with children",
            "content": "Each family member needs a separate DS-160 and a separate USD 185 fee, and since October 2025 children generally attend the [interview](https://travel.state.gov/en/newsroom/visas/2025/interview-waiver-update-sept-18-2025.html) too. Bring birth certificates, and a consent letter from a parent who is not travelling."
          }
        ]
      },
      {
        "heading": "Can you apply for a US visa directly without a consultant?",
        "content": "Yes. Every step is public and free to use: the [DS-160](https://ceac.state.gov/genniv/), the fee payment and booking on [ustraveldocs.com/pk](https://ustraveldocs.com/pk/en/), and the embassy's own guidance. Many applicants with a simple profile, such as a salaried employee with earlier US or UK travel, apply without any help. A documentation service is most useful when your case has something that needs careful explanation: a first-time traveller, a recent job change, a business paid partly in cash, an earlier refusal, or a family of several applicants whose forms must match each other.\n\nWhoever helps you, remember that the form is your legal statement. The DS-160 FAQs say a third party may help an applicant who cannot complete the form, but the helper must be named and the applicant must sign. Read every answer before you click 'Sign Application'.\n\nScam warning: nobody can sell a confirmed interview date, an inside contact at the embassy or a guaranteed visa. Pay the government fee only through the official payment options on ustraveldocs.com/pk, and never hand over your account password.",
        "subsections": [
          {
            "title": "How to choose US visa help safely",
            "items": [
              "The consultant explains that the consular officer alone decides, and does not promise approval or quote a 'success rate' as a guarantee.",
              "Any service charge is written down and kept separate from the USD 185 government fee.",
              "You fill in, or at least read and sign, your own DS-160, and you are named as the applicant on your own ustraveldocs.com/pk account.",
              "The consultant does not ask you to hide a refusal, change your job title or borrow money for a bank statement.",
              "The consultant has a real address you can visit; Travelaxis works from Dubai (Al Qusais) and Lahore (DHA Phase 8)."
            ]
          }
        ]
      },
      {
        "heading": "What happens if your US visa is refused?",
        "content": "Most visitor refusals are under section 214(b). The [State Department](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/visa-denials.html) says this means you did not show the officer that you qualify for the category, it applies only to that application, and there is no appeal. To try again you complete a new DS-160, pay a new fee and attend a new interview, and you should be able to show significant changes in your circumstances since the last application.\n\nA refusal under section 221(g) is different: it means the officer needs more information or administrative processing. If documents were requested, the State Department says you have one year from the refusal to provide them; after that you must reapply and pay again. When we help after a refusal, we start by asking exactly what the officer asked and what you answered, then look for a real change, such as a longer employment record, stronger business accounts or a clearer trip plan, before a new fee is spent. Reapplying the next week with the same file rarely changes the result.",
        "subsections": [
          {
            "title": "Before you reapply after 214(b)",
            "items": [
              "Write down the questions you were asked and your answers while you still remember them.",
              "Identify what has genuinely changed since the refusal; if nothing has, waiting may be better than paying again.",
              "Answer the DS-160 question on earlier refusals truthfully.",
              "Prepare to explain in one sentence what is different this time."
            ]
          }
        ]
      },
      {
        "heading": "If you live in the UAE",
        "content": "Pakistani passport holders who live in the UAE can apply at the US Embassy in Abu Dhabi or the US Consulate General in Dubai, because the State Department's [July 2026 guidance](https://travel.state.gov/en/newsroom/visas/2026/adjudicating-nonimmigrant-visa--niv--applicants-in-their-country.html) asks applicants to book in their country of nationality or residence, as long as they can prove that residence. Bring your Emirates ID and valid UAE residence visa. If you book outside your country of nationality or residence, the guidance warns that it may be harder to qualify, waits may be much longer, and fees paid will not be refunded or transferred.\n\nWaits in the UAE are long: the [wait times tool](https://travel.state.gov/global-visa-wait-times) showed the next B1/B2 appointment about 10 months away in Abu Dhabi and 10.5 months away in Dubai when it was updated on 18 December 2026. For a UAE resident, the file should show the UAE job or business (employer letter, salary certificate, UAE bank statements) and residence that stays valid beyond the trip. Our Dubai office in Al Qusais prepares these files the same way as our Lahore office. For other destinations from the UAE or Pakistan, see our [visit visa hub](/visit-visa/), and compare the UK process on our [UK visa from Pakistan service page](/services/uk-visa-from-pakistan/)."
      },
      {
        "heading": "Final checklist before your US visa interview",
        "content": "Use this short list the evening before your appointment.",
        "subsections": [
          {
            "title": "Check these before you leave home",
            "items": [
              "Passport valid for at least six months beyond the trip, plus old passports.",
              "DS-160 confirmation page with barcode, appointment letter and fee receipt printed.",
              "Your DS-160 answers re-read so dates, employer and salary match your papers.",
              "Two or three documents that prove your ties at the top of the file.",
              "A one-sentence answer for why you are going and when you will return.",
              "Every family member's documents, as children generally attend too."
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Do I need a US visa consultant in Pakistan to apply for a B1/B2 visa?",
        "answer": "No. You can complete the DS-160, pay the USD 185 fee and book the interview yourself on the official sites. A consultant is optional and helps mainly with checking that your form and documents match and preparing you for the interview. The consular officer alone decides, whether or not you use help."
      },
      {
        "question": "Can a consultant fill in my DS-160 for me?",
        "answer": "Someone may help, but the form remains yours. The State Department's DS-160 FAQs say a third party who assists must be named on the 'Sign and Submit' page and the applicant must sign by clicking 'Sign Application'. Read every answer first, because false or misleading answers can lead to a permanent refusal."
      },
      {
        "question": "How much is the US visit visa fee from Pakistan in rupees?",
        "answer": "The fee is USD 185 per applicant as of December 2026, about PKR 51,100 at the State Bank of Pakistan rate of 24 December 2026. Pakistanis pay no extra issuance fee for B visas. The fee is non-refundable and each family member, including children, pays it separately."
      },
      {
        "question": "Does Travelaxis guarantee a US visa?",
        "answer": "No. Nobody can guarantee a US visa. Travelaxis prepares visit visa documentation, checks your DS-160 against your documents and helps you prepare for the interview, but the consular officer at the embassy or consulate makes the decision. Be wary of anyone who promises approval or a confirmed interview date for money."
      },
      {
        "question": "Is an invitation letter needed for a US visit visa from Pakistan?",
        "answer": "No. The State Department says a letter of invitation or affidavit of support is not needed for a visitor visa and is not a factor in the decision. You qualify on your own purpose, finances and ties. A short note from a US relative can still help you explain dates and where you will stay."
      },
      {
        "question": "Where is the US visa interview held for Pakistani applicants?",
        "answer": "In Pakistan, nonimmigrant visa interviews are held at the US Embassy in Islamabad and the US Consulate General in Karachi. You choose the location when booking on ustraveldocs.com/pk. Pakistanis living in the UAE can apply in Abu Dhabi or Dubai if they can prove UAE residence with an Emirates ID and residence visa."
      },
      {
        "question": "What can I do after a 214(b) refusal?",
        "answer": "You can reapply, as a 214(b) refusal applies only to that application, but there is no appeal. You need a new DS-160, a new USD 185 fee and a new interview. The State Department says you should be able to show significant changes in your circumstances since the last application, so fix the real gap first."
      },
      {
        "question": "Does Travelaxis help with H-1B, green card or student visas?",
        "answer": "No. Our paid service covers B1/B2 visitor visa documentation only. H-1B petitions are filed by a US employer, family immigrant visas start with Form I-130 from a US relative, and the Diversity Visa has its own State Department rules. For those routes, use the official US government pages or a US immigration attorney."
      }
    ]
  },
  "service-uk": {
    "metaTitle": "UK Visa from Pakistan 2027: Visit Visa File Help",
    "metaDescription": "UK visa from Pakistan: prepare a Standard Visitor file, rupee fees, documents by applicant, steps and refusal fixes for applicants in Pakistan and the UAE.",
    "updated": "December 2026",
    "updatedIso": "2026-12-30",
    "intro": "To get a UK visa from Pakistan for a holiday, family visit or short business trip, you apply online on GOV.UK for a Standard Visitor visa, pay [£135 for up to 6 months](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa) (PKR 48,844 on the [Home Office fee list for Pakistan](https://visa-fees.homeoffice.gov.uk/y/pakistan/pkr/visit/all) as of December 2026), give your fingerprints and photo at a UK visa application centre, and send documents that show you will leave on time and can pay for the trip. A decision usually comes [within 3 weeks](https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk). You can do every step yourself on GOV.UK; Travelaxis, a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8), helps you organise and check the file, but the decision belongs to UK Visas and Immigration (UKVI) and nobody can promise a visa.",
    "sections": [
      {
        "heading": "What does UK visa documentation help from Pakistan cover?",
        "content": "Last updated December 2026. Every rule and fee on this page was checked on GOV.UK and Home Office pages in December 2026; confirm them again on GOV.UK on the day you pay. This guide explains how we prepare a UK visit visa file with you, and how you can do the same work yourself. For the full list of visit visa requirements, read our [UK visit visa requirements guide](/visit-visa/uk/).\n\nOur service covers the Standard Visitor visa only: tourism, visiting family or friends, and short business visits. It means a document checklist reviewed with you before you submit anything, help preparing your financial evidence, travel plan and supporting letters, and appointment scheduling support at your local visa application centre. We do not give regulated UK immigration advice, we are not the Home Office, and every application goes through UKVI's official channels. Study, spouse and work routes are outside our service; this page gives free information on them only where it helps a visitor.\n\nThe reason a file check matters is simple. A visit visa is decided almost entirely on paper. The officer cannot call your employer or visit your shop, so each document has to answer a question by itself: who you are, why you are going, who pays, and why you will come back. Most weak files are not missing documents; they contain documents that do not fit together.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "A UK Standard Visitor visa for a stay of up to 6 months costs £135, which the Home Office fee list for Pakistan shows as [PKR 48,844 as of December 2026](https://visa-fees.homeoffice.gov.uk/y/pakistan/pkr/visit/all).",
              "Long-term UK visit visas cost [£506 for 2 years, £903 for 5 years and £1,128 for 10 years](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa) as of December 2026, and each visit is still limited to 6 months.",
              "The earliest you can apply for a UK visit visa is [3 months before you travel](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa), online on GOV.UK, followed by a biometrics appointment at a visa application centre.",
              "UKVI's published processing time for a Standard Visitor visa applied for outside the UK is [3 weeks](https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk), counted in UK working days from your appointment, as of December 2026.",
              "There is [no set level of funds](https://assets.publishing.service.gov.uk/media/6b12a6e7ca4cdd1152c697b2/Visit.pdf) for a UK visit visa: the officer checks that your money covers all reasonable costs of the trip and that its source is clear.",
              "Any document not in English or Welsh needs a [full translation](https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk) that includes the translator's confirmation of accuracy, the date, the translator's full name and signature, and contact details."
            ]
          }
        ]
      },
      {
        "heading": "How much does a UK visit visa cost from Pakistan in rupees?",
        "content": "The visa fee is set in pounds and the Home Office publishes its own rupee amounts for Pakistan. Every person, including a baby, makes a separate application and pays a separate fee, so a family should add up each member. The Home Office uses its own exchange rate, which is why its rupee figure differs a little from the bank rate: £135 at the State Bank of Pakistan's [weighted average selling rate of PKR 352.82 per pound on 24 December 2026](https://www.sbp.org.pk/assets/document/weighted-average-customer-exchange-rates-24-Decemeber-2026.pdf) is about PKR 47,631. Pay the amount the GOV.UK payment page shows on the day; it may change when the Home Office updates its rate.",
        "subsections": [
          {
            "title": "Official UK visit visa fees for Pakistan (Home Office list, December 2026)",
            "items": [
              "Standard Visitor visa, up to 6 months: £135, shown as [PKR 48,844](https://visa-fees.homeoffice.gov.uk/y/pakistan/pkr/visit/all).",
              "Long-term visit visa valid for 2 years: £506, shown as PKR 183,073.",
              "Long-term visit visa valid for 5 years: £903, shown as PKR 326,710.",
              "Long-term visit visa valid for 10 years: £1,128, shown as PKR 408,116.",
              "Priority service (decision usually within 5 working days): £500 extra per person, shown as [PKR 180,902](https://visa-fees.homeoffice.gov.uk/y/pakistan/pkr/other/all).",
              "Super priority service (decision usually by the end of the next working day): £1,000 extra per person, shown as PKR 361,805."
            ]
          },
          {
            "title": "Worked examples in rupees",
            "content": "A single traveller from Lahore on a 6-month visa pays PKR 48,844 in visa fees. A couple from Karachi visiting their son pays PKR 97,688. A family of four (two parents and two children) pays PKR 195,376, because each child pays the full fee. If that couple also pays for priority, the total becomes PKR 459,492 (two visa fees plus two priority fees), since GOV.UK says every family member must pay for the faster service to get decisions together.\n\nOn top of the fees you will pay for certified translations of any Urdu documents and your travel to the visa application centre. Translation charges are set by each translator, so get a written quote. A GOV.UK notice from 2015 said the [Mirpur centre charged an extra £59]({G_MIR}) for each appointment while Islamabad, Lahore and Karachi did not; we could not open the current centre list this month, so check the booking page for any extra charge before you confirm. For a fuller breakdown of fees and timings, see our [UK visit visa fee guide](/blog/uk-visit-visa-fee-processing-time-pakistan/)."
          }
        ]
      },
      {
        "heading": "Which documents are needed, and how should each one be presented?",
        "content": "GOV.UK's [guide to supporting documents](https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk) (updated 8 October 2026) is a list of suggestions, not a fixed checklist, and an officer can always ask for more. GOV.UK asks for digital images of original documents, not photocopies of copies, so scan or photograph the original in colour with all four corners visible. A family applying together does not need to send several copies of the same shared document. Here is how we check each item, and how you can check it yourself.",
        "subsections": [
          {
            "title": "Document-by-document checklist",
            "items": [
              "Passport: valid for the whole trip, with a clear scan of the photo page, plus copies of old passports that show earlier travel to other countries.",
              "Bank statements: statements that show where the money comes from, not just a final balance. Statements or letters issued more than a year before you apply are of limited use.",
              "Employer letter: on company letterhead, giving your role, salary and length of employment, with the company's contact details so the details can be checked.",
              "Business evidence: business registration documents or recent invoices that show your business is still trading, matched by the business account or your own account.",
              "Student evidence: a letter from your school, college or university on headed paper confirming you are enrolled and have leave for the trip.",
              "Sponsor evidence: if someone else pays, papers that show the support, the relationship and the sponsor's own funds and UK status (see the sponsor section below).",
              "Children: a birth certificate, the photo page of a parent's passport if that parent is not applying, and a consent letter if the child travels without a parent.",
              "Translations: a full English translation of every Urdu or other non-English document, with the translator's details as GOV.UK requires."
            ]
          },
          {
            "title": "How to present a bank statement so it helps you",
            "content": "The caseworker guidance tells officers that there is no set amount, that statements should show the origin of the funds, and that the income you declare in the form should match the evidence. It also says that money which has not been held for long may be checked, and that third-party money you cannot show is yours [should not be counted](https://assets.publishing.service.gov.uk/media/6b12a6e7ca4cdd1152c697b2/Visit.pdf). In practice that means three things. First, use the account your salary or business income actually goes into, so the regular credits match your employer letter or invoices. Second, if a large amount arrived recently, such as a plot sale, a committee payout or a gift from a brother abroad, add the paper that explains it (a sale deed, a transfer receipt and a short note). Third, keep the trip affordable: a two-week trip that would use most of your savings raises more doubt than the same trip paid comfortably from a steady income. For rupee examples, read our [guide on the bank balance for a UK visit visa](/blog/how-much-bank-balance-uk-visit-visa-pakistan/)."
          },
          {
            "title": "Documents GOV.UK says are of limited use",
            "items": [
              "Hotel bookings and flight bookings (unless you are transiting), so do not buy non-refundable tickets to impress the officer.",
              "Credit card statements, photocopies of bank cards, and bank statements or letters more than one year old.",
              "Driving licences, evidence of car ownership, business cards and notarial certificates.",
              "Personal photographs, sports or leisure certificates, and education certificates that the visit does not require.",
              "Travel insurance, and a sponsor's utility or council tax bills."
            ]
          }
        ]
      },
      {
        "heading": "What does a strong UK visit visa file look like for your situation?",
        "content": "The Immigration Rules ask the same five questions of everyone. Under [Appendix V, rule V 4.2](https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-v-visitor), you must leave at the end of the visit, not live in the UK through frequent or back-to-back visits, come for a permitted purpose, not work or do other prohibited activities, and have enough money for all reasonable costs, including the return journey. How you prove that depends on your life. These are the files we see most often from Pakistan and how we approach each one.",
        "subsections": [
          {
            "title": "Salaried employee (government or private job)",
            "content": "Your strongest evidence is your job. Bring an employer letter that confirms your role, salary, start date and approved leave dates, plus the salary account statement that shows the same salary arriving each month. Government employees often add an NOC or leave sanction; it is not on GOV.UK's list, but it backs up the leave dates in the form. Make sure the salary in the letter, the form and the statement are the same figure."
          },
          {
            "title": "Business owner or self-employed",
            "content": "Show that the business is real and still running: registration papers (for example a firm registration or SECP certificate), recent invoices, and the business account statement. A tax return helps show that the income in your form is declared. If your business pays you in cash and you deposit it yourself, explain the pattern in a short covering note, because irregular cash deposits without context are a common reason for doubt."
          },
          {
            "title": "Housewife or homemaker",
            "content": "A homemaker usually travels on a spouse's or family member's support. The file then needs the husband's employer or business evidence and bank statement, the nikah nama with a certified translation, and a short letter from him confirming he pays and that you will return to your home and children. If you hold savings, jewellery-sale proceeds or property in your own name, include them too; your own ties count."
          },
          {
            "title": "Student",
            "content": "Send the enrolment and leave letter from your institution, your parent's or guardian's sponsorship letter and their financial evidence, and your own bank account if you have one. Plan the trip inside your holidays; a trip that clashes with exams needs an explanation from the institution."
          },
          {
            "title": "Retired parents visiting children in the UK",
            "content": "Parents are judged on their own ties as well as their children's support. Include a pension book or pension bank credits, property papers in Pakistan, and evidence of other family who stay behind. Your son or daughter in the UK should give sponsor evidence (their UK status, income and the support they will give). Earlier UK or other foreign trips where you came home on time are valuable, so add old passports."
          },
          {
            "title": "Family with children",
            "content": "Each child needs a birth certificate (with translation) and the parents' passports. A child under 18 travelling without a parent needs the parent's [written consent and full contact details](https://www.gov.uk/standard-visitor/if-youre-under-18), and details of the host in the UK: name, date of birth, address and relationship. If the child travels with another adult, up to 2 adults can be named on the visa. A school leave letter shows the child will return for the next term."
          }
        ]
      },
      {
        "heading": "How do sponsor and invitation letters work for a UK family visit?",
        "content": "Rule [V 4.3](https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-v-visitor) allows a third party to pay for your travel, maintenance and accommodation only if that person has a genuine personal or professional relationship with you, is not in breach of UK immigration law, and can and will support you for the whole stay. GOV.UK's supporting documents guide asks for evidence of what support is given and how, that the sponsor has enough money for themselves and their own dependants, how you are related, and that the sponsor is legally in the UK (for example a British passport or a residence document).\n\nGOV.UK does not publish a set format for a family-visit invitation letter. A good one is short and matches the form exactly: who is inviting whom, the relationship, the dates, where you will stay, what the sponsor will pay for, and a signature with the sponsor's UK address and contact details. The caseworker guidance also says that a promise from an important person, such as a letter from an MP, cannot be treated as a guarantee that you will comply, so a 'reference letter' from someone influential adds little. Our [UK sponsor letter guide](/blog/sponsor-letter-uk-family-visit-visa-from-pakistan/) has a sample you can adapt.\n\nOne point we check every time: the sponsor's money must cover the sponsor's own household as well as your visit. A sponsor in the UK with a modest income, a mortgage and three children who promises to pay for four visitors for six months is unlikely to convince an officer, even if every paper is genuine. In that case it is usually better to show that part of the cost is paid from your own funds in Pakistan."
      },
      {
        "heading": "How to apply for a UK visit visa from Pakistan — step by step",
        "steps": [
          "Check that your plan fits the Standard Visitor rules on [GOV.UK](https://www.gov.uk/standard-visitor): tourism, family visits, meetings and short courses are allowed; work and marriage are not.",
          "Gather your documents using the checklist above, order certified translations of any Urdu papers, and make sure names, dates and amounts match across all of them.",
          "Start your application on [GOV.UK](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa) no earlier than 3 months before travel. Answer every question about income, travel history and earlier refusals honestly; you can save the form and come back.",
          "Pay the visa fee online (£135, about PKR 48,844, for 6 months as of December 2026) and add priority or super priority only if it is offered for your application and you need the speed.",
          "Book your visa application centre appointment through the link in your application, choosing the centre shown for you (or a centre in the UAE if you live there), and follow the instructions on how to provide your documents.",
          "Attend the appointment with your passport and documents. Your fingerprints and photo are taken, and GOV.UK says your passport is returned the same day.",
          "Wait for the decision, usually within [3 weeks](https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk). Do not book non-refundable travel before then; UKVI does not repay travel costs if you are refused or the decision takes longer.",
          "If approved, set up your UKVI account to view your eVisa and check its dates and conditions. If refused, read the letter's reasons before deciding what to do next ([GOV.UK decision guide](https://www.gov.uk/apply-to-come-to-the-uk/getting-a-decision-on-your-application))."
        ]
      },
      {
        "heading": "When should you apply? A practical timeline",
        "content": "Because you cannot apply more than 3 months ahead and the standard wait is 3 weeks, the sensible window is usually 6 to 10 weeks before your trip. Count backwards from your date. For a family wedding in Manchester on 20 June, the earliest date to apply is 20 March. Aim to finish the form and attend the appointment by mid-April, which leaves time for a delay and, if needed, a second application.\n\nUKVI counts its time in UK working days and includes UK public holidays but [not other countries' holidays](https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk), so Eid closures in Pakistan can add days to your own preparation but are not taken off the clock. GOV.UK lists the things that slow a decision: unclear or inaccurate information, a request for more evidence such as funds, documents that need checking, an interview, or high demand. A complete, consistent file avoids the first three.\n\nSummer (June to August) and the December holidays are busy travel seasons, so book the appointment early. If you are not sure of exact dates, give your best realistic plan and keep it consistent with your leave letter; you are not required to buy tickets before applying."
      },
      {
        "heading": "Is priority or super priority worth paying for?",
        "content": "Only when you have a real deadline. Priority costs £500 extra and usually gives a decision within 5 working days; super priority costs £1,000 and usually gives one by the end of the next working day after a weekday appointment, or 2 working days after a weekend or bank holiday appointment ([GOV.UK faster decision](https://www.gov.uk/faster-decision-visa-settlement)). In rupees that is PKR 180,902 or PKR 361,805 per person on the Home Office list. GOV.UK warns that a complex case can still take longer, for example if details must be checked with another department, and that you usually do not get the priority fee back if the decision is late. Whether the service is available depends on your application, so check the options shown when you apply.\n\nPaying for speed does not change the standard. A file with unexplained deposits is refused just as quickly on super priority. For most visitors, applying early is a better use of money than paying for priority."
      },
      {
        "heading": "Why are UK visit visas refused, and how does a document check prevent it?",
        "content": "A refusal letter usually points to one of the genuine visitor tests. The caseworker guidance tells officers to consider your personal and economic circumstances and your ties to your country of residence, your travel and immigration history, and whether you are in effect living in the UK through repeated visits. It also flags applications where [nothing is sent except the form](https://assets.publishing.service.gov.uk/media/6b12a6e7ca4cdd1152c697b2/Visit.pdf) for closer review. For a detailed list with examples, read our [UK visit visa refusal reasons guide](/blog/uk-visit-visa-refusal-reasons-pakistani-applicants/).",
        "subsections": [
          {
            "title": "Common problems and fixes",
            "items": [
              "Funds of unclear origin: a large recent deposit with no explanation. Fix: add the sale deed, transfer receipt or gift letter, and use the account your income really goes into.",
              "Income that does not match: a salary in the employer letter that differs from the statement or the form. Fix: use one figure everywhere and explain allowances or bonuses.",
              "Weak ties to Pakistan: no job letter, no property, no family responsibilities shown. Fix: add the evidence you have (job, business, studies, children in school, property, elderly parents in your care).",
              "Trip cost out of proportion to income: a long, expensive trip on a small salary. Fix: shorten the trip, show a sponsor with the right evidence, or wait until your savings history is longer.",
              "Sponsor who cannot support you: a UK relative whose income only just covers their own household. Fix: share the cost, or choose a sponsor with stronger evidence.",
              "Earlier refusal not declared, or false documents: deception is treated very seriously and can affect future applications. Fix: always declare earlier refusals and never submit a document you cannot stand behind."
            ]
          }
        ]
      },
      {
        "heading": "What can you do if your UK visit visa is refused?",
        "content": "You get a letter or email explaining why. The caseworker guidance says visit refusals generally carry [no right of appeal](https://assets.publishing.service.gov.uk/media/6b12a6e7ca4cdd1152c697b2/Visit.pdf), except where a human rights claim is involved. GOV.UK says your decision letter tells you whether you can ask for an [administrative review](https://www.gov.uk/ask-for-a-visa-administrative-review), which costs £80, must be requested within 28 days, and can take 12 months or more. For most visitors the practical route is a fresh application that fixes the reasons given.\n\nBefore reapplying, take each sentence of the refusal letter and match it to a document or an explanation. If the officer doubted your funds, the new file needs the source of those funds; if they doubted your ties, it needs stronger evidence of your job, business or family. Reapplying the next day with the same papers rarely changes the result. The fee is not refunded after a refusal, so a careful second file is cheaper than a third one."
      },
      {
        "heading": "If you live in the UAE",
        "content": "A Pakistani passport holder living in Dubai, Abu Dhabi or another emirate can apply from the UAE instead of travelling home. The online form, fee and rules are the same; you choose a UK visa application centre in the UAE when you book. Your evidence changes: the employer letter comes from your UAE employer, bank statements usually come from your UAE bank, and your residence visa and Emirates ID show your legal status. Your ties are your job and home in the UAE as well as family and property in Pakistan. If your residence visa ends soon after the trip, add proof that it is being renewed. Our [UK visit visa requirements guide](/visit-visa/uk/) lists the UAE centres, and our Dubai office in Al Qusais can check a UAE-based file."
      },
      {
        "heading": "How do you choose UK visa help safely?",
        "content": "GOV.UK says that [all immigration advisers must be registered](https://www.gov.uk/find-an-immigration-adviser) with the Immigration Advice Authority (IAA) or be members of an approved professional body, and that you cannot get your money back if an adviser is not regulated. You can check a name on the IAA's [Adviser Register](https://www.gov.uk/guidance/information-for-advice-seekers). If you need advice on a complex immigration history, an earlier deception finding or a spouse or work route, use a regulated adviser or solicitor.\n\nA documentation service such as ours is different: we help you collect, organise and check your own papers for a visit visa, and you submit through GOV.UK yourself or with our help using UKVI's official channels. Whoever you use, protect yourself:",
        "subsections": [
          {
            "title": "Scam warning checklist",
            "items": [
              "Pay the visa fee only on the GOV.UK payment page; nobody needs your fee in cash.",
              "Nobody can guarantee or 'arrange' a UK visa. Anyone who promises one for an extra payment is not telling the truth.",
              "Never accept a bank statement, employer letter or invitation that someone else creates for you. False documents lead to refusal and harm future applications.",
              "Keep your own GOV.UK account email and password; do not let an agent register the application under their email address.",
              "Read every answer in the form before you submit it, because you sign the declaration, not the agent."
            ]
          }
        ]
      },
      {
        "heading": "Final checklist before your appointment",
        "subsections": [
          {
            "title": "Check these before you pay and book",
            "items": [
              "Passport valid for the trip, with old passports scanned.",
              "Names and dates of birth spelled the same in the form, passport, CNIC and translations.",
              "Salary or business income the same in the form, letter and bank statement.",
              "Every large deposit explained with a document.",
              "Sponsor evidence includes the relationship, the sponsor's UK status and the sponsor's funds.",
              "Children's birth certificates, consent letters and school leave letters ready.",
              "Every Urdu document translated with the translator's name, signature, date and contact details.",
              "Travel dates match your leave letter, and no non-refundable tickets bought."
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can I apply for a UK visit visa from Pakistan without an agent?",
        "answer": "Yes. The whole application is online on GOV.UK: you fill in the form, pay the fee, book a visa application centre appointment and upload or bring your documents. No agent is required. A documentation service can help you organise and check papers, but the visa is decided by UK Visas and Immigration on your evidence."
      },
      {
        "question": "What is the UK visit visa fee in Pakistani rupees?",
        "answer": "The 6-month Standard Visitor visa is £135, which the Home Office fee list for Pakistan showed as PKR 48,844 in December 2026. The 2-year visa is PKR 183,073, the 5-year PKR 326,710 and the 10-year PKR 408,116. Each traveller pays separately, and the amount on the GOV.UK payment page on the day is what you pay."
      },
      {
        "question": "What does a UK visa documentation service do?",
        "answer": "It helps you prepare the visit visa file: a checklist based on your situation, checking that your bank statements, employer or business papers and sponsor letters match the form, and help with appointments. It cannot decide the visa, guarantee approval or give regulated immigration advice. You can check regulated advisers on the Immigration Advice Authority register."
      },
      {
        "question": "How many months of bank statements do I need for a UK visit visa?",
        "answer": "GOV.UK does not set a number of months. Its guide asks for statements that show the origin of your funds, and says statements issued more than a year before you apply are of limited use. Many applicants send about six months so the officer can see regular income and explain any large deposits."
      },
      {
        "question": "Should I book flights before applying for a UK visit visa?",
        "answer": "No. UKVI advises not to book travel until you have a decision, and GOV.UK lists flight and hotel bookings as of limited use as evidence. UKVI does not repay travel costs if you are refused or the decision is late. A clear travel plan with dates is enough for the application."
      },
      {
        "question": "Can I appeal a UK visit visa refusal?",
        "answer": "Usually not. Home Office guidance says visit refusals generally carry no right of appeal unless a human rights claim is involved. Your refusal letter says whether an administrative review is possible; it costs £80 and must be requested within 28 days. Most visitors reapply with a new file that fixes the reasons given."
      },
      {
        "question": "Can my brother in the UK sponsor my visit visa?",
        "answer": "Yes, if he has a genuine relationship with you, is legally in the UK and can afford to support you as well as his own household. He should send proof of his UK status, income or savings, and a letter saying what he will pay for. Your own ties to Pakistan still matter for the decision."
      },
      {
        "question": "Is priority service available for UK visit visas from Pakistan?",
        "answer": "The Home Office lists priority at PKR 180,902 and super priority at PKR 361,805 for Pakistan, on top of the visa fee. Availability depends on your application, so check the options shown when you apply. Priority usually gives a decision within 5 working days, but a complex case can take longer."
      }
    ]
  },
  "pillar": {
    "updated": "December 2026",
    "updatedIso": "2026-12-29",
    "intro": "A visit visa from Pakistan is applied for in one of three ways, depending on the country: online with a biometrics or interview appointment (UK, Schengen, USA, Canada, Australia), through an e-visa portal (Malaysia, Thailand and, for some travellers, Türkiye), or by a sponsor inside the country (the UAE). The government fee is [£135 for the UK](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa), [EUR 90 for Schengen](https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en), [USD 185 for the USA](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html), [CAD 100 plus CAD 85 biometrics for Canada](https://ircc.canada.ca/english/information/fees/fees.asp) and AED 200 plus VAT for a 30-day [Dubai tourist visa](https://gdrfad.gov.ae/en/node/13896), as of December 2026. Every embassy wants the same core proof: a valid passport, a clear purpose, money to pay for the trip and strong reasons to return to Pakistan. You can apply directly on each official site, and nobody can sell you a guaranteed visa.",
    "sections": [
      {
        "heading": "What does getting a visit visa from Pakistan involve?",
        "content": "Last updated December 2026. This guide is the starting point for Pakistani passport holders, whether you live in Pakistan or in the UAE, who want a tourist, family-visit or short business visa. It explains how the main routes work, what each one costs in rupees, which documents every embassy expects, how to prepare a file for your situation, and where to go next for the full country guide. Every fee below was checked in December 2026 on the official government or embassy page linked beside it. Fees and rules change, so open the official link again on the day you pay.\n\nThe idea behind every visit visa is the same. An officer who has never met you has to decide, mostly from paper, three things: that the trip you describe is real, that you can pay for it without working, and that you will go home on time. Pakistan's refusal rates for several destinations are high, and most refusals are not about missing documents but about documents that do not answer one of those three questions. The good news is that each of them can be answered with evidence you already have or can get: your job or business record, your bank history, your family ties and a sensible plan.\n\nTravelaxis is a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8). We help applicants organise and check their papers, but the decision always belongs to the embassy or immigration authority, and you can apply yourself on every official site listed here.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "A UK Standard Visitor visa for up to 6 months costs [£135 as of December 2026](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa), and you can apply no earlier than 3 months before you travel; UK Visas and Immigration says a decision usually comes within 3 weeks.",
              "A short-stay Schengen visa costs [EUR 90 for adults and EUR 45 for children aged 6 to 12](https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en) as of December 2026, and the European Commission says to apply between 6 months and 15 days before the trip.",
              "The US visitor (B1/B2) visa application fee is [USD 185, non-refundable](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html) as of December 2026, the same figure the State Department's [June 2026 fee rule](https://www.federalregister.gov/documents/2026/06/09/2026-11513/schedule-of-fees-for-consular-services-department-of-state-and-overseas-embassies-and) says it has kept since 2023.",
              "A Canada visitor visa costs [CAD 100 per person plus CAD 85 for biometrics](https://ircc.canada.ca/english/information/fees/fees.asp) as of December 2026, with family maximums of CAD 500 for the visa fee and CAD 170 for biometrics.",
              "A single-entry Dubai tourist visa costs [AED 200 for 30 days or AED 300 for 60 days plus 5% VAT](https://gdrfad.gov.ae/en/node/13896), takes 48 hours, and Pakistani applicants must add their national identity card, as of December 2026.",
              "The Australian visitor visa subclass 600 base charge for an applicant outside Australia is [AUD 250 from 1 July 2026](https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/text/original/epub/OEBPS/document_1/document_1.html), and the Tourist stream allows [a stay of up to 12 months](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas)."
            ]
          }
        ]
      },
      {
        "heading": "Which visit visa route does each country use for Pakistanis?",
        "content": "Pakistani passport holders need a visa before travelling to almost every popular destination, but the way you apply is very different from one country to the next. Knowing the route first saves money, because the documents, the timing and even who submits the application change with it.",
        "subsections": [
          {
            "title": "Route 1: online form plus a visa centre or embassy appointment",
            "content": "The UK, the Schengen countries, the USA, Canada and Australia all follow this model. You complete an online application, pay the government fee, and then either give fingerprints and a photo at a visa application centre (UK, Schengen, Canada, and Australia when asked) or attend an interview at the US Embassy or Consulate (USA). The decision is made on your file and, for the US, on your interview. These are the visas that need the most careful preparation, and they are also the ones that open other doors: a used UK, US or Schengen visa makes later applications easier and, for Türkiye, can even change the route you use."
          },
          {
            "title": "Route 2: an e-visa portal",
            "content": "Some countries let Pakistanis apply entirely online. The Malaysian Consulate General in Dubai lists Pakistan among the countries [eligible for the Malaysian eVISA](https://www.kln.gov.my/web/are_dubai/requirement_foreigner), which is processed by the Immigration Department of Malaysia, not the consulate. Thailand's embassy in Islamabad tells applicants in Pakistan to use the [official Thai e-Visa portal, thaievisa.go.th](https://image.mfa.go.th/mfa/0/eb9u2bRVs7/VISA/2025/FAQs_on_Thailand_s_e-visa/FAQs_on_Thailand.pdf), and says processing takes about 14 working days after the fee is received; the fee is paid in cash at the embassy's visa counter, and the printed e-Visa must be carried, because a phone copy is not accepted. E-visas are quicker, but they are still assessed: a weak bank statement or a missing hotel booking can still lead to a refusal."
          },
          {
            "title": "Route 3: a sponsor inside the destination applies for you",
            "content": "The UAE works differently. GDRFA Dubai says a single-entry tourist visa is issued through [accredited tourism establishments](https://gdrfad.gov.ae/en/node/13896), and a relative or friend who lives in the UAE can sponsor a [30, 60 or 90-day visit visa](https://www.gdrfad.gov.ae/en/node/13890). You do not file the ordinary visit visa yourself from Pakistan; you send your documents to the airline, travel company, hotel or relative who applies. Our [UAE visit visa guide](/visit-visa/uae/) explains each sponsor route in detail."
          },
          {
            "title": "Route 4: conditional e-visas for frequent travellers",
            "content": "Türkiye and Saudi Arabia show why your travel history matters. The Turkish Consulate General in Karachi says Pakistani tourist applications go [only through the Anatolia Travel Services visa centres](https://karachi-cg.mfa.gov.tr/Mission/ShowInfoNote/415169) and must be made in person, but that holders of a valid US, UK, Schengen or OECD visa may apply for a Turkish e-visa under certain conditions. Saudi Arabia's official [eVisa portal](https://visa.visitsaudi.com/) lists the countries whose citizens can apply online for a one-year multiple-entry tourist eVisa with stays of up to 90 days; Pakistan was not on that list when we checked in December 2026, and the portal tells everyone else to contact the nearest Saudi embassy. Our [Turkey e-visa guide for Pakistanis with a UK, US or Schengen visa](/blog/turkey-e-visa-for-pakistani-with-uk-us-schengen-visa/) and the [Saudi Arabia visit visa page](/visit-visa/saudi-arabia/) go further."
          }
        ]
      },
      {
        "heading": "How much does a visit visa from Pakistan cost in rupees?",
        "content": "The table below shows the main government fees as of December 2026, converted at the State Bank of Pakistan's [weighted average customer selling rates for 24 December 2026](https://www.sbp.org.pk/assets/document/weighted-average-customer-exchange-rates-24-Decemeber-2026.pdf) (GBP 352.82, EUR 295.23, USD 276.25, CAD 192.46, AUD 180.10 and AED 75.21 per unit). Rupee figures are approximate: your card or bank will use its own rate on the day, and visa centres add their own service charges, which are not government fees.",
        "subsections": [
          {
            "title": "Visit visa government fees compared (one adult)",
            "items": [
              "United Kingdom, Standard Visitor up to 6 months: [£135](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa), about PKR 47,600. Long-term visas cost £506 (2 years), £903 (5 years) and £1,128 (10 years), each still limited to 6 months per visit.",
              "Schengen area (29 countries), short stay: [EUR 90](https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en), about PKR 26,600; EUR 45 for a child aged 6 to 12, about PKR 13,300.",
              "United States, B1/B2 visitor visa: [USD 185](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html), about PKR 51,100, paid before you book the interview and not refunded if the visa is refused.",
              "Canada, visitor visa: [CAD 100 plus CAD 85 biometrics](https://ircc.canada.ca/english/information/fees/fees.asp), CAD 185 in total or about PKR 35,600 for one person.",
              "Australia, visitor visa subclass 600 from outside Australia: [AUD 250](https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/text/original/epub/OEBPS/document_1/document_1.html), about PKR 45,000.",
              "UAE (Dubai), single-entry tourist visa: [AED 200 for 30 days or AED 300 for 60 days, plus 5% VAT](https://gdrfad.gov.ae/en/node/13896), so AED 210 or AED 315, about PKR 15,800 or PKR 23,700, before the agency's or airline's own charge.",
              "UAE, visit visa sponsored by a relative or friend in Dubai: [AED 200, 300 or 400 for 30, 60 or 90 days plus VAT](https://www.gdrfad.gov.ae/en/node/13890), with a refundable AED 1,000 security deposit and a separate medical insurance charge listed by GDRFA.",
              "Thailand, tourist visa: the Royal Thai Embassy in Islamabad's fee page lists [PKR 5,000 for a single entry and PKR 25,000 for multiple entries](https://islamabad.thaiembassy.org/en/content/101408-visa-fees-and-legalization-fees), but that table dates from 2019, so confirm the e-Visa fee on the portal before paying."
            ]
          },
          {
            "title": "Worked example: a family of four going to the UK",
            "content": "Two parents and two children each need their own UK application and fee. At £135 each, the government fees come to £540, about PKR 190,500 at the 24 December 2026 State Bank rate. The same family applying for Canada would pay CAD 400 in visa fees (four people, below the CAD 500 family maximum) plus the CAD 170 family biometrics maximum, CAD 570 in total or about PKR 109,700. These are fees only: flights, insurance, translations and visa centre charges come on top, and none of them is refunded if a visa is refused."
          }
        ]
      },
      {
        "heading": "Which documents do you need for a visit visa from Pakistan?",
        "content": "Each embassy publishes its own checklist, and you should always follow the official one for your destination. Across the UK, Schengen, North American, Australian and Asian checklists, however, the same documents appear again and again. Prepare these first and most of your file is done.",
        "subsections": [
          {
            "title": "Core documents almost every embassy asks for",
            "items": [
              "Passport: valid for the whole trip and usually at least six months beyond it, with blank pages; the Turkish and Malaysian checklists and the Dubai tourist visa page all ask for six months of validity.",
              "Old passports: copies of earlier passports and visas show travel history; the Turkish consulate asks for previous visas and entry and exit stamps from the last five years.",
              "National identity card (CNIC): GDRFA Dubai specifically lists the home-country identity card for Pakistani nationals.",
              "Photographs: the size depends on the country, for example 50 mm by 60 mm for Türkiye, so follow the destination's own specification.",
              "Bank statement: the latest three to six months, stamped and signed by the bank, with an account maintenance certificate if the embassy asks for one.",
              "Proof of income: salary slips and an employment letter for employees, or business registration and tax records for business owners.",
              "Family Registration Certificate (FRC) or marriage certificate where family members travel together or one person sponsors another.",
              "Travel plan: a flight reservation (not necessarily a paid ticket), hotel bookings or an invitation letter, and a short day-by-day itinerary.",
              "Cover letter: a one-page letter explaining the purpose, dates, who pays and why you will return; our [free visit visa cover letter sample](/blog/cover-letter-for-visit-visa-sample-pakistan/) shows the layout.",
              "Translations: the UK requires [certified translations of any document not in English or Welsh]({UKP}), and most other embassies have a similar rule for Urdu documents."
            ]
          },
          {
            "title": "Why each document matters",
            "content": "Officers do not count pages; they look for a consistent story. Your employment letter should give the same job title, salary and leave dates that appear in your cover letter and your bank credits. Your hotel bookings should match the dates you wrote on the form. If a relative is paying, their letter, their bank statement and their proof of relationship should all point to each other. A file where every document agrees is far stronger than a thick file with contradictions, and contradictions are what most officers are trained to spot."
          }
        ]
      },
      {
        "heading": "What documents do employees, business owners, housewives and students need?",
        "content": "The core list stays the same, but the proof of ties and income changes with your situation. Use the group that matches you, and add the documents of whoever is paying for the trip.",
        "subsections": [
          {
            "title": "Salaried employee",
            "content": "Bring an employment letter on company letterhead with your position, start date, salary and approved leave dates, the last three months of salary slips, and a bank statement where the salary credits are visible. Government employees should add the NOC or ex-Pakistan leave approval their department issues; the Turkish consulate's checklist names an 'Ex-Pakistan Leave Paper or NOC' for government officers. A short employer letter confirming that you will return to the same job is one of the strongest ties you can show."
          },
          {
            "title": "Business owner or self-employed",
            "content": "Show that the business exists and that it pays you. Typical evidence is the registration (sole proprietor, partnership deed or company documents), your National Tax Number (NTN) and recent tax returns from the Federal Board of Revenue, a business bank statement as well as a personal one, and a letter explaining who runs the business while you are away. The Turkish checklist lists NTN and FBR documents for this reason. Large cash deposits shortly before applying are a common problem: if money came from a sale or a payment, keep the invoice or agreement that explains it."
          },
          {
            "title": "Housewife or dependent spouse",
            "content": "A spouse with no personal income is usually sponsored by the husband or wife. Add the marriage certificate or FRC, the sponsoring spouse's employment or business documents and bank statement, and a sponsorship letter, which some embassies expect as an affidavit on stamp paper; the Turkish consulate names a sponsor affidavit on stamp paper. If both spouses travel together, one set of income documents can cover both, but each person still needs their own form, fee and photographs."
          },
          {
            "title": "Student",
            "content": "A student shows ties through study. Bring a bona fide or enrolment letter from the school, college or university, confirming that you are enrolled and when you must return, plus the parent's or sponsor's income documents, bank statement and a letter saying who pays. Plan the trip inside the academic holidays; a visit in the middle of term needs a clear explanation."
          },
          {
            "title": "Retired parents visiting children abroad",
            "content": "Older parents visiting a son or daughter are a common and genuine case, but officers still check ties. Show a pension book or pension bank credits, property documents, and the family members who remain in Pakistan. If the child abroad is paying, add their invitation letter, proof of their status in that country (for example a residence permit or passport copy), their bank statement and proof of relationship. For the UK, our [sponsor letter guide for UK family visits](/blog/sponsor-letter-uk-family-visit-visa-from-pakistan/) gives a sample."
          },
          {
            "title": "Family with children",
            "content": "Each child needs a separate application, passport and fee (Schengen charges EUR 45 for ages 6 to 12, and GOV.UK says each family member needs their own application and fee). Bring the child's birth certificate or B-form and the FRC to prove the relationship. If one parent travels alone with a child, carry a signed consent letter from the other parent with a copy of their CNIC; many embassies and airlines ask for it, and it avoids questions at the airport."
          }
        ]
      },
      {
        "heading": "How much bank balance do you need for a visit visa from Pakistan?",
        "content": "There is no single figure. Most visitor visa checklists ask for proof that you can pay for the trip rather than one fixed balance, and the officer judges whether the money you show is enough for the trip you describe and whether it fits your income. Where a country does set a daily or minimum amount, its consulate's own page publishes it, so check the checklist for your destination. The Malaysian consulate in Dubai simply asks applicants to have 'sufficient financial provisions' for the stay.\n\nIn practice, work out what your trip will cost (fees, flights, hotels, daily spending and insurance), and make sure the statement shows that amount comfortably, built up over months, not deposited in one go. A steady balance with regular salary or business credits is more convincing than a large sum that appeared a week ago. If a family member is paying, their statement counts, but you must show why they would pay. For worked figures, read our guides to [UK visit visa bank balance](/blog/how-much-bank-balance-uk-visit-visa-pakistan/) and the [Dubai visit visa bank statement](/blog/dubai-visit-visa-bank-statement-pakistan/)."
      },
      {
        "heading": "How to apply for a visit visa from Pakistan — step by step",
        "content": "The order below works for almost every destination. The official site for each country is linked in the fee table above and on our country pages.",
        "steps": [
          "Choose the destination and the right visa type: tourist, family visit or business visit. Check the official site to see whether it uses an online form with an appointment, an e-visa portal or a sponsor (see the routes above).",
          "Check your passport: at least six months' validity beyond the trip and enough blank pages. Renew it first if needed, because a new passport mid-application causes problems.",
          "Download the official checklist from the embassy, the visa centre or the e-visa portal, and gather your documents using the lists in this guide. Get certified translations of anything in Urdu.",
          "Prepare a realistic plan: dates, flight reservation, hotel bookings or an invitation letter, and a budget your bank statement can clearly cover. Write a one-page cover letter that matches all of it.",
          "Apply on the official site only. Fill in the form carefully, using exactly the details in your passport, and pay the government fee (for example [£135 on GOV.UK](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa) or [CAD 100 plus CAD 85 on the IRCC portal](https://ircc.canada.ca/english/information/fees/fees.asp)).",
          "Book and attend the appointment the route requires: biometrics at the visa application centre, an interview at the US Embassy or Consulate, or nothing further for most e-visas. Bring originals of every document you uploaded.",
          "Track the application with the reference number you were given. Do not book non-refundable flights until the visa is issued, and answer any request for more documents quickly.",
          "When the visa arrives, check the name, passport number, dates, number of entries and length of stay at once. Report any mistake to the issuing office before you travel.",
          "Before you fly, carry printed copies of the visa (Thailand insists on a printed e-Visa), hotel bookings, return ticket, insurance and the polio vaccination certificate if your destination requires one."
        ]
      },
      {
        "heading": "When should you apply, and how long does it take?",
        "content": "Start early and apply inside each country's window. For the UK you can apply [no earlier than 3 months before you travel](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa), and you will usually get a decision within 3 weeks. For Schengen, the European Commission says to apply [no earlier than 6 months and at least 15 days before your trip](https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en); the normal decision time is 15 days, which can be extended to 45 days. GDRFA Dubai lists [48 hours](https://gdrfad.gov.ae/en/node/13896) for a tourist visa. Thailand's embassy says its e-Visa takes [about 14 working days](https://image.mfa.go.th/mfa/0/eb9u2bRVs7/VISA/2025/FAQs_on_Thailand_s_e-visa/FAQs_on_Thailand.pdf) after the fee is acknowledged.\n\nThe United States does not publish a single processing time, because the wait depends on interview appointments. Between 1 July and 31 December 2026, the State Department ran a temporary [USD 750 appointment expedite fee](https://www.federalregister.gov/documents/2026/06/09/2026-11513/schedule-of-fees-for-consular-services-department-of-state-and-overseas-embassies-and) for B1/B2 applicants at selected posts; the rule says it does not speed up the decision or guarantee a visa, and it was due to end on 31 December 2026, so check the embassy site for what applies after that date. For busy seasons such as the summer holidays, Eid and December, apply as early as each window allows, because appointments fill first."
      },
      {
        "heading": "If you live in the UAE",
        "content": "Pakistani passport holders living in the UAE usually apply from the UAE, through the embassy, consulate or visa centre that serves UAE residents, and they add UAE documents to the core list: an Emirates ID and residence visa valid well beyond the trip, a salary certificate or trade licence, a UAE bank statement, and often a no-objection letter from the employer. The Malaysian Consulate General in Dubai's checklist is a good example: it asks for the [UAE visa copy, two months' bank statements, a salary certificate and an NOC from the residency sponsor](https://www.kln.gov.my/web/are_dubai/requirement_foreigner).\n\nResidence in the UAE does not change your nationality, so Pakistan's place on each country's visa list still decides whether you need a visa. It can, however, help your case, because a stable UAE job and residence are strong ties. Our guides to the [Schengen visa from Dubai](/blog/schengen-visa-from-dubai/) and the [Malaysia visit visa for Pakistanis in the UAE](/blog/malaysia-visit-visa-for-pakistani-in-dubai-uae/) explain where to apply and what changes."
      },
      {
        "heading": "Do you need a polio certificate to travel from Pakistan?",
        "content": "Yes, for some destinations, and it is wise to carry one whenever you travel. Pakistan's Ministry of National Health Services says polio and yellow fever vaccination is [required for international travellers for some countries](https://nhsrc.gov.pk/Detail/NmVlMDMzZTctZGE5ZC00ZmE1LWJjMGEtYTQxMmNmYTYwNzZm). The vaccine is recorded at government vaccination centres in the National Immunisation Management System (NIMS), operated by NADRA, and the certificate can be downloaded from the NIMS website after paying a one-time fee of PKR 100. The ministry's notice does not state how long a certificate stays valid, so check the requirement of your destination and airline before you travel, and get the vaccine early enough to download the certificate before your flight."
      },
      {
        "heading": "Why are visit visas refused for Pakistanis, and how can you fix it?",
        "content": "Refusal letters use different wording in each country, but they come back to a small number of problems. Read your refusal letter closely: it tells you which point the officer was not satisfied about, and that is the point your next application must answer.",
        "subsections": [
          {
            "title": "Common refusal reasons and fixes",
            "items": [
              "Purpose not justified: the officer could not see why you are going. Fix: a specific itinerary, real bookings or a detailed invitation, and a cover letter that explains the trip.",
              "Doubt that you will return: weak ties to Pakistan. Fix: employer leave letter, business records, property, family responsibilities and, where you have it, past travel and return stamps.",
              "Funds not shown or not explained: a low balance or a sudden large deposit. Fix: a longer statement with regular credits, and documents explaining any large deposit.",
              "Inconsistent information: dates, salaries or names that differ between documents. Fix: check every document against the form before you submit.",
              "Wrong visa or wrong embassy: for example applying for a Schengen visa to a country where you will spend less time. Fix: follow the official rule on where to apply.",
              "False or altered documents: fake bank statements, bookings or job letters. Fix: never use them; they can lead to bans and they are easy for embassies to check."
            ]
          },
          {
            "title": "Re-applying after a refusal",
            "content": "In most cases you can apply again once you have fixed the problem, and visa forms usually ask about earlier refusals, so answer honestly. Re-applying the next day with the same file rarely works. Read our country refusal guides for the details: [UK visit visa refusal reasons](/blog/uk-visit-visa-refusal-reasons-pakistani-applicants/), [Schengen visa rejection reasons](/blog/schengen-visa-rejection-reasons-pakistani-applicants/) and [Canada visitor visa refusal reasons](/blog/canada-visitor-visa-refusal-reasons-pakistani-applicants/)."
          }
        ]
      },
      {
        "heading": "Can you apply directly, and how do you avoid visa scams?",
        "content": "Yes. Every visa in this guide can be applied for directly on the official government site, the official e-visa portal or the official visa centre, and you do not need an agent. If you use one, they should help you prepare the file, not promise the result. Be careful of anyone who guarantees a visa, asks you to pay for a 'confirmed' visa or a job, offers ready-made bank statements or bookings, or asks you to send money to a personal account. Only the embassy decides, and no agent, consultant or website can sell an approval. Pay government fees only on the official portal or at the official visa centre, and keep every receipt."
      },
      {
        "heading": "Quick checklist before you submit",
        "subsections": [
          {
            "title": "Check these ten points",
            "items": [
              "The visa type matches the real purpose of the trip.",
              "The passport is valid for at least six months beyond your return and has blank pages.",
              "The form uses exactly the spelling and numbers in your passport.",
              "Every date (leave, flights, hotels, form) is the same everywhere.",
              "The bank statement is recent, stamped and shows enough money built up over time.",
              "Income proof matches the credits in the statement.",
              "Anyone paying for you has written a letter and attached their own proof.",
              "Urdu documents have certified translations.",
              "You are applying in the right country and, for Schengen, to the right embassy.",
              "You paid only on the official portal and kept the receipt."
            ]
          }
        ]
      },
      {
        "heading": "Where to find the full guide for each country",
        "content": "This page gives the overview. For the complete process, documents and fees for one destination, use the country guide: [UK visit visa](/visit-visa/uk/), [Schengen visa](/visit-visa/schengen/), [US B1/B2 visa](/visit-visa/usa/), [Canada visitor visa](/visit-visa/canada/), [Australia visitor visa](/visit-visa/australia/) and [Dubai visit visa](/visit-visa/uae/). For the total cost of a Dubai trip in rupees, read our [Dubai visit visa price guide](/blog/dubai-visit-visa-from-pakistan/). If you would like Travelaxis to check or prepare your visit visa documents, message our team on WhatsApp from any of these pages; we will tell you honestly what your file needs, and the decision will always rest with the embassy."
      }
    ],
    "faqs": [
      {
        "question": "Which country gives a visit visa easily to Pakistanis?",
        "answer": "No country guarantees a visa, but the routes differ in effort. Malaysia and Thailand take applications online through e-visa portals, and GDRFA Dubai lists 48 hours for a UAE tourist visa once a sponsor files it. The UK, Schengen, USA, Canada and Australia need fuller files, but a visa from them strengthens later applications."
      },
      {
        "question": "How much bank balance is required for a visit visa from Pakistan?",
        "answer": "There is no single figure. Most embassies ask for proof you can pay rather than one fixed balance; the officer checks whether your money covers the planned trip and fits your income. Show a statement of three to six months with regular credits and enough to cover fees, flights, hotels and daily costs, and explain any large recent deposit."
      },
      {
        "question": "Can I apply for a visit visa without an agent?",
        "answer": "Yes. Every visa in this guide can be applied for directly on the official government website, e-visa portal or visa centre. An agent or documentation service can help you organise the file, but nobody can buy or guarantee approval. Pay government fees only on the official site and never send money to a personal account."
      },
      {
        "question": "How long does a visit visa take from Pakistan?",
        "answer": "It depends on the country. GDRFA Dubai lists 48 hours for a tourist visa, the UK usually decides within 3 weeks, Schengen consulates normally take 15 days but can extend to 45, and Thailand's e-Visa takes about 14 working days. US timing depends on interview appointments, so check the embassy's appointment wait before planning."
      },
      {
        "question": "What documents are required for a visit visa from Pakistan?",
        "answer": "Most embassies ask for a passport valid six months beyond the trip, CNIC, photographs, a stamped bank statement for three to six months, proof of job or business, an FRC or marriage certificate where relevant, a flight reservation, hotel bookings or an invitation, and a cover letter. Follow the official checklist of your destination."
      },
      {
        "question": "Can a housewife get a visit visa from Pakistan?",
        "answer": "Yes. A housewife is usually sponsored by her husband, so the file shows his employment or business documents and bank statement, a sponsorship letter or affidavit, and the marriage certificate or FRC. Her own ties, such as children and family at home, also matter. Each person still submits a separate form, fee and photographs."
      },
      {
        "question": "Does a UAE residence help a Pakistani get a visit visa?",
        "answer": "It can. Living in the UAE does not change the visa rules for a Pakistani passport, but a stable job, valid residence and UAE bank history are strong ties. You usually apply from the UAE and add your Emirates ID, residence visa, salary certificate, employer NOC and UAE bank statement to the normal checklist."
      },
      {
        "question": "Is a polio certificate required to travel abroad from Pakistan?",
        "answer": "For some countries, yes. The Ministry of National Health Services says polio vaccination is required for international travellers to some destinations. You get the vaccine at a government centre and download the certificate from NADRA's NIMS website for PKR 100. Check your destination's and airline's rules, and carry the certificate when you fly."
      }
    ]
  },
  "australia": {
    "updated": "December 2026",
    "updatedIso": "2026-12-28",
    "intro": "The Australia visitor visa subclass 600 from Pakistan is applied for online through ImmiAccount, and most Pakistanis use the [Tourist stream (apply outside Australia)](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas) for a holiday or a family visit, or the Sponsored Family stream when a settled Australian relative sponsors them. The base charge for an applicant outside Australia is [AUD 250 from 1 July 2026](https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/text/original/epub/OEBPS/document_1/document_1.html), roughly PKR 44,800 at the State Bank of Pakistan's 23 December 2026 rate. There is no interview and no fixed bank balance: Home Affairs decides on paper whether your visit is genuine and whether you have enough money, and may ask you for biometrics, which in Pakistan you give at a collection centre without an appointment. Apply directly on the official site; nobody can sell you a guaranteed visa.",
    "sections": [
      {
        "heading": "What is the Australia visitor visa subclass 600 and who is this guide for?",
        "content": "Last updated December 2026. This guide is the starting point for Pakistani passport holders, whether you live in Pakistan or in the UAE, who want to visit Australia for tourism, to see children or relatives, or for a short business trip. Every fee and rule below was checked in December 2026 on the Department of Home Affairs website, the Australian High Commission in Islamabad, the Australian Consulate-General in Dubai's pages, and Australia's Federal Register of Legislation. Home Affairs changes its pages often, so open each official link again on the day you apply.\n\nThe [Visitor visa (subclass 600)](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600) is Australia's general visitor visa. Home Affairs describes it as a visa for tourists, business visitors or family visits of 3, 6 or 12 months. It is one visa with several streams, and the stream you choose changes who can apply, which conditions are attached and what extra paperwork is needed. This page explains how to choose the stream, how an officer assesses a Pakistani application, what the visa lets you do, and what happens after you submit. If you want the full document-by-document list, read our separate [Australia visit visa documents guide for Pakistan](/blog/australia-visit-visa-documents-required-from-pakistan/); this page does not repeat it.\n\nTravelaxis is a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8). We help applicants organise their papers, but the decision belongs only to the Department of Home Affairs, and you can apply entirely by yourself through ImmiAccount.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "The Australia visitor visa subclass 600 base application charge for an applicant outside Australia, in any stream except Frequent Traveller, is AUD 250 as of December 2026, set by the [Home Affairs Legislation Amendment (2026 Measures No. 1) Regulations 2026](https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/text/original/epub/OEBPS/document_1/document_1.html) that commenced on 1 July 2026.",
              "AUD 250 is roughly PKR 44,800 or AED 596 using the State Bank of Pakistan's [weighted average customer selling rates of 23 December 2026](https://www.sbp.org.pk/assets/document/weighted-average-customer-exchange-rates-23-december-2026.pdf) (AUD 179.30 and AED 75.21 per rupee unit); your bank's card rate will differ.",
              "All Visitor visa (subclass 600) applicants outside Australia must lodge online through ImmiAccount; Home Affairs [made online lodgement mandatory from 30 September 2021](https://india.highcommission.gov.au/ndli/vm_onlinevisitorlodgement.html) and accepts paper only after written notice in exceptional circumstances.",
              "In Pakistan, the Australian High Commission says you [no longer need an appointment to give biometrics](https://pakistan.embassy.gov.au/islm/Visas_and_Migration.html); you bring photo ID, your passport and the biometrics letter from Home Affairs to the collection centre.",
              "Home Affairs' Visitor Visa Program Report shows a [Tourist stream grant rate of 55.2% for Pakistani citizens](https://www.homeaffairs.gov.au/research-and-stats/files/visitor-visa-june-2026.pdf) for decisions from 1 April to 30 June 2026, and 66.6% for the Sponsored Family (Sponsored Tourist) stream.",
              "In the Sponsored Family stream, the sponsor may be asked for a [security bond that Home Affairs says is generally AUD 5,000 to AUD 15,000 per person](https://immi.homeaffairs.gov.au/form-listing/forms/1149.pdf), decided case by case and refunded if all conditions are met."
            ]
          }
        ]
      },
      {
        "heading": "Which subclass 600 stream should a Pakistani applicant choose?",
        "content": "The Migration Regulations set out five streams in [Schedule 2, Subclass 600](https://www.legislation.gov.au/F1996B03551/2026-04-01/2026-04-01/text/original/epub/OEBPS/document_2/document_2.html): Tourist, Sponsored Family, Business Visitor, Approved Destination Status and Frequent Traveller. For Pakistani passport holders only three are realistic. Approved Destination Status is only for citizens of the People's Republic of China on approved group tours, and the Frequent Traveller stream carries a much higher charge (AUD 1,845 in the 2026 instrument) and is not the normal route for a first or occasional visit.\n\nThe choice between the other three depends on your purpose and on whether a relative in Australia is willing to take on legal responsibility for you. Picking the wrong stream does not make the application invalid in every case, but it can lead to a refusal on the stream's own criteria, and the fee is not refunded.",
        "subsections": [
          {
            "title": "Stream comparison at a glance",
            "items": [
              "Tourist stream (apply outside Australia): for a holiday, sightseeing, a cruise, or visiting a parent, spouse, partner, child, brother, sister or friend. No sponsor is needed. Conditions 8101 (no work) and 8201 (study limit) must be imposed, and 8503 (no further stay) may be imposed.",
              "Sponsored Family stream: for the same family or tourism purposes, but a settled Australian citizen or permanent resident relative aged 18 or over sponsors you on Form 1149 and may be asked for a security bond. Conditions 8101, 8201, 8503 and 8531 must be imposed.",
              "Business Visitor stream: for short business activities such as meetings, negotiations or a conference, with no effect on Australian employment. Conditions 8115 (no work other than business visitor activity) and 8201 must be imposed, and 8503 may be imposed.",
              "Frequent Traveller stream: a long multiple-entry visa of up to 10 years with stays of up to 3 months each entry; charge AUD 1,845 from 1 July 2026; check eligibility on Home Affairs' site before considering it."
            ]
          },
          {
            "title": "When the Sponsored Family stream makes sense",
            "content": "Look at the Sponsored Family stream when your son, daughter, brother or sister in Australia is settled there, is willing to sign the sponsorship, and can afford a bond if asked. Home Affairs' own figures show it has had a higher grant rate for Pakistani citizens than the unsponsored Tourist stream in each of the last five reported quarters: [52.3% to 66.6% against 34.6% to 55.2%](https://www.homeaffairs.gov.au/research-and-stats/files/visitor-visa-june-2026.pdf) between April 2025 and June 2026. A sponsor's formal promise does not replace your own evidence, though. You still have to show you are a genuine visitor with your own reasons to return to Pakistan or the UAE.\n\nThe Tourist stream is simpler when you are travelling as a tourist, when your relative is not yet a settled permanent resident, or when your host is a friend, cousin or in-law. Form 1149 says a fiancé, in-law, cousin or friend [cannot be a sponsor](https://immi.homeaffairs.gov.au/form-listing/forms/1149.pdf), so those visits go through the Tourist stream with an invitation letter instead."
          }
        ]
      },
      {
        "heading": "How much does the Australia subclass 600 visa cost from Pakistan in PKR?",
        "content": "The Home Affairs Legislation Amendment (2026 Measures No. 1) Regulations 2026 replaced the subclass 600 charges in Schedule 1 of the Migration Regulations from 1 July 2026. Its [explanatory statement](https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/es/original/epub/OEBPS/document_1/document_1.html) explains that most first-instalment visa charges rose by 25 per cent on that date. For an applicant who is outside Australia and not using the Frequent Traveller stream, the base application charge in the [instrument](https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/text/original/epub/OEBPS/document_1/document_1.html) is AUD 250. Home Affairs' [current visa pricing page](https://immi.homeaffairs.gov.au/visas/getting-a-visa/fees-and-charges/current-visa-pricing) and Visa Pricing Estimator show the exact total, including any charge for each additional family member, before you pay.\n\nThe visa charge is not the whole cost of a trip. Health examinations, if Home Affairs asks for them, are paid by you directly to the clinic. Translations, police certificates and travel insurance also cost money, and their prices are set by the provider, not by the Australian government.",
        "subsections": [
          {
            "title": "Worked examples (approximate, at SBP rates of 23 December 2026)",
            "items": [
              "One adult from Lahore in the Tourist stream: AUD 250, about PKR 44,800, paid online by card in ImmiAccount. Add your bank's foreign-currency card charges, which vary by bank.",
              "A married couple applying separately in the Tourist stream: AUD 500, about PKR 89,600, before any health examination costs.",
              "A Pakistani engineer living in Dubai applying in the Tourist stream: AUD 250, about AED 596 at the same SBP cross-rate; a UAE bank's card rate may give a slightly different dirham amount.",
              "Parents sponsored by their son in Melbourne: AUD 250 each for the visa. If the officer asks the son for a security bond, it is set case by case and is generally AUD 5,000 to AUD 15,000 per person, roughly PKR 896,000 to PKR 2.69 million, and it is refunded once the parents leave on time and meet their conditions."
            ]
          }
        ]
      },
      {
        "heading": "How does Home Affairs decide a Pakistani visitor visa application?",
        "content": "There is no interview for most subclass 600 applicants, so your online form and uploaded documents are your whole case. The legal test is in clause 600.211 of the [Migration Regulations](https://www.legislation.gov.au/F1996B03551/2026-04-01/2026-04-01/text/original/epub/OEBPS/document_2/document_2.html): the officer must be satisfied that you genuinely intend to stay in Australia temporarily for the purpose of the visa. In deciding this, the officer looks at whether you substantially complied with the conditions of your last visa, whether you intend to comply with the conditions of this one, and any other relevant matter. Clause 600.212 adds that you must have adequate means to support yourself during the stay, and the public interest criteria cover health, character and the accuracy of your documents.\n\nAn Australian embassy page that explains [how tourist visa applications are assessed](https://russia.embassy.gov.au/mscw/visa_assessment_visitor.html) lists the kind of 'other relevant matters' officers weigh: your commitments at home such as a job, business or family that encourage you to return; circumstances that might encourage you to stay in Australia; your past travel and any visa breaches; whether your purpose, length of stay and plans make sense for a tourist or family visit; and overstay patterns of people from the same country. It also says the burden is on the applicant to show a genuine visit, that bank statements are expected as independent evidence of funds, and that cash is not accepted as evidence.",
        "subsections": [
          {
            "title": "What this means for different applicants",
            "items": [
              "Salaried employee in Pakistan: show approved leave, your salary credits in your bank statement, and that the trip length fits the leave. A gap between leave dates and the travel plan is a common doubt.",
              "Business owner: show the business is active and that you run it, for example tax returns, registration papers and business bank activity, so the officer sees a reason to return.",
              "Housewife or retired parent: your own ties are often family and property in Pakistan; the money usually comes from a spouse or a child, so include proof of the relationship and the sponsor's own statements.",
              "Student in Pakistan: a letter from your institution confirming enrolment and the break dates, plus the parent's funds and relationship proof.",
              "Family with children: each child needs a passport and proof of the relationship; plan the trip inside school holidays and say so, because a long absence from school weakens the return argument.",
              "Pakistani resident in the UAE: your UAE residence visa, Emirates ID, employment contract or trade licence and UAE salary account usually carry the most weight, because your return is to the UAE."
            ]
          }
        ]
      },
      {
        "heading": "Why are Australian visitor visas refused for Pakistanis, and how do you fix it?",
        "content": "Home Affairs does not publish refusal reasons by country, but its [Visitor Visa Program Report to 30 June 2026](https://www.homeaffairs.gov.au/research-and-stats/files/visitor-visa-june-2026.pdf) shows the gap clearly. In April to June 2026 the overall grant rate for all visitor visas was 89.7%, while the Tourist stream rate for Pakistani citizens was 55.2%, and in the three quarters before that it was between 34.6% and 42.5%. These figures include applications made in Australia as well, but they tell you that an average Pakistani file is examined closely and that a weak file is likely to fail.\n\nThe most common problems match the legal test above. Fix each one before you apply rather than after a refusal.",
        "subsections": [
          {
            "title": "Common refusal reasons with fixes",
            "items": [
              "Weak reasons to return: add a leave approval letter, proof of business ownership, property papers or family responsibilities, and keep the trip short and specific.",
              "Unclear money: give several months of statements that show the normal pattern of income; a large deposit shortly before applying needs a written explanation and a document showing where it came from.",
              "Purpose that does not add up: a 90-day 'holiday' for a person with two weeks' leave, or a family visit with no details of the host, raises doubt. Make dates, leave, bookings and the host's letter agree.",
              "Previous visa problems: if you ever overstayed or were refused anywhere, declare it truthfully and explain what changed. Hiding it is far worse than the history itself.",
              "False or altered documents: the Australian High Commission warns that giving bogus documents or false information can lead to refusal and that the Department [might not grant you a visa for three years](https://pakistan.embassy.gov.au/islm/Visas_and_Migration.html). Never use a fake bank statement or a bought job letter.",
              "Wrong stream or missing sponsorship: a Sponsored Family application without a valid Form 1149 from an eligible relative cannot meet that stream's criteria."
            ]
          }
        ]
      },
      {
        "heading": "How to apply for the Australia visitor visa subclass 600 from Pakistan — step by step",
        "content": "You can do every step yourself on the official Home Affairs system, and you are not required to use a visa agent. The High Commission's [visas page](https://pakistan.embassy.gov.au/islm/Visas_and_Migration.html) also warns about immigration scammers who take money or submit bogus documents. Never pay anyone who promises a guaranteed or fast-tracked Australian visa.",
        "steps": [
          "Choose your stream using the comparison above, and read the official [Tourist stream page](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas) or the stream page you need on the Home Affairs website.",
          "If you are using the Sponsored Family stream, ask your relative in Australia to complete and sign [Form 1149](https://immi.homeaffairs.gov.au/form-listing/forms/1149.pdf) with proof of their citizenship or permanent residence and of your relationship. The completed form is scanned and attached to each visitor's own online application.",
          "Gather your documents using our [documents checklist](/blog/australia-visit-visa-documents-required-from-pakistan/) and an honest [cover letter](/blog/cover-letter-for-visit-visa-sample-pakistan/) that explains the purpose, dates, who pays and why you will return.",
          "Optionally, complete health examinations before you apply. Home Affairs says the [My Health Declarations service](https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/health/when-to-have-health-examinations) lets you finish health examinations before you lodge, if your visa is listed there, and that results are generally valid for 12 months. You pay the clinic directly.",
          "Create an ImmiAccount, start the Visitor visa (subclass 600) application in your chosen stream, answer every question carefully and upload clear colour scans. Pay the charge by card at the end; the application is lodged only once payment succeeds.",
          "Watch your ImmiAccount and email. If Home Affairs asks for biometrics, take the letter, your passport and photo ID to the collection centre linked from the [High Commission page](https://pakistan.embassy.gov.au/islm/Visas_and_Migration.html); no appointment is needed in Pakistan. If health examinations are requested, book a Home Affairs [panel physician](https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/health/arrange-your-health-examinations) using your HAP ID.",
          "Wait for the decision without sending repeated enquiries. The High Commission says the Department will not respond to progress enquiries inside the times shown on the [global processing times tool](https://immi.homeaffairs.gov.au/Visas/getting-a-Visa/Visa-processing-times/global-Visa-processing-times).",
          "After a grant, read the grant notice carefully: entry date, length of stay, single or multiple entry, and conditions. You can check the same details at any time in [VEVO](https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions/overview)."
        ]
      },
      {
        "heading": "How long does the Australian visitor visa take for Pakistani applicants?",
        "content": "Home Affairs does not publish a separate processing time for Pakistan. Its [processing times overview](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/overview) gave a median of less than one day for the visitor category in November 2026, but it warns that this combines subclasses 600, 601 and 651 and that subclass 600 times can vary significantly, and that some processing locations have delays. The only figure you should plan with is the one the [global visa processing times tool](https://immi.homeaffairs.gov.au/Visas/getting-a-Visa/Visa-processing-times/global-Visa-processing-times) shows for your stream on the day you apply.\n\nIn practice, files that need biometrics, health examinations or a sponsorship check take longer than a simple online grant. Apply well before your intended travel date, and do not buy non-refundable tickets until the visa is granted. If you are planning around school holidays, Eid, a wedding or a graduation, count back from that date and leave room for a request for more information.",
        "subsections": [
          {
            "title": "Timing checklist",
            "items": [
              "Check the global processing time tool for your exact stream before you lodge.",
              "If health examinations may be needed, doing them first through My Health Declarations can save time.",
              "Give biometrics promptly after the request letter; the clock on your file effectively waits for you.",
              "Answer any request for more information through ImmiAccount by the deadline in the letter.",
              "Keep your passport valid well beyond the trip, because the visa is linked to that passport."
            ]
          }
        ]
      },
      {
        "heading": "What can you do on a subclass 600 visa, and what is not allowed?",
        "content": "The conditions are what turn a visitor visa into a strict promise. Their exact wording is in [Schedule 8 of the Migration Regulations](https://www.legislation.gov.au/F1996B03551/2026-07-01/2026-07-01/text/original/pdf/3), and your grant notice lists which ones apply to you. The most common ones for Pakistani visitors are explained below in plain words.\n\nHow long you can stay is decided by Home Affairs for each grant. The regulations say you may stay for a period or until a date the Minister specifies, and Home Affairs describes the Tourist stream as allowing stays of up to 12 months. A grant that would give you more than 12 consecutive months in Australia as a visitor needs exceptional circumstances under clause 600.215. Never assume you got the longest stay: read the 'period of stay' and the 'must not arrive after' date on the grant notice.",
        "subsections": [
          {
            "title": "Conditions in plain words",
            "items": [
              "8101: you must not work in Australia.",
              "8115 (Business Visitor stream): you must not work other than by engaging in a business visitor activity, such as attending meetings or a conference.",
              "8201: while in Australia you must not study or train for more than 3 months. A course of up to 3 months is allowed; a longer course is not.",
              "8503: you will not be entitled to be granted another substantive visa (other than a protection visa) while you remain in Australia. If this is on your visa, you cannot switch to a student or partner visa onshore.",
              "8531: you must not remain in Australia after the end of the period of stay permitted by the visa. It is always imposed in the Sponsored Family stream."
            ]
          }
        ]
      },
      {
        "heading": "Australia visitor visa subclass 600 for parents: how does sponsorship work?",
        "content": "Many Pakistani families apply for parents to visit a son or daughter who has settled in Sydney, Melbourne, Perth or another city. The Sponsored Family stream is designed for this. Under clause 600.232 of the [Migration Regulations](https://www.legislation.gov.au/F1996B03551/2026-04-01/2026-04-01/text/original/epub/OEBPS/document_2/document_2.html), the sponsor must be a settled Australian citizen or permanent resident aged at least 18 who is a relative of the applicant. Form 1149 lists the relatives who count: parent, child, spouse, de facto partner, brother, sister, grandparent, grandchild, aunt, uncle, niece, nephew, and step-relatives.\n\nThe sponsor accepts all financial obligations to the Commonwealth that the visitor incurs and responsibility for the visitor keeping to the visa conditions. Form 1149 also says a sponsor should normally wait until a previous visitor's visa has ceased before sponsoring another person, and that a sponsor whose visitor breached conditions can be barred from sponsoring for five years. If an officer asks for a security bond, it can be lodged by the sponsor or another person aged 18 or over, and it can be forfeited if the visitor breaks the conditions.",
        "subsections": [
          {
            "title": "Sponsored parents' file checklist",
            "items": [
              "Form 1149 signed by the sponsor, scanned and attached to each parent's application.",
              "Sponsor's Australian passport or citizenship certificate, or proof of permanent residence.",
              "Proof of relationship, such as the sponsor's birth certificate or Form B and the parents' CNICs.",
              "Each parent's passport and their own reasons to return: other children, property, pension or business in Pakistan.",
              "Evidence of who pays for the trip, with the sponsor's or parents' bank statements.",
              "A short letter from the sponsor explaining the visit dates, where the parents will stay, and health insurance arrangements."
            ]
          }
        ]
      },
      {
        "heading": "If you live in the UAE: can you apply for an Australian visitor visa from Dubai?",
        "content": "Yes, a Pakistani passport holder living in the UAE applies the same way, online through ImmiAccount, because online lodgement is mandatory for all subclass 600 applicants outside Australia. The Australian Consulate-General in Dubai [manages visa and citizenship services for residents of the UAE](https://uae.embassy.gov.au/abud/visiting_australia.html) and the other Gulf states, and its page says there are Australian visa application centres in the Gulf region run by a service delivery partner, where you do not need an appointment. VFS Global answers pre-lodgement questions on +971 4 2055900, Sunday to Thursday, 9am to 5pm, according to the same page.\n\nThe main difference is your evidence. An officer looks at your circumstances where you live, so your UAE residence visa, Emirates ID, employment contract or trade licence, salary certificate and UAE bank statements show your ties. Make sure your residence visa stays valid well after your planned return. If you are between jobs or your residence is due to expire, settle that first, because an expiring residence weakens the return argument.\n\nIf you will give biometrics in the UAE, follow the instructions in your biometrics letter. Pakistanis who visit family in Pakistan before flying on to Australia should still apply from where they normally live and explain the route in the cover letter. For the UAE side of your travel paperwork, see our [UAE visit visa hub](/visit-visa/uae/)."
      },
      {
        "heading": "Can you give biometrics on your phone with the Australian Immi app?",
        "content": "Sometimes. In November 2025 the Australian High Commission in Pakistan announced that the Australian Immi App was available to visa applicants in Pakistan, as [reported by the Associated Press of Pakistan](https://www.app.com.pk/?p=1116943). Eligible applicants can send their passport details and facial image from a smartphone instead of visiting a centre. The report says this is only for applicants who have already given their biometrics, both facial image and fingerprints, to Home Affairs before, and who hold a valid passport.\n\nIf you have never given Australian biometrics, expect to visit a collection centre with your biometrics letter. Use only the official app linked from Home Affairs or the High Commission, and never send passport scans to anyone who contacts you offering to 'upload biometrics' for a fee."
      },
      {
        "heading": "What happens after the decision?",
        "content": "A grant arrives as a notice in ImmiAccount. Print or save the grant notice and check it against your passport details, especially the spelling of your name and the passport number. If anything is wrong, contact Home Affairs before you travel. During the trip, [VEVO](https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions/overview) lets you, employers and other organisations check which visa you hold, its expiry, the 'must not arrive after' date, your period of stay and your conditions.\n\nIf you are refused, the refusal letter explains the reasons and says whether you have any review rights. Read it line by line. Most refusals of offshore applicants come down to the genuine visitor or funds criteria, and a new application only makes sense once you can answer the specific doubts in the letter with new evidence, not by resubmitting the same file. If you ever need help with a complex issue, Home Affairs' Global Service Centre is on +61 2 6196 0196, Monday to Friday, 9am to 5pm Australian Eastern time, according to the [High Commission](https://pakistan.embassy.gov.au/islm/Visas_and_Migration.html). Comparing other routes? Our [New Zealand visit visa guide](/blog/new-zealand-visit-visa-from-pakistan-requirements/) covers the neighbouring country, and the [visit visa hub](/visit-visa/) lists every destination we cover."
      },
      {
        "heading": "Quick checklist before you submit",
        "subsections": [
          {
            "title": "Ten checks",
            "items": [
              "You chose the right stream and, for Sponsored Family, Form 1149 is signed and attached.",
              "Your passport is valid well beyond the trip and its details match the form exactly.",
              "The dates on leave letters, bookings and the invitation letter all agree.",
              "Bank statements show a normal pattern, and any large deposit is explained with proof.",
              "Your reasons to return are documented: job, business, property, family or UAE residence.",
              "Previous refusals and travel history are declared truthfully.",
              "Each family member, including children, has their own complete details.",
              "You checked the current charge in the Home Affairs Visa Pricing Estimator.",
              "You checked the stream's processing time on the official tool before booking anything non-refundable.",
              "No document in the file is borrowed, edited or bought."
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the Australia visitor visa subclass 600 fee for Pakistanis?",
        "answer": "The base application charge is AUD 250 for an applicant outside Australia in any stream except Frequent Traveller, from 1 July 2026. That is roughly PKR 44,800 at the State Bank of Pakistan's 23 December 2026 rate. Check Home Affairs' Visa Pricing Estimator for the exact total, including family members, before paying."
      },
      {
        "question": "Is there an interview for the Australian visitor visa from Pakistan?",
        "answer": "Normally no. The subclass 600 visa is decided on your online application and documents in ImmiAccount. That is why your file must explain your purpose, money and reasons to return on its own. Home Affairs may still ask for more information, biometrics or health examinations before deciding."
      },
      {
        "question": "How much bank balance is needed for an Australian visit visa?",
        "answer": "Home Affairs sets no fixed amount. The law requires adequate means to support yourself during the stay, and officers expect bank statements as independent evidence; cash is not accepted. Show a steady income pattern that clearly covers flights, accommodation and daily costs for the length of your trip, or a sponsor's funds with proof."
      },
      {
        "question": "Can my son in Australia sponsor my visit visa?",
        "answer": "Yes, if he is an Australian citizen or permanent resident aged 18 or over and settled in Australia. He completes Form 1149 for the Sponsored Family stream, accepts financial and compliance responsibility, and may be asked for a security bond, generally AUD 5,000 to AUD 15,000 per person, refunded when conditions are met."
      },
      {
        "question": "How long can I stay in Australia on a subclass 600 visa?",
        "answer": "Home Affairs decides for each grant and describes stays of 3, 6 or up to 12 months. Your grant notice and VEVO show your exact period of stay and the date you must enter by. Staying more than 12 consecutive months as a visitor needs exceptional circumstances, and condition 8531 forbids overstaying."
      },
      {
        "question": "Can I work or study on an Australian visitor visa?",
        "answer": "No work is allowed under condition 8101, and business visitors may only do business visitor activities under condition 8115. Condition 8201 limits any study or training to 3 months. If condition 8503 is on your visa, you also cannot apply for most other visas while you are in Australia."
      },
      {
        "question": "Where do I give biometrics for an Australian visa in Pakistan?",
        "answer": "At an Australian biometrics collection centre in Pakistan, found through the link on the Australian High Commission's visas page. No appointment is needed: bring photo ID, your passport and the biometrics letter. Applicants who have given Australian biometrics before may be able to use the Australian Immi App instead."
      },
      {
        "question": "What is the grant rate for Pakistani visitor visa applicants?",
        "answer": "Home Affairs reported a 55.2% grant rate for Pakistani citizens in the Tourist stream and 66.6% in the Sponsored Family stream for April to June 2026. Earlier quarters were lower for tourists. The figures are national averages, so a well-prepared, honest file matters more than the statistic."
      }
    ]
  },
  "canada": {
    "updated": "December 2026",
    "updatedIso": "2026-12-27",
    "intro": "To meet the Canada visit visa from Pakistan requirements, you apply online to Immigration, Refugees and Citizenship Canada (IRCC) with a passport valid for at least six months, proof of funds such as six months of bank statements, an employer letter or business papers, and a travel plan, then give your fingerprints and photo at a visa application centre in Islamabad, Lahore or Karachi. The official cost for one adult is [CAD 100 for the visitor visa plus CAD 85 for biometrics](https://ircc.canada.ca/english/information/fees/fees.asp), CAD 185 in total as of December 2026, which is roughly PKR 35,600 at the State Bank of Pakistan's 22 December 2026 rate. Applications are made only through IRCC's own online portal on [canada.ca](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/apply-visitor-visa.html); there is no fixed bank balance, and the officer decides on your ties to Pakistan, your money and your purpose. Check IRCC's own processing-time tool before you book flights, because waits change every week.",
    "sections": [
      {
        "heading": "What are the Canada visit visa requirements from Pakistan in short?",
        "content": "Last updated December 2026. Every fee, rule and step in this guide was checked on IRCC's pages on canada.ca and on the official visa application centre pages in December 2026. IRCC changes forms and portals often, so open each official link on the day you apply. This guide covers the requirements, the fees, how to apply online and what happens after you submit. If you have already been refused, read our [Canada visitor visa refusal reasons guide](/blog/canada-visitor-visa-refusal-reasons-pakistani-applicants/) as well; if you want to bring parents for longer stays, read the [Canada super visa guide for parents](/blog/canada-super-visa-for-parents-from-pakistan/).\n\nOne point first, because it decides what help you can pay for. Travelaxis is a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8), but it is not an authorised Canadian immigration representative. IRCC allows only [authorised representatives](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigration-citizenship-representative/learn-about-representatives.html) to charge for advice on a Canadian application or for completing it. For Canada, Travelaxis's paid help is therefore limited to document translation, travel bookings, and help scanning, uploading and finding your way around IRCC's online system.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "The Canada visitor visa fee is [CAD 100 per person](https://ircc.canada.ca/english/information/fees/fees.asp) as of December 2026, the same for a single-entry or multiple-entry visa, and IRCC decides which type to issue.",
              "The biometrics fee is [CAD 85 per person, or CAD 170 maximum for a family of two or more applying together](https://ircc.canada.ca/english/information/fees/fees.asp), as of December 2026.",
              "Pakistani citizens must [apply online](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/apply-visitor-visa.html) through IRCC's portal; paper applications are accepted only if you cannot apply online, for example because of a disability, or if you travel on a refugee or stateless travel document.",
              "Biometrics (fingerprints and a photo) are given at a [visa application centre](https://www.canada.ca/en/immigration-refugees-citizenship/corporate/contact-ircc/offices/find-visa-application-centre.html) after IRCC sends a biometric instruction letter; IRCC lists centres in Islamabad, Lahore and Karachi for Pakistan, run by [VFS Global](https://visa.vfsglobal.com/pak/en/can/).",
              "Children aged 13 or under and adults aged 80 or over when they apply do [not need to give biometrics](https://www.canada.ca/en/immigration-refugees-citizenship/services/biometrics/who-needs-to-give.html), and biometrics given in the last 10 years are reused automatically.",
              "A Canadian visitor visa can be issued for [up to 10 years or until your passport or biometrics expire](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/apply-visitor-visa.html), whichever comes first, but each stay is normally limited to [six months unless the border officer sets another date](https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=442)."
            ]
          }
        ]
      },
      {
        "heading": "Who can get a Canada visit visa from Pakistan?",
        "content": "IRCC's [eligibility page](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eligibility.html) sets the same test for every visitor. You must hold a valid passport, be in good health, have no criminal or immigration-related convictions, have enough money for your stay, and convince an officer that you have ties to Pakistan, such as a job, a home, financial assets or family, that will take you back, and that you will leave Canada at the end of your visit. The amount of money you need depends on how long you stay and whether you pay for a hotel or stay with friends or relatives. There is no minimum salary, no fixed bank balance and no age limit.\n\nIRCC's internal guidance for officers, published on canada.ca as [eligibility and admissibility considerations](https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/visitors/eligibility-admissibility-considerations.html), shows how these points are weighed. Officers look at whether the trip plan is well thought out and whether the length of stay is reasonable for your situation; at your job (position, salary and approved leave), family, property and financial obligations at home; at who invited you and their status in Canada; and at whether you, or someone willing and able to support you, can pay for the visit without working in Canada. A return ticket or the money to buy one, and earlier travel, also count.\n\nA visitor visa lets you visit family, travel as a tourist or attend business meetings. It does not let you work or study for a long course: those need separate permits that are outside this guide, and Travelaxis does not offer work or study permit services.",
        "subsections": [
          {
            "title": "Common reasons Pakistanis visit Canada",
            "items": [
              "Visiting a son, daughter or sibling who studies, works or has settled in Canada, including attending a convocation, a wedding or the birth of a grandchild.",
              "Tourism, often combined with a family visit, for example Toronto, Niagara Falls, Vancouver or the Rocky Mountains.",
              "Short business trips such as meetings with Canadian buyers, trade shows and conferences, while the Pakistani employer or your own business keeps paying you.",
              "Parents and grandparents who want to stay longer than six months at a time can look at the [super visa](/blog/canada-super-visa-for-parents-from-pakistan/) instead, which has its own insurance and income rules and needs a medical exam."
            ]
          }
        ]
      },
      {
        "heading": "What documents are required for a Canada visit visa from Pakistan?",
        "content": "IRCC's [apply page](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/apply-visitor-visa.html) lists the documents, and the online portal then gives you a personal checklist based on your answers. Upload clear colour scans or photos of the originals. If a document is not in English or French, follow the translation instructions in your portal checklist. The list below follows IRCC's own wording, with notes on what each document should show for an applicant from Pakistan.",
        "subsections": [
          {
            "title": "Core documents for every applicant",
            "items": [
              "Passport: a digital copy of the bio-data page and every page with stamps, visas or markings. IRCC asks for a passport valid for at least six months from the date you plan to travel. If your passport is close to expiry, renew it first, because the visa cannot be valid beyond the passport.",
              "Application form and family information: the portal builds the visitor visa form (IMM 5257) from your answers, and adults aged 18 or over also complete the family information form (IMM 5707) listing parents, spouse, children and siblings, whether or not they travel.",
              "Bank statements covering at least six months: IRCC's tourist list asks for statements covering six months. A Pakistani bank statement on letterhead or a stamped e-statement works best when it shows a regular income credited to the account rather than one large deposit just before you apply.",
              "Employment letter: an employer letter dated no more than three months before you apply, giving your position, salary, start date and approved leave dates.",
              "Travel plan: a short itinerary with dates, cities and where you will stay. You do not need to buy flights before the decision; a planned itinerary is enough.",
              "Travel history: IRCC lists travel history as recommended. Copies of earlier visas and entry stamps for the UK, the US, Schengen countries, the UAE, Turkey or Malaysia help show that you have travelled and returned on time.",
              "Proof of your current status where you live: if you live outside Pakistan, for example in the UAE, add your residence visa and Emirates ID."
            ]
          },
          {
            "title": "Extra documents depending on your situation",
            "items": [
              "Employee: the employer letter above, your last three to six salary slips, and the bank account where the salary arrives.",
              "Business owner: business registration (for example a Securities and Exchange Commission of Pakistan certificate, a partnership deed or chamber of commerce membership), the business bank account statement, and recent income tax returns from the Federal Board of Revenue's system.",
              "Housewife or retired parent: proof of the spouse's or children's income and a letter of support from the person paying, with that person's bank statements; a pension book or pension bank credits for retired applicants.",
              "Student in Pakistan: an enrolment letter from the school or university confirming the term dates and approved leave, and a parent's support letter with the parent's bank statements and income proof.",
              "Visiting family: a letter of invitation from your relative in Canada, a copy of their Canadian passport, PR card or permit, and proof of the relationship such as a birth or marriage certificate or a NADRA Family Registration Certificate.",
              "Children travelling without both parents: IRCC asks for a letter authorising the minor to travel, signed by the parent or parents who are not travelling."
            ]
          }
        ]
      },
      {
        "heading": "How much bank balance do you need for a Canada visit visa from Pakistan?",
        "content": "IRCC does not publish a minimum bank balance for visitors. The [eligibility page](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eligibility.html) only says you need enough money for your stay, and that the amount depends on how long you stay and whether you stay in a hotel or with friends or family. In practice, an officer compares your money with your own trip plan: the flights, accommodation, daily costs and the length of stay you wrote in the form.\n\nA simple way to check your file is to write down your own estimate for the trip and make sure your statements comfortably cover it while still leaving the money you need for life in Pakistan. If your host in Canada pays for food and accommodation, the invitation letter should say so, and adding the host's proof of income makes that promise believable. If a family member in Pakistan pays, include their support letter and statements. What worries officers most is money that does not fit the applicant's profile: a large deposit made a few days before applying, a balance much higher than the salary could build, or statements without the account holder's name. Explain any large deposit in a short note, for example the sale of a plot or a car, and attach the sale deed or transfer receipt."
      },
      {
        "heading": "What is the Canada visa fee from Pakistan in PKR?",
        "content": "IRCC charges its fees in Canadian dollars and you pay them online with a credit or debit card at the end of the application; no cash or bank draft is needed for an online application. The figures below come from IRCC's [official fee list](https://ircc.canada.ca/english/information/fees/fees.asp) as of December 2026. The PKR and AED amounts are approximate, converted at the State Bank of Pakistan's [weighted average customer selling rate of 22 December 2026](https://www.sbp.org.pk/assets/document/weighted-average-customer-exchange-rates-22-Decemeber-2026.pdf), about PKR 192.31 per Canadian dollar and PKR 75.22 per dirham (so about AED 2.56 per Canadian dollar). Your bank's card rate and any card fees will make the final amount slightly different. Fees are not refunded if the visa is refused.",
        "subsections": [
          {
            "title": "Official IRCC fees with approximate PKR and AED",
            "items": [
              "Visitor visa, per person: CAD 100 (about PKR 19,230 or AED 256).",
              "Visitor visa, family of five or more applying at the same time and place: CAD 500 maximum (about PKR 96,150 or AED 1,280).",
              "Biometrics, per person: CAD 85 (about PKR 16,350 or AED 217).",
              "Biometrics, family of two or more applying together: CAD 170 maximum (about PKR 32,690 or AED 435).",
              "Extending your stay as a visitor inside Canada: CAD 100 per person (about PKR 19,230).",
              "Restoring your status as a visitor after it expires: CAD 250.50 (about PKR 48,170)."
            ]
          },
          {
            "title": "Worked examples",
            "items": [
              "One adult applying alone for the first time: CAD 100 + CAD 85 = CAD 185, about PKR 35,580.",
              "A couple applying together: CAD 200 for the visas + CAD 170 family biometrics = CAD 370, about PKR 71,150.",
              "Parents with two children aged 10 and 12: CAD 400 for four visas + CAD 170 family biometrics (the children are exempt from giving biometrics) = CAD 570, about PKR 109,620.",
              "Parents with three children: the family visa maximum of CAD 500 + CAD 170 biometrics = CAD 670, about PKR 128,850.",
              "A returning applicant whose biometrics from the last 10 years are still valid: CAD 100 only, about PKR 19,230, because valid biometrics are attached automatically."
            ]
          }
        ]
      },
      {
        "heading": "How do you apply for a Canada visit visa from Pakistan, step by step?",
        "content": "You can do every step yourself on IRCC's free official pages; nobody can sell you a guaranteed visa or a faster decision. The steps below follow IRCC's [apply page](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/apply-visitor-visa.html).",
        "steps": [
          "Check that you need a visitor visa and that you are eligible: Pakistani passport holders need a visa (not an eTA). Read the [who can apply page](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eligibility.html) and decide the purpose and dates of your trip.",
          "Collect your documents from the lists above and scan each one clearly as a PDF or image. Check the portal's translation instructions for any document in Urdu.",
          "Open the [visitor visa apply page](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/apply-visitor-visa.html) and choose your account: the IRCC Portal (an email sign-in) or, if you are 18 or over, applying alone for the first time and not using a representative, the new version of the IRCC Portal. Applicants who already have an IRCC secure account (GCKey) can apply there.",
          "Answer the eligibility questions, fill in the form and upload each document against the checklist the portal shows. Make sure names and dates match your passport, and that your answers on travel history, refusals and family are complete and true.",
          "Pay the fee online with a credit or debit card (Visa, Mastercard, American Express, JCB, UnionPay or Visa Debit and Debit Mastercard): CAD 100 per person plus CAD 85 biometrics unless you are exempt or already have valid biometrics.",
          "Submit and save the confirmation. Watch your account and email for the acknowledgement and the biometric instruction letter (BIL).",
          "Book and attend biometrics at a [visa application centre](https://www.canada.ca/en/immigration-refugees-citizenship/corporate/contact-ircc/offices/find-visa-application-centre.html) as soon as you get the BIL; IRCC says to book as soon as possible to avoid delays. Take the BIL and your passport.",
          "Wait for the decision and answer any IRCC request quickly. Track progress in your account as explained on IRCC's [check status page](https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-status.html).",
          "If approved, follow the instructions IRCC sends to your account to have the visa placed in your passport; visa application centres are the official places to securely send passports to IRCC.",
          "Check the visa sticker for name, date of birth, passport number and expiry as soon as you get the passport back, then book flights."
        ]
      },
      {
        "heading": "Where do you give biometrics for Canada in Pakistan?",
        "content": "IRCC's [find a visa application centre page](https://www.canada.ca/en/immigration-refugees-citizenship/corporate/contact-ircc/offices/find-visa-application-centre.html) lists three centres in Pakistan, in Islamabad, Lahore and Karachi, all run by VFS Global, which describes itself on its [Canada page for Pakistan](https://visa.vfsglobal.com/pak/en/can/) as the exclusive service provider for the Government of Canada in Pakistan. VFS gives the Islamabad centre's address as Park Road, Chattha Bakhtawar, Chak Shahzad, open Monday to Friday from 9:00 to 17:00. Biometrics need an appointment, booked on the VFS site after you receive your BIL. VFS posted a notice that the process for booking biometric appointments changed from 7 March 2026 and that new service charges applied from 1 May 2026, so read its current notices before you book.\n\nVisa application centres are private companies under contract with the Government of Canada. IRCC says they do not take part in the decision, and their optional services, such as photocopies or courier delivery, are separate from the IRCC fee. You can use any centre, so a resident of Faisalabad or Peshawar simply chooses the nearest one.\n\nAccording to IRCC's [biometrics page](https://www.canada.ca/en/immigration-refugees-citizenship/services/biometrics/when-to-give-temporary-residence.html), if you gave biometrics for a Canadian application in the last 10 years they are attached to your new application automatically and you do not give them again. If an application is refused, do not try to give biometrics for it; give them only after you reapply and receive a new BIL."
      },
      {
        "heading": "How long does a Canada visit visa take from Pakistan?",
        "content": "IRCC publishes a weekly estimate for visitor visas by country on its [processing times tool](https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html). Choose 'Visitor visa (from outside Canada)' and Pakistan. IRCC says the estimate includes the time to give biometrics, is based on how quickly it handled most recent applications, and is not a maximum or a guarantee. The figure for Pakistan is shown only inside that interactive tool, so this guide does not repeat a number that may be out of date by the time you read it.\n\nA few practical points help you plan. The clock starts when IRCC receives a complete application, so a missing document or a late biometrics appointment adds time. Requests for more documents, or for your passport, also take time to answer. Plan to apply well before your travel date: for summer visits, convocations in May and June, or a wedding on a fixed date, submit several months ahead, and do not buy non-refundable tickets until the visa is in your passport."
      },
      {
        "heading": "Do you need a medical exam or police certificate for a Canada visit visa?",
        "content": "For a visit of six months or less, IRCC says you [generally do not need a medical exam](https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/medical-exams/requirements-temporary-residents.html) unless you plan to work in a job where public health must be protected. A medical exam is needed if you will stay more than six months and you have lived in or travelled to a listed country for six months or more in a row in the year before coming; IRCC's [country table](https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/medical-exams/requirements-temporary-residents/country-requirements.html) lists Pakistan as a country where the exam is required in that case. Parents and grandparents applying for the super visa always need one. The exam can be done only by an IRCC panel physician, not your own doctor, and results are valid for 12 months.\n\nThe visitor visa pages read for this guide do not list a police certificate as a standard document. If IRCC wants one, or any other document, it will ask through your account, and you should provide it by the deadline given."
      },
      {
        "heading": "What should a letter of invitation for Canada include?",
        "content": "A letter is not compulsory for tourists, but it is very useful for family visits, and IRCC's [letter of invitation page](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/letter-invitation.html) says what it should contain. It also says plainly that a letter does not guarantee a visa. The person in Canada does not become legally responsible for you, but must write in good faith and tell the truth.",
        "subsections": [
          {
            "title": "What the letter should say",
            "items": [
              "About you: your full name, date of birth, address and phone number, your relationship to the host, the purpose of the trip, how long you plan to stay, where you will stay and how you will pay for the trip, and when you will leave Canada.",
              "About the host: full name, date of birth, address and phone number in Canada, job title, whether they are a Canadian citizen or permanent resident, a copy of proof of status (passport, citizenship card or PR card), and the names and dates of birth of their spouse and dependants.",
              "For super visa applications only: a promise of financial support for the whole stay and the number of people in the host's household."
            ]
          }
        ]
      },
      {
        "heading": "Why do Canada visit visas get refused for Pakistanis, and how can you avoid it?",
        "content": "Refusal letters usually say the officer was not satisfied you would leave Canada at the end of your stay, based on your ties, your finances or the purpose of your visit. The fixes below address the weak points that follow from IRCC's own test; our [refusal reasons guide](/blog/canada-visitor-visa-refusal-reasons-pakistani-applicants/) explains how to read a refusal letter and when to reapply.",
        "subsections": [
          {
            "title": "Weak points and how to fix them",
            "items": [
              "Ties not shown: officers need to see what brings you back. Add the employer letter with approved leave, property documents, a business registration, and details of family who stay in Pakistan.",
              "Unexplained money: a sudden large deposit raises doubts. Keep six months of normal account history and explain any large credit with its source document.",
              "Purpose unclear or too long: a vague plan for a long stay looks like an attempt to remain. Give dates, the reason (for example a convocation with the university letter) and a stay that fits your leave.",
              "Family in Canada without status proof: attach the host's status document and a proper invitation letter.",
              "Inconsistent answers: the form, the family information form, the employer letter and the bank statements must tell the same story. Check job titles, salary figures, dates and spellings.",
              "Missing history: answer the questions on previous refusals honestly. Hiding a refusal from any country is far more serious than the refusal itself."
            ]
          },
          {
            "title": "Final checklist before you submit",
            "items": [
              "Passport valid for at least six months beyond your travel date, all used pages scanned.",
              "Six months of bank statements with your name, plus salary slips or business income proof.",
              "Employer, school or business letter dated within the last three months.",
              "Invitation letter and host status proof for family visits.",
              "Family information form completed for every adult applicant.",
              "Any Urdu document handled as the portal's translation instructions say.",
              "Fees ready on a card that works for international online payments."
            ]
          }
        ]
      },
      {
        "heading": "If you live in the UAE",
        "content": "Pakistani passport holders living in the UAE apply in the same way, through IRCC's online portal, and pay the same CAD fees. In the form, give your UAE address and upload proof of your status in the UAE, such as your residence visa and Emirates ID, as IRCC asks applicants living outside their country of citizenship to show their current immigration status. Your job and salary in the UAE, a UAE bank statement and a no-objection or leave letter from your employer then become your main ties, together with family and property in Pakistan.\n\nIRCC's [visa application centre list](https://www.canada.ca/en/immigration-refugees-citizenship/corporate/contact-ircc/offices/find-visa-application-centre.html) shows two Canada centres in the UAE, in Abu Dhabi and Dubai, run by VFS Global; VFS's [UAE Canada page](https://visa.vfsglobal.com/are/en/can) lists the Abu Dhabi centre at The Mall, World Trade Centre, Khalifa Bin Zayed The 1st Street (Airport Road). Book biometrics there after you receive your BIL. Make sure your UAE residence visa stays valid while your application is processed, because the officer looks at your status where you live. Our [UAE visit visa page](/visit-visa/uae/) covers the other direction, for family coming from Pakistan to the UAE."
      },
      {
        "heading": "What happens after you get the Canada visitor visa?",
        "content": "The expiry date on the visa sticker is the last date you can enter Canada, not the date you must leave. IRCC's [help centre](https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=442) says the border services officer decides how long you can stay each time you enter: if the passport stamp has a written date, or you receive a visitor record, you leave by that date; if not, you can usually stay six months, or until your passport or biometrics expire, whichever comes first. Carry copies of your invitation letter, funds proof and return booking in your hand luggage, because the officer may ask about them.\n\nIf you need to stay longer, apply online to [extend your stay](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/extend-stay/eligibility.html) at least 30 days before your current status ends. The fee is CAD 100 per person. Leave on time otherwise: overstaying damages future applications to Canada and to other countries that ask about immigration history."
      },
      {
        "heading": "Can you apply yourself, and what can Travelaxis help with for Canada?",
        "content": "Yes. IRCC says [you don't need to hire a representative](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigration-citizenship-representative/learn-about-representatives.html), all forms and instructions are free on canada.ca, and using one does not draw special attention to your file or make approval more likely. You remain responsible for everything in your application, even if someone else fills it in. If you choose to pay someone for advice or to complete or submit your application, IRCC requires them to be authorised: a member in good standing of the College of Immigration and Citizenship Consultants, a Canadian provincial or territorial law society, or the Chambre des notaires du Québec. IRCC may return or refuse an application made through an unauthorised paid representative, and you can [check whether a representative is authorised](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigration-citizenship-representative/choose/authorized.html) on IRCC's site.\n\nScam warning: nobody can guarantee a Canadian visa or sell you a faster decision, and IRCC's fee is paid only online to IRCC. Be careful with anyone who promises a job in Canada with a visit visa or tells you to give false information; you can [report fraud to IRCC](https://www.canada.ca/en/immigration-refugees-citizenship/services/protect-fraud/report-fraud.html).\n\nTravelaxis is not an authorised Canadian immigration representative, so it does not advise on, fill in or submit Canada applications. For Canada, its paid help is limited to translating your documents, booking flights and hotels, and helping you scan, upload and navigate IRCC's online system. You can read more on our [Canada service page](/services/canada-visa-from-pakistan/), and a [cover letter sample](/blog/cover-letter-for-visit-visa-sample-pakistan/) can help you explain your trip in your own words."
      }
    ],
    "faqs": [
      {
        "question": "What is the Canada visit visa fee from Pakistan in 2026?",
        "answer": "The IRCC fee is CAD 100 for the visitor visa plus CAD 85 for biometrics, so CAD 185 for one adult as of December 2026, about PKR 35,580 at the State Bank of Pakistan's 22 December 2026 rate. Families pay at most CAD 500 for visas and CAD 170 for biometrics. Fees are paid online and are not refunded."
      },
      {
        "question": "How much bank balance is required for a Canada visit visa from Pakistan?",
        "answer": "IRCC sets no minimum balance. You must show enough money for your stay, and the amount depends on how long you stay and where you live in Canada. Six months of statements with regular income, matching your trip plan, is stronger than a large recent deposit. A host's support letter and income proof can count too."
      },
      {
        "question": "Can I apply for a Canada visit visa from Pakistan online?",
        "answer": "Yes, and you must. IRCC accepts visitor visa applications only online through its portal, unless you cannot apply online, for example because of a disability, or you travel on a refugee or stateless document. You upload documents, pay by card, then give biometrics at a visa application centre after receiving the instruction letter."
      },
      {
        "question": "Where are the Canada visa centres in Pakistan?",
        "answer": "IRCC lists three Canada visa application centres in Pakistan, in Islamabad, Lahore and Karachi, run by VFS Global. They take biometrics by appointment and handle passport submission, but they do not decide applications. You can use whichever centre is most convenient, and you book only after IRCC sends your biometric instruction letter."
      },
      {
        "question": "Is an invitation letter required for a Canada visit visa?",
        "answer": "Not for every visitor, but it helps a family visit. IRCC says the letter should give your details, the purpose and length of the trip, where you will stay and who pays, plus the host's details and proof of Canadian status. IRCC also says a letter of invitation does not guarantee that a visa will be issued."
      },
      {
        "question": "How long can I stay in Canada on a visit visa?",
        "answer": "Usually up to six months per entry. The border officer decides at each entry: if your passport is stamped with a date or you get a visitor record, you must leave by that date. The visa's expiry date is only the last day to enter. To stay longer, apply online to extend at least 30 days before your status ends."
      },
      {
        "question": "Do children need biometrics for a Canada visitor visa?",
        "answer": "No, children aged 13 or under when the application is submitted are exempt, and so are applicants aged 80 or over. Children still need their own application and visa fee. When a family applies together, the biometrics fee is capped at CAD 170 in total, even if only the parents give fingerprints and photos."
      },
      {
        "question": "Can Travelaxis apply for my Canada visa?",
        "answer": "No. Travelaxis is not an authorised Canadian immigration representative, so it does not advise on, complete or submit Canada applications. Its paid help for Canada is limited to translation, travel bookings and help scanning, uploading and navigating IRCC's online system. You can apply yourself free on canada.ca, or pay an IRCC-authorised representative."
      }
    ]
  },
  "usa": {
    "updated": "December 2026",
    "updatedIso": "2026-12-26",
    "intro": "To get a US B1/B2 visa from Pakistan, you fill in the online [DS-160 form](https://ceac.state.gov/genniv/), pay the [USD 185 visa application (MRV) fee](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html), book an appointment through the embassy's official scheduling partner at [ustraveldocs.com/pk](https://ustraveldocs.com/pk/en/), and attend an in-person interview at the [US Embassy in Islamabad or the US Consulate General in Karachi](https://pk.usembassy.gov/nonimmigrant-visas/). The officer decides mainly on your ties to Pakistan, your purpose of travel and your ability to pay for the trip; there is no fixed bank balance and no required document list beyond the passport, DS-160 confirmation page and fee receipt. If approved, Pakistani citizens usually receive a [multiple-entry visitor visa valid for up to 60 months with no extra issuance fee](https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country/Pakistan.html). Apply at least three months before you travel, because appointment waits are long.",
    "sections": [
      {
        "heading": "What do you need to know first about the US B1/B2 visa from Pakistan?",
        "content": "Last updated December 2026. Every fee, rule and step on this page was checked on official US government pages ([travel.state.gov](https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html) and the [US Embassy and Consulates in Pakistan](https://pk.usembassy.gov/nonimmigrant-visas/)) in December 2026. US visa rules changed several times in 2025 and 2026, so open the official link for each step on the day you apply. This guide is the process hub: the steps in order, where each one happens and what to prepare. For a wider look at US visa categories and what falls outside a documentation service, read our [USA visa from Pakistan guide](/blog/usa-visa-from-pakistan/).",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "The US visitor visa application (MRV) fee is [USD 185 per applicant](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html) as of December 2026, and it is non-refundable even if the visa is refused.",
              "Pakistani citizens pay [no visa issuance (reciprocity) fee for a B1, B2 or B1/B2 visa](https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country/Pakistan.html), and the visa can be valid for up to 60 months with multiple entries, as of December 2026.",
              "In Pakistan, visitor visa interviews take place at the [US Embassy in Islamabad and the US Consulate General in Karachi](https://pk.usembassy.gov/nonimmigrant-visas/), the two posts whose Nonimmigrant Visa Units the embassy describes; Lahore and Peshawar are not visa interview locations on that page.",
              "Appointments, fee payment and passport delivery in Pakistan are handled by the embassy's contractor through [ustraveldocs.com/pk](https://ustraveldocs.com/pk/en/), and the fee receipt stays valid for [365 days from the date it is issued](https://pk.usembassy.gov/nonimmigrant-visas/).",
              "Since 1 October 2025, almost all visitor visa applicants, [including children under 14 and adults over 79](https://travel.state.gov/en/newsroom/visas/2025/interview-waiver-update-sept-18-2025.html), need an in-person interview; the main exception is some B1/B2 renewals within 12 months of the old visa's expiry.",
              "Pakistan is [not on the US visa bond list](https://travel.state.gov/content/travel/en/News/visas-news/countries-subject-to-visa-bonds.html) and is not named in the [December 2025 entry-restriction proclamation](https://www.whitehouse.gov/presidential-actions/2025/12/restricting-and-limiting-the-entry-of-foreign-nationals-to-protect-the-security-of-the-united-states/), so Pakistani visitors apply under the normal rules as of December 2026."
            ]
          }
        ]
      },
      {
        "heading": "Who can apply for a B1/B2 visa, and what can you do on it?",
        "content": "The B1/B2 is the US visitor visa. According to the [State Department's visitor visa page](https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html), B-1 covers short business trips and B-2 covers tourism, and most Pakistanis receive a combined B1/B2 that allows both. B-1 activities include meeting business associates, attending a conference or convention, settling an estate and negotiating a contract. B-2 covers holidays, visiting friends or relatives, medical treatment, social events and short recreational courses that do not give academic credit.\n\nThe visa does not allow work of any kind, study for credit, paid performances, journalism or settling permanently in the US. If your real plan is to study, the B1/B2 is the wrong visa and the officer is trained to spot it. Giving birth in the US to obtain citizenship for the child is also [not allowed on a visitor visa](https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html).\n\nAnyone can apply who genuinely plans a temporary visit, can pay for it (personally or through a family member who supports them) and will return home afterwards. There is no minimum age, no minimum income and no requirement to have travelled before, although earlier travel to countries such as the UK, Schengen states or Canada helps show that you respect visa conditions.",
        "subsections": [
          {
            "title": "Common reasons Pakistanis apply for a B1/B2 visa",
            "items": [
              "Visiting children, siblings or parents who study, work or live in the US, including attending a graduation or a wedding.",
              "Tourism, for example New York, Washington, Orlando or the national parks, often combined with a visit to relatives.",
              "Business meetings, trade shows and conferences for owners and employees of Pakistani companies, where the Pakistani employer keeps paying the salary.",
              "Medical treatment at a US hospital, supported by a letter from the hospital, the doctor's diagnosis and proof of how the treatment will be paid for."
            ]
          }
        ]
      },
      {
        "heading": "How do you apply for a US B1/B2 visa from Pakistan, step by step?",
        "content": "You can do every step yourself on the official websites below. Nobody can sell you a guaranteed US visa or a guaranteed interview date. Only the consular officer decides, and the only official places to pay are the channels listed on [ustraveldocs.com/pk](https://ustraveldocs.com/pk/en/).",
        "steps": [
          "Check your passport. It should be valid for at least six months beyond the date you plan to leave the US, unless an exemption applies, as the [visitor visa page](https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html) explains. If it expires soon, renew it with the Directorate General of Immigration and Passports (DGI&P) first, because the visa is printed in the passport you interview with.",
          "Prepare a digital photo that meets the [State Department photo rules](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html): colour, taken in the last 6 months, plain white or off-white background, full face, neutral expression, both eyes open and no glasses. You upload it inside the DS-160.",
          "Fill in the [DS-160 online form](https://ceac.state.gov/genniv/) in English. Write down the application ID shown on the first page so you can return to a saved form. Each family member, children included, needs their own DS-160. If someone helps you fill it in, the [DS-160 FAQs](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/forms/ds-160-online-nonimmigrant-visa-application/ds-160-faqs.html) say that person must be named on the 'Sign and Submit' page, and you must click 'Sign Application' yourself (a parent signs for a child under 16). Print the confirmation page with the barcode.",
          "Create an account on [ustraveldocs.com/pk](https://ustraveldocs.com/pk/en/) and pay the USD 185 MRV fee for each applicant using the payment options shown there. Keep the receipt: according to the [US Embassy in Pakistan](https://pk.usembassy.gov/nonimmigrant-visas/), a payment is valid for 365 days from the receipt date, so you must book and attend within that year.",
          "Book the interview on the same site at Islamabad or Karachi. Choose the post you can reach easily; both process visitor visas. If you have an urgent, unforeseen need such as a medical emergency, the embassy explains that you can [request an expedited appointment](https://pk.usembassy.gov/nonimmigrant-visas/) after booking the first available date, under strict rules.",
          "Prepare your file (see the documents section below) and practise explaining your trip in a few clear sentences. Re-read your DS-160 so your answers match it exactly.",
          "Attend the interview. Arrive about 15 minutes before your time, as the [embassy asks](https://pk.usembassy.gov/nonimmigrant-visas/), with your passport, the DS-160 confirmation page, the appointment letter, the fee receipt and your supporting documents. The officer usually tells you the result at the window.",
          "If approved, the embassy keeps your passport and returns it with the visa through the document delivery service shown on [ustraveldocs.com/pk](https://ustraveldocs.com/pk/en/). If you are refused under section 214(b), you can reapply only with a new DS-160 and a new fee (see the refusal section).",
          "Before you travel, check the visa details (name, passport number, visa type, expiry date and entries). At the US airport, Customs and Border Protection (CBP) decides whether to admit you and for how long; that admission period is recorded on your [I-94 record](https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html) and is separate from the visa's expiry date."
        ]
      },
      {
        "heading": "How much does a US visit visa cost from Pakistan in rupees?",
        "content": "The only official US government charge for a Pakistani visitor visa is the USD 185 application fee. The [reciprocity table for Pakistan](https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country/Pakistan.html) shows no issuance fee for B1, B2 or B1/B2 visas. The fee is set in US dollars and charged per person, so a family pays it for every member, including babies.\n\nThe rupee amount depends on the exchange rate used on the day you pay, so the figures below are approximate. They use the State Bank of Pakistan's [weighted average customer selling rate of PKR 276.31 per US dollar on 18 December 2026](https://www.sbp.org.pk/assets/document/weighted-average-customer-exchange-rates-18-Decemeber-2026.pdf) and the Central Bank of the UAE's [fixed rate of AED 3.6725 per US dollar](https://centralbank.ae/media/s1hdr5ms/fx_sep26_en.pdf). Check the payment page for the exact amount before you pay.\n\nYou may read news about a separate USD 250 'visa integrity fee' created by a US law in 2025. We could not confirm on an official State Department page in December 2026 whether or how it is collected from applicants in Pakistan, so check the official [fees page](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html) before your interview rather than relying on social media posts.",
        "subsections": [
          {
            "title": "Worked examples of the official fee (approximate, December 2026)",
            "items": [
              "One adult: USD 185, about PKR 51,100 or about AED 679.",
              "A married couple: USD 370, about PKR 102,200 or about AED 1,359.",
              "A couple with two children: USD 740, about PKR 204,500 or about AED 2,718.",
              "Parents visiting a son or daughter (two applicants), refused once and reapplying: USD 740 in total, because each new application needs a new USD 185 fee for each person."
            ]
          },
          {
            "title": "Costs that are not government fees",
            "content": "Travel to Islamabad or Karachi for the interview, hotel nights if you live far from the post, photos, translation of Urdu documents into English, and any help from a consultant are your own costs. They are never part of the visa fee. If anyone asks you to pay extra for a 'confirmed' interview slot or an 'approved' visa, refuse: no such official service exists for Pakistan."
          }
        ]
      },
      {
        "heading": "What documents do you need for a US B1/B2 visa interview?",
        "content": "The [US Embassy in Pakistan](https://pk.usembassy.gov/nonimmigrant-visas/) says it has no specific list of supporting documents for visitor visas. You must bring the core documents below, and you should bring whatever documents prove what you say about your purpose, your money and your reasons to return. The [State Department](https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html) says evidence of the trip's purpose, your intent to leave the US afterwards and your ability to pay may be requested, and that an invitation letter or affidavit of support from a US relative is not needed, because you qualify on your own ties abroad.\n\nThe officer often asks for nothing at all and decides from your answers and your DS-160. Bring documents anyway, organised so you can hand over the right paper in seconds. Avoid thick files of irrelevant papers.",
        "subsections": [
          {
            "title": "Core documents for every applicant",
            "items": [
              "Current passport, plus old passports that show earlier visas and travel.",
              "DS-160 confirmation page with barcode.",
              "Appointment confirmation letter from ustraveldocs.com/pk.",
              "MRV fee payment receipt.",
              "A printed photo only if the DS-160 photo upload failed (the confirmation page then shows an X where the photo should be)."
            ]
          },
          {
            "title": "Salaried employee",
            "items": [
              "Employer letter on letterhead with your position, salary, joining date and approved leave dates.",
              "Recent salary slips and the bank statement your salary is paid into, so the officer can match the two.",
              "Tax returns or a tax certificate if you file with the Federal Board of Revenue (FBR)."
            ]
          },
          {
            "title": "Business owner",
            "items": [
              "Proof the business exists: registration with SECP or the relevant chamber, NTN certificate, or partnership deed.",
              "Business and personal bank statements showing regular activity, plus income tax returns.",
              "For a business trip: an invitation from the US company or event registration, and a short note on who pays for the trip."
            ]
          },
          {
            "title": "Housewife, student, retiree or child",
            "items": [
              "Housewife: marriage certificate (NADRA computerised copy), the husband's job or business documents and bank statement, and his letter if he pays for the trip but is not travelling.",
              "Student in Pakistan: enrolment letter, leave or holiday confirmation from the college or university, and the parent's financial documents.",
              "Retiree: pension book or pension bank credits, property documents and proof of family in Pakistan.",
              "Child under 18: birth certificate (NADRA B-form or CRC), and a consent letter from the parent who is not travelling."
            ]
          },
          {
            "title": "Visiting family in the US",
            "items": [
              "Copy of the relative's US passport, green card or valid visa status document, and their address in the US.",
              "A short letter from the relative explaining the visit, the dates and where you will stay (helpful but not required).",
              "Proof of the occasion if there is one, such as a graduation notice or wedding card."
            ]
          }
        ]
      },
      {
        "heading": "Why are US visit visas refused for Pakistanis, and how can you avoid it?",
        "content": "Most visitor visa refusals are under section 214(b) of US immigration law. According to the [State Department's visa denials page](https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/visa-denials.html), this means the officer was not satisfied that you qualify for the visa, usually because you did not show strong enough ties outside the US to overcome the legal presumption that every applicant intends to immigrate. A 214(b) refusal is not permanent and is not a ban. There is no appeal; you can reapply when you have new information or your circumstances have changed significantly, with a new DS-160, a new fee and a new interview.\n\nA different outcome is 221(g), which means the application is incomplete or needs administrative processing. If the officer asks for more documents, the denials page says you have one year to provide them before you must start again. The [US Embassy in Pakistan](https://pk.usembassy.gov/nonimmigrant-visas/) says most administrative processing is resolved within 60 days of the interview and asks applicants to wait at least 90 days before asking about status.",
        "subsections": [
          {
            "title": "Common refusal reasons and how to fix them",
            "items": [
              "Weak ties to Pakistan: show stable work, a running business, property, family duties or ongoing studies, and be able to describe them confidently.",
              "Unclear or changing purpose: give one clear plan (who you will visit, where, for how long) and make sure it matches your DS-160.",
              "Funds that do not fit your profile: a sudden large deposit before the interview raises questions; a steady salary or business history is more convincing than a big balance.",
              "Answers that sound memorised or come from an agent's script: speak in your own words, briefly and honestly.",
              "Long or open-ended trips: a visit of several months with no job to return to looks like immigration risk; plan a stay that fits your leave.",
              "Earlier immigration problems: an overstay voids the visa under [section 222(g)]({TS}) and affects future applications; disclose past refusals truthfully on the DS-160."
            ]
          },
          {
            "title": "Short checklist before your interview",
            "items": [
              "DS-160 answers checked against your documents (dates, employer, salary, travel history).",
              "Fee receipt and appointment letter printed.",
              "Passport valid for at least six months beyond your trip.",
              "Two or three key documents that prove your ties, on top of the file.",
              "A one-sentence answer ready for 'Why are you going?' and 'When will you come back?'."
            ]
          }
        ]
      },
      {
        "heading": "How long is the wait for a US visa appointment from Pakistan?",
        "content": "Appointment availability changes every month, so check the State Department's [global visa wait times tool](https://travel.state.gov/global-visa-wait-times) for Islamabad and Karachi before you plan anything. The tool was last updated on 18 December 2026 when we checked it. The US Embassy in Pakistan advises applying [at least three months before](https://pk.usembassy.gov/nonimmigrant-visas/) your travel date, and in practice many applicants book much further ahead.\n\nThe State Department now asks applicants to apply [in their country of nationality or residence](https://travel.state.gov/en/newsroom/visas/2026/adjudicating-nonimmigrant-visa--niv--applicants-in-their-country.html). Fees paid for applications made elsewhere are not refunded, and those applicants should expect much longer waits. For a Pakistani citizen living in Pakistan, that means Islamabad or Karachi. Booking in a third country where you do not live is not a shortcut.\n\nDo not buy non-refundable tickets until the visa is in your passport. If your application goes into administrative processing, you cannot speed it up by paying anyone.",
        "subsections": [
          {
            "title": "Timing tips",
            "items": [
              "For summer visits or a graduation in May or June, start the DS-160 and book the earliest slot as soon as you know the dates.",
              "Re-check ustraveldocs.com/pk for earlier slots that open when other applicants cancel.",
              "Your fee receipt is valid for 365 days, so pay only when you are ready to book."
            ]
          }
        ]
      },
      {
        "heading": "If you live in the UAE",
        "content": "Pakistani citizens who live legally in the UAE can apply at the US Embassy in Abu Dhabi or the US Consulate General in Dubai, because the [State Department's residence rule](https://travel.state.gov/en/newsroom/visas/2026/adjudicating-nonimmigrant-visa--niv--applicants-in-their-country.html) allows you to apply in your country of residence, as long as you can prove that residence (your Emirates ID and UAE residence visa). The process is the same: DS-160, USD 185 fee (about AED 679 at the fixed rate), booking and an in-person interview.\n\nWhen we checked the [global visa wait times tool](https://travel.state.gov/global-visa-wait-times) on its 18 December 2026 update, the next available B1/B2 appointment was shown as 10 months in Abu Dhabi and 10.5 months in Dubai, so plan well ahead. Bring your UAE employer letter, salary certificate and UAE bank statement as well as your ties to Pakistan, because the officer will want to see why you will return to your life in the UAE. If you are visiting Pakistan only briefly, do not book in Islamabad or Karachi unless you are actually resident in Pakistan.\n\nUAE-specific Dubai visit visa questions are covered on our [UAE visit visa page](/visit-visa/uae/)."
      },
      {
        "heading": "What happens after you get the US visa?",
        "content": "A visa lets you travel to a US port of entry and ask to be admitted; it does not guarantee entry. The CBP officer at the airport decides and records your permitted stay on the I-94. Carry the same kind of documents you took to the interview, plus your return ticket and the address where you will stay.\n\nDo not overstay. The [visitor visa page](https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html) explains that staying beyond your authorised period voids the visa, including a multiple-entry visa, and you will usually have to apply again in Pakistan. If you need more time for a genuine reason, such as a medical emergency, you must apply to US Citizenship and Immigration Services (USCIS) before your I-94 date passes.\n\nA valid US visa can also help elsewhere: some countries give easier entry to Pakistanis who hold one. For example, see our guide to the [Turkey e-Visa for Pakistanis with a UK, US or Schengen visa](/blog/turkey-e-visa-for-pakistani-with-uk-us-schengen-visa/).\n\nWhen your visa expires, you may not need an interview to renew it: the [September 2025 interview waiver update](https://travel.state.gov/en/newsroom/visas/2025/interview-waiver-update-sept-18-2025.html) allows some B1/B2 renewals without an interview if you apply in your country of nationality or residence within 12 months of the old visa's expiry, the old visa was issued for full validity, you were at least 18 when it was issued, and you have never been refused (or the refusal was overcome). The officer can still ask you to come in."
      },
      {
        "heading": "Do recent US visa changes affect Pakistani visitors?",
        "content": "Several 2025 and 2026 changes made headlines in Pakistan. Here is what the official pages say, as of December 2026.",
        "subsections": [
          {
            "title": "What changed and what did not",
            "items": [
              "Immigrant visa pause: Pakistan was among 75 countries whose immigrant visa issuance was paused from 21 January 2026. The State Department's page says this applied to [immigrant visas only, not tourist visas](https://travel.state.gov/en/newsroom/visas/2026/immigrant-visa-processing-updates-for-nationalities-at-high-risk-of-public-benefits-usage.html), and that the pause has not been in effect since 21 August 2026.",
              "Entry-restriction proclamation: the [December 2025 proclamation](https://www.whitehouse.gov/presidential-actions/2025/12/restricting-and-limiting-the-entry-of-foreign-nationals-to-protect-the-security-of-the-united-states/) restricts nationals of a list of countries; Pakistan is not on its full or partial lists.",
              "Visa bonds: the State Department's [visa bond list](https://travel.state.gov/content/travel/en/News/visas-news/countries-subject-to-visa-bonds.html) requires bonds of USD 10,000 to 20,000 from nationals of about 50 countries; Pakistan is not one of them.",
              "Interviews: since [1 October 2025](https://travel.state.gov/en/newsroom/visas/2025/interview-waiver-update-sept-18-2025.html), children and older applicants generally need an interview too, so plan to bring every family member to the appointment.",
              "Country of residence: since the State Department's [residence guidance](https://travel.state.gov/en/newsroom/visas/2026/adjudicating-nonimmigrant-visa--niv--applicants-in-their-country.html), applying outside the country where you live means a longer wait and fees that cannot be refunded or transferred."
            ]
          }
        ]
      },
      {
        "heading": "Can Travelaxis help with a US visit visa application?",
        "content": "You can apply on your own through the official sites above, and many applicants do. Travelaxis is a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8). For US B1/B2 applicants we help check the DS-160 for consistency, organise supporting documents and explain what the interview usually covers; see our [US visa documentation service](/services/usa-visa-from-pakistan/). We do not file petitions with USCIS, we are not a US immigration lawyer, and nobody, including us, can promise a visa or an interview date. Your fee is paid only through the official channels. A clear [cover letter or trip summary](/blog/cover-letter-for-visit-visa-sample-pakistan/) can help you organise your own story before the interview, even though the officer may not read it."
      }
    ],
    "faqs": [
      {
        "question": "How much is the US visit visa fee from Pakistan?",
        "answer": "The US B1/B2 application fee is USD 185 per person as of December 2026, about PKR 51,100 at the State Bank of Pakistan rate of 18 December 2026. Pakistanis pay no extra issuance fee. The fee is non-refundable, even if you are refused, and each family member pays separately."
      },
      {
        "question": "Where is the US visa interview held in Pakistan?",
        "answer": "Visitor visa interviews are held at the US Embassy in Islamabad and the US Consulate General in Karachi. You choose the post when you book on ustraveldocs.com/pk. The embassy's nonimmigrant visa page describes visa units in these two cities only, so do not plan an interview in Lahore or Peshawar."
      },
      {
        "question": "How much bank balance is required for a US visit visa from Pakistan?",
        "answer": "There is no official minimum bank balance. The officer checks whether your money fits your job, business and trip plan, and whether you can pay for the visit yourself or through a family member. A steady salary or business history is more convincing than a large deposit made just before the interview."
      },
      {
        "question": "Do children need to attend the US visa interview?",
        "answer": "Generally yes. Since 1 October 2025 the State Department requires an in-person interview for almost all visitor visa applicants, including children under 14 and adults over 79. Each child needs a separate DS-160 and fee. Check your appointment letter for any instruction the embassy gives for your case."
      },
      {
        "question": "How long is a US visit visa valid for Pakistanis?",
        "answer": "Under the US reciprocity schedule for Pakistan, a B1, B2 or B1/B2 visa can be issued for up to 60 months with multiple entries, as of December 2026. The officer can issue a shorter visa. Each stay is decided separately by Customs and Border Protection at the US airport and shown on your I-94."
      },
      {
        "question": "Can I reapply after a US visa refusal under 214(b)?",
        "answer": "Yes. A 214(b) refusal is not permanent and there is no appeal, but you can reapply with a new DS-160, a new USD 185 fee and a new interview. Reapply when something has genuinely changed, such as a new job, stronger finances or a clearer purpose, and be ready to explain what is different."
      },
      {
        "question": "Can a Pakistani living in Dubai apply for a US visa in the UAE?",
        "answer": "Yes, if you live legally in the UAE and can prove it with your Emirates ID and residence visa. Apply at the US Embassy in Abu Dhabi or the Consulate General in Dubai. In December 2026 the official tool showed the next B1/B2 appointment about 10 months away in Abu Dhabi and 10.5 months in Dubai."
      },
      {
        "question": "Is an invitation letter required for a US visit visa?",
        "answer": "No. The State Department says an invitation letter or affidavit of support from a US relative is not needed, because you must qualify on your own ties to Pakistan. A short letter from your relative can still help explain the visit, the dates and where you will stay, so bring it if you have it."
      }
    ]
  },
  "schengen": {
    "updated": "December 2026",
    "updatedIso": "2026-12-25",
    "intro": "To get a Schengen visa from Pakistan, you apply to the embassy of the one Schengen country where you will spend the most days, through that country's own appointment system or its visa centre in Pakistan, with a passport, an application form, a photo, travel medical insurance of at least EUR 30,000, and proof of your purpose, funds and return. The visa fee is [EUR 90 for adults and EUR 45 for children aged 6 to 12](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en), usually collected in rupees, and most centres add their own service charge. You can apply up to 6 months before your trip and at least 15 days before it, and the normal decision time is 15 days. One visa lets you move across all 29 Schengen countries for up to 90 days in any 180-day period.",
    "sections": [
      {
        "heading": "What do you need to know first about a Schengen visa from Pakistan?",
        "content": "Last updated December 2026. We checked every rule, fee and visa centre on this page on official EU, embassy and visa-centre pages in December 2026. Embassies change their partners and fees without much notice (France changed its visa centre in November 2026), so open the official link for your country on the day you apply. The Germany-specific details, such as the German waiting list and Videx form, are further down this page; this guide covers the whole Schengen route.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "Schengen visa fee: [EUR 90 for an adult and EUR 45 for a child aged 6 to 12](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en) as of December 2026, raised from EUR 80 and EUR 40 [on 11 June 2024](https://home-affairs.ec.europa.eu/news/schengen-visa-fee-increased-11-june-2024-2024-06-13_en); the Swiss Embassy's visa centre lists children under 6 as free.",
              "Where to apply: at the consulate of the country you will visit or, for a multi-country trip, [the country where you will spend the longest time](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en); if the stays are equal, the country you enter first.",
              "When to apply: [no earlier than 6 months and at least 15 days before your journey](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en), according to the European Commission.",
              "Processing time: the normal decision time is [15 days, which can be extended to up to 45 days](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en) if the consulate needs more checks or documents.",
              "Insurance: travel medical insurance must cover [at least EUR 30,000 in all Schengen countries for the entire stay](https://www.netherlandsworldwide.nl/visa-the-netherlands/requirements-insurance-schengen-visa), including hospital care and repatriation.",
              "Length of stay: a short-stay Schengen visa allows [up to 90 days in any 180-day period](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en) across the 29 Schengen countries, which all apply the same visa rules."
            ]
          }
        ]
      },
      {
        "heading": "Which embassy should you apply to for a Schengen visa from Pakistan?",
        "content": "There is no single Schengen embassy. The [European Commission's rule](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en) is simple: if you visit one country, apply to that country; if you visit several, apply to the country where you will spend the most nights; if the nights are equal, apply to the country where you will first enter the Schengen area. You must also apply at the mission responsible for the place where you legally live, so a Pakistani living in Lahore applies in Pakistan, while a Pakistani living in Dubai applies in the UAE.\n\nTwo worked examples make this clear. A family from Faisalabad planning 6 nights in Paris and 3 nights in Rome applies to France, even if their flight lands in Rome. A couple from Karachi spending 4 nights in Amsterdam and 4 nights in Brussels, flying into Amsterdam first, applies to the Netherlands, because the stays are equal and the Netherlands is the first entry point. Choosing a country only because its appointments are faster, and then spending most of the trip elsewhere, is a common reason for refusal, and it can cause problems at the border too. If the plan changes after the visa is issued, keep your bookings and be ready to explain why."
      },
      {
        "heading": "Which visa centre does each Schengen country use in Pakistan?",
        "content": "Each Schengen country decides how it takes applications in Pakistan. Some embassies receive files themselves after an online registration; others use an external company such as VFS Global, Gerry's, TLScontact, BLS or GVC. The [European Commission notes](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en) that visa service centres collect applications for consulates in some cases and may charge an additional fee. The company only collects your file, fingerprints and fee: the embassy alone decides the visa. The list below shows what each official page said in December 2026.",
        "subsections": [
          {
            "title": "Where residents of Pakistan submit Schengen applications (December 2026)",
            "items": [
              "Germany: register free of charge on the [waiting list of the Embassy in Islamabad or the Consulate General in Karachi](https://pakistan.diplo.de/pk-en/service/visa-shortterm-1673126); appointments are given in order of registration and you then submit at the mission itself.",
              "France: applications are [examined by the French Embassy in Islamabad](https://france-visas.gouv.fr/en/web/france-visas/pakistan) and appointments are booked online only through TLScontact, which [replaced AEG from 16 November 2026](https://pk.diplomatie.gouv.fr/en/travelling-to-france/schedule-appointment-applying-visa-tlscontact); passports are returned at the TLScontact centre in Islamabad.",
              "Italy: the Italian missions use [BLS-Intiana](https://ambislamabad.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/dove-chiedere-un-visto/); residents of Islamabad, Lahore, Multan and Faisalabad apply under the Embassy in Islamabad, while residents of Karachi and Quetta fall under the Consulate General in Karachi, and appointments are booked on the [BLS-Intiana website](https://ambislamabad.esteri.it/en/news/dall_ambasciata/2026/07/want-to-apply-for-an-italian-visa-heres-how-to-book-an-appointment/).",
              "Netherlands: submit at the [VFS Global centre in Islamabad, Karachi or Lahore](https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan) after booking online with VFS; the Dutch government warns that any other way of getting an appointment is a scam.",
              "Belgium (also for Luxembourg): short-stay visas are processed [exclusively through VFS/Gerry's](https://pakistan.diplomatie.belgium.be/en/travel-belgium/visa-belgium-and-grand-duchy-luxembourg) at centres in [Islamabad, Lahore and Karachi](https://pakistan.diplomatie.belgium.be/en/travel-belgium/visa-belgium-and-grand-duchy-luxembourg/addresses-vfsgerrys-international-visa-drop-box).",
              "Greece: since 15 June 2026, appointments are [booked online only](https://www.mfa.gr/missionsabroad/en/pakistan-en/news/announcement--visa-appointments.html) for the Global Visa Center World (GVC) centres in [Islamabad and Lahore](https://pk-gr.gvcworld.eu/en/choose-your-location), where Schengen files are taken on Thursdays and Fridays.",
              "Switzerland: [Gerry's offices accept short-stay Schengen applications](https://visa.vfsglobal.com/one-pager/switzerland/pakistan/english/) for the Swiss Embassy, which gives a usual processing time of 15 working days.",
              "Sweden: Pakistani nationals and others living legally in Pakistan [apply in Islamabad](https://www.swedenabroad.se/en/about-sweden-non-swedish-citizens/pakistan/going-to-sweden/visiting-sweden/) through VFS Global; the Swedish honorary consulates in Lahore and Karachi [do not accept visa applications](https://www.swedenabroad.se/en/embassies/pakistan-islamabad/current/news/if-you-need-to-apply-for-a-visa-you-can-now-do-so-in-islamabad/).",
              "Poland: you apply at the [consular office of the Embassy in Islamabad](https://www.gov.pl/web/pakistan-en/c-type-schengen-visa) after registering on the e-konsulat system, with no walk-in submissions.",
              "Austria: short-stay files go to the [Austria Visa Application Centre run by VFS Global](https://visa.vfsglobal.com/one-pager/austria/pakistan/english/), which lists a service fee of EUR 37.50 (PKR 12,038) per application, paid in cash, on top of the visa fee.",
        "Portugal: the Embassy in Islamabad says all applications go [exclusively to its external provider, Gerry's](https://islamabad.embaixadaportugal.mne.gov.pt/en/consular-section/visas), and appointments are requested by email to the embassy's consular section; Portugal's foreign ministry lists the [VFS centres in Islamabad, Lahore and Karachi](https://vistos.mne.gov.pt/en/short-stay-visas-schengen/external-service-providers).",
        "Norway: since March 2026, applications are [submitted through VFS Global/Gerry's in Islamabad, Lahore and Karachi](https://www.norway.no/en/pakistan/norway-pakistan/news-events/resuming-visa-operations-in-pakistan-24.03.2026/) after booking online and paying the service fee, and they are [decided by the Norwegian visa hub in Abu Dhabi](https://www.norway.no/en/pakistan/services-info/central-visa-handling/).",
        "Denmark: you [register and pay online, then book with VFS](https://visa.vfsglobal.com/one-pager/denmark/pakistan/english/), and all applications are submitted at [Gerry's Visa Service Center](https://pakistan.um.dk/en/travel-and-residence/visa/faq), where biometrics are taken in Islamabad, Karachi and Lahore.",
        "Finland: [Finland has no mission in Pakistan](https://finlandabroad.fi/web/pak/frontpage) and is represented by the Netherlands, so you [apply for a Finland Schengen visa at the Netherlands' VFS centres](https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan) in Islamabad, Karachi or Lahore.",
        "Spain: the Embassy of Spain in Islamabad says Schengen applications are [submitted in person at the BLS offices in Islamabad, Karachi and Lahore](https://www.exteriores.gob.es/Embajadas/islamabad/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Pakist%C3%A1n&scd=156&scs=Visado+de+estancia+%28visado+Schengen%29), and appointments are booked on the [Spain visa centre website, thespainvisa.com](https://www.exteriores.gob.es/Embajadas/islamabad/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Pakist%C3%A1n&scd=156&scs=Lugar+de+presentaci%C3%B3n+de+solicitudes+de+visado), which also carries the form and the document list."
            ]
          },
          {
            "title": "How the official PKR fee is set",
            "content": "The EU fixes the fee in euros, and each mission converts it into rupees. The German Mission says fees are [due in PKR at the current exchange rate and paid in cash at the counter](https://pakistan.diplo.de/pk-en/service/2208622-2208622). The Swiss Embassy's visa centre page lists [EUR 90 as PKR 31,000 and EUR 45 as PKR 15,500](https://visa.vfsglobal.com/one-pager/switzerland/pakistan/english/), plus a service charge of PKR 5,664 (EUR 17.70) per application, while the Polish Embassy lists its Schengen application at [PKR 29,597](https://www.gov.pl/web/pakistan-en/c-type-schengen-visa), the Portugal visa centre page at [PKR 29,590](https://www.vfsglobal.com/one-pager/portugal/pakistan/english/index.html) and the Austria visa centre page at [PKR 28,890](https://visa.vfsglobal.com/one-pager/austria/pakistan/english/). So the same EUR 90 can cost a slightly different rupee amount at different embassies. Budget for the fee, the centre's service charge and any optional extras such as courier or SMS updates, and remember the visa fee is not refunded if the visa is refused."
          }
        ]
      },
      {
        "heading": "What documents are required for a Schengen visa from Pakistan?",
        "content": "The European Commission lists the same core documents for every Schengen country: a passport, the application form, a photo, medical insurance, supporting documents for your purpose, money, accommodation and intention to return, and your fingerprints. It also says [consulates may ask for additional documents](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en), which is why each embassy publishes its own checklist. Read the checklist for your country line by line. The German Mission, for example, warns that an application [can be rejected immediately](https://pakistan.diplo.de/pk-en/service/3-tourist-visa-seite-1673122) if a required document is missing.",
        "subsections": [
          {
            "title": "Core documents for every Schengen country",
            "items": [
              "Passport: [valid for at least 3 months after you leave the Schengen area](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en) (for a multiple-entry visa, after you leave the last time), with your old passports and visas attached if the checklist asks for them.",
              "Application form: the online or printed form of the country you apply to, completed, printed if required and signed.",
              "Photo: a recent passport-style photo that meets the ICAO standard; check the size and number of photos on your embassy's checklist.",
              "Travel medical insurance: [minimum cover of EUR 30,000](https://pakistan.diplo.de/pk-en/service/6-health-insurances-seite/1673134) for medical costs, hospital care and repatriation, valid in all Schengen countries for the whole trip; France accepts only insurers on its approved list.",
              "Proof of purpose: hotel bookings and a day-by-day plan for tourism, or an invitation letter and the host's ID or residence permit for a family visit.",
              "Return flight reservation: a reservation showing entry and exit dates that match the form; most embassies do not ask you to buy the ticket before the visa.",
              "Proof of funds: personal bank statements, often for the [past six months, with salary slips for the last three months](https://pakistan.diplo.de/pk-en/service/3-tourist-visa-seite-1673122), plus a sponsor's statements and letter if someone else pays.",
              "Proof of ties to Pakistan: employer letter and leave approval (NOC), business registration, student letter, property papers or family documents.",
              "Civil documents: CNIC copy, NADRA Family Registration Certificate, and marriage or birth certificates where family members travel or sponsor.",
              "Previous visas and refusals: copies of earlier Schengen, UK, US or other visas, and any refusal letters, which must be disclosed."
            ]
          },
          {
            "title": "Extra documents by applicant type",
            "items": [
              "Salaried employee: employer letter on letterhead with designation, salary, joining date and approved leave dates, the last three to six salary slips, and a salary account statement showing those credits.",
              "Business owner: SECP or chamber registration, NTN certificate, recent tax returns, and both business and personal bank statements, so the officer can see where the trip money comes from.",
              "Housewife or homemaker: the husband's employer letter or business papers and bank statements, the Nikah Nama, and a short sponsorship letter; any savings or property in her own name helps show ties.",
              "Student: an enrolment letter, a no-objection letter from the institution for the travel dates, and the parent's sponsorship letter, bank statements and income proof.",
              "Retired parent visiting children: pension book or pension bank credits, property papers, and the child's invitation, residence permit and income proof if the child is paying.",
              "Children under 18: birth certificate or B-form, a copy of both parents' CNICs and, when a child travels with one parent or without parents, a consent letter from the parent who is not travelling."
            ]
          }
        ]
      },
      {
        "heading": "How do you apply for a Schengen visa from Pakistan, step by step?",
        "steps": [
          "Choose the right country. Count the nights of your plan and apply to the country with the most nights, or the first entry country if the nights are equal ([European Commission rule](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en)).",
          "Open that country's official page for Pakistan. Use the links in the visa centre list above, not a link from social media or a search advert, and download the checklist for your purpose (tourism, family visit or business).",
          "Book the appointment yourself. Register on the embassy system (Germany, Poland) or the official visa centre site (TLScontact, VFS Global, Gerry's, BLS-Intiana, GVC). You can book [up to 6 months ahead and must apply at least 15 days before travel](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en); in summer, book as early as the system allows.",
          "Fill in the application form. Make sure your name, passport number, employer, salary and travel dates match your documents exactly, then print and sign it if the country asks for a printout.",
          "Prepare the file in the order of the checklist. Put the form, passport, photo, insurance and appointment letter first, then purpose, funds and ties. Add English translations for Urdu documents if the checklist asks for them.",
          "Attend the appointment and give fingerprints. Fingerprints are taken when you submit, unless they were [taken for an earlier Schengen visa within the last 59 months](https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan); pay the visa fee and the service charge.",
          "Track the application and wait for the decision. The normal period is [15 days, extendable to 45](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en); France says a short-stay visa takes [about 15 days on average after the interview](https://france-visas.gouv.fr/en/web/france-visas/pakistan). Do not travel on non-refundable bookings until you have the visa.",
          "Collect your passport and check the visa sticker. Check the dates, the number of entries and the number of days allowed. If it is refused, you will be [told the reasons and how to appeal](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en) in the refusal letter."
        ]
      },
      {
        "heading": "How much bank balance is needed for a Schengen visa from Pakistan?",
        "content": "No single Schengen rule sets one bank balance for every applicant. The officer checks that you have enough money for the whole stay and the return journey, so the figure depends on the country, the length of the trip and who pays. What every embassy looks at is whether the balance is believable. Germany asks for [bank statements of the past six months and salary slips of the last three months](https://pakistan.diplo.de/pk-en/service/3-tourist-visa-seite-1673122), and Poland asks for [original bank statements of the last six months](https://www.gov.pl/web/pakistan-en/c-type-schengen-visa).\n\nA worked example: a salaried applicant in Lahore earning PKR 250,000 a month, with salary credited on the 1st of each month and a balance that rises slowly over six months, tells a clear story. The same applicant with a balance of PKR 200,000 that jumps to PKR 2,000,000 a week before the appointment raises questions, because the officer cannot see where the money came from. If you received a large amount, such as a property sale, a committee payout or a gift from a brother abroad, keep the paper trail (sale deed, bank transfer receipt or gift letter) and explain it in your cover letter. A sponsor must show their own relationship to you, their income, and a statement that they will pay. Our [Schengen visa rejection reasons guide](/blog/schengen-visa-rejection-reasons-pakistani-applicants/) explains how the money doubts appear on refusal letters."
      },
      {
        "heading": "Why are Schengen visas refused for Pakistani applicants, and how can you fix it?",
        "content": "Most refusals come from the same few doubts. Each one has a practical fix that you can apply before you submit.",
        "subsections": [
          {
            "title": "Common refusal reasons and fixes",
            "items": [
              "Purpose not justified: the plan is vague or the bookings do not match the form. Fix: give a day-by-day itinerary, matching hotel bookings or a host's invitation, and dates that are the same on every document.",
              "Not enough money shown: low balance, sudden deposits or no proof of income. Fix: show six months of normal account activity, salary slips or tax records, and explain any large credit with documents.",
              "Doubt that you will return: no clear job, business or family ties in Pakistan. Fix: add an employer letter with approved leave, business tax papers, property documents or proof of dependants at home.",
              "Wrong country: you applied to one country but most of the trip is in another. Fix: apply to the country of your longest stay, as the EU rule requires.",
              "Insurance problems: cover below EUR 30,000, wrong dates or an insurer the embassy does not accept. Fix: buy a policy that covers every Schengen country for the whole trip, from an insurer on the embassy's list.",
              "Missing or doubtful documents: an unsigned passport, an outdated form or a letter that cannot be verified. Fix: follow the embassy checklist exactly and never submit a document you cannot stand behind, because false documents can lead to a refusal and an entry ban."
            ]
          },
          {
            "title": "Can you appeal a Schengen refusal?",
            "content": "The refusal letter states the reasons and the remedy available, with its deadline. Appeal routes differ by country: Germany, for example, [ended its remonstration procedure for visa refusals from 1 July 2025](https://pakistan.diplo.de/pk-en/service/2208622-2208622), so the letter tells you which legal route remains. For many applicants whose file was weak, a new, stronger application that answers each reason is quicker than an appeal. Disclose the earlier refusal on the new form and include a copy."
          }
        ]
      },
      {
        "heading": "When should you apply for a Schengen visa from Pakistan for summer or Eid travel?",
        "content": "Apply as early as the rules allow. Applications are accepted [up to 6 months before the journey](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en), and appointment demand in Pakistan rises sharply before the European summer and around Eid and school holidays. For a trip in July, start checking appointments in January or February. Germany's waiting list gives appointments [in order of registration](https://pakistan.diplo.de/pk-en/service/visa-shortterm-1673126), so the date you register matters more than the date you finish your file.\n\nA practical timeline for a family planning a July holiday: choose the country and register for an appointment in February; collect employer letters, bank statements and NADRA documents in March; buy insurance and make refundable hotel and flight reservations a week before the appointment; and submit in April or May. That leaves room for a 15-day decision, a possible extension to 45 days, and even a second application if the first is refused. Never buy non-refundable tickets before the visa is in your passport."
      },
      {
        "heading": "If you live in the UAE, can you apply for a Schengen visa from Pakistan?",
        "content": "Usually not. The European Commission says you apply at the consulate responsible for [the country where you are legally resident](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en). A Pakistani living in Dubai, Sharjah or Abu Dhabi with a valid UAE residence visa applies at the visa centre in the UAE, not in Pakistan, and a short visit home does not change that. The UAE route has different centres, fees in dirhams and a residence-visa validity rule, so we cover it in a separate guide: [Schengen visa from Dubai for Pakistani passport holders](/blog/schengen-visa-from-dubai/). If you have moved back to Pakistan for good, apply in Pakistan and include proof that you now live there, such as a cancelled UAE visa."
      },
      {
        "heading": "Can you apply for a Schengen visa without an agent?",
        "content": "Yes. Every route in this guide can be done directly through the embassy or its official visa centre, and the visa fee is paid only to the mission or its centre. Embassies warn against shortcuts: the Netherlands says [paying money to get an appointment is a scam](https://www.netherlandsworldwide.nl/making-appointment/pakistan), Italy says visa appointments should never be purchased, and Belgium advises [caution when using agents or consultants](https://pakistan.diplomatie.belgium.be/en/travel-belgium/visa-belgium-and-grand-duchy-luxembourg). Nobody can buy you a guaranteed Schengen visa, a confirmed approval or a job on a visit visa. If someone offers that, walk away.\n\nTravelaxis is a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8). We help you choose the right country, check your form and bookings against the embassy checklist, present your bank statements and sponsor papers clearly, and draft your cover letter. We do not sell appointments, and the embassy alone decides your visa. If your case is simple, you can apply on your own using the official links above; if you want your file reviewed first, message us on WhatsApp with your travel dates and main destination."
      },
      {
        "heading": "Schengen country guides for applicants in Pakistan",
        "subsections": [
          {
            "title": "Country-by-country guides",
            "items": [
              "[Germany family visit visa from Pakistan](/blog/germany-family-visit-visa-from-pakistan/)",
              "[France visa appointment through TLScontact in Pakistan](/blog/france-visa-appointment-tlscontact-pakistan/)",
              "[Italy visit visa from Pakistan](/blog/italy-visit-visa-from-pakistan-requirements/)",
              "[Spain visit visa from Pakistan](/blog/spain-visit-visa-from-pakistan-requirements/)",
              "[Netherlands family visit visa from Pakistan](/blog/netherlands-family-visit-visa-from-pakistan/)",
              "[Belgium visit visa from Pakistan](/blog/belgium-visit-visa-from-pakistan-requirements/)",
              "[Greece visit visa from Pakistan](/blog/greece-visit-visa-from-pakistan-requirements/)",
              "[Switzerland visit visa from Pakistan](/blog/switzerland-visit-visa-from-pakistan-requirements/)",
              "[Portugal visit visa from Pakistan](/blog/portugal-visit-visa-from-pakistan-requirements/)",
              "[Austria visit visa from Pakistan](/blog/austria-visit-visa-from-pakistan-requirements/)",
              "[Sweden visit visa from Pakistan](/blog/sweden-visit-visa-from-pakistan-requirements/)",
              "[Norway visit visa from Pakistan](/blog/norway-visit-visa-from-pakistan-requirements/)",
              "[Denmark visit visa from Pakistan](/blog/denmark-visit-visa-from-pakistan-requirements/)",
              "[Finland visit visa from Pakistan](/visit-visa/finland/)",
              "[Poland visit visa from Pakistan](/blog/poland-visit-visa-from-pakistan-requirements/)",
              "[Estonia visit visa from Pakistan](/visit-visa/estonia/)",
              "[Lithuania visit visa from Pakistan](/visit-visa/lithuania/)",
              "[The EU Entry/Exit System (EES) for Pakistani travellers](/blog/eu-entry-exit-system-ees-pakistan-travelers/)",
              "[Cover letter for a visit visa: free sample](/blog/cover-letter-for-visit-visa-sample-pakistan/)"
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "How much is the Schengen visa fee in Pakistan?",
        "answer": "The Schengen visa fee is EUR 90 for adults and EUR 45 for children aged 6 to 12, as of December 2026. Embassies collect it in rupees at their own rate, for example PKR 31,000 at the Swiss Embassy's visa centre and PKR 29,597 at the Polish Embassy. Visa centres add their own service charge."
      },
      {
        "question": "Which Schengen country is easiest for Pakistani applicants?",
        "answer": "No Schengen country is officially easier, and all 29 apply the same visa rules. You must apply to the country where you will spend the most days, not the one you think is easiest. Applying to a country you barely plan to visit can lead to refusal, so build a real itinerary and apply to its main destination."
      },
      {
        "question": "How long does a Schengen visa take from Pakistan?",
        "answer": "The normal decision time is 15 days from the day you submit, and it can be extended to up to 45 days if the consulate needs more checks. France gives an average of about 15 days after the interview. Waiting for an appointment can take much longer in peak season, so register as early as the rules allow."
      },
      {
        "question": "Can I apply for a Schengen visa without an appointment?",
        "answer": "No. Every embassy in Pakistan needs a booked appointment or a waiting-list registration, and Poland and Greece say they accept no walk-ins or other booking methods. Book only on the embassy's own system or its official visa centre website. Paying a third party for a 'confirmed' slot is a scam the embassies warn about."
      },
      {
        "question": "Is travel insurance mandatory for a Schengen visa from Pakistan?",
        "answer": "Yes. You need travel medical insurance with at least EUR 30,000 of cover for medical costs, hospital care and repatriation, valid in all Schengen countries for the whole trip. France accepts only insurers on its approved list, and Germany publishes a list of Pakistani insurers, so check your embassy's page before you buy."
      },
      {
        "question": "Can a housewife get a Schengen visa from Pakistan?",
        "answer": "Yes. A housewife usually applies with her husband as sponsor. Include the Nikah Nama, the husband's employer letter or business papers, his bank statements and a sponsorship letter. Any savings, property or family responsibilities in Pakistan help show that she will return, and the whole family's plans should match on every form."
      },
      {
        "question": "Can I visit other countries on a Schengen visa from one embassy?",
        "answer": "Yes. A Schengen visa is generally valid for every country in the Schengen area for up to 90 days in any 180-day period. You still have to apply to the country where you will spend the most time, and the visa sticker shows any limit on the countries or days it covers."
      },
      {
        "question": "Do UAE residents apply for a Schengen visa in Pakistan?",
        "answer": "No, in most cases. You apply where you legally live, so a Pakistani with a valid UAE residence visa applies at the visa centre in the UAE. Applying in Pakistan only makes sense if you have moved back for good and can prove it, for example with a cancelled UAE residence visa."
      }
    ]
  },
  "uk": {
    "updated": "December 2026",
    "updatedIso": "2026-12-24",
    "intro": "The UK visit visa requirements for Pakistan are a passport valid for your whole stay, an online Standard Visitor visa application with the [£135 fee for a stay of up to 6 months](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa), and documents that prove you will leave the UK at the end of your trip and can pay for it yourself or through a sponsor. Pakistani citizens must get the visa before they travel, because the UK's new ETA is only for non-visa nationals. You apply on GOV.UK, give your fingerprints and photo at a UK visa application centre, and usually get a decision [within 3 weeks](https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk). There is no official minimum bank balance: the officer judges whether your money, job and family ties make your plan believable.",
    "sections": [
      {
        "heading": "What are the UK visit visa requirements for Pakistani applicants?",
        "content": "We checked every point below on GOV.UK pages in December 2026 (last updated December 2026). Fees and rules can change, so confirm them on GOV.UK on the day you apply. For rupee amounts and the long-term visa fees in detail, read our [UK visit visa fee guide](/blog/uk-visit-visa-fee-processing-time-pakistan/).",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "Visa needed: Pakistani citizens are visa nationals, so under the Immigration Rules they [must obtain a visit visa before arriving in the UK](https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-v-visitor).",
              "Fee: a UK Standard Visitor visa for up to 6 months costs [£135 as of December 2026](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa); long-term visas cost £506 for 2 years, £903 for 5 years and £1,128 for 10 years.",
              "When to apply: the earliest you can apply is [3 months before you travel](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa), online on GOV.UK, followed by a biometrics appointment at a visa application centre.",
              "Processing time: UK Visas and Immigration lists [3 weeks for a Standard Visitor visa](https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk) applied for outside the UK, as of December 2026.",
              "Documents: you need a valid passport and evidence of your job or business, your funds and your ties to home, and [certified translations of any document not in English or Welsh](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa).",
              "Length of stay: a visitor can usually stay [up to 6 months per visit](https://www.gov.uk/standard-visitor), even on a 2, 5 or 10-year visa, and cannot work or claim benefits."
            ]
          }
        ]
      },
      {
        "heading": "Do Pakistanis need a UK visa or an ETA?",
        "content": "Pakistanis need a full visit visa. Since 25 February 2026 the UK has enforced its Electronic Travel Authorisation, and [only non-visa nationals can travel on an ETA](https://www.gov.uk/government/news/uk-enforces-digital-permission-to-travel), which costs £16. Pakistan is on the visa national list, so an ETA is not an option for a Pakistani passport, and an ETA bought by mistake will not let you board.\n\nThe Immigration Rules call the decision a 'genuine visitor' test. Under [Appendix V, rule V 4.2](https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-v-visitor), you must satisfy the officer that you will leave at the end of the visit, that you will not live in the UK through frequent or back-to-back visits, that your purpose is allowed, that you will not work, and that you have enough money for the trip, including the return journey, without working or using public funds. Every document you send should support one of those five points. A file that answers them clearly is a strong file, whatever its size."
      },
      {
        "heading": "What can you do on a UK Standard Visitor visa?",
        "content": "The Standard Visitor visa covers most short trips, but it is not a route to work. Check that your plan fits before you pay the fee, because the fee is not refunded if the purpose is wrong.",
        "subsections": [
          {
            "title": "Allowed on a visit visa",
            "items": [
              "Tourism and holidays, and [visiting family or friends](https://www.gov.uk/standard-visitor).",
              "Business activities such as attending meetings, conferences and interviews.",
              "Volunteering for up to 30 days with a registered charity.",
              "Short study, recreational courses of up to 30 days and school exchange programmes.",
              "Private medical treatment, with a separate fee of £234 for a visa of up to 11 months.",
              "Transit through the UK to another country."
            ]
          },
          {
            "title": "Not allowed on a visit visa",
            "items": [
              "Paid or unpaid work for a UK company, or self-employment in the UK ([GOV.UK](https://www.gov.uk/standard-visitor)).",
              "Claiming public funds (benefits).",
              "Living in the UK for long periods through frequent or successive visits.",
              "Marrying, registering a civil partnership or giving notice of either: that needs a Marriage Visitor visa."
            ]
          }
        ]
      },
      {
        "heading": "Which UK visit visa should you apply for: 6 months, 2, 5 or 10 years?",
        "content": "Most first-time applicants from Pakistan should apply for the 6-month visa. A long-term visa lets you visit many times, but each stay is still limited to 6 months, and [UK Visas and Immigration may grant a shorter visa than you asked for](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa) if it is not satisfied you will meet the rules for the whole period. If that happens, or if you are refused, you do not get any part of the fee back. For a child under 18, a long-term visa only lasts until 6 months after the 18th birthday.",
        "subsections": [
          {
            "title": "Official UK visit visa fees (GBP, as of December 2026)",
            "items": [
              "Standard Visitor visa, up to 6 months: £135.",
              "Standard Visitor visa for private medical treatment, up to 11 months: £234.",
              "Standard Visitor visa for academics, up to 12 months: £234.",
              "Long-term visit visa, 2 years: £506 (up to 6 months per visit).",
              "Long-term visit visa, 5 years: £903 (up to 6 months per visit).",
              "Long-term visit visa, 10 years: £1,128 (up to 6 months per visit)."
            ]
          },
          {
            "title": "When does a long-term visa make sense?",
            "content": "A long-term visa suits someone with a clean UK travel record who visits a son or daughter in Birmingham or Manchester every year. A retired couple from Lahore who visited twice on 6-month visas and always came home on time is a typical case. A first-time applicant with no history of travel abroad usually gains nothing from the higher fee, because the officer has no past record to rely on. Remember that a long-term visa [can be cancelled](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa) if your travel history shows that you keep staying in the UK for long periods."
          }
        ]
      },
      {
        "heading": "What documents are required for a UK visit visa from Pakistan?",
        "content": "GOV.UK publishes a [guide to supporting documents](https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk) (updated 8 October 2026). It is a list of suggestions, not a fixed checklist, and the officer can ask for more. The core of every file is the same: who you are, why you are going, who pays, and why you will come back.",
        "subsections": [
          {
            "title": "Core documents checklist",
            "items": [
              "Passport valid for the whole of your stay, plus copies of old passports that show earlier travel.",
              "Bank statements that show where your money comes from, issued within the last year.",
              "Proof of income: an employer letter with your start date, salary, role and the company's contact details, or business papers if you are self-employed.",
              "Proof of your ties to Pakistan: your job, business, studies, property or family responsibilities.",
              "Sponsor evidence if someone else pays for any part of the trip.",
              "For children: a birth certificate or B-form showing the parent's name, and a consent letter if a parent is not travelling.",
              "Certified English translations of every document in Urdu or any other language."
            ]
          },
          {
            "title": "What the online form asks you",
            "content": "The [application form](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa) asks for your travel dates, where you will stay, the expected cost of the trip, your home address and how long you have lived there, your parents' names and dates of birth, your yearly income, and any criminal, civil or immigration offences. Depending on your case it also asks for your travel history over the last 10 years, your employer's address and phone number, your spouse's passport details, the name and address of anyone paying for the trip, and details of family in the UK. Your answers must match your documents exactly. A different salary on the form and on the employer letter is one of the easiest ways to lose credibility."
          },
          {
            "title": "How must Urdu documents be translated?",
            "content": "Every document not in English or Welsh needs a full translation that the Home Office can check. GOV.UK says [each translation must include](https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk) the translator's confirmation that it is accurate, the date of the translation, the translator's full name and signature, and the translator's contact details. This often applies to the Nikah Nama, the Family Registration Certificate, property papers and some bank or business documents. GOV.UK also asks for digital images of the original documents rather than of photocopies."
          }
        ]
      },
      {
        "heading": "What documents does each type of applicant need?",
        "content": "The same guide suggests different evidence depending on your situation. The examples below follow its categories. Add a short cover letter that explains your plan in your own words: who you are, why you are going, who pays and when you will return.",
        "subsections": [
          {
            "title": "Employee (government or private job)",
            "content": "Give a letter from your employer on company letterhead that confirms your role, your salary and how long you have worked there. Add the leave approval for your travel dates if you have it, and salary statements that show the same pay going into your account each month. A salaried applicant whose bank statement shows the salary credit from the employer named in the letter gives the officer an easy match."
          },
          {
            "title": "Business owner or self-employed",
            "content": "GOV.UK suggests business registration documents or recent invoices. In Pakistan that usually means your NTN certificate, tax returns, the firm's registration or the partnership deed, and business bank statements next to your personal ones. Explain large deposits: if a property sale or a client payment arrived just before you applied, include the sale deed or invoice so the money has a clear origin."
          },
          {
            "title": "Housewife or homemaker",
            "content": "A homemaker usually relies on her husband's income, which makes him her sponsor. Show what support he gives, how he gives it, that he can afford it alongside his own costs, and your relationship, with the Nikah Nama and its English translation. Add his employer letter or business papers and his bank statements. If you have savings or property of your own, add them too: they show your own ties to Pakistan."
          },
          {
            "title": "Student",
            "content": "Give a letter from your school, college or university on its letterhead that confirms you are enrolled and have permission to be away for the trip. If a parent pays, include the parent's income and bank evidence and your birth certificate or B-form to prove the relationship. Students travelling over their exam period should explain the dates."
          },
          {
            "title": "Parents visiting children in the UK",
            "content": "Parents often travel on their child's support. The child in the UK should show their legal status in the UK, their income and a short letter explaining the support. Our [sponsor letter guide for UK family visits](/blog/sponsor-letter-uk-family-visit-visa-from-pakistan/) covers the five points GOV.UK asks sponsors to prove. Retired parents should still show their pension, savings or property in Pakistan and family they return to, because the officer looks at your ties as well as your sponsor's money."
          },
          {
            "title": "Family with children",
            "content": "Each family member needs their own application, fee and appointment, but you [do not need to send the same documents several times](https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk). For each child, give a birth certificate or B-form and, if a parent is not applying, a copy of that parent's passport photo page with the signature. If a child travels without both parents, a signed consent letter must say who travels with the child, who looks after the child in the UK and how they will travel. GOV.UK warns that a child's application can be refused without it."
          }
        ]
      },
      {
        "heading": "How much bank balance do you need for a UK visit visa?",
        "content": "There is no fixed minimum. The rule is that you must have [enough money to cover all reasonable costs of the visit](https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-v-visitor), including the return journey, without working or claiming public funds. The officer compares your balance with your income and the cost of your plan.\n\nA simple way to test your file is to write down the cost of your flights, accommodation (or the free stay with relatives), food, local travel and anything you plan to buy, then check that your statements show that amount without emptying your account. A sudden deposit that matches the trip cost raises questions, while a balance built from salary or business income over many months answers them. Bank statements and letters [issued more than a year before you apply](https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk) count for little. Our [bank balance guide for UK visit visas](/blog/how-much-bank-balance-uk-visit-visa-pakistan/) explains how to present statements and a sponsor's funds."
      },
      {
        "heading": "Which documents does GOV.UK call less useful?",
        "content": "GOV.UK lists documents that are [less useful as evidence](https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk). You may still include some of them if they help explain your plan, but they will not carry the file on their own.",
        "subsections": [
          {
            "title": "Documents not to rely on",
            "items": [
              "Hotel bookings and flight bookings (unless you are only transiting the UK).",
              "Travel insurance.",
              "Credit card statements and photocopies of bank cards.",
              "Bank statements or letters issued more than a year before the application.",
              "Driving licences, car ownership papers and business cards.",
              "Educational certificates that are not needed for the visit, and personal photographs.",
              "A sponsor's utility or council tax bills."
            ]
          }
        ]
      },
      {
        "heading": "Where do Pakistanis apply for a UK visit visa?",
        "content": "You apply and pay online at [GOV.UK](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa) and book a visa application centre appointment as part of the same application. At the appointment you prove your identity with your passport, give your fingerprints and photo, and hand over or confirm your documents. GOV.UK says your passport is returned the same day, while the centre may keep other documents during processing.\n\nA GOV.UK notice says the British High Commission's application centres in Pakistan are [run by Gerry's International acting as an agent for VFS Global](https://www.gov.uk/government/news/update-on-uk-visa-and-immigration-in-pakistan), with appointments booked through the online application. GOV.UK news releases name centres in [Islamabad, Lahore and Karachi, and a centre in Mirpur](https://www.gov.uk/government/news/changes-to-the-visa-application-centre-service-in-mirpur) that has charged an extra appointment fee. We could not open the current centre list this month, so check which centres and appointment times are offered when you book through your GOV.UK application, and look for any extra charge before you confirm."
      },
      {
        "heading": "If you live in the UAE",
        "content": "A Pakistani passport holder living in the UAE can apply from the UAE instead of travelling to Pakistan. The UK runs visa application centres in Dubai, at [Wafi Mall, Umm Hurair 2](https://www.gov.uk/world/organisations/british-embassy-dubai/office/uk-vfs-visa-application-centre), and in Abu Dhabi, at [The Mall, World Trade Centre on Khalifa Bin Zayed The 1st Street](https://www.gov.uk/world/organisations/british-embassy-abu-dhabi/office/uk-vfs-visa-application-centre), operated by VFS Global. The fee and the online form are the same.\n\nBecause you are not a national of the country where you apply, the supporting documents guide asks for [proof of your legal residence](https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk), so include your UAE residence visa and Emirates ID. Your employer letter should come from your UAE employer, your bank statements will usually be from a UAE bank, and your ties are your job, home and family in the UAE as well as in Pakistan. If your residence visa expires soon after your trip, add proof that it is being renewed."
      },
      {
        "heading": "How to apply for a UK visit visa from Pakistan — step by step",
        "steps": [
          "Check your purpose fits the Standard Visitor rules on [GOV.UK](https://www.gov.uk/standard-visitor) and decide between the 6-month visa and a long-term visa.",
          "Collect your documents: passport and old passports, bank statements, employer or business evidence, sponsor evidence, family documents and certified English translations.",
          "Open the application on [GOV.UK](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa) no earlier than 3 months before you travel, fill in the form carefully, and save it if you need to come back later.",
          "Pay the visa fee online (£135 for 6 months as of December 2026), and the priority fee if you choose a faster decision.",
          "Book your appointment at a visa application centre in Pakistan, or in Dubai or Abu Dhabi if you live in the UAE, and upload or prepare your documents as the booking instructions say.",
          "Attend the appointment with your passport, give your fingerprints and photo, and collect your passport the same day.",
          "Wait for the decision, usually [within 3 weeks](https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk); you get an email when it is made.",
          "If approved, set up your [UKVI account and view your eVisa](https://www.gov.uk/government/publications/updates-on-the-move-to-evisas/updates-on-the-move-to-evisas), check the dates and conditions, and only then book non-refundable travel."
        ]
      },
      {
        "heading": "How long does a UK visit visa take from Pakistan, and can you pay for a faster decision?",
        "content": "The standard time is [3 weeks](https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk) once your form, biometrics and documents are complete. The time is counted in UK working days and does not include public holidays in other countries, so Eid and other holidays in Pakistan can stretch the wait.\n\nIf the service is offered at your centre, you can pay for a [faster decision](https://www.gov.uk/faster-decision-visa-settlement). Priority costs £500 on top of the visa fee and usually brings a decision within 5 working days; super priority costs £1,000 and usually brings one by the end of the next working day. The Home Office fee list for Pakistan shows these as [PKR 180,902 for priority and PKR 361,805 for super priority](https://visa-fees.homeoffice.gov.uk/y/pakistan/pkr/other/all) (checked December 2026). A faster service only changes the speed, not the standard: a weak file is refused just as quickly.\n\nApply about 2 to 3 months before a fixed date such as a wedding or graduation. That leaves room for a delay, or for a second application if the first one is refused."
      },
      {
        "heading": "Do you need a TB test for a UK visit visa?",
        "content": "Not for an ordinary visit of less than 6 months. GOV.UK says you need a tuberculosis test if you are [coming to the UK for 6 months or more](https://www.gov.uk/government/publications/tuberculosis-test-for-a-uk-visa-clinics-in-pakistan) and have lived in Pakistan for 6 months or more and were living there within the last 6 months. That affects, for example, an 11-month medical treatment visa or a 12-month academic visit. The test must come from a Home Office approved clinic; the current list has [clinics in Islamabad, Lahore, Karachi and Mirpur](https://www.gov.uk/government/publications/tuberculosis-test-for-a-uk-visa-clinics-in-pakistan/tuberculosis-testing-in-pakistan)."
      },
      {
        "heading": "What happens after your UK visa is approved?",
        "content": "You no longer get a sticker in your passport. UK Visas and Immigration [stopped issuing visa vignettes to new applicants on 1 July 2026](https://www.gov.uk/government/publications/updates-on-the-move-to-evisas/updates-on-the-move-to-evisas), and approved applicants get an eVisa, a digital record of their permission. You create a UKVI account, confirm your identity and link it to the eVisa; GOV.UK says access is usually immediate but can take up to 24 hours. Check your name, dates and conditions before you travel, and keep the passport you applied with, because the eVisa is linked to it.\n\nA visa is permission to travel, not a promise of entry. A Border Force officer can still ask about your plans when you arrive, so carry copies of your key documents, your accommodation address and your return ticket. Stay within the 6 months, and leave the UK before your permission ends."
      },
      {
        "heading": "Why are UK visit visas refused, and how can you fix it?",
        "content": "Most refusals point back to one of the genuine visitor tests. The refusal letter names the doubts, so read it closely and fix those exact points before you apply again. Our [UK visit visa refusal guide](/blog/uk-visit-visa-refusal-reasons-pakistani-applicants/) goes through reapplying in detail.",
        "subsections": [
          {
            "title": "Common reasons and fixes",
            "items": [
              "Funds not explained: a large recent deposit with no source. Fix: show where the money came from, such as a salary history, a sale deed or business invoices.",
              "Weak ties to Pakistan or the UAE: no clear job, business or family reason to return. Fix: give an employer letter with leave approval, business records, property papers or proof of family responsibilities.",
              "Purpose not believable: a long trip with no plan, or a cost far above your income. Fix: give a clear itinerary or a family invitation, and match the trip length to your leave.",
              "Sponsor evidence missing: someone else pays but their status, funds or relationship are not proven. Fix: cover all five sponsor points from the GOV.UK guide.",
              "Answers that do not match: salary, dates or family details differ between the form and the documents. Fix: check every figure against the papers before you submit.",
              "Untranslated documents: an Urdu document without a full translation. Fix: add a translation with the translator's confirmation, date, name, signature and contact details."
            ]
          }
        ]
      },
      {
        "heading": "Final checklist before you submit",
        "subsections": [
          {
            "title": "Check these before you pay",
            "items": [
              "My passport is valid for the whole trip, and I have my old passports.",
              "My purpose is allowed on a Standard Visitor visa, and I will not work.",
              "My bank statements were issued within the last year and every large deposit is explained.",
              "My employer letter, business papers or school letter match what I wrote on the form.",
              "My sponsor's status, funds and relationship to me are proven, if someone else pays.",
              "Every Urdu document has a full English translation.",
              "Each child has a birth certificate or B-form and, where needed, a consent letter.",
              "I am applying no earlier than 3 months before travel, and I have not booked non-refundable tickets."
            ]
          }
        ]
      },
      {
        "heading": "Can you apply for a UK visit visa without an agent?",
        "content": "Yes. Anyone can apply directly on [GOV.UK](https://www.gov.uk/standard-visitor/apply-standard-visitor-visa) and pay the government fee there, and many Pakistani families do. No agent, consultant or visa centre can buy you a visa or speed up a decision beyond the official priority services. Be wary of anyone who says they can arrange approval for a payment, asks you to pay for a 'confirmed' appointment, or offers a job on a visit visa: these are common scams, and a false document can lead to a refusal and a future ban.\n\nTravelaxis is a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8). We help you choose the right visa, check your documents against the GOV.UK guide, arrange translations and present your bank statements and sponsor papers clearly. UK Visas and Immigration alone decides your application. If your case is simple, you can apply without us; if you want your file checked first, send us your travel dates on WhatsApp. See our [UK visit visa service page](/services/uk-visa-from-pakistan/) for how the service works."
      }
    ],
    "faqs": [
      {
        "question": "What are the requirements for a UK visit visa from Pakistan?",
        "answer": "You need a passport valid for the whole trip, the online application and £135 fee, and documents showing your job or business, your funds, your reason to return and any sponsor's support. Documents in Urdu need full English translations. You then give fingerprints and a photo at a UK visa application centre."
      },
      {
        "question": "How much bank balance is required for a UK visit visa from Pakistan?",
        "answer": "GOV.UK sets no minimum balance. You must show enough money to cover all reasonable costs of the trip, including the return journey, without working in the UK. Officers look at where the money came from, so a steady balance built from salary or business income is stronger than a large recent deposit."
      },
      {
        "question": "How long does a UK visit visa take from Pakistan?",
        "answer": "UK Visas and Immigration lists 3 weeks for a Standard Visitor visa applied for outside the UK. Where offered, priority (£500 extra) usually gives a decision in 5 working days and super priority (£1,000 extra) by the end of the next working day. Holidays in Pakistan are not counted as UK working days."
      },
      {
        "question": "Can a housewife apply for a UK visit visa from Pakistan?",
        "answer": "Yes. A homemaker usually applies with her husband as sponsor. Include the Nikah Nama with an English translation, his employer letter or business papers, his bank statements and a note of the support he gives. Any savings, property or family responsibilities of her own help show strong ties to Pakistan."
      },
      {
        "question": "Do Pakistanis need an ETA to visit the UK?",
        "answer": "No. The UK's Electronic Travel Authorisation is only for non-visa nationals such as Americans and Canadians. Pakistani citizens are visa nationals, so they must get a Standard Visitor visa before travelling. An ETA cannot replace a visa for a Pakistani passport, so do not buy one by mistake."
      },
      {
        "question": "Can I apply for a UK visit visa from Dubai on a Pakistani passport?",
        "answer": "Yes, if you live legally in the UAE. Apply online on GOV.UK and book an appointment at the VFS Global centre in Dubai (Wafi Mall) or Abu Dhabi (World Trade Centre mall). Include your UAE residence visa and Emirates ID, your UAE employer letter and your bank statements."
      },
      {
        "question": "Is a hotel booking required for a UK visit visa?",
        "answer": "No. GOV.UK lists hotel and flight bookings among documents that are less useful as evidence, unless you are only transiting. The form asks where you will stay, so give an address, but do not pay for non-refundable bookings before you have the visa. A host's address and invitation is enough for a family visit."
      },
      {
        "question": "Will I get a visa sticker in my passport?",
        "answer": "No. UK Visas and Immigration stopped issuing visa stickers to new applicants on 1 July 2026. If approved, you get an eVisa that you view in your UKVI account, linked to the passport you applied with. Check the dates and conditions in the account before you travel."
      }
    ]
  },
  "uae": {
    "updated": "December 2026",
    "updatedIso": "2026-12-23",
    "intro": "How to apply for a Dubai visit visa from Pakistan: you cannot file the ordinary visit visa on your own, so a UAE sponsor applies for you. That sponsor is [a hotel or tourism company, an airline, or a relative or friend who lives in the UAE](https://gdrfad.gov.ae/en/node/2091). Send them a passport copy valid for at least six months, one photo, your CNIC copy, a return ticket and UAE medical insurance. The government fee for a single-entry tourist visa is [AED 200 for 30 days or AED 300 for 60 days, plus 5% VAT](https://gdrfad.gov.ae/en/node/13896), and Dubai's immigration authority lists 48 hours for a decision.",
    "sections": [
      {
        "heading": "What are the key facts about applying from Pakistan?",
        "content": "We checked these points on official UAE pages in December 2026. This guide covers the process. For the full price in rupees, use our [Dubai visit visa price guide](/blog/dubai-visit-visa-from-pakistan/).",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "Who applies: a Dubai visit visa must be [applied for by a sponsor](https://gdrfad.gov.ae/en/node/2091), which can be a hotel, a tourism company, an airline or a UAE resident.",
              "Government fee: a single-entry tourist visa costs AED 200 for 30 days or AED 300 for 60 days plus 5% VAT, about PKR 15,800 or PKR 23,700, as of December 2026 (at [PKR 75.30 per dirham on 22 December](https://www.forex.pk/inter_bank_rates.asp)).",
              "Processing time: GDRFA Dubai lists [48 hours](https://gdrfad.gov.ae/en/node/13896) and the federal authority ICP lists [2 days](https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e60) for a visit visa.",
              "Pakistani passports: a [copy of the national identity card (CNIC)](https://gdrfad.gov.ae/en/node/13896) is required in addition to the passport.",
              "Length of stay: tourist visas are for 30 or 60 days, and a visa sponsored by a relative or friend can be for [30, 60 or 90 days](https://www.gdrfad.gov.ae/en/node/13890).",
              "Entry deadline: you must enter the UAE [within 60 days of the date the visa is issued](https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e60)."
            ]
          }
        ]
      },
      {
        "heading": "Who can apply for a Dubai visit visa from Pakistan?",
        "content": "Any Pakistani passport holder who wants to visit for tourism, family or a short private trip can be sponsored. Pakistan is not on the list of countries whose citizens get a visa on arrival, so the visa must be issued before you fly.\n\nTwo UAE authorities issue visas. The General Directorate of Identity and Foreigners Affairs in Dubai (GDRFA Dubai) handles visas for sponsors in Dubai. The Federal Authority for Identity, Citizenship, Customs and Port Security (ICP) handles the other emirates. You do not choose between them. Your sponsor's location decides it, and it matters later, because you check the status and ask for an extension with the authority that issued your visa.",
        "subsections": [
          {
            "title": "Can the UAE Embassy in Islamabad give you a tourist visa?",
            "content": "The UAE government portal says that its [embassies do not issue tourist visas](https://u.ae/en/information-and-services/visa-and-emirates-id/tourist-visa) and sends travellers to UAE airlines, tour agencies and hotels. Another government page, from the Ministry of Economy and Tourism, [lists embassies among the channels](https://www.moet.gov.ae/en/-/travel-requirements-for-the-uae-tourist-visa). In practice, start with an airline, a licensed agency, a hotel or your relative, and use the embassy to check whether a UAE company is genuine."
          },
          {
            "title": "Women under 18 and children",
            "content": "The portal states that [females under 18 cannot apply unless they travel with their parents](https://u.ae/en/information-and-services/visa-and-emirates-id/tourist-visa). For any child, travel companies quoted by Gulf News ask for [full details of both parents and written consent](https://gulfnews.com/ask-gulf-news/ask-gulf-news-applying-for-a-uae-visit-visa-avoid-these-common-rejection-triggers-1.500329446), and say that applications without them are often not approved."
          }
        ]
      },
      {
        "heading": "Which route should you use: airline, hotel, agency or a relative?",
        "content": "The right route depends on whether someone in the UAE can sponsor you and on how fixed your flights are. All four lead to the same kind of electronic visa.",
        "subsections": [
          {
            "title": "The four routes compared",
            "items": [
              "Airline: Emirates arranges visas for passengers with [a confirmed booking and an issued ticket, with flights into and out of Dubai on one booking](https://www.emirates.com/us/english/before-you-fly/visa-passport-information/uae-visas/). It asks for at least four international working days before arrival. Best when your dates are fixed.",
              "Licensed agency or tourism company: in Dubai, [only accredited tourism offices can issue the tourist visa](https://gdrfad.gov.ae/en/node/13896). Best when you have no relative in the UAE.",
              "Hotel: a UAE hotel can arrange the visa if you [keep a reservation with that hotel](https://u.ae/en/information-and-services/visa-and-emirates-id/tourist-visa). Best for a short holiday in one place.",
              "Relative or friend in the UAE: the resident applies online, meets a salary rule and pays a refundable deposit. Best for family visits and for a 90-day stay."
            ]
          },
          {
            "title": "Is there a new Visit Dubai route?",
            "content": "In November 2026 Dubai announced that tourists will be able to apply for single and multiple-entry tourist visas [through the Visit Dubai website](https://www.khaleejtimes.com/uae/visit-dubai-to-offer-single-multiple-entry-tourist-visa-applications). GDRFA Dubai still assesses the applications and issues the visas. We could not open the application page itself this month, so check on visitdubai.com whether Pakistani passports are accepted there before you plan around it."
          },
          {
            "title": "What a UAE resident needs to sponsor you",
            "content": "ICP lists a minimum monthly salary of [AED 4,000 for a parent, spouse or child, AED 8,000 for a brother, sister, grandparent, uncle, aunt or cousin, and AED 15,000 for a friend](https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e60). Gulf News reported [the same amounts for GDRFA Dubai in July 2026](https://gulfnews.com/business/tourism/gdrfa-clarifies-visit-visa-rules-for-relatives-and-friends-1.500610820), and said that only people with a Dubai-issued residence visa can sponsor through Dubai. The refundable deposit is [AED 1,000 for a single-entry visa](https://www.gdrfad.gov.ae/en/node/13890) and [AED 2,000 for a multiple-entry visa](https://www.gdrfad.gov.ae/en/node/13891). Our guide to a [visit visa for relatives](/blog/visit-visa-relatives-uae-guide/) explains the proof for brothers, sisters and cousins."
          }
        ]
      },
      {
        "heading": "Which UAE visit visa type should you ask for?",
        "content": "Tell your sponsor the number of days and whether you will leave the UAE and come back. Those two answers decide the visa type.",
        "subsections": [
          {
            "title": "Visa types for Pakistani visitors",
            "items": [
              "Tourist, single entry: [30 or 60 days](https://gdrfad.gov.ae/en/node/13896). It ends when you leave the UAE, even if days are left.",
              "Tourist, multiple entry: [30 or 60 days, AED 300 or AED 500 plus VAT](https://gdrfad.gov.ae/en/node/13895). Choose it if you plan a side trip to Oman or Saudi Arabia.",
              "Relative or friend, single entry: [30, 60 or 90 days, AED 200, 300 or 400 plus VAT](https://www.gdrfad.gov.ae/en/node/13890), with compulsory insurance.",
              "Relative or friend, multiple entry: [30, 60 or 90 days, AED 300, 500 or 700 plus VAT](https://www.gdrfad.gov.ae/en/node/13891).",
              "Five-year tourist visa: multiple entry on your own sponsorship, with [stays of 90 days that can be extended by another 90](https://u.ae/en/information-and-services/visa-and-emirates-id/tourist-visa). It is the main exception to the sponsor rule, and it has its own bank balance condition, covered in our [five-year visa guide](/blog/bank-statement-5-year-multiple-entry-visa-uae-guide/)."
            ]
          },
          {
            "title": "Which one fits a real trip?",
            "content": "A family from Multan spending one week in Dubai needs the 30-day single-entry tourist visa. A mother from Lahore who stays with her son in Sharjah for the summer needs a 90-day visa sponsored by him through ICP. A trader from Karachi who visits Dubai, flies to Muscat and returns to Dubai needs multiple entry, because a single-entry visa is used up at the first exit."
          }
        ]
      },
      {
        "heading": "What documents do you need, and how do they change by applicant?",
        "content": "The official list is short. Sponsors ask for more, because they are responsible for you if you overstay. Prepare the first list for everyone, then add the papers for your situation.",
        "subsections": [
          {
            "title": "On the official list for every applicant",
            "items": [
              "Passport copy, with the passport [valid for at least six months](https://gdrfad.gov.ae/en/node/13896). Scan the full page flat, with no glare.",
              "One recent colour photo with a white background.",
              "CNIC copy, front and back, because Pakistan is one of the countries that must add an identity card.",
              "Return or onward ticket.",
              "Medical insurance that is valid in the UAE."
            ]
          },
          {
            "title": "Often asked for by the sponsor or at the airport",
            "items": [
              "Hotel booking, or the host's tenancy contract and Emirates ID copy.",
              "Proof of money for the trip. Travel companies quoted by Gulf News mention [bank statements, or at least AED 2,500 to AED 3,000 in cash](https://gulfnews.com/ask-gulf-news/ask-gulf-news-applying-for-a-uae-visit-visa-avoid-these-common-rejection-triggers-1.500329446); this is their advice and not an official minimum.",
              "Your full address and phone number in Pakistan, and a contact in the UAE."
            ]
          },
          {
            "title": "Employee",
            "content": "Add a letter from your employer with your job title, joining date, salary and approved leave dates, and the bank statement of the account that receives the salary. The leave dates should match the ticket."
          },
          {
            "title": "Business owner",
            "content": "Add your NTN or company registration and personal bank statements. If the business account is separate, bring both. A company balance alone does not show what you personally can spend."
          },
          {
            "title": "Housewife",
            "content": "Add the marriage certificate (nikah nama or the NADRA certificate) and your husband's bank statement and job letter. If your husband works in the UAE, let him sponsor you: the salary rule for a spouse is the lowest one. See the [Dubai visit visa for wife and kids](/blog/dubai-visit-visa-wife-kids-pakistan/) guide."
          },
          {
            "title": "Student",
            "content": "Add the student card, a letter from your school or university with the holiday dates, and a parent's bank statement with a short signed note that the parent pays for the trip."
          },
          {
            "title": "Family with children",
            "content": "Each child needs a visa and a file of their own. Add the birth certificate or NADRA B-form and both parents' passports and CNICs. If only one parent travels, add the other parent's written consent. The UAE portal says that children under 18 who accompany adults can get a [free visa from 15 July to 15 September each year](https://u.ae/en/information-and-services/visa-and-emirates-id/tourist-visa); ask your airline or agency whether it applies that rule to your booking."
          },
          {
            "title": "Parents visiting a son or daughter in the UAE",
            "content": "The sponsor adds proof of the relationship, a salary certificate or [attested labour contract, and the tenancy contract](https://www.gdrfad.gov.ae/en/node/2102). Certificates issued in Pakistan may need attestation first, so start with them. Our [visit visa for parents](/blog/dubai-visit-visa-for-parents-pakistan/) guide gives the order."
          }
        ]
      },
      {
        "heading": "How to apply for a Dubai visit visa from Pakistan, step by step",
        "content": "These steps work for every route. The order matters: a wrong passport detail at step 2 is the easiest mistake to avoid and the slowest to repair.",
        "steps": [
          "Fix your dates and choose the visa: 30, 60 or 90 days, single or multiple entry. Leave a few spare days, because an extension costs far more than a longer visa.",
          "Check your passport. It must be valid for six months or more on the day you travel, and the name must match your CNIC. Renew it first if it does not.",
          "Choose the sponsor: your airline's visa page, a licensed agency, your hotel, or a relative who applies through [GDRFA Dubai](https://www.gdrfad.gov.ae/en/node/13890) or [ICP](https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e60). Ask an agency for the name and licence of the UAE company that will file your visa.",
          "Ask for the price in two parts, the government fee in AED and the service charge, and get both in writing before you pay.",
          "Collect the documents for your situation from the lists above and send clear colour scans. Keep the originals ready for the airport.",
          "Read the application before it is submitted. Check the spelling of your name, passport number, date of birth, nationality and profession.",
          "The sponsor pays the government fee and submits online. Dubai [accepts applications day and night](https://gdrfad.gov.ae/en/node/13896), and a relative can also use an Amer centre.",
          "Wait for the decision and check the status yourself by passport number on the official website. Our [status check guide](/blog/dubai-visit-visa-status-check-pakistan/) shows both systems.",
          "When the visa arrives as a PDF, compare every detail with your passport and note three dates: issue date, last day to enter and number of days allowed.",
          "Print the visa, return ticket, hotel or host details and proof of money, and carry them in your hand luggage."
        ],
        "subsections": [
          {
            "title": "Never pay for a promise",
            "content": "No agent, airline or relative can promise a UAE visa, because GDRFA Dubai or ICP makes the decision. The UAE government portal warns travellers [not to pay or send copies of official documents until they are sure that the operator is genuine](https://u.ae/en/information-and-services/visa-and-emirates-id/tourist-visa), and says that you can ask the UAE embassy in your country to verify a company. You can apply directly with an airline or hotel and need no agent in Pakistan."
          }
        ]
      },
      {
        "heading": "How long does a Dubai visit visa take, and when should you apply?",
        "content": "GDRFA Dubai lists [48 hours](https://gdrfad.gov.ae/en/node/13896) for tourist and family visit visas, and ICP lists [2 days](https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e60). In June 2026 The National reported [the same 48-hour promise for tourists who apply through approved tourism centres](https://www.thenationalnews.com/news/uae/2026/06/09/dubai-tourist-visa-applications-will-be-processed-within-48-hours-agency-says/). That clock starts when a complete file is submitted. It does not include the days you need to collect papers, or extra security checks on some files, for which no time is published.\n\nThe entry deadline sets the other limit. A visa issued more than 60 days before your flight can expire before you use it. A sensible window for a trip from Pakistan is therefore two to six weeks before departure.",
        "subsections": [
          {
            "title": "Worked example",
            "content": "You fly from Lahore on 20 March 2027. If the visa is issued on 10 January, the 60 days end around 11 March and you cannot use it. If you apply on 20 February, a visa issued a few days later stays valid for entry until the last week of April. You also have about three weeks left to correct a mistake. For Eid, school holidays and December, use the early end of the window, because agencies and airlines are busier."
          }
        ]
      },
      {
        "heading": "Why are Dubai visit visas refused, and how do you fix it?",
        "content": "The UAE does not publish a list of refusal reasons, and the refusal message is usually short. The causes below come from UAE press reports, travel companies quoted in them, and the official conditions. Our post on a [rejected Dubai visit visa](/blog/dubai-visit-visa-rejected-pakistan/) covers reapplying in detail.",
        "subsections": [
          {
            "title": "Common causes and what to do",
            "items": [
              "Unclear or incomplete papers: travel companies call this [one of the top reasons](https://gulfnews.com/ask-gulf-news/ask-gulf-news-applying-for-a-uae-visit-visa-avoid-these-common-rejection-triggers-1.500329446). Rescan the passport and photo and send the full set again.",
              "Two applications at once: a second agent files while the first application is still open. Ask the first sponsor to close it, then apply again.",
              "Applying again too soon after a visit: the same companies advise waiting at least a month after you leave the UAE.",
              "An old visa still open: a residence or work visa that was never cancelled, or a visit visa that was never used, can block a new one. Ask the old sponsor to cancel it.",
              "Sponsor below the salary rule: change to a closer relative who qualifies, or use the tourist route.",
              "Past overstay or a ban: clear the fine or the case first. A new application does not remove it.",
              "Mismatch in name or date of birth between the passport and CNIC: correct the document before you apply."
            ]
          },
          {
            "title": "How to present money without harming the file",
            "content": "No official minimum balance is published for the 30 and 60-day visas. Show the account you really use, with normal income and spending. A large deposit in the last week looks borrowed. If someone else pays, say so in one line and add that person's statement. The [bank statement guide for Dubai](/blog/dubai-visit-visa-bank-statement-pakistan/) shows what a clear statement looks like."
          }
        ]
      },
      {
        "heading": "What should you do after the visa is approved?",
        "content": "Approval is not the last check. Airline staff in Pakistan and immigration officers in Dubai can both ask for your papers.",
        "subsections": [
          {
            "title": "Before you fly",
            "items": [
              "Check that your flight lands before the last day to enter.",
              "Make sure that the first airport and the visa agree if your airline sponsored it; Emirates visas are tied to its own flights.",
              "Pack medicines in their original boxes with the prescription, because some common tablets are controlled in the UAE; see [bringing medicines to Dubai](/blog/bringing-medicines-to-dubai-from-pakistan/).",
              "Send your host or hotel the flight number and keep their phone number with you."
            ]
          },
          {
            "title": "While you are in the UAE",
            "content": "Count your days from the date of entry. ICP lists an overstay fine of [AED 50 for each day](https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e60). If you need more time, ask before the visa ends: a visit visa can be extended more than once, up to a total stay of 120 days. The steps and fees are in our [UAE visit visa extension guide](/blog/uae-visit-visa-extension/). A visit visa does not allow you to work."
          },
          {
            "title": "When you leave",
            "content": "Leave on or before the last day and keep a photo of the exit stamp or boarding pass. A relative who paid the deposit needs your exit to be recorded before asking for the refund. A clean exit also helps your next application."
          }
        ]
      },
      {
        "heading": "If you live in the UAE and want to bring family from Pakistan",
        "content": "You are the sponsor, so you apply and your family only sends documents. If your residence visa was issued in Dubai, use the GDRFA Dubai website, its app or an Amer centre. If it was issued in Sharjah, Abu Dhabi or another emirate, use the ICP website or app. Prepare your Emirates ID, passport, salary certificate or labour contract, tenancy contract and proof of the relationship.\n\nBudget for the deposit as well as the fee. For one parent on a 60-day single-entry visa through Dubai, the page lists [AED 300 plus VAT for the visa, AED 60 for insurance, AED 60 in deposit charges and the AED 1,000 deposit](https://www.gdrfad.gov.ae/en/node/13890). That is about AED 435 that you do not get back, plus the AED 1,000 that you do."
      },
      {
        "heading": "How can Travelaxis help?",
        "content": "Travelaxis is a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8). We check your documents against your route, help you present bank statements and family papers clearly, and coordinate with your sponsor. We are not an airline, a hotel or a government office, and the UAE authorities alone decide. If your case is simple and an airline or relative can sponsor you, you can apply without us. If you want a second pair of eyes, send us your dates on WhatsApp.\n\nFees and rules change, and some official pages still show older figures, so confirm the amounts on the GDRFA Dubai or ICP page on the day you pay."
      }
    ],
    "faqs": [
      {
        "question": "Can I apply for a Dubai visit visa online from Pakistan by myself?",
        "answer": "Not for the ordinary 30 or 60-day visa, because a UAE sponsor must file it. You can still start online yourself with an airline such as Emirates after buying a ticket, or with a UAE hotel. The five-year tourist visa is the exception: it is issued on your own sponsorship, with its own conditions."
      },
      {
        "question": "What documents are required for a Dubai visit visa from Pakistan?",
        "answer": "You need a passport copy valid for at least six months, a photo with a white background, a CNIC copy, a return ticket and UAE medical insurance. Sponsors often add a hotel booking or host details and a bank statement. Family applicants also give a marriage certificate, birth certificate or B-form."
      },
      {
        "question": "How many days does a Dubai visit visa take from Pakistan?",
        "answer": "GDRFA Dubai lists 48 hours and ICP lists 2 days after a complete application is submitted. Collecting papers and extra checks can add time, and no official time is published for those checks. Apply two to six weeks before you travel, and never later than four working days before an Emirates flight."
      },
      {
        "question": "Can my brother in Dubai sponsor my visit visa?",
        "answer": "Yes, if he has a valid UAE residence visa and earns at least AED 8,000 a month, the amount listed for second and third-degree relatives. He applies through GDRFA Dubai if his visa is from Dubai, shows proof that you are siblings, and pays a refundable AED 1,000 deposit for a single-entry visa."
      },
      {
        "question": "Is a bank statement compulsory for a Dubai visit visa?",
        "answer": "The GDRFA Dubai list for the 30 and 60-day tourist visa does not include a bank statement or a minimum balance. Many agencies and sponsors still ask for one, and officers can ask how you will pay for your stay. Carry a recent statement and some cash or a card that works abroad."
      },
      {
        "question": "How long can a Pakistani stay in Dubai on a visit visa?",
        "answer": "A tourist visa allows 30 or 60 days, and a visa sponsored by a relative or friend allows 30, 60 or 90 days. Extensions are possible from inside the UAE if the authority agrees, up to a total of 120 days. Each day of overstay costs AED 50 on the ICP fee list."
      },
      {
        "question": "Can I change my visit visa to a work visa in Dubai?",
        "answer": "You cannot work on a visit visa. If you receive a real job offer, the employer applies for a work permit through the Ministry of Human Resources and Emiratisation (MOHRE), and you should not pay the employer or an agent for it. Travelaxis does not offer work visas; check the rules on the MOHRE website."
      }
    ]
  },
  "finland": {
    "metaTitle": "Finland Visit Visa from Pakistan 2026: Fee & Steps",
    "metaDescription": "Finland visit visa from Pakistan: apply at the Netherlands' VFS centres, EUR 90 fee, EUR 50 a day, documents, timing and the UAE route explained.",
    "updated": "December 2026",
    "updatedIso": "2026-12-22",
    "intro": "For a Finland visit visa from Pakistan, you apply through the Netherlands: the Dutch government says Schengen visas for Finland can be requested at [its VFS Global centres in Islamabad, Karachi and Lahore](https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan). The visa fee is [EUR 90 for adults and EUR 45 for children aged 6 to 11](https://www.netherlandsworldwide.nl/consular-fees/pakistan), paid in rupees, plus a VFS charge of PKR 7,718. You need a passport, six months of stamped bank statements, tax and job papers, a NADRA Family Registration Certificate, insurance, and flight and hotel bookings. Finland expects [EUR 50 for each day of the stay](https://um.fi/visa-to-visit-finland). Pakistanis who live in the UAE apply to Finland directly at VFS Global in Dubai or Abu Dhabi, for AED 365.",
    "sections": [
      {
        "heading": "What are the key facts about a Finland visit visa from Pakistan?",
        "content": "Each of these points comes from an official page that we opened in December 2026.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "Visa type: a Schengen short-stay (C) visa for [a visit within the limit of 90 days in any 180-day period](https://um.fi/visa-to-visit-finland).",
              "Where to apply in Pakistan: the [Netherlands' visa application centres in Islamabad, Karachi and Lahore](https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan), run by VFS Global.",
              "Official visa fee: EUR 90 for adults, EUR 45 for children aged 6 to 11 and free for children under 6, [on the Dutch 2026 fee list for Pakistan](https://www.netherlandsworldwide.nl/consular-fees/pakistan).",
              "VFS service charge in Pakistan: [PKR 7,718 per application, including tax](https://visa.vfsglobal.com/one-pager/netherlands/pakistan/english/), paid in cash.",
              "Processing time: the Dutch government states [18 to 21 calendar days, and up to 45 days](https://www.netherlandsworldwide.nl/visa-the-netherlands/waiting-time-after-visa-application) for some applications.",
              "Money to show: about [EUR 50 per person per day](https://home-affairs.ec.europa.eu/document/download/97f68496-caf8-47b0-8017-bdd4aad90303_en?filename=handbook-annex_25_EN+%281%29.pdf), plus the cost of the return trip."
            ]
          }
        ]
      },
      {
        "heading": "Why do you apply through the Netherlands for a Finland visa?",
        "content": "Finland does not take visa applications in Pakistan itself. Its foreign ministry explains that in some countries [another Schengen state handles visas for Finland](https://um.fi/visa-to-visit-finland), and applicants then use that state's mission. In Pakistan, this is the Netherlands. The [Dutch page for applicants in Pakistan](https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan) says that you can also apply for a Schengen visa for Finland at the same locations.\n\nThe ministry's contact point for Pakistan is the Embassy of Finland in Doha, but it is not where you hand in a visit visa file. Finland's honorary consuls cannot grant visas either.",
        "subsections": [
          {
            "title": "One warning on requirements",
            "content": "The Dutch page tells people applying for Finland to check with the Embassy of Finland which requirements apply to them. The main documents are the same for all Schengen countries in Pakistan, as the list below shows, but details such as a sponsor's form can differ. If your host in Finland will pay for you, write to the Finnish embassy in Doha before the appointment and print the answer."
          },
          {
            "title": "Who can use this route",
            "content": "The centres accept people who live in Pakistan or Afghanistan. If you hold residence in another country, such as the UAE or Saudi Arabia, you apply there. A holiday at home in Lahore does not change where you live."
          }
        ]
      },
      {
        "heading": "Is Finland the right country for your application?",
        "content": "Finland must be your main destination. Its ministry says that on a trip to several countries, you apply to [the one where you stay longest, or the one tied to the main purpose](https://um.fi/faq-visas-and-residence-permits). It also warns that an application to Finland is rejected when another Schengen country is the real main destination.",
        "subsections": [
          {
            "title": "Examples",
            "items": [
              "Three nights in Helsinki and four in Rovaniemi: Finland is the only country, so this route is correct.",
              "Five nights in Helsinki and a two-night ferry trip to Tallinn: Finland has more nights, so you still apply for Finland.",
              "Two nights in Helsinki and five in Tallinn: Estonia is the main destination. Our [Estonia visit visa guide](/visit-visa/estonia/) explains that route through Hungary.",
              "Two nights in Amsterdam on the way and six in Finland: Finland is still the main destination. Do not write the Netherlands on the form because you use a Dutch centre."
            ]
          }
        ]
      },
      {
        "heading": "How much is the Finland visa fee in Pakistan in 2026?",
        "content": "The fee is set in euros and collected in rupees. The Dutch government says you can pay [in cash in PKR at the exchange rate of that time](https://www.netherlandsworldwide.nl/consular-fees/pakistan), so the rupee amount moves. At the [interbank selling rate of PKR 295.55 per euro on 22 December 2026](https://www.forex.pk/inter_bank_rates.asp), EUR 90 is approximately PKR 26,600 and EUR 45 is approximately PKR 13,300. The centre applies its own rate, so carry some extra.",
        "subsections": [
          {
            "title": "Fees side by side",
            "items": [
              "Adult in Pakistan: EUR 90 (about PKR 26,600) plus PKR 7,718 for VFS, about PKR 34,300 in total.",
              "Child aged 6 to 11 in Pakistan: EUR 45 (about PKR 13,300) plus the VFS charge.",
              "Child under 6: no visa fee.",
              "Adult in the UAE: [AED 365](https://finlandabroad.fi/web/are/visa-fee), about PKR 27,500, plus any VFS charge.",
              "Child aged 6 to 11 in the UAE: AED 180."
            ]
          },
          {
            "title": "Worked example: a couple with a child aged 9",
            "content": "In Pakistan the visa fees are 90 + 90 + 45, which makes EUR 225, or about PKR 66,500. Three VFS charges of PKR 7,718 add PKR 23,154. The family should plan for about PKR 89,700 before insurance and tickets. In the UAE, the visa fees for the same family are 365 + 365 + 180, which makes AED 910."
          },
          {
            "title": "No refund",
            "content": "Neither the visa fee nor the VFS charge comes back after a refusal. That is a good reason to delay the appointment by two weeks when a paper is missing, instead of submitting a weak file on time."
          }
        ]
      },
      {
        "heading": "How much bank balance do you need for a Finland visa?",
        "content": "Finland's rule is about daily money, not a fixed balance. The European Commission's [list of national reference amounts, dated June 2026](https://home-affairs.ec.europa.eu/document/download/97f68496-caf8-47b0-8017-bdd4aad90303_en?filename=handbook-annex_25_EN+%281%29.pdf), says each case is assessed on its own and that about EUR 50 a day is considered necessary, depending on your accommodation and on any sponsor. The money must also cover your return.",
        "subsections": [
          {
            "title": "Daily money for common trips (approximate PKR)",
            "items": [
              "One person for 6 days: EUR 300, about PKR 88,700.",
              "One person for 10 days: EUR 500, about PKR 147,800.",
              "A family of three for 8 days: EUR 1,200, about PKR 354,700."
            ]
          },
          {
            "title": "Why the real budget is higher",
            "content": "The daily amount does not include flights, and hotels count separately when you have not paid for them. Write a short budget in your cover letter with flights, hotel, transport and food, and compare it with your balance. If the trip costs more than you normally save in a year, the consul will wonder why you are taking it, so explain how you planned for it."
          },
          {
            "title": "Statements that help",
            "content": "Applicants in Pakistan show [six months of statements, signed and stamped by the bank](https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf). Use the account that receives your salary or sales. Do not move borrowed money in before printing. If you sold a car or received a bonus, keep the money in the account and attach the paper that proves it."
          }
        ]
      },
      {
        "heading": "What documents are required for a Finland visit visa from Pakistan?",
        "content": "The European Commission has set a [common list of supporting documents for short-stay applicants in Pakistan](https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf). We arranged it here by person, together with the form, photo, passport and insurance rules from [Finland's foreign ministry](https://um.fi/visa-to-visit-finland). Check the VFS page for your travel purpose as well, because its checklist is what the counter staff use.",
        "subsections": [
          {
            "title": "Every applicant",
            "items": [
              "Signed application form and one recent colour photo.",
              "Passport issued within the last 10 years and valid for three months after the trip.",
              "CNIC copy, or proof of legal residence if you are not Pakistani.",
              "Return flight reservation, and the route between countries if you visit more than one.",
              "Accommodation booking for the whole stay.",
              "Family Registration Certificate from NADRA, in English.",
              "Six months of bank statements, the National Tax Number certificate and FBR acknowledgements for the last two tax years.",
              "Travel insurance for the entire Schengen area with cover of at least EUR 30,000, including sudden illness, accident and repatriation."
            ]
          },
          {
            "title": "Salaried people",
            "content": "Add payslips for three months, the employment contract and a leave letter. If your salary is paid in cash, say so in the letter and show the deposits, because a payslip with no matching bank entry looks like an error. Civil servants add a No Objection Certificate."
          },
          {
            "title": "Business owners",
            "content": "Add the company registration certificate and make sure that the tax return covers the same business. If you cannot produce one of the standard papers, the list accepts other proof of income-generating assets, such as rent agreements for property that you own."
          },
          {
            "title": "Housewives, students and pensioners",
            "content": "A dependent wife or child shows the family link and the sponsor's bank and income papers. Students show enrolment and a student card. Pensioners show six months of pension statements."
          },
          {
            "title": "Children",
            "content": "A child who travels without both parents needs a consent affidavit, copies of the absent parent's CNIC and passport, proof of school enrolment and a court order if there is one. Under the Dutch rules, [children under 12 give no fingerprints but must come to the appointment](https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan)."
          }
        ]
      },
      {
        "heading": "Do you need an invitation letter from Finland?",
        "content": "You need one only if you stay with someone. Finland is easier than some Schengen countries here, because it has [no official form for the letter](https://um.fi/faq-visas-and-residence-permits). Your host can write it on plain paper and sign it.",
        "subsections": [
          {
            "title": "What the letter should contain",
            "items": [
              "The full name, date of birth and address of the host and the guest.",
              "The guest's passport number.",
              "The purpose and the dates of the visit.",
              "The relationship, for example brother, cousin or university friend.",
              "Who pays for travel, food and accommodation."
            ]
          },
          {
            "title": "If the host pays",
            "content": "A letter alone is not enough. The ministry says a [proof of sponsorship form](https://um.fi/visa-to-visit-finland) is then attached, signed before a notary. The host should also send a copy of the passport or Finnish residence permit. An invitation helps to explain the trip, but the ministry is clear that it does not decide the visa."
          },
          {
            "title": "If you pay for yourself",
            "content": "Say this in your own cover letter and let the host confirm only the accommodation. A short letter that matches your bank statement is better than a promise of support that has no papers behind it."
          }
        ]
      },
      {
        "heading": "How to apply for a Finland visa from Pakistan — step by step",
        "content": "You can complete each step yourself on the official pages.",
        "steps": [
          "Confirm that Finland is your main destination and that your days in the Schengen area stay within 90 in any 180.",
          "Ask for the slow papers: the English FRC, tax acknowledgements, the leave letter or NOC, and your host's letter.",
          "Fill in the application form through the link on the [Dutch page for Pakistan](https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan), then print and sign it. Name Finland as the main destination. Ask VFS which form it wants for Finland if the page does not say.",
          "Book one appointment for each traveller on the [VFS Global page for the Netherlands in Pakistan](https://visa.vfsglobal.com/pak/en/nld/). The Dutch government tells applicants not to book through an intermediary.",
          "Arrange insurance, flights and hotels for exactly the dates on the form.",
          "Print the stamped bank statement close to the appointment, and put originals and copies in the order of the checklist.",
          "Go to the centre in Islamabad, Karachi or Lahore. Pay in PKR cash and give fingerprints and a photo, unless your prints were taken for a Schengen visa in the last 59 months.",
          "Keep the receipt and track the file through VFS. Reply quickly if the visa office asks for more.",
          "Check the visa sticker for your name, passport number, dates, entries and number of days before you leave."
        ]
      },
      {
        "heading": "How long does a Finland visa take, and when should you apply?",
        "content": "The Dutch government tells applicants to expect [18 to 21 calendar days for a Schengen visa, with up to 45 days for some](https://www.netherlandsworldwide.nl/visa-the-netherlands/waiting-time-after-visa-application). Checks with other Schengen states can add up to seven days within that limit. You can apply [from six months before the trip and at least 15 calendar days before it](https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan).\n\nThose two rules do not fit together well: a file handed in 15 days before the flight may still be open on the day you leave. Treat 45 days as your own deadline. For a Lapland trip that starts on 10 December 2027, you can apply from 10 June, and 26 October leaves the full 45 days. For a summer trip on 1 July 2027, submit by 17 May."
      },
      {
        "heading": "If you live in the UAE, how do you apply for a Finland visa?",
        "content": "UAE residents deal with Finland itself, not with the Netherlands. The Embassy of Finland in Abu Dhabi decides, and [VFS Global receives the files in Dubai and Abu Dhabi](https://finlandabroad.fi/web/are/customer-service). You complete the form on [finlandvisa.fi](https://finlandvisa.fi/) and [submit it in person by appointment](https://finlandabroad.fi/web/are/where-and-how-to-apply-for-a-visa-).",
        "subsections": [
          {
            "title": "What is different in the UAE",
            "items": [
              "Fee: AED 365 for adults and AED 180 for children aged 6 to 11, on the embassy's fee list.",
              "Bank statements: [the last three months, signed or stamped by the bank](https://visa.vfsglobal.com/one-pager/Finland/UAE/english/pdf/checklist-tourism-family-friends-Finland-UAE.pdf).",
              "Residence permit: valid for three months after you leave the Schengen area.",
              "Employer letter: not older than one month, with your position, start date and monthly salary.",
              "Business owners: a UAE trade licence.",
              "Host's invitation: it is valid for three months from the date of signature, so do not collect it too early.",
              "Processing: a maximum of 15 days, or longer when a file needs a detailed assessment."
            ]
          },
          {
            "title": "Contacts for UAE applicants",
            "content": "VFS answers visa questions at info.finlanduae@vfshelpline.com and on +971 4 205 5907 between 09:00 and 17:00. The embassy may call you for an interview, so keep some free days after you submit."
          }
        ]
      },
      {
        "heading": "Why are Finland visas refused, and what can you do next?",
        "content": "The decision comes on a standard form that marks the reason. These are the problems you can prevent.",
        "subsections": [
          {
            "title": "Reasons and fixes",
            "items": [
              "The main destination is not Finland: count your nights again before you book, and keep them in line with the form.",
              "The purpose is vague: name the places and dates. 'Seeing the northern lights' needs a booking in the north to support it. Use our [cover letter sample](/blog/cover-letter-for-visit-visa-sample-pakistan/) as a base.",
              "The money is not explained: show where large deposits came from and who pays for what.",
              "Ties to Pakistan look weak: add proof of your job, business, studies, children or property.",
              "The host's papers are incomplete: attach the signed letter, ID copy and sponsorship form if the host pays."
            ]
          },
          {
            "title": "After a refusal in Pakistan",
            "content": "Read the decision letter first, because it names the authority that decided and where to object. For decisions by the Netherlands, the Dutch government gives [four weeks from the date on the decision](https://www.netherlandsworldwide.nl/visa-the-netherlands/objecting-refuse-application) to object, and the objection goes to the Immigration and Naturalisation Service (IND). The pages we read do not say separately how this works for a file about Finland, so follow the letter. You can also make a new application, but you pay the fee again."
          },
          {
            "title": "After a refusal in the UAE",
            "content": "Finland decided, so its own process applies. You can ask the Ministry for Foreign Affairs for a review [within 30 days, in Finnish or Swedish, for EUR 255](https://finlandabroad.fi/web/are/requesting-review-of-a-visa-decision). An appeal to the Helsinki Administrative Court can follow within 30 days, with a court fee of EUR 310. The review costs almost three times as much as a new application, so compare both. See our guide to [Schengen refusal reasons](/blog/schengen-visa-rejection-reasons-pakistani-applicants/)."
          }
        ]
      },
      {
        "heading": "What should you check before you submit and before you fly?",
        "subsections": [
          {
            "title": "Short checklist",
            "items": [
              "The form says Finland, even though the centre works for the Netherlands.",
              "Nights, flights, insurance and leave dates are identical in every paper.",
              "Each traveller, including each child, has a separate appointment.",
              "You carry enough PKR cash for the visa fee and PKR 7,718 per person.",
              "The host's letter is signed and dated."
            ]
          },
          {
            "title": "Avoid appointment scams",
            "content": "The Dutch government warns that any other way of getting an appointment, outside the official VFS page, is a scam. Never pay anyone who promises a visa or an early slot. VFS staff do not decide on applications."
          },
          {
            "title": "On arrival",
            "content": "Carry your bookings, insurance and proof of money, because the border officer can ask for them. If you change planes in another Schengen country first, that is where the check takes place. Our [Entry/Exit System guide](/blog/eu-entry-exit-system-ees-pakistan-travelers/) explains the registration."
          },
          {
            "title": "Need help with the paperwork?",
            "content": "Travelaxis is a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8). We help you organise the form, cover letter, bank papers and sponsor documents, and the visa authorities alone decide. See our [Schengen visa page](/visit-visa/schengen/) or [message us on WhatsApp](https://wa.me/971589867555) with your travel dates. Last updated December 2026: confirm the fee and rules on the [official page for Pakistan](https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan) before you book."
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Where can I apply for a Finland visa in Pakistan?",
        "answer": "You apply at the Netherlands' visa application centres in Islamabad, Karachi or Lahore, which are run by VFS Global. The Dutch government accepts Schengen applications for Finland there, because Finland takes none in Pakistan itself. Book on the VFS page for the Netherlands and name Finland as your main destination on the form."
      },
      {
        "question": "What is the Finland visit visa fee from Pakistan?",
        "answer": "The Finland visit visa fee is EUR 90 for adults and EUR 45 for children aged 6 to 11. Children under 6 are free. That is about PKR 26,600 for an adult at the 22 December 2026 rate. VFS adds PKR 7,718 per application. You pay in rupees, and nothing is refunded after a refusal."
      },
      {
        "question": "How much bank balance is required for a Finland visa?",
        "answer": "Finland uses about EUR 50 per day of stay, which is roughly PKR 14,800 at the December 2026 rate, and you must also cover the return trip. A ten-day visit needs about PKR 147,800 for daily costs. No official minimum balance is published. You show six months of stamped bank statements in Pakistan."
      },
      {
        "question": "How long does a Finland visa take from Pakistan?",
        "answer": "The Dutch government gives 18 to 21 calendar days for Schengen applications, and some take up to 45 days. You can apply from six months before the trip and no later than 15 calendar days before it. Leave 45 days if you can, because a late decision can cost you the flight and hotel."
      },
      {
        "question": "Can I apply for a Finland visa from Dubai with a Pakistani passport?",
        "answer": "Yes, if you are a UAE resident. You submit the file in person at the VFS Global centre in Dubai or Abu Dhabi, and the Finnish embassy decides. The visa fee is AED 365 for adults. Your residence permit must be valid for three months after you leave the Schengen area."
      },
      {
        "question": "Is there an official invitation letter form for Finland?",
        "answer": "No. Finland accepts a free-form letter from your host. It should give both people's names, dates of birth and addresses, your passport number, the purpose, the dates and the relationship. If the host pays for your trip, a separate proof of sponsorship form is attached, and it is signed before a notary."
      },
      {
        "question": "Can I travel to Sweden or Estonia with a Finland visa?",
        "answer": "Yes. A normal Schengen visa from Finland is valid in the other Schengen countries during its validity. Finland must remain the main destination, so spend most of your nights there. All your days in the Schengen area count together towards the limit printed on the visa, including days in Sweden, Estonia or the Netherlands."
      },
      {
        "question": "Can I work in Finland on a visit visa?",
        "answer": "This guide covers visits for tourism, family and friends. A stay for a job needs its own permit, and the Finnish Immigration Service is the authority for residence permits. Be careful with offers to change a visit visa into a work permit for money, and check every rule on the official Finnish pages first."
      }
    ]
  },
  "estonia": {
    "metaTitle": "Estonia Visit Visa from Pakistan 2026: Fee & Steps",
    "metaDescription": "Estonia visit visa from Pakistan: apply through Hungary's embassy, PKR 27,982 fee, EUR 70 a day, documents, timing, and how UAE residents apply.",
    "updated": "December 2026",
    "updatedIso": "2026-12-22",
    "intro": "For an Estonia visit visa from Pakistan, you apply to the Embassy of Hungary in Islamabad, because [Hungary represents Estonia for visas in Pakistan](https://vm.ee/en/consular-visa-and-travel-information/visa-information/countries-where-estonia-represented-another). You book through Gerry's Visa and pay [PKR 27,982 per adult or PKR 14,942 per child aged 6 to 12](https://islamabad.mfa.gov.hu/en/consular-fees) in cash when you submit. You need a passport, six months of stamped bank statements, tax and job papers, a NADRA Family Registration Certificate, insurance, and flight and hotel reservations. Estonia expects you to have [EUR 70 for each day of the stay](https://vm.ee/en/consular-visa-and-travel-information/visa-information/application-schengen-visa). Pakistanis who live in the UAE use the Estonian visa centre there and pay AED 379 plus a service charge of AED 69.",
    "sections": [
      {
        "heading": "What are the key facts about an Estonia visit visa from Pakistan?",
        "content": "We checked each of these points on an official page in December 2026.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "Visa type: a Schengen short-stay (C) visa, which allows [no more than 90 days in any 180-day period](https://vm.ee/en/consular-visa-and-travel-information/visa-information/application-schengen-visa).",
              "Where to apply in Pakistan: the Embassy of Hungary in Islamabad, which issues C visas [on behalf of Lithuania and Estonia](https://islamabad.mfa.gov.hu/en/general-information-c) for people living in Pakistan.",
              "Official fee in Pakistan: PKR 27,982 for adults, PKR 14,942 for children aged 6 to 12 and nothing for children under 6, [as of 1 August 2026](https://islamabad.mfa.gov.hu/en/consular-fees).",
              "Processing time: normally [15 calendar days, and up to 45 days](https://islamabad.mfa.gov.hu/en/general-information-c) in individual cases.",
              "When to apply: up to six months before the trip and [at least 20 calendar days before travel](https://islamabad.mfa.gov.hu/en/appointment-booking).",
              "Money to show: [EUR 70 per person for each day in Estonia](https://vm.ee/en/consular-visa-and-travel-information/visa-information/application-schengen-visa), about PKR 20,700 a day at the December 2026 rate."
            ]
          }
        ]
      },
      {
        "heading": "Is there an Estonian embassy in Pakistan?",
        "content": "Estonia has no visa section in Pakistan. Its Ministry of Foreign Affairs keeps a [list of countries where another state issues visas for it](https://vm.ee/en/consular-visa-and-travel-information/visa-information/countries-where-estonia-represented-another), and for Pakistan that state is Hungary. The ministry sends applicants to the Hungarian embassy for the document rules, so the Hungarian checklist is the one to follow.\n\nThis arrangement covers short visits only. For a long-stay (D) visa, the ministry says you must contact the nearest Estonian mission, and the Hungarian embassy cannot help. The ministry also says that honorary consuls cannot process or grant visas, so do not send papers or money to one.",
        "subsections": [
          {
            "title": "What Gerry's does and what the embassy does",
            "content": "Gerry's Visa Services, the partner of VFS Global in Pakistan, books your slot, receives the file and collects the fee. The Hungarian consul reads the file and decides. Staff at the counter cannot tell you whether the visa will be issued, and a complete file at the counter is not a sign of approval."
          },
          {
            "title": "Who books by email instead",
            "content": "Family members of EU citizens do not use the Gerry's booking page. The embassy asks them to write to consulate.isl@mfa.gov.hu with [passport scans of every applicant and of the EU relative, plus the travel plan](https://islamabad.mfa.gov.hu/en/appointment-booking). If your wife, husband or parent holds an EU passport, start there."
          }
        ]
      },
      {
        "heading": "Should you apply for Estonia or for another Schengen country?",
        "content": "Apply for Estonia only when it is your main destination. The Estonian ministry says the main country is decided by [the number of days or the purpose of the visit](https://vm.ee/en/consular-visa-and-travel-information/visa-information/application-schengen-visa). If neither settles it, the country whose external border you cross first is responsible. This matters for Estonia because many visitors combine Tallinn with Helsinki or Riga.",
        "subsections": [
          {
            "title": "Common Baltic and Nordic trips",
            "items": [
              "Four nights in Tallinn and a day trip to Helsinki: Estonia is the main destination, so you apply through Hungary.",
              "Two nights in Tallinn and five in Helsinki: Finland is the main destination, so you follow Finland's route instead.",
              "Three nights in Tallinn and five in Vilnius: Lithuania has more days. It also uses the Hungarian embassy, as our [Lithuania visa guide](/visit-visa/lithuania/) explains, but the form must name Lithuania.",
              "A two-day conference in Tartu and three days of sightseeing in Riga: the purpose may point to Estonia even though Latvia has more nights, so explain it in the cover letter and ask the embassy first."
            ]
          },
          {
            "title": "Does a stopover count?",
            "content": "Changing planes does not make a country your destination. However, the ministry lists Pakistan among the nationalities that need [an airport transit visa](https://vm.ee/en/consular-visa-and-travel-information/visa-information/application-schengen-visa), so a Schengen connection is not visa-free for you either. If you already hold the visa for Estonia, check that its first valid day covers the date you land at the connecting airport."
          }
        ]
      },
      {
        "heading": "How much is the Estonia visa fee from Pakistan in 2026?",
        "content": "The Schengen fee is EUR 90 for adults and EUR 45 for children. In Pakistan you do not work out the exchange yourself, because the Hungarian embassy sets rupee amounts. Its [fee table, dated 1 August 2026](https://islamabad.mfa.gov.hu/en/consular-fees), says the money is paid in PKR cash at Gerry's on the day of submission and asks applicants not to pay anything beforehand. The fee is not returned after a refusal.",
        "subsections": [
          {
            "title": "Fees in Pakistan and in the UAE",
            "items": [
              "Adult in Pakistan: PKR 27,982.",
              "Child aged 6 to 12 in Pakistan: PKR 14,942.",
              "Child under 6: free in both countries.",
              "Adult in the UAE: [AED 379 plus an AED 69 service charge](https://visa.vfsglobal.com/one-pager/estonia/uae/english/), AED 448 in total, or about PKR 33,700.",
              "Child aged 6 to 12 in the UAE: AED 189 plus the AED 69 service charge.",
              "Appeal in Pakistan: PKR 49,745."
            ]
          },
          {
            "title": "Worked example: parents with children aged 10 and 7",
            "content": "In Pakistan the family pays 27,982 twice and 14,942 twice, which makes PKR 85,848 in visa fees. In the UAE the visa fees are 379 twice and 189 twice, which makes AED 1,136. The service charge applies to each application, so four of them add AED 276 and the total becomes AED 1,412."
          },
          {
            "title": "Costs outside the visa fee",
            "content": "Gerry's may charge for its own service. The embassy's table does not show an amount, so look for it on the booking page and bring extra cash. Then add insurance, photos, English translations, bank statement charges and travel to the centre. The checklist asks for a flight reservation, so you do not need to buy a non-refundable ticket to apply."
          }
        ]
      },
      {
        "heading": "How much bank balance do you need for an Estonia visa?",
        "content": "Estonia publishes a daily figure: the ministry says sufficient means are [70 euros for each day of stay in Estonia](https://vm.ee/en/consular-visa-and-travel-information/visa-information/application-schengen-visa). The [interbank selling rate on forex.pk was PKR 295.55 per euro on 22 December 2026](https://www.forex.pk/inter_bank_rates.asp), so one day is approximately PKR 20,700. No official page gives a closing balance that you must reach.",
        "subsections": [
          {
            "title": "What the daily figure means for your trip (approximate PKR)",
            "items": [
              "One person for 5 days: EUR 350, about PKR 103,400.",
              "One person for 8 days: EUR 560, about PKR 165,500.",
              "A couple for 10 days: EUR 1,400, about PKR 413,800."
            ]
          },
          {
            "title": "What the consul looks at besides the total",
            "content": "The embassy wants [six months of statements, signed and stamped by the bank](https://islamabad.mfa.gov.hu/storage/9bd1c387-4ce5-4973-868f-72d288bc08c3/attachments/a59c1e8bbd2fd8f2fcebe7b0e05d4fad.pdf). Six months shows a pattern: when your salary arrives, what you normally spend and what is left. An account that holds PKR 40,000 for five months and PKR 900,000 in the last week raises a question about whose money it is. If a large amount came in for a good reason, attach the proof, such as a plot sale agreement, a committee payout record or a bonus letter, and mention it in one line of your cover letter."
          }
        ]
      },
      {
        "heading": "What documents do you need for an Estonia visit visa from Pakistan?",
        "content": "Follow the [Hungarian embassy's short-stay checklist](https://islamabad.mfa.gov.hu/storage/9bd1c387-4ce5-4973-868f-72d288bc08c3/attachments/a59c1e8bbd2fd8f2fcebe7b0e05d4fad.pdf). It accepts original documents only and warns that missing or unsuitable papers may lead to a refusal. It mirrors the [European Commission's 2018 list for applicants in Pakistan](https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf), so you can use that list to understand why a paper is requested.",
        "subsections": [
          {
            "title": "Papers that everyone submits",
            "items": [
              "Completed and signed application form, and a cover letter about the trip.",
              "Passport issued in the last 10 years with two blank pages, [valid for three months after you leave](https://islamabad.mfa.gov.hu/en/general-information-c), together with old passports.",
              "Two passport photos.",
              "CNIC copy, and an English Family Registration Certificate (FRC) from NADRA.",
              "Return flight reservation from Pakistan, and bookings for travel between Schengen countries.",
              "Hotel booking for the whole stay, or proof of private accommodation.",
              "Travel medical insurance of [at least EUR 30,000, valid in all Schengen states](https://vm.ee/en/consular-visa-and-travel-information/visa-information/application-schengen-visa).",
              "Bank statements for six months, the National Tax Number certificate and FBR return acknowledgements for the last two years."
            ]
          },
          {
            "title": "If you have a job",
            "content": "Add three months of payslips, a copy of the contract and a leave letter. The letter should give your position, salary, length of service, leave dates, the reason for the trip and a contact number. Government employees need a No Objection Certificate from their department with the travel dates."
          },
          {
            "title": "If you own a business or freelance",
            "content": "Add the company registration certificate. If you freelance without a registered company, the checklist also accepts other proof of income-generating assets or means of support. Contracts, invoices and matching bank credits do that job well, as long as your tax return shows the same income."
          },
          {
            "title": "If you are a housewife, student or retired",
            "content": "A dependant shows the family link through the FRC and adds the sponsor's affidavit, bank statements and income papers. University students add proof of enrolment and a student card. Retired people show pension statements for the last six months."
          },
          {
            "title": "If a child travels",
            "content": "A child who travels with one parent needs a consent affidavit from the other parent, with copies of that parent's CNIC and passport, and proof of school enrolment. If neither parent travels, both sign. The checklist also mentions a court order where it applies. Ask the embassy in writing whether your case needs one, because courts take time. Estonia's ministry says each child needs a [separate appointment, and children under 12 do not give fingerprints](https://vm.ee/en/consular-visa-and-travel-information/visa-information/application-schengen-visa)."
          }
        ]
      },
      {
        "heading": "What does your host in Estonia need to provide?",
        "content": "If you stay with family or friends, you need proof of accommodation and an invitation. Estonia's ministry asks for an invitation from the host when you stay with one. The Hungarian checklist adds that proof of sponsorship must follow the visited country's own format, so ask the consular section which form it wants for Estonia before your host signs anything.",
        "subsections": [
          {
            "title": "What a complete invitation letter says",
            "content": "Estonia's [family and friends checklist for the UAE](https://visa.vfsglobal.com/one-pager/estonia/uae/english/pdf/Checklist-Family-and-Friend-visit_july.pdf) is the clearest official description. It is written for the Abu Dhabi embassy, but it shows what Estonian officials expect."
          },
          {
            "title": "Points to include",
            "items": [
              "The host's full name, address, email and phone number.",
              "The purpose and length of the visit, and how you know each other.",
              "Proof of the family relationship, if you are related.",
              "Who pays for accommodation, and the address where you will stay.",
              "A copy of the host's passport or residence permit, if the host is not an Estonian citizen."
            ]
          },
          {
            "title": "Joining a husband or wife",
            "content": "Add the nikah nama or the English marriage registration certificate, as the Hungarian checklist asks for one of these when a spouse is involved. If your spouse lives in Estonia on a residence permit and you plan to settle there, a visit visa is the wrong route."
          }
        ]
      },
      {
        "heading": "How to apply for an Estonia visa from Pakistan — step by step",
        "content": "You can do all of this yourself on the official pages. No agent has special access to appointments.",
        "steps": [
          "Set your dates and route, and check that Estonia is the main destination by days or purpose.",
          "Request the slow papers first: the English FRC, FBR acknowledgements, a leave letter or NOC, and the invitation if you have a host.",
          "Book on the [Gerry's/VFS page for Hungary](https://visa.vfsglobal.com/pak/en/hun/), the link given by the [Hungarian embassy](https://islamabad.mfa.gov.hu/en/appointment-booking). If you cannot see where to select Estonia, email consulate.isl@mfa.gov.hu before you confirm the slot.",
          "Get the application form through the [embassy's C visa page](https://islamabad.mfa.gov.hu/en/general-information-c). Name Estonia as the main destination and sign the form.",
          "Reserve flights and hotels, then buy insurance for the full trip. Every date must match the form.",
          "Collect stamped bank statements in the week or two before the appointment, so that they are recent and cover six full months.",
          "Attend in person with originals and copies. Pay PKR 27,982 in cash, or PKR 14,942 for a child aged 6 to 12, and keep the receipt. Expect fingerprints unless you gave them for a Schengen visa in the last 59 months.",
          "Wait about 15 calendar days. If the embassy asks for another paper or an interview, reply at once.",
          "Check the sticker when your passport returns: name, passport number, first and last valid day, number of entries and number of days."
        ]
      },
      {
        "heading": "How long does an Estonia visa take from Pakistan?",
        "content": "The Hungarian embassy decides normally within 15 calendar days and can take up to 45 in individual cases. It says [fast-track appointments and procedures are not available](https://islamabad.mfa.gov.hu/en/appointment-booking). It asks for files at least 20 days before travel and says it need not accept one that arrives less than 15 days before.\n\nWork back from the flight. For a trip on 15 July 2027, you can apply from 15 January. The last sensible day is 25 June, which is 20 days before. If you want room for the full 45 days, submit by 31 May. Appointment dates are separate from the decision time, so book the slot before you fix your leave."
      },
      {
        "heading": "If you live in the UAE, how do you apply for an Estonia visa?",
        "content": "Do not fly home to apply. The [Estonian Embassy in Abu Dhabi](https://www.vm.ee/en/consular-visa-and-travel-information/visa-information/estonian-representations-which-are-handling) handles visas for UAE residents, and VFS Global accepts the files at the [Estonia Visa Application Centre in the UAE](https://visa.vfsglobal.com/one-pager/estonia/uae/english/). Estonia itself decides, so the Hungarian rules above do not apply to you. Check the centre address and open slots on the VFS page before you travel to it.",
        "subsections": [
          {
            "title": "What changes for UAE residents",
            "items": [
              "Residence visa: it must stay valid for [at least three months after your return](https://visa.vfsglobal.com/one-pager/estonia/uae/english/pdf/Checklist%20-%20Tourism_july.pdf). Renew it first if it ends sooner.",
              "Bank statements: three months, original, with the bank's stamp and signature, instead of six.",
              "Employees: an original employer letter not older than one month, with your position, start date, contract length and monthly salary.",
              "Business owners: a valid original UAE trade licence and three months of statements.",
              "Housewives and students: the sponsor's statements for three months and a sponsorship letter.",
              "Fee: AED 379 plus AED 69, paid in cash or by credit card. It is not refunded."
            ]
          },
          {
            "title": "If you visit family from the UAE",
            "content": "Your host signs an invitation letter and sends it, digitally signed, [straight to the embassy at consul.abudhabi@mfa.ee](https://visa.vfsglobal.com/one-pager/estonia/uae/english/pdf/Checklist-Family-and-Friend-visit_july.pdf). Keep a copy in your own file as well."
          },
          {
            "title": "Timing in the UAE",
            "content": "VFS gives a minimum processing time of 15 calendar days, counted from the day after submission, and advises applying at least 15 to 20 days before travel. Since the same 45-day limit applies to Schengen decisions, leave more time than that around Eid and in summer."
          }
        ]
      },
      {
        "heading": "Why are Estonia visas refused, and what can you do?",
        "content": "A refusal comes on a standard form with the reason marked. Read the reason before you decide what to do next, because the right answer differs from case to case.",
        "subsections": [
          {
            "title": "Frequent reasons and how to fix them",
            "items": [
              "Unclear purpose: Estonia is a less common first trip from Pakistan, so say why you chose it. Give a day plan with places and dates. Our [cover letter sample](/blog/cover-letter-for-visit-visa-sample-pakistan/) shows the format.",
              "Weak proof of funds: compare your balance with EUR 70 a day plus flights and hotel, and explain unusual deposits.",
              "Doubt about your return: show the job, business, studies, property or family that brings you back.",
              "Wrong main destination: do not book six nights in Helsinki on an application for Estonia.",
              "Papers that disagree: check names, dates and salary figures across the form, letter, payslips and tax return."
            ]
          },
          {
            "title": "Appeal in Pakistan",
            "content": "The Hungarian embassy accepts an appeal [within eight calendar days of receiving the decision](https://islamabad.mfa.gov.hu/en/general-information-c). You submit it in person, in writing and signed, after booking at reservation.isl@mfa.gov.hu. It costs PKR 49,745 and the money is not returned even if you win. The embassy also states that an earlier refusal has no legal effect on future applications. A corrected new file at PKR 27,982 is therefore often cheaper than an appeal, unless the consulate clearly overlooked something."
          },
          {
            "title": "Appeal in the UAE",
            "content": "Here the appeal goes to the Ministry of Foreign Affairs in Tallinn [within 10 days, with a fee of EUR 160](https://www.vm.ee/en/consular-visa-and-travel-information/visa-information/appeal-against-refusal-annulment-and). The fee must arrive within the same 10 days, and the ministry will not extend the deadline. It decides within 30 days. After that you can complain to the administrative court within 10 days. Our guide to [Schengen refusal reasons](/blog/schengen-visa-rejection-reasons-pakistani-applicants/) explains the wording on the form."
          }
        ]
      },
      {
        "heading": "What should you check before you submit and before you fly?",
        "subsections": [
          {
            "title": "Five-minute checklist",
            "items": [
              "Estonia has the most days, or the clear main purpose.",
              "The passport is valid for three months after the trip and has two blank pages.",
              "Insurance covers every day and states at least EUR 30,000.",
              "The bank has stamped and signed the statement.",
              "The FRC is in English and shows every family member who travels."
            ]
          },
          {
            "title": "Avoid visa scams",
            "content": "The fee is paid at the counter on the day, so anyone who asks for the Estonia visa fee in advance is not following the embassy's process. Never pay a person who promises an approval or sells an appointment. Use only the booking link shown on the embassy's website."
          },
          {
            "title": "At the border",
            "content": "The visa allows you to travel to the border, and the officer still decides on entry. Keep your hotel booking, return ticket, insurance and proof of money in your hand luggage. Your days in the Schengen area are counted together, not per country. Read our [Entry/Exit System guide](/blog/eu-entry-exit-system-ees-pakistan-travelers/) to see how they are recorded."
          },
          {
            "title": "Need help with the paperwork?",
            "content": "Travelaxis is a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8). We help you organise the form, cover letter, bank papers and sponsor documents, and the consulate alone decides the visa. See our [Schengen visa page](/visit-visa/schengen/) or [message us on WhatsApp](https://wa.me/971589867555) with your travel dates. Last updated December 2026: confirm fees and rules on the [embassy's fee page](https://islamabad.mfa.gov.hu/en/consular-fees) before you pay."
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can Pakistanis get an Estonia visit visa?",
        "answer": "Yes. Pakistani passport holders can apply for a Schengen short-stay visa for tourism, family visits or business in Estonia. People living in Pakistan apply to the Embassy of Hungary in Islamabad, which represents Estonia, through Gerry's Visa. UAE residents apply at the Estonian visa centre there. The visa allows up to 90 days in any 180-day period."
      },
      {
        "question": "How much is the Estonia visa fee in Pakistani rupees?",
        "answer": "The Estonia visa fee in Pakistan is PKR 27,982 for adults and PKR 14,942 for children aged 6 to 12, as of 1 August 2026. Children under 6 are free. You pay in cash at Gerry's when you submit the file. Gerry's may add a service charge, and the visa fee is not refunded."
      },
      {
        "question": "Which embassy handles Estonia visas in Pakistan?",
        "answer": "The Embassy of Hungary in Islamabad handles Estonia's short-stay visas in Pakistan. Estonia's foreign ministry names Hungary as its representative, and the Hungarian embassy confirms it issues C visas for Estonia and Lithuania. For stays longer than 90 days, you must contact an Estonian mission directly, because this arrangement covers short visits only."
      },
      {
        "question": "How much bank statement is required for an Estonia visa?",
        "answer": "You need six months of bank statements, signed and stamped by the bank, when you apply in Pakistan. UAE residents show three months. Estonia asks for EUR 70 for each day of stay, about PKR 20,700 at the 22 December 2026 rate. An eight-day trip therefore needs roughly PKR 165,500, besides flights and hotels."
      },
      {
        "question": "How long does an Estonia visa take for Pakistani citizens?",
        "answer": "A decision normally takes 15 calendar days and can take up to 45 days in individual cases. There is no fast-track service at the Hungarian embassy in Islamabad. Apply at least 20 calendar days before you travel, and earlier if you can. The earliest date you can apply is six months before the trip."
      },
      {
        "question": "Can I apply for an Estonia visa from Dubai?",
        "answer": "Yes, if you are a UAE resident. You apply through VFS Global, and the Estonian Embassy in Abu Dhabi handles the file. An adult pays AED 379 plus an AED 69 service charge. Your UAE residence visa must be valid for at least three months after your return, and you show three months of bank statements."
      },
      {
        "question": "Do I need an invitation letter for Estonia?",
        "answer": "You need one if you stay with family or friends. The host should give contact details, the purpose and length of the visit, your relationship and the accommodation arrangements. Tourists who stay in hotels do not need an invitation. They submit hotel bookings, a return flight reservation and a clear travel plan instead."
      },
      {
        "question": "Can I visit Finland or Latvia with an Estonia visa?",
        "answer": "Yes. A normal Schengen visa is valid across the Schengen area, so you can take the ferry to Helsinki or a bus to Riga while it is valid. Estonia should remain your main destination. All days in Schengen countries count towards the number printed on the sticker, so plan the side trip within that limit."
      }
    ]
  },
  "qatar": {
    "metaTitle": "Qatar Visit Visa from Pakistan 2026: Fees & Steps",
    "metaDescription": "Qatar visit visa from Pakistan: free visa-free entry or Hayya A1, QAR 50 insurance, hotel rule, documents, steps, and the A2 route for UAE residents.",
    "updated": "December 2026",
    "updatedIso": "2026-12-22",
    "intro": "For a Qatar visit visa from Pakistan, most Pakistani passport holders do not need to visit an embassy: Qatar Tourism's official visa checker lists two free options for Pakistanis, [visa-free entry (formerly called visa on arrival) and the Hayya Tourist Visa (A1)](https://visitqatar.com/intl-en/plan-your-trip/visas), each for a 30-day stay. Both need a passport valid for at least three months, a return ticket and proof of accommodation; for visa-free entry that proof must be a hotel booked through Discover Qatar. The main cost you cannot avoid is the [mandatory visitor health insurance of QAR 50 for a 30-day visa](https://www.qna.org.qa/en/News-Area/News/2023-01/28/0027-moph-announces-applying-health-insurance-system-on-qatar's-visitors-starting-february), and you apply online at [hayya.qa](https://www.hayya.qa) or present your documents at Hamad International Airport.",
    "sections": [
      {
        "heading": "What are the key facts about a Qatar visit visa from Pakistan?",
        "content": "These are the points most Pakistani travellers ask about first. Each one was checked on an official Qatari page in December 2026.",
        "subsections": [
          {
            "title": "Key facts",
            "items": [
              "Visa fee for Pakistanis: Qatar Tourism's checker shows both visa-free entry and the Hayya Tourist Visa (A1) as [free of charge for Pakistani passport holders](https://visitqatar.com/intl-en/plan-your-trip/visas), as of December 2026.",
              "Length of stay: both routes allow [30 days, and visa-free entry is extendable by up to one month](https://visitqatar.com/intl-en/plan-your-trip/visas).",
              "Hotel rule: for visa-free entry, Pakistani nationals must hold [a hotel booking made through Discover Qatar](https://visitqatar.com/intl-en/plan-your-trip/visas); the Hayya A1 also accepts staying with family or friends who host you.",
              "Health insurance: the Ministry of Public Health's mandatory visitor policy costs [QAR 50 for a single 30-day visa, charged again on each extension](https://www.qna.org.qa/en/News-Area/News/2023-01/28/0027-moph-announces-applying-health-insurance-system-on-qatar's-visitors-starting-february).",
              "Passport and ticket: your passport must be [valid for at least three months, and a return ticket is required](https://visitqatar.com/intl-en/plan-your-trip/visas) on every route.",
              "UAE and GCC residents: Pakistanis living in the UAE can use the [Hayya GCC Residents Visa (A2), valid for two months with multiple entries since 30 November 2025](https://www.qatartourism.com/en/news-and-media/press-releases/qatar-updates--hayya--features-for-gcc-residents-visa-to-support)."
            ]
          }
        ]
      },
      {
        "heading": "Do Pakistanis need a visa for Qatar?",
        "content": "Yes, in the sense that you need permission to enter, but for a normal tourist or family trip you no longer apply at an embassy in advance. Qatar Tourism explains that [visa-free entry is simply the new name for what used to be called visa on arrival, and nothing else changed](https://visitqatar.com/intl-en/plan-your-trip/visas). The permission is issued at the border, provided you meet the conditions. That is why you will see both terms used for the same thing in news reports and on social media.\n\nThe Qatari Ministry of Foreign Affairs puts it the same way in its country note for Pakistan: holders of diplomatic, special or regular passports [need a visit visa, which can be issued at the airport or border of Qatar or by the nearest Qatari embassy](https://mofa.gov.qa/en/qatar-and-the-world?country=PK). In practice the airport route and the Hayya online route cover almost every Pakistani tourist, while the embassy in Islamabad handles cases that do not fit the online system.\n\nThe main catch is the hotel rule: Pakistanis using visa-free entry need a Discover Qatar hotel booking, so anyone staying with relatives should use the Hayya A1. Our [UAE visit visa page](/visit-visa/uae/) explains how the Dubai process differs."
      },
      {
        "heading": "Which Qatar visit visa route fits you?",
        "content": "Choose by where you live, where you will stay and which other visas you already hold. The comparison below uses the figures that Qatar's official checker shows for a Pakistani passport in December 2026.",
        "subsections": [
          {
            "title": "Comparison of the routes for Pakistani passport holders",
            "items": [
              "Visa-free entry (formerly visa on arrival): free, 30 days, extendable by up to one month, hotel booked through Discover Qatar required, passport valid three months, return ticket. All passport types are listed as eligible. Source: [Qatar Tourism visa checker](https://visitqatar.com/intl-en/plan-your-trip/visas).",
              "Hayya Tourist Visa (A1): free for Pakistanis, 30 days, accommodation required either as a Discover Qatar hotel booking or as hosting by family and friends, normal passport valid three months, return ticket. You apply before travel at [hayya.qa](https://www.hayya.qa).",
              "Hayya Visa with ETA (A3): for Pakistanis who hold residency in the US, UK, Canada or a Schengen country. The checker lists a [QAR 100 fee, a 30-day stay and no accommodation requirement](https://visitqatar.com/intl-en/plan-your-trip/visas).",
              "Hayya GCC Residents Visa (A2): for anyone with a valid residence permit in a GCC country such as the UAE or Saudi Arabia, [two months and multiple entry](https://www.qatartourism.com/en/news-and-media/press-releases/qatar-updates--hayya--features-for-gcc-residents-visa-to-support). The foreign ministry's fee table lists [QAR 100 for GCC residents' visit visas](https://mofa.gov.qa/en/consular-services/visas).",
              "Family visit visa sponsored by a relative in Qatar: requested by the resident in Qatar through the Ministry of Interior, who must meet [the profession, salary and housing conditions](https://www.qna.org.qa/en/newsbulletins/2023-12/03/0044-MoI-Announces-Revised-Regulations-for-Family-Visit%2C-Residence-Visas) explained further down.",
              "Transit visa: for Qatar Airways passengers with a stopover of at least six hours who are not eligible for visa-free entry, issued at the [Discover Qatar Transit Desk in the airport](https://visitqatar.com/intl-en/plan-your-trip/visas). Most Pakistanis can use visa-free entry instead."
            ]
          },
          {
            "title": "What is not available to Pakistani passport holders",
            "content": "The Qatar-Oman joint tourist visa is issued on arrival for 30 days in both countries, but [only to citizens of the countries on its list](https://visitqatar.com/intl-en/plan-your-trip/visas), mainly European, North American and East Asian passports. Pakistan is not on that list, so a Pakistani traveller who wants to visit Oman as well needs a separate Omani visa."
          }
        ]
      },
      {
        "heading": "How much does a Qatar visit visa from Pakistan cost?",
        "content": "For a typical Pakistani tourist the visa itself costs nothing, and the fixed government charge is the health insurance. The rest of the budget is travel cost that you control: the hotel, the flight and daily spending. The amounts below are in Qatari riyals (QAR), the currency the Qatari authorities use. Qatar Tourism and the Ministry of Public Health do not publish rupee figures, so convert at your bank's or card issuer's rate on the day you pay.",
        "subsections": [
          {
            "title": "Official charges as of December 2026",
            "items": [
              "Visa-free entry for a Pakistani passport: QAR 0 ([Qatar Tourism visa checker](https://visitqatar.com/intl-en/plan-your-trip/visas)).",
              "Hayya Tourist Visa (A1) for a Pakistani passport: QAR 0 ([Qatar Tourism visa checker](https://visitqatar.com/intl-en/plan-your-trip/visas)).",
              "Hayya Visa with ETA (A3): QAR 100 ([Qatar Tourism visa checker](https://visitqatar.com/intl-en/plan-your-trip/visas)).",
              "GCC residents' visit visa (A2): QAR 100 in the [Ministry of Foreign Affairs fee table](https://mofa.gov.qa/en/consular-services/visas).",
              "Mandatory visitor health insurance: QAR 50 for a single 30-day visa, and QAR 50 again for each extension, according to the [Ministry of Public Health announcement](https://www.qna.org.qa/en/News-Area/News/2023-01/28/0027-moph-announces-applying-health-insurance-system-on-qatar's-visitors-starting-february).",
              "Hotel through Discover Qatar: the price depends on the hotel and dates you choose; no fixed government amount applies."
            ]
          },
          {
            "title": "Worked example: one adult, eight nights, hotel stay",
            "content": "A teacher from Lahore flies to Doha for eight nights and stays in a hotel. She uses visa-free entry, so the visa fee is QAR 0. She buys the mandatory insurance for QAR 50, because one 30-day policy covers an eight-night trip. Her other costs are the hotel booked through Discover Qatar for all eight nights and a return ticket on fixed dates. If she later decides to stay longer and gets an extension, another QAR 50 of insurance is charged for that extension."
          },
          {
            "title": "Worked example: a family visiting a brother in Doha",
            "content": "A couple from Karachi with two children want to stay with the husband's brother, who lives in Qatar. They apply for four Hayya A1 visas and enter the brother's hosting details instead of a hotel, so they avoid the hotel cost. The visas are free for Pakistani passports, but each traveller needs the QAR 50 insurance, so the fixed charge for the family is QAR 200 for a stay of up to 30 days."
          }
        ]
      },
      {
        "heading": "What documents do you need for a Qatar visit visa from Pakistan?",
        "content": "The official checker lists only a few conditions, but each one has to be met exactly, and airline staff usually check them at check-in in Pakistan.",
        "subsections": [
          {
            "title": "Documents checklist",
            "items": [
              "Pakistani passport valid for at least three months from your arrival in Qatar. The Hayya A1 asks for a normal (ordinary) passport.",
              "Confirmed return or onward ticket for dates inside your permitted stay.",
              "Accommodation proof: a Discover Qatar hotel confirmation for visa-free entry, or for the Hayya A1 either that hotel booking or your host's details entered in Hayya.",
              "Mandatory visitor health insurance from a company registered with the Ministry of Public Health, or an international policy that covers Qatar for the whole stay.",
              "The approved Hayya visa, saved in the Hayya app or printed, if you applied for A1, A2 or A3.",
              "For A2: your valid UAE or other GCC residence permit. For A3: your valid US, UK, Canadian or Schengen residence document.",
              "For children: their own passport, ticket, insurance and, if they travel with one parent, a copy of the other parent's CNIC and a consent letter as good practice."
            ]
          },
          {
            "title": "Money: what to carry",
            "content": "Qatar Tourism's checker does not list a minimum bank balance for Pakistanis in December 2026. Even so, carry an international debit or credit card and a recent bank statement, because you have to pay for daily costs, and officers can ask how you will support yourself. If a host is paying, keep a short letter from them with a copy of their Qatar ID."
          }
        ]
      },
      {
        "heading": "How does the Discover Qatar hotel rule work for Pakistanis?",
        "content": "For visa-free entry, the Qatari Ministry of Interior requires nationals of the countries on its list, including Pakistan, to [hold a hotel booking registered through Discover Qatar before they travel](https://visitqatar.com/intl-en/plan-your-trip/visas). Discover Qatar is the platform named by Qatar Tourism for this purpose. A booking made directly with a hotel, through a general travel website or by an agent outside that system does not meet the rule, even if it is for the same hotel.\n\nBook every night from arrival to the night before your return flight, keep the confirmation on your phone and on paper, and change the hotel booking whenever you change the flight, so the two always match.\n\nIf you will stay with relatives rather than in a hotel, the visa-free route is not the right one. Apply for the Hayya A1 and choose the hosting option, which the official checker lists as [Hosting Family & Friends](https://visitqatar.com/intl-en/plan-your-trip/visas). Hayya has a separate Host Family & Friends service for people who live in Qatar, so ask your host to check what they need to submit."
      },
      {
        "heading": "How to apply for a Qatar visit visa from Pakistan — step by step",
        "content": "You can do the whole process yourself on the official Qatari platforms below. You do not need an agent, and no one can sell you a faster or certain entry.",
        "steps": [
          "Check your route on the [Qatar Tourism visa page](https://visitqatar.com/intl-en/plan-your-trip/visas): choose Pakistan as nationality and answer the questions about GCC residence and US, UK, Canadian or Schengen residency. Note which visas it lists for you.",
          "Fix your dates. Both the visa-free route and the Hayya A1 allow 30 days, so plan a trip that ends well inside that limit, and book a return ticket for those dates.",
          "Decide where you will stay. For visa-free entry, book a hotel through Discover Qatar for every night. For the Hayya A1 with a host, ask your relative or friend in Qatar to start the hosting request on Hayya.",
          "Check that your passport is valid for at least three months from your arrival date. If it is close, renew it before you book anything.",
          "For the Hayya A1, A2 or A3, create an account at [hayya.qa](https://www.hayya.qa) or in the Hayya to Qatar app, fill in the application with your passport details, upload the documents it asks for and pay any fee shown (QAR 100 for A2 and A3).",
          "Buy the mandatory health insurance from a provider registered with the Ministry of Public Health, chosen through the ministry's links, as its [rules for visitors](https://www.qna.org.qa/en/News-Area/News/2023-01/28/0027-moph-announces-applying-health-insurance-system-on-qatar's-visitors-starting-february) require. Keep the policy document.",
          "Track the application on Hayya. When it is approved, download the visa and keep it in the Hayya app as well as on paper.",
          "Before the flight, put your passport, return ticket, hotel or hosting confirmation, insurance and Hayya approval in one folder. Airline staff in Pakistan check these at the counter.",
          "At Hamad International Airport, present the documents at immigration. For visa-free entry, this is where the permission is issued.",
          "Leave Qatar on or before the last day of your permitted stay, or apply for an extension in time if you need longer."
        ]
      },
      {
        "heading": "If you live in the UAE: the Hayya A2 GCC Residents Visa",
        "content": "Many Travelaxis readers are Pakistani passport holders working in Dubai, Sharjah or Abu Dhabi. For them, the better route is usually not the Pakistan-passport route at all but the Hayya GCC Residents Visa (A2). Qatar Tourism says [any resident with a valid residency permit in a GCC country can apply, whatever their nationality](https://www.qatartourism.com/en/news-and-media/press-releases/qatar-updates--hayya--features-for-gcc-residents-visa-to-support), provided they meet the visa requirements.\n\nSince 30 November 2025 the A2 is [valid for two months instead of one, and allows multiple entries](https://www.qatartourism.com/en/news-and-media/press-releases/qatar-updates--hayya--features-for-gcc-residents-visa-to-support), so you can fly or drive in and out during that period. The foreign ministry's fee table lists QAR 100 for a [GCC residents' visit visa](https://mofa.gov.qa/en/consular-services/visas). The QAR 50 health insurance rule applies to visitors on this route too.\n\nPractical tips for UAE residents:",
        "subsections": [
          {
            "title": "Before you apply from the UAE",
            "items": [
              "Check that your UAE residence visa stays valid for the whole trip, and ideally well beyond it, so that you can return to the UAE without problems.",
              "Use the same passport that is linked to your UAE residence visa and Emirates ID.",
              "If you were approved before 30 November 2025 under the old rules, Qatar Tourism says that visa keeps its 30-day, single-entry terms; a new application is needed for the 60-day multiple-entry version.",
              "If you drive to Qatar through Saudi Arabia, Hayya also handles vehicle pre-registration for the Abu Samra border, and you must also meet Saudi Arabia's own entry rules for the drive."
            ]
          }
        ]
      },
      {
        "heading": "If your relatives live in Qatar: the family visit visa",
        "content": "A Pakistani living and working in Qatar can request a family visit visa for close relatives through the Ministry of Interior's services. This is a separate route from the Hayya tourist visas, and the resident in Qatar applies, not the visitor in Pakistan.\n\nThe Ministry of Interior's rules, as reported by the Qatar News Agency, require the sponsoring resident to [work in a profession outside the labour sectors, earn a salary of at least QAR 5,000, and have family housing verified by the authorities](https://www.qna.org.qa/en/newsbulletins/2023-12/03/0044-MoI-Announces-Revised-Regulations-for-Family-Visit%2C-Residence-Visas). If your relative does not meet these conditions, the family visit visa is not available, and the Hayya A1 with hosting by family and friends is the usual alternative.\n\nThe Ministry of Interior handles these applications through its [online portal](https://portal.moi.gov.qa/). Ask your relative to check the current fee, eligible relatives and extension periods there before you fix dates. In Pakistan, keep an English copy of the proof of relationship ready, such as the NADRA family registration certificate or a marriage or birth certificate."
      },
      {
        "heading": "Can you extend a Qatar visit visa, and what if you overstay?",
        "content": "Qatar Tourism's checker shows that visa-free entry for Pakistanis is [extendable by up to one month](https://visitqatar.com/intl-en/plan-your-trip/visas). The Ministry of Public Health charges the [QAR 50 insurance again for each extension](https://www.qna.org.qa/en/News-Area/News/2023-01/28/0027-moph-announces-applying-health-insurance-system-on-qatar's-visitors-starting-february), so buy the new cover when you extend. Apply before the first 30 days end; do not wait for the last day.\n\nFor the Hayya A1, check the extension options in your Hayya account. If you are on an A2 approved under the old rules, Qatar Tourism says extensions are requested at the Immigration Department at Hamad International Airport.\n\nDo not overstay. Staying beyond the permitted period breaks the conditions of your entry and can lead to fines and problems with future visits to Qatar. If a flight is cancelled or you fall ill, contact the airline and the Qatari immigration authorities straight away and keep evidence of the reason."
      },
      {
        "heading": "Can you look for work in Qatar on a visit visa?",
        "content": "No. A visit or tourist visa is for tourism and family visits. Jobs for Pakistani workers in Qatar go through employers and the Qatar Visa Centres in Islamabad and Karachi, which the Qatari embassy opened to [speed up the recruitment of skilled workers from Pakistan](https://islamabad.embassy.qa/en/media/news/detail/2018/12/28/inauguration-of-qatari-visa-centre-in-islamabad) by completing visa and residence steps in the worker's home country.\n\nScam warning: never pay anyone who promises a job in Qatar if you first travel on a visit visa, and never pay anyone who says they can make sure you get a visit visa. The Pakistani visit routes are free and are applied for on official Qatari platforms. Do not hand your passport to an agent who claims to have contacts at the airport, and do not travel on a hotel booking or Hayya approval that you have not checked yourself in your own Hayya account. Report suspicious offers to the Qatari embassy in Islamabad."
      },
      {
        "heading": "Why are Pakistani travellers stopped or refused, and how do you avoid it?",
        "content": "Most problems happen at the airline counter in Pakistan or at immigration in Doha, not on the Hayya form. These are the common reasons, with the fix for each.",
        "subsections": [
          {
            "title": "Common problems and fixes",
            "items": [
              "Hotel not booked through Discover Qatar: the visa-free route needs that specific booking. Fix it by booking through Discover Qatar, or apply for the Hayya A1 if you will stay with a host.",
              "Hotel nights do not cover the whole trip: extend the booking or move the return flight so that every night is covered.",
              "Passport valid for less than three months: renew it before you travel.",
              "No return ticket, or a one-way ticket with a vague plan: buy a confirmed return or onward ticket inside the permitted stay.",
              "No health insurance: buy the mandatory QAR 50 policy before you fly, not at the last minute.",
              "Job-seeking signs, such as CVs and offer letters in your luggage or answers about finding work: a visit is for tourism or family, so travel only for that purpose.",
              "Host details incomplete on Hayya: ask your host to complete the hosting request and check that the names and passport numbers match your passport exactly."
            ]
          }
        ]
      },
      {
        "heading": "Where is the Qatar embassy in Pakistan?",
        "content": "The Embassy of the State of Qatar is at [20 University Road, Diplomatic Enclave, G-5/4, Islamabad](https://mofa.gov.qa/en/qatar-and-the-world?country=PK). Its listed telephone numbers are +92 51 2270789, +92 51 2270768 and +92 51 2270833, and the email address is islamabad@mofa.gov.qa. The embassy says its consular section [accepts tourist visa applications from Pakistani nationals when they meet the visa requirements](https://islamabad.embassy.qa/en/services/embassy-services). Contact it if your case does not fit the Hayya system, for example an official passport or a trip for a conference."
      },
      {
        "heading": "Planning a wider Gulf trip from Pakistan?",
        "content": "If Qatar is one stop on a longer trip, compare the rules for each country before you book, because each Gulf state has its own visa system. Our [Dubai visit visa from Pakistan guide](/blog/dubai-visit-visa-from-pakistan/) covers the UAE fees and documents, and our [Middle East visit visa page](/visit-visa/middle-east/) lists the other countries in the region. For trips that need a cover letter, such as a family visit with a host, our [visit visa cover letter sample](/blog/cover-letter-for-visit-visa-sample-pakistan/) shows how to explain the purpose and dates clearly.",
        "subsections": [
          {
            "title": "Need help with the paperwork?",
            "content": "Travelaxis is a visit visa documentation service with offices in Dubai (Al Qusais) and Lahore (DHA Phase 8). We can help you check your documents, the hotel and ticket dates and your host's papers, and the Qatari authorities alone decide entry. [Message us on WhatsApp](https://wa.me/971589867555) with your travel dates. Last updated December 2026: rules and fees change, so confirm them on the [Qatar Tourism visa page](https://visitqatar.com/intl-en/plan-your-trip/visas) before you pay."
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is Qatar visa free for Pakistani citizens?",
        "answer": "Yes, Pakistani passport holders can use Qatar's visa-free entry, formerly called visa on arrival, for 30 days with no visa fee. The conditions are a passport valid for three months, a return ticket and a hotel booked through Discover Qatar. You also need the mandatory QAR 50 visitor health insurance, so the trip is not free of charges."
      },
      {
        "question": "How much is the Qatar visit visa fee for Pakistanis?",
        "answer": "Qatar's official visa checker shows QAR 0 for Pakistanis on visa-free entry and on the Hayya Tourist Visa (A1), as of December 2026. The Hayya A3 for holders of US, UK, Canadian or Schengen residency costs QAR 100, and the A2 for GCC residents is listed at QAR 100. Insurance costs QAR 50 per 30-day visa."
      },
      {
        "question": "Can I stay with relatives in Qatar on a visit visa from Pakistan?",
        "answer": "Yes. Apply for the Hayya Tourist Visa (A1) and choose hosting by family and friends instead of a hotel, which the official checker accepts for this visa. The visa-free route does not suit this, because it requires a Discover Qatar hotel booking. A relative who meets the salary and housing rules can also request a family visit visa through the Ministry of Interior."
      },
      {
        "question": "How long can a Pakistani stay in Qatar on a visit visa?",
        "answer": "Visa-free entry and the Hayya A1 each allow 30 days. Visa-free entry can be extended by up to one month, with another QAR 50 of insurance for the extension. Pakistanis living in the UAE or another GCC country can use the A2, which has allowed two months with multiple entries since 30 November 2025."
      },
      {
        "question": "Can a Pakistani living in Dubai visit Qatar?",
        "answer": "Yes. With a valid UAE residence visa, apply for the Hayya GCC Residents Visa (A2) at hayya.qa. It allows two months with multiple entries, and the foreign ministry's fee table lists QAR 100 for it. Keep your UAE residence valid for the whole trip and buy the mandatory visitor insurance before you travel."
      },
      {
        "question": "Do I need a hotel booking for Qatar visa on arrival?",
        "answer": "Yes. For visa-free entry, Pakistani nationals must hold a hotel booking made through Discover Qatar before they travel, covering their stay. A booking made directly with a hotel or another website does not meet the rule. If you will stay with relatives, apply for the Hayya A1 with the hosting option instead."
      },
      {
        "question": "Is a Qatar visit visa valid for work?",
        "answer": "No. A visit or tourist visa only allows tourism and family visits. Pakistani workers are recruited through employers and the Qatar Visa Centres in Islamabad and Karachi. Never pay an agent who promises a job if you first travel on a visit visa; the visit routes for Pakistanis are free on official Qatari platforms."
      }
    ]
  },
  "lithuania": {
    "metaTitle": "Lithuania Visa from Pakistan 2026: Fee, Documents, Steps",
    "metaDescription": "Lithuania visa from Pakistan: apply through Hungary's embassy via Gerry's, PKR 27,982 fee, documents, processing time, and how UAE residents apply.",
    "updated": "December 2026",
    "updatedIso": "2026-12-20",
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
