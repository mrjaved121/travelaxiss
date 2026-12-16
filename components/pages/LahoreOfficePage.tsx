import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import VisitVisaEnquiryForm from "@/components/VisitVisaEnquiryForm";
import TrackedLink from "@/components/home/TrackedLink";
import { PHONE_HREF, PHONE_LABEL, WHATSAPP_NUMBER } from "@/components/home/contact";

export const LAHORE_WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Travelaxis, I'd like to visit your Lahore office about a visit visa."
)}`;

export const lahoreFaqs: { question: string; answer: string }[] = [
  {
    question: "Where is the Travelaxis office in Lahore?",
    answer:
      "Our Lahore office is in DHA Phase 8, Lahore. Visits are by appointment, so message us on WhatsApp first and we will share the exact location and a time when the right person is available.",
  },
  {
    question: "Can I walk in without an appointment?",
    answer:
      "Please book first. Visits are by appointment so that someone who knows your destination is free to go through your documents with you. A short WhatsApp message is enough to arrange a time.",
  },
  {
    question: "Do you help applicants outside Lahore?",
    answer:
      "Yes. Document review, preparation and WhatsApp support work the same from Karachi, Islamabad or any other city in Pakistan. Coming to the Lahore office is optional.",
  },
  {
    question: "Can you help with a Dubai visit visa from Lahore?",
    answer:
      "Yes. Dubai and UAE visit visas are our most common request. We prepare the file in Lahore, and our Dubai office coordinates the UAE side. See our Dubai visit visa page for the documents and sponsor routes.",
  },
  {
    question: "Where will I submit my visa application?",
    answer:
      "Always through the official channel for your destination: the embassy, its visa centre (for many countries a centre in Lahore, Islamabad or Karachi), or the official online system. Our country guides name the right one for each destination.",
  },
  {
    question: "Can you guarantee my visa?",
    answer:
      "No one can. The embassy or immigration authority makes every decision. We help you send a complete, well-organised application, and we tell you honestly if something in your file looks weak before you apply.",
  },
  {
    question: "How much does your help cost?",
    answer:
      "It depends on the destination and how much help you need. Official visa fees are paid to the authority, and our fee is always shown separately. Message us with your destination for a clear quote.",
  },
];

const destinations: { name: string; href: string; note?: string }[] = [
  { name: "Dubai & UAE", href: "/visit-visa/uae/" },
  { name: "United Kingdom", href: "/visit-visa/uk/" },
  { name: "United States", href: "/visit-visa/usa/" },
  { name: "Schengen countries", href: "/visit-visa/schengen/" },
  { name: "Australia", href: "/visit-visa/australia/" },
  { name: "Canada", href: "/visit-visa/canada/", note: "translation, bookings and IRCC online help only" },
  { name: "Turkey", href: "/visit-visa/turkey/" },
  { name: "Malaysia", href: "/visit-visa/malaysia/" },
];

const steps: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Tell us your trip",
    description: "Message us with your destination, travel dates and the reason for your visit, and book a time at the office if you'd like to meet.",
    icon: MessageCircle,
  },
  {
    title: "Get your checklist",
    description: "We confirm the documents your destination asks for, based on your job, income, sponsor and travel history.",
    icon: FileText,
  },
  {
    title: "Prepare the file together",
    description: "We go through your documents with you, point out gaps and help you organise a complete, consistent application.",
    icon: CheckCircle2,
  },
  {
    title: "Apply officially",
    description: "You submit through the official embassy, visa centre or online system. The authority makes the decision.",
    icon: Plane,
  },
];

const bringList = [
  "Your current passport and any old passports with previous visas",
  "Your CNIC",
  "Your planned travel dates and the reason for the trip",
  "Recent bank statements (usually the last six months)",
  "Proof of your job or business, such as a salary letter or registration documents",
  "Invitation or sponsor documents, if someone abroad is inviting you",
];

const CONTAINER = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";
const BTN = "btn inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 transition-all hover:-translate-y-0.5 hover:shadow-md";

export default function LahoreOfficePage() {
  return (
    <div className="overflow-x-hidden text-navy">
      {/* Hero */}
      <section aria-labelledby="lahore-heading" className="bg-wash">
        <div className={`${CONTAINER} pb-12 pt-8 sm:pb-16 sm:pt-12`}>
          <Breadcrumbs trail={[{ name: "Lahore Office" }]} />
          <p className="mt-6 flex items-center gap-2 text-sm font-bold text-teal-700">
            <MapPin className="size-4" aria-hidden />
            DHA Phase 8, Lahore
          </p>
          <h1
            id="lahore-heading"
            className="mt-2 max-w-3xl text-balance text-[2.25rem] font-extrabold leading-[1.1] tracking-tight text-navy sm:text-[3rem]"
          >
            Visit visa consultant in Lahore
          </h1>
          <p className="mt-5 max-w-[62ch] text-pretty text-lg leading-relaxed text-slate">
            Travelaxis has a visit visa documentation office in DHA Phase 8, Lahore. We help you prepare a complete
            visit visa file for Dubai and the UAE, the UK, the USA, Schengen countries, Australia and more, and you
            then apply through the official embassy, visa centre or online system. Visits are by appointment: message
            us on WhatsApp to book a time.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              event="whatsapp_click"
              location="lahore_hero"
              href={LAHORE_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN} bg-teal-700 text-white hover:bg-teal-800`}
              aria-label="Book a Lahore office visit on WhatsApp (opens in a new tab)"
            >
              <MessageCircle className="size-5" aria-hidden />
              Book a visit on WhatsApp
            </TrackedLink>
            <a href="#requirements-form" className={`${BTN} border border-line bg-white text-navy`}>
              Check my requirements
              <ArrowRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* Office details */}
      <section aria-labelledby="office-heading" className="py-12 sm:py-16">
        <div className={CONTAINER}>
          <h2 id="office-heading" className="text-[1.75rem] font-extrabold tracking-tight text-navy sm:text-[2rem]">
            Lahore office details
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <li className="rounded-2xl border border-line bg-white p-5 shadow-[var(--card-shadow)]">
              <MapPin className="size-6 text-teal-700" aria-hidden />
              <h3 className="mt-3 font-bold text-navy">Address</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate">
                DHA Phase 8, Lahore, Pakistan. We share the exact location when you book.
              </p>
            </li>
            <li className="rounded-2xl border border-line bg-white p-5 shadow-[var(--card-shadow)]">
              <Clock className="size-6 text-teal-700" aria-hidden />
              <h3 className="mt-3 font-bold text-navy">Hours</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate">
                Monday to Friday: 9:00 AM – 6:00 PM
                <br />
                Saturday: 10:00 AM – 2:00 PM
                <br />
                Sunday: closed
              </p>
            </li>
            <li className="rounded-2xl border border-line bg-white p-5 shadow-[var(--card-shadow)]">
              <CalendarClock className="size-6 text-teal-700" aria-hidden />
              <h3 className="mt-3 font-bold text-navy">Appointments</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate">
                Visits are by appointment. Message us on WhatsApp with your destination and preferred day.
              </p>
            </li>
            <li className="rounded-2xl border border-line bg-white p-5 shadow-[var(--card-shadow)]">
              <Phone className="size-6 text-teal-700" aria-hidden />
              <h3 className="mt-3 font-bold text-navy">Contact</h3>
              <p className="mt-1 space-y-1 text-sm leading-relaxed text-slate">
                <TrackedLink
                  event="phone_click"
                  location="lahore_details"
                  href={PHONE_HREF}
                  className="block font-semibold text-blue hover:underline"
                >
                  {PHONE_LABEL} (call or WhatsApp)
                </TrackedLink>
                <a href="mailto:info@travelaxis.me" className="flex items-center gap-1.5 font-semibold text-blue hover:underline">
                  <Mail className="size-4" aria-hidden />
                  info@travelaxis.me
                </a>
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* Destinations */}
      <section aria-labelledby="destinations-heading" className="bg-secondary py-12 sm:py-16">
        <div className={CONTAINER}>
          <h2 id="destinations-heading" className="text-[1.75rem] font-extrabold tracking-tight text-navy sm:text-[2rem]">
            Visit visas we help with from Lahore
          </h2>
          <p className="mt-2 max-w-[65ch] text-base text-slate">
            Tourist, family and business visits. Each guide lists the documents, fees and where to apply.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((d) => (
              <li key={d.href}>
                <Link
                  href={d.href}
                  className="card-hover flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5"
                >
                  <span>
                    <span className="block font-bold text-navy">{d.name}</span>
                    {d.note ? <span className="mt-0.5 block text-xs text-slate">{d.note}</span> : null}
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-teal-700" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/visit-visa/" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-teal-700 hover:underline">
              See all destinations
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </p>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="steps-heading" className="py-12 sm:py-16">
        <div className={CONTAINER}>
          <h2 id="steps-heading" className="text-[1.75rem] font-extrabold tracking-tight text-navy sm:text-[2rem]">
            How it works
          </h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-line bg-white p-5 shadow-[var(--card-shadow)]">
                <span className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-teal-50 text-sm font-extrabold text-teal-700" aria-hidden>
                    {i + 1}
                  </span>
                  <step.icon className="size-5 text-teal-700" aria-hidden />
                </span>
                <h3 className="mt-3 font-bold text-navy">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What to bring + honesty note */}
      <section aria-labelledby="bring-heading" className="pb-12 sm:pb-16">
        <div className={`${CONTAINER} grid gap-6 lg:grid-cols-2`}>
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--card-shadow)]">
            <h2 id="bring-heading" className="text-xl font-extrabold text-navy">
              What to bring to your first visit
            </h2>
            <ul className="mt-4 space-y-2.5">
              {bringList.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-slate">
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-teal-700" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-slate">
              Don&apos;t have everything yet? Come anyway. We&apos;ll tell you exactly what is missing.
            </p>
          </div>
          <div className="rounded-2xl border border-teal-100 bg-teal-50 p-6">
            <ShieldCheck className="size-7 text-teal-700" aria-hidden />
            <h2 className="mt-3 text-xl font-extrabold text-navy">What we don&apos;t do</h2>
            <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-slate">
              <li>We are a documentation service, not a government authority or embassy.</li>
              <li>We don&apos;t issue visas and no one can guarantee approval. The authority decides.</li>
              <li>Official visa fees are paid to the authority. Our fee is always shown separately.</li>
              <li>Never pay anyone who promises a &ldquo;guaranteed&rdquo; visa. That is a scam.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section id="requirements-form" className="scroll-mt-24 bg-secondary py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <VisitVisaEnquiryForm
            heading="Get your visit visa checklist from our Lahore team"
            subheading="Tell us your destination and travel plan. We'll reply with the documents your application needs."
          />
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 id="faq-heading" className="text-[1.75rem] font-extrabold tracking-tight text-navy sm:text-[2rem]">
            Frequently asked questions
          </h2>
          <div className="mt-6 space-y-3">
            {lahoreFaqs.map((f) => (
              <details key={f.question} className="rounded-xl border border-line bg-white px-5 py-4 shadow-[var(--card-shadow)]">
                <summary className="cursor-pointer font-semibold text-navy">{f.question}</summary>
                <p className="mt-2 text-base leading-relaxed text-slate">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
