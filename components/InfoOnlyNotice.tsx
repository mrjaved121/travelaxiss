import Link from "next/link";
import { Info } from "lucide-react";

/**
 * Shown on pages about routes Travelaxis no longer offers (study, job seeker, Golden,
 * freelance and family visas). Keeps those pages consistent with the FAQ and llms.txt:
 * visit visas only, everything else is free general information.
 */
export default function InfoOnlyNotice({ topic }: { topic: string }) {
  return (
    <div
      role="note"
      className="mb-8 flex items-start gap-3 rounded-2xl border bg-white p-5"
      style={{ borderColor: "var(--teal)" }}
    >
      <Info className="mt-0.5 h-5 w-5 flex-shrink-0" style={{ color: "var(--teal-800)" }} aria-hidden />
      <p className="text-sm leading-relaxed text-[#4B5B70]">
        <strong style={{ color: "#10254A" }}>Free information only.</strong> Travelaxis offers visit visa
        documentation and does not offer {topic}. Apply directly through the official authority, and never
        pay anyone for a promised visa. Planning a visit instead? See our{" "}
        <Link href="/visit-visa" className="font-semibold underline underline-offset-2" style={{ color: "var(--teal-800)" }}>
          visit visa support
        </Link>
        .
      </p>
    </div>
  );
}
