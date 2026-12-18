"use client";

import { Suspense, useEffect, useId, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

/** Dubai office address, and the Google Maps embed of Al Twar Centre, the landmark next to it. */
const DUBAI_OFFICE_ADDRESS =
  "Sharjah Islamic Building, Office No. 209, Al Qusais 2, Near Al Tawar Center, Dubai, United Arab Emirates";
const DUBAI_MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d451.02520920484125!2d55.38591731746062!3d25.263800384826602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5dcc71346669%3A0x3376a6c40cb3577a!2sAl%20Twar%20Centre!5e0!3m2!1sen!2sae!4v1797584875034!5m2!1sen!2sae";

const WHATSAPP_NUMBER = "971589867555";

const SERVICE_OPTIONS: { label: string; isVisa: boolean }[] = [
  { label: "Visit Visa", isVisa: true },
  { label: "Study Visa", isVisa: true },
  { label: "Something else", isVisa: false },
];

const APPLYING_FROM_OPTIONS = ["Pakistan", "UAE", "Other"];
const PURPOSE_OPTIONS = ["Tourism", "Study", "Family visit", "Business visit", "Other"];

const fieldClassName =
  "w-full rounded-xl border border-[#E3EAF3] bg-white px-4 py-3 text-[#10254A] placeholder:text-[#4B5B70] focus:outline-none focus:ring-2 transition-shadow";

/**
 * Isolates the one piece of this page that needs the URL's query string
 * (?service=...), since useSearchParams() forces a Suspense boundary around
 * whatever calls it during static export. Keeping that boundary this small
 * means the rest of the page — H1, form, hours, map — renders in the static
 * HTML instead of behind a client-only fallback.
 */
function ServicePrefill({ onPrefill }: { onPrefill: (service: string) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const prefillService = searchParams?.get("service");
    const match = SERVICE_OPTIONS.find((s) => s.label === prefillService);
    if (match) onPrefill(match.label);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);
  return null;
}

export default function ContactPage() {
  const idPrefix = useId();
  const phoneNumber = "+971589867555";
  const whatsappLink = `https://wa.me/${phoneNumber.replace(/\+/g, "")}`;

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [applyingFrom, setApplyingFrom] = useState(APPLYING_FROM_OPTIONS[0]);
  const [service, setService] = useState(SERVICE_OPTIONS[0].label);
  const [destination, setDestination] = useState("");
  const [purpose, setPurpose] = useState(PURPOSE_OPTIONS[0]);
  const [month, setMonth] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedService = SERVICE_OPTIONS.find((s) => s.label === service) ?? SERVICE_OPTIONS[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [
      `Hi, I have an enquiry for Travelaxis.`,
      `Service needed: ${service}`,
      `Applying from: ${applyingFrom}`,
      selectedService.isVisa && destination && `Destination: ${destination}`,
      selectedService.isVisa && `Purpose: ${purpose}`,
      month && `${selectedService.isVisa ? "Travel month" : "Preferred start month"}: ${month}`,
      `Name: ${name}`,
      `WhatsApp: ${whatsapp}`,
      message && `Message: ${message}`,
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div>
      <Suspense fallback={null}>
        <ServicePrefill onPrefill={setService} />
      </Suspense>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="min-w-0"
          >
            <p className="uppercase tracking-widest text-sm font-semibold mb-3" style={{ color: "var(--teal-800)" }}>
              Get In Touch
            </p>
            <h1 className="page-title mb-6">
              Connect <span style={{ color: "var(--teal-800)" }}>With Us</span>
            </h1>
            <p className="lead mb-6">
              Tell us where you&apos;re going and we&apos;ll route your enquiry to the right
              person — visit or study visa documentation.
            </p>
            <p className="text-sm text-[#4B5B70] max-w-lg leading-relaxed border-l-4 pl-4" style={{ borderColor: "var(--teal)" }}>
              Service scope: documentation assistance and consultancy support only. We do not
              guarantee visa approval or business outcomes.
            </p>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="relative h-72 md:h-96"
          >
            <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-full" style={{ backgroundColor: 'rgba(40, 100, 232,0.12)' }} aria-hidden />
            <img
              src="/images/hero-image-travelaxis.webp"
              alt="Contact Travelaxis visit and study visa documentation consultancy"
              width={640}
              height={427}
              className="absolute inset-0 w-full h-full object-contain"
            />
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="section-title mb-8">
                Get in <span style={{ color: "var(--teal-800)" }}>Touch</span>
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "var(--teal)" }} aria-hidden>
                    <Phone className="w-6 h-6" style={{ color: '#FFFFFF' }} />
                  </div>
                  <div>
                    <h3 className="subsection-title mb-1">Phone</h3>
                    <a href="tel:+971589867555" className="text-[#4B5B70] hover:text-teal-800 transition-colors block">
                      +971 58 986 7555
                    </a>
                    <p className="text-[#4B5B70]">Available Mon-Fri, 9AM-6PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "var(--teal)" }} aria-hidden>
                    <Mail className="w-6 h-6" style={{ color: '#FFFFFF' }} />
                  </div>
                  <div>
                    <h3 className="subsection-title mb-1">Email</h3>
                    <a href="mailto:info@travelaxis.me" className="text-[#4B5B70] hover:text-teal-800 transition-colors block">
                      info@travelaxis.me
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "var(--teal)" }} aria-hidden>
                    <MapPin className="w-6 h-6" style={{ color: '#FFFFFF' }} />
                  </div>
                  <div>
                    <h3 className="subsection-title mb-1">Dubai Office</h3>
                    <p className="text-[#4B5B70]">{DUBAI_OFFICE_ADDRESS}</p>
                    <p className="text-[#4B5B70]">Visit by appointment</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "var(--teal)" }} aria-hidden>
                    <MapPin className="w-6 h-6" style={{ color: '#FFFFFF' }} />
                  </div>
                  <div>
                    <h3 className="subsection-title mb-1">Lahore Office</h3>
                    <p className="text-[#4B5B70]">DHA Phase 8, Lahore, Pakistan</p>
                    <p className="text-[#4B5B70]">Visit by appointment</p>
                    <Link href="/lahore/" className="mt-1 inline-block font-semibold text-[#2864E8] hover:underline">
                      Lahore office details
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 rounded-2xl" style={{ backgroundColor: "var(--surface-soft)" }}>
                <h3 className="subsection-title mb-2">Business Hours</h3>
                <div className="space-y-1 text-[#4B5B70]">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 2:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </motion.div>

            {/* Enquiry form */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, x: 0 }}
            >
              {submitted ? (
                <div className="rounded-3xl p-8 text-center shadow-sm h-full flex flex-col items-center justify-center" style={{ backgroundColor: "var(--surface-soft)" }}>
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: "var(--teal)" }} aria-hidden>
                    <CheckCircle2 className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="subsection-title mb-3">Thank you</h3>
                  <p className="text-[#4B5B70] mb-6 max-w-sm">
                    Your enquiry has been received. A Travelaxis team member will review your
                    requested service and contact details.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-semibold"
                    style={{ color: "var(--teal-800)" }}
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-3xl p-6 md:p-8 shadow-sm space-y-5"
                  style={{ border: "1px solid var(--card-line)" }}
                >
                  <h2 className="section-title mb-2">Send an Enquiry</h2>

                  <div>
                    <label htmlFor={`${idPrefix}-service`} className="block text-sm font-semibold mb-2" style={{ color: "#10254A" }}>
                      What do you need help with?
                    </label>
                    <select
                      id={`${idPrefix}-service`}
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={fieldClassName}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option.label} value={option.label}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor={`${idPrefix}-name`} className="block text-sm font-semibold mb-2" style={{ color: "#10254A" }}>
                        Name
                      </label>
                      <input
                        id={`${idPrefix}-name`}
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className={fieldClassName}
                      />
                    </div>
                    <div>
                      <label htmlFor={`${idPrefix}-whatsapp`} className="block text-sm font-semibold mb-2" style={{ color: "#10254A" }}>
                        WhatsApp number
                      </label>
                      <input
                        id={`${idPrefix}-whatsapp`}
                        type="tel"
                        required
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="+92…"
                        className={fieldClassName}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`${idPrefix}-applying-from`} className="block text-sm font-semibold mb-2" style={{ color: "#10254A" }}>
                      Applying from
                    </label>
                    <select
                      id={`${idPrefix}-applying-from`}
                      value={applyingFrom}
                      onChange={(e) => setApplyingFrom(e.target.value)}
                      className={fieldClassName}
                    >
                      {APPLYING_FROM_OPTIONS.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  {selectedService.isVisa && (
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor={`${idPrefix}-destination`} className="block text-sm font-semibold mb-2" style={{ color: "#10254A" }}>
                          Destination
                        </label>
                        <input
                          id={`${idPrefix}-destination`}
                          type="text"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                          placeholder="e.g. UK, USA, Canada…"
                          className={fieldClassName}
                        />
                      </div>
                      <div>
                        <label htmlFor={`${idPrefix}-purpose`} className="block text-sm font-semibold mb-2" style={{ color: "#10254A" }}>
                          Purpose
                        </label>
                        <select
                          id={`${idPrefix}-purpose`}
                          value={purpose}
                          onChange={(e) => setPurpose(e.target.value)}
                          className={fieldClassName}
                        >
                          {PURPOSE_OPTIONS.map((option) => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor={`${idPrefix}-month`} className="block text-sm font-semibold mb-2" style={{ color: "#10254A" }}>
                      {selectedService.isVisa ? "Travel month" : "Desired start month"}
                    </label>
                    <input
                      id={`${idPrefix}-month`}
                      type="text"
                      value={month}
                      onChange={(e) => setMonth(e.target.value)}
                      placeholder="e.g. December 2026"
                      className={fieldClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor={`${idPrefix}-message`} className="block text-sm font-semibold mb-2" style={{ color: "#10254A" }}>
                      Message (optional)
                    </label>
                    <textarea
                      id={`${idPrefix}-message`}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Anything that helps us prepare"
                      rows={3}
                      className={fieldClassName}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn w-full flex items-center justify-center gap-2 px-8 py-4 rounded-2xl transition-all hover:opacity-90"
                    style={{ backgroundColor: "var(--teal)", color: "#FFFFFF" }}
                  >
                    <Send className="w-5 h-5" aria-hidden />
                    <span>Send Enquiry</span>
                  </button>
                  <p className="text-xs text-[#4B5B70] text-center">
                    This opens WhatsApp with your details pre-filled so our team can follow up directly.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* WhatsApp direct option */}
      <section className="py-16" style={{ backgroundColor: "var(--surface-soft)" }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: '#25D366' }} aria-hidden>
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="subsection-title mb-3">Prefer to chat directly?</h2>
          <p className="text-[#4B5B70] mb-6">
            Message us on WhatsApp any time — no form required.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl transition-all hover:opacity-90"
            style={{ backgroundColor: '#25D366', color: '#FFFFFF' }}
            aria-label="Start a WhatsApp chat with Travelaxis (opens in a new tab)"
          >
            <MessageCircle className="w-5 h-5" aria-hidden />
            <span>Start WhatsApp Chat</span>
          </a>
        </div>
      </section>

      {/* Map — Al Qusais, Dubai */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center md:text-left"
          >
            <h2 className="section-title mb-2">
              Find us in <span style={{ color: "var(--teal-800)" }}>Al Qusais</span>
            </h2>
            <p className="text-[#4B5B70]">
              Dubai, United Arab Emirates — visit by appointment
            </p>
          </motion.div>
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl overflow-hidden shadow-lg border border-[#E3EAF3] bg-surface-soft"
          >
            <div className="relative w-full aspect-[16/10] min-h-[280px] md:min-h-[420px]">
              <iframe
                title="Google Map of Al Twar Centre, near the Travelaxis Dubai office"
                src={DUBAI_MAP_EMBED_SRC}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </motion.div>
          <p className="mt-4 text-center text-sm text-[#4B5B70]">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Al+Twar+Centre+Dubai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline-offset-2 hover:underline"
              style={{ color: "var(--teal-800)" }}
            >
              Open Al Twar Centre, near our office, in Google Maps (opens in a new tab)
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
