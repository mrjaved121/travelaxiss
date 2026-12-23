"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, BookOpen } from "lucide-react";
import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Breadcrumbs from "@/components/Breadcrumbs";
import InfoOnlyNotice from "@/components/InfoOnlyNotice";
import InlineLinkList from "@/components/InlineLinkList";
import VisitVisaEnquiryForm from "@/components/VisitVisaEnquiryForm";

const WHATSAPP_HREF = "https://wa.me/971589867555";

const quickFacts = [
  { label: "Visa type", value: "Student / Ausbildung Visa" },
  { label: "Application", value: "Through the German Mission" },
  { label: "Key requirement", value: "University or Ausbildung admission letter" },
  { label: "Decision made by", value: "German Mission" },
];

const documents = [
  "University admission letter or Ausbildung (vocational training) contract",
  "Passport valid for the duration of your course",
  "Financial evidence covering tuition and living costs",
  "Academic transcripts, attested where the institution requires it",
  "German language proof, where required by your institution or program",
];

const germanyGuides: { title: string; description: string; href: string }[] = [
  {
    title: "Germany Student Visa from Pakistan: Blocked Account, Documents & How to Apply",
    description: "The three ways to prove financing, the documents the German Mission lists, and where to apply.",
    href: "/blog/germany-student-visa-blocked-account-pakistan",
  },
];

const faqs = [
  {
    q: "Do I need my degree attested for a Germany student visa from Pakistan?",
    a: "German missions and universities often require verified or attested academic documents, and requirements can vary by university and visa category. Check with your university and the German Mission before you pay for attestation.",
  },
  {
    q: "Who is this route for?",
    a: "Applicants who already have a university admission letter or an accredited Ausbildung place. Travelaxis does not arrange admission or prepare student visa applications; this page is free information.",
  },
  {
    q: "Does Travelaxis prepare Germany student visa applications?",
    a: "No. Travelaxis offers visit visas only, and this page is general information. Students apply directly to the German Mission, which makes the decision.",
  },
];

export default function StudyVisaGermanyPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-16 md:py-24" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }}>
            <Breadcrumbs
              trail={[
                { name: "Study Visa", href: "/services/study-visa" },
                { name: "Germany" },
              ]}
            />
            <p className="eyebrow mb-3">Free Study Visa Guide</p>
            <h1 className="page-title mb-6">
              Germany Study Visa <span style={{ color: "var(--teal-800)" }}>from Pakistan</span>
            </h1>
            <p className="lead text-[#4B5B70] mb-8 leading-relaxed">
              Already have a university admission letter or an Ausbildung place? This free guide lists the Student/Ausbildung visa documents and how to apply from Pakistan.
            </p>
            <p className="text-sm text-[#4B5B70] mb-8 leading-relaxed">
              We also have free study guides for{" "}
              <InlineLinkList items={[{ label: "UK", href: "/study-visa/uk" }, { label: "USA", href: "/study-visa/usa" }, { label: "Canada", href: "/study-visa/canada" }, { label: "Australia", href: "/study-visa/australia" }]} />
              , or see our <Link href="/services/study-visa" className="font-semibold underline-offset-2 hover:underline" style={{ color: "var(--teal-800)" }}>full Study Visa guide</Link> for every destination.
            </p>
            <InfoOnlyNotice topic="study visa services" />
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#requirements-form"
                className="btn inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full transition-all hover:bg-primary-hover shadow-md hover:shadow-lg bg-primary"
                style={{ color: "#FFFFFF" }}
              >
                <span>Check Requirements</span>
                <ArrowRight className="w-5 h-5" aria-hidden />
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="btn inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 transition-all hover:opacity-90 bg-white"
                style={{ borderColor: "#E3EAF3", color: "#10254A" }}
                aria-label="Chat with Travelaxis on WhatsApp about Germany study visas (opens in a new tab)"
              >
                <MessageCircle className="w-5 h-5" style={{ color: "var(--teal-800)" }} aria-hidden />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="rounded-2xl p-4 text-center" style={{ backgroundColor: "var(--surface-soft)" }}>
                <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--teal-800)" }}>{fact.label}</p>
                <p className="text-sm font-medium" style={{ color: "#10254A" }}>{fact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-16" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-6">Documents You&apos;ll Need</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {documents.map((doc) => (
              <li key={doc} className="flex items-start gap-2 text-[#4B5B70] text-sm bg-white rounded-xl p-4" style={{ border: "1px solid var(--card-line)" }}>
                <span>{doc}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-[#4B5B70] mt-6">
            Requirements are set by the German Mission and reviewed periodically — check the current list there and with your university or Ausbildung program.
          </p>
        </div>
      </section>

      {/* Enquiry form */}
      <section id="requirements-form" className="py-20 bg-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <VisitVisaEnquiryForm defaultDestination="Germany" heading="Travelling to Germany for a Visit Instead?" subheading="Our service covers visit visas. Tell us your travel plan and we'll help you understand the visit visa document requirements." />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-10 text-center">Frequently Asked Questions</h2>
          <div className="bg-white rounded-3xl px-4 md:px-8 py-2 shadow-sm border border-[#E3EAF3]">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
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
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-6 text-center">Germany Visa Guides</h2>
          <div className="grid gap-4">
            {germanyGuides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="flex items-start gap-4 rounded-3xl p-6 card-hover"
                style={{ backgroundColor: "var(--surface-soft)", border: "1px solid var(--card-line)" }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "var(--teal)" }}
                  aria-hidden
                >
                  <BookOpen className="w-6 h-6" style={{ color: "#FFFFFF" }} />
                </div>
                <div className="flex-1">
                  <h3 className="subsection-title mb-1">{guide.title}</h3>
                  <p className="text-sm text-[#4B5B70]">{guide.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-6 text-center">Related Pages</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { href: "/services/germany-visa-from-pakistan", label: "Germany Visa Overview & Family Routes" },
              { href: "/visit-visa/uae", label: "Dubai Visit Visa from Pakistan" },
              { href: "/services/study-visa", label: "Full Study Visa Guide" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-2xl p-4 text-center card-hover bg-white font-semibold"
                style={{ color: "#10254A", border: "1px solid var(--card-line)" }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
