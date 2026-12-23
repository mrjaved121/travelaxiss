"use client";

import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Laptop,
  Building2,
  Globe2,
  CheckCircle,
  BookOpen,
} from "lucide-react";
import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Breadcrumbs from "@/components/Breadcrumbs";
import InfoOnlyNotice from "@/components/InfoOnlyNotice";
import {
  dubaiCostComponents,
  freelanceVisaFaqs,
  FREELANCE_SOURCE_GOFREELANCE,
  FREELANCE_SOURCE_TWOFOUR54,
  FREELANCE_SOURCE_MOHRE,
} from "@/components/data/freelanceVisaUae";

const WHATSAPP_HREF =
  "https://wa.me/971589867555?text=" + encodeURIComponent("Hi, I want a UAE visit visa");
const linkClass = "font-semibold underline-offset-2 hover:underline";

const quickFacts = [
  { label: "Visa type", value: "Freelance permit + self-sponsored residence visa" },
  { label: "Where", value: "Dubai (GoFreelance/TECOM, IFZA, DMCC) or Abu Dhabi (twofour54, ADDED)" },
  { label: "Application", value: "Through the issuing free zone or MOHRE" },
  { label: "Residence visa", value: "1 or 2 years, no employer needed" },
];

const whatsIncluded = [
  "Freelance permit / licence application (Dubai or Abu Dhabi)",
  "Establishment Card registration",
  "Entry permit / status change (inside or outside the UAE)",
  "Medical fitness test",
  "Emirates ID registration & biometrics",
  "Residence visa application",
  "Bank account opening (separate, with your bank)",
];

const steps = [
  { title: "Choose your route", description: "Compare the emirate, free zone and activity list that match your field." },
  { title: "Permit & documents", description: "Apply to the free zone or authority for the freelance permit and Establishment Card." },
  { title: "Entry permit, medical & Emirates ID", description: "Complete each step on the appointment dates the authority gives you." },
  { title: "Residence visa issued", description: "Once the residence visa is issued, you can work within your permitted activity." },
];

const guides = [
  {
    title: "Freelance Visa UAE – Complete Guide for Beginners",
    description: "Eligibility, benefits, license types, and the step-by-step process.",
    href: "/blog/freelance-visa-uae-guide",
  },
];

export default function FreelanceVisaPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-16 md:py-24" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }}>
            <Breadcrumbs trail={[{ name: "Services", href: "/services" }, { name: "Freelance Visa" }]} />
            <p className="eyebrow mb-3">Free Freelance Visa Guide</p>
            <h1 className="page-title mb-6">
              Freelance Visa in Dubai <span style={{ color: "var(--teal-800)" }}>&amp; the UAE</span>
            </h1>
            <p className="lead text-[#4B5B70] mb-6 leading-relaxed">
              A freelance permit lets you work for yourself in the UAE and sponsor your own
              residence visa — no company or employer needed. It&apos;s available in Dubai
              through GoFreelance (TECOM) and other free zones, and in Abu Dhabi through
              twofour54 and ADDED. This free guide explains the permit, Establishment Card, medical, Emirates ID and residence visa steps.
            </p>
            <p className="text-sm text-[#4B5B70] mb-6">
              Last updated October 2026 · Checked against gofreelance.ae and twofour54.com
            </p>
            <p className="text-sm text-[#4B5B70] leading-relaxed border-l-4 pl-4 mb-8" style={{ borderColor: "var(--teal)" }}>
              Travelaxis is not GoFreelance, twofour54, ADDED, or MOHRE. Permits
              and visas are issued through the relevant free zone or government authority.
            </p>
            <InfoOnlyNotice topic="freelance visa services" />
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#cost"
                className="btn inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full transition-all hover:bg-primary-hover shadow-md hover:shadow-lg bg-primary"
                style={{ color: "#FFFFFF" }}
              >
                <span>What Determines the Cost</span>
                <ArrowRight className="w-5 h-5" aria-hidden />
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="btn inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 transition-all hover:opacity-90 bg-white"
                style={{ borderColor: "#E3EAF3", color: "#10254A" }}
                aria-label="Chat with Travelaxis on WhatsApp about a UAE visit visa (opens in a new tab)"
              >
                <MessageCircle className="w-5 h-5" style={{ color: "var(--teal-800)" }} aria-hidden />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key facts */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="rounded-2xl p-4 text-center" style={{ backgroundColor: "var(--surface-soft)" }}>
                <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--teal-800)" }}>
                  {fact.label}
                </p>
                <p className="text-sm font-medium" style={{ color: "#10254A" }}>{fact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is it */}
      <section className="py-16" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-4">What Is a UAE Freelance Visa?</h2>
          <p className="text-[#4B5B70] leading-relaxed">
            A UAE freelance visa is a residence visa obtained through a freelance permit — a
            licence that lets you work independently in an approved activity without a company
            or employer sponsor. Once you hold the permit, you can legally invoice clients, open
            a bank account, and sponsor your own stay in the UAE. It suits consultants,
            developers, designers, marketers, educators and other independent professionals.
          </p>
        </div>
      </section>

      {/* Where to get one */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-6">Where Can You Get a Freelance Visa in the UAE?</h2>
          <p className="text-[#4B5B70] leading-relaxed mb-6">
            Freelance permits are issued by individual free zones and government departments —
            there&apos;s no single UAE-wide freelance visa.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="rounded-3xl p-6" style={{ backgroundColor: "var(--surface-soft)", border: "1px solid var(--card-line)" }}>
              <Laptop className="w-6 h-6 mb-3" style={{ color: "var(--teal-800)" }} aria-hidden />
              <h3 className="subsection-title mb-2">Dubai</h3>
              <p className="text-sm text-[#4B5B70] leading-relaxed">
                GoFreelance (TECOM — Dubai Media City, Internet City, Design District and
                Knowledge Park) is the main route. Other Dubai free zones, including IFZA and
                DMCC, also offer their own freelance packages.
              </p>
            </div>
            <div className="rounded-3xl p-6" style={{ backgroundColor: "var(--surface-soft)", border: "1px solid var(--card-line)" }}>
              <Building2 className="w-6 h-6 mb-3" style={{ color: "var(--teal-800)" }} aria-hidden />
              <h3 className="subsection-title mb-2">Abu Dhabi</h3>
              <p className="text-sm text-[#4B5B70] leading-relaxed">
                twofour54 issues a Sole Proprietor freelance permit for media, creative and tech
                fields, and ADDED offers a mainland freelance licence for other activities.
              </p>
            </div>
            <div className="rounded-3xl p-6" style={{ backgroundColor: "var(--surface-soft)", border: "1px solid var(--card-line)" }}>
              <Globe2 className="w-6 h-6 mb-3" style={{ color: "var(--teal-800)" }} aria-hidden />
              <h3 className="subsection-title mb-2">UAE-wide</h3>
              <p className="text-sm text-[#4B5B70] leading-relaxed">
                MOHRE also runs a federal freelance/self-employment permit route alongside the
                free-zone options above.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cost */}
      <section id="cost" className="py-16 scroll-mt-24" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-3">What Does a Freelance Visa Cost?</h2>
          <p className="text-[#4B5B70] leading-relaxed mb-6">
            There isn&apos;t one flat price. The total is made up of several separate items, and
            each free zone or authority sets and updates its own fees, so check the current figure for your activity on the official page before you apply.
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 mb-6">
            {dubaiCostComponents.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[#4B5B70] text-sm bg-white rounded-xl p-4" style={{ border: "1px solid var(--card-line)" }}>
                <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--teal-800)" }} aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-[#4B5B70] mb-2">
            Dubai figures are published by{" "}
            <a href={FREELANCE_SOURCE_GOFREELANCE} target="_blank" rel="noopener noreferrer" className={linkClass} style={{ color: "var(--teal-800)" }}>
              GoFreelance (TECOM)
            </a>
            {" "}directly and marked subject to change; Abu Dhabi (twofour54, ADDED) and other
            Dubai free zones (IFZA, DMCC) don&apos;t currently publish a public fee schedule.
          </p>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full transition-all hover:opacity-90 font-semibold"
            style={{ backgroundColor: "var(--teal)", color: "#FFFFFF" }}
            aria-label="Ask Travelaxis about a UAE visit visa on WhatsApp (opens in a new tab)"
          >
            <span>Ask About a UAE Visit Visa</span>
            <ArrowRight className="w-5 h-5" aria-hidden />
          </a>
        </div>
      </section>

      {/* What's included */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-6">What a Freelance Visa Application Involves</h2>
          <ul className="grid sm:grid-cols-2 gap-3 mb-8">
            {whatsIncluded.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[#4B5B70] text-sm rounded-xl p-4" style={{ backgroundColor: "var(--surface-soft)", border: "1px solid var(--card-line)" }}>
                <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--teal-800)" }} aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full transition-all hover:opacity-90 font-semibold"
            style={{ backgroundColor: "var(--teal)", color: "#FFFFFF" }}
            aria-label="Ask Travelaxis about a UAE visit visa on WhatsApp (opens in a new tab)"
          >
            <span>Need a Visit Visa? WhatsApp Us</span>
            <ArrowRight className="w-5 h-5" aria-hidden />
          </a>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-16" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-4">Who Is Eligible for a UAE Freelance Visa?</h2>
          <p className="text-[#4B5B70] leading-relaxed mb-4">
            GoFreelance groups eligible Dubai activities into four categories: <strong>Tech</strong>{" "}
            (software, web and IT), <strong>Media</strong> (content, photography, production),{" "}
            <strong>Education</strong> (training and consulting) and <strong>Design</strong>{" "}
            (fashion, interior, graphic and product design). Abu Dhabi&apos;s twofour54 route
            focuses on media, creative and tech fields.
          </p>
          <p className="text-[#4B5B70] leading-relaxed">
            Typical documents: a valid passport, a passport photo, a CV, and — for Abu Dhabi or
            creative categories — a portfolio or professional references. The visa stage also
            needs a UAE phone number and valid health insurance.
          </p>
        </div>
      </section>

      {/* How to apply */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-8">How to Get a Freelance Visa, Step by Step</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="rounded-3xl p-6" style={{ backgroundColor: "var(--surface-soft)", border: "1px solid var(--card-line)" }}>
                <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--teal-800)" }}>
                  Step {i + 1}
                </p>
                <h3 className="subsection-title mb-2">{step.title}</h3>
                <p className="text-sm text-[#4B5B70] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Abu Dhabi */}
      <section className="py-16" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-4">Does Abu Dhabi Offer a Freelance Visa?</h2>
          <p className="text-[#4B5B70] leading-relaxed mb-4">
            Yes. twofour54 issues a &ldquo;Sole Proprietor License&rdquo; for freelancers in media,
            entertainment and gaming, and also guides successful applicants through the residency
            application. ADDED separately offers a mainland freelance licence for other
            professional activities. Abu Dhabi can be a good fit for eligible creative and tech
            fields, but like Dubai, the exact current fee depends on your category.
          </p>
          <p className="text-sm text-[#4B5B70]">
            Source:{" "}
            <a href={FREELANCE_SOURCE_TWOFOUR54} target="_blank" rel="noopener noreferrer" className={linkClass} style={{ color: "var(--teal-800)" }}>
              twofour54 — freelance work permit
            </a>
            {" "}· Federal route:{" "}
            <a href={FREELANCE_SOURCE_MOHRE} target="_blank" rel="noopener noreferrer" className={linkClass} style={{ color: "var(--teal-800)" }}>
              MOHRE
            </a>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-10 text-center">Frequently Asked Questions</h2>
          <div className="bg-white rounded-3xl px-4 md:px-8 py-2 shadow-sm border border-[#E3EAF3]">
            <Accordion type="single" collapsible className="w-full">
              {freelanceVisaFaqs.map((faq, i) => (
                <AccordionItem key={faq.q} value={`item-${i}`} className="border-[#E3EAF3]">
                  <AccordionTrigger className="text-left text-base font-bold py-5 hover:no-underline" style={{ color: "#10254A" }}>
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#4B5B70] text-base leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="py-16" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-6 text-center">Freelance Visa Guides</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {guides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="flex items-start gap-4 rounded-3xl p-6 card-hover bg-white"
                style={{ border: "1px solid var(--card-line)" }}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "var(--teal)" }} aria-hidden>
                  <BookOpen className="w-6 h-6" style={{ color: "#FFFFFF" }} />
                </div>
                <div className="flex-1">
                  <h3 className="subsection-title mb-1">{guide.title}</h3>
                  <p className="text-sm text-[#4B5B70]">{guide.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link href="/uae" className="font-semibold hover:underline" style={{ color: "var(--teal-800)" }}>
              See all UAE visa services
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
