import RedirectStub, { redirectMetadata } from "@/components/RedirectStub";

export const metadata = redirectMetadata("/blog/job-seeker-visa-from-pakistan/");

export default function Page() {
  return <RedirectStub targetPath="/blog/job-seeker-visa-from-pakistan/" label="UAE Job Seeker Visa for Pakistanis" />;
}
