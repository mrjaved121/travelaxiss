"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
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
  { label: "Visa type", value: "F1 Student Visa" },
  { label: "Application", value: "DS-160 + Form I-20" },
  { label: "Interview", value: "In-person, at the Embassy or a Consulate" },
  { label: "Decision made by", value: "The consular officer at your interview" },
];

const documents = [
  "Form I-20 from a SEVP-certified US school",
  "SEVIS I-901 fee payment receipt",
  "DS-160 confirmation page",
  "Financial evidence covering tuition and living costs",
  "Academic transcripts and standardized test scores, where required",
];

const faqs = [
  {
    q: "What documents do I need for a US F1 student visa from Pakistan?",
    a: "A Form I-20 from a SEVP-certified US school, the SEVIS I-901 fee receipt, a DS-160 confirmation page, and financial evidence covering tuition and living costs. Your school and the US Embassy's website have the current checklist for your case.",
  },
  {
    q: "What's the SEVIS I-901 fee?",
    a: "A separate fee paid before your visa interview, required for all F1 applicants, distinct from the DS-160 application fee. The current amount and payment steps are on the official SEVP website.",
  },
  {
    q: "Does Travelaxis prepare F1 student visa applications?",
    a: "No. Travelaxis offers visit visas only, and this page is general information. Students apply directly through the US State Department, and the consular officer decides.",
  },
];

export default function StudyVisaUsaPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-16 md:py-24" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }}>
            <Breadcrumbs
              trail={[
                { name: "Study Visa", href: "/services/study-visa" },
                { name: "USA" },
              ]}
            />
            <p className="eyebrow mb-3">Free Study Visa Guide</p>
            <h1 className="page-title mb-6">
              USA F1 Student Visa <span style={{ color: "var(--teal-800)" }}>from Pakistan</span>
            </h1>
            <p className="lead text-[#4B5B70] mb-8 leading-relaxed">
              Already have a Form I-20? This free guide lists the F1 student visa documents and explains the Embassy interview.
            </p>
            <p className="text-sm text-[#4B5B70] mb-8 leading-relaxed">
              We also have free study guides for <InlineLinkList items={[{ label: "UK", href: "/study-visa/uk" }, { label: "Australia", href: "/study-visa/australia" }]} />, or see our <Link href="/services/study-visa" className="font-semibold underline-offset-2 hover:underline" style={{ color: "var(--teal-800)" }}>full Study Visa guide</Link> for every destination.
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
                aria-label="Chat with Travelaxis on WhatsApp about a USA visit visa (opens in a new tab)"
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
            Requirements are set by the{" "}
            <a href="https://travel.state.gov/" target="_blank" rel="noopener noreferrer" className="font-semibold underline-offset-2 hover:underline" style={{ color: "var(--teal-800)" }}>
              US Department of State
            </a>{" "}
            — check the current list there before you apply.
          </p>
        </div>
      </section>

      {/* Enquiry form */}
      <section id="requirements-form" className="py-20 bg-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <VisitVisaEnquiryForm defaultDestination="USA" heading="Travelling to the USA for a Visit Instead?" subheading="Our service covers visit visas. Tell us your travel plan and we'll help you understand the visit visa document requirements." />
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

      {/* Related */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-6 text-center">Related Pages</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { href: "/visit-visa/usa", label: "USA Visit Visa" },
              { href: "/services/usa-visa-from-pakistan", label: "USA Visa Overview" },
              { href: "/visit-visa/uae", label: "Dubai Visit Visa from Pakistan" },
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
