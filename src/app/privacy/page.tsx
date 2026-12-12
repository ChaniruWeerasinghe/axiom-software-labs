import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Comprehensive Privacy Policy detailing how Axiom Software Labs collects, processes, protects, and retains personal and project inquiry data.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1E202B]">
      <AnnouncementBar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-24 pt-20 sm:px-8 sm:pt-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#347455] transition-colors hover:text-[#285C43]"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Back to Home</span>
        </Link>

        <h1 className="mt-6 text-[2.25rem] font-normal leading-[1.1] tracking-[-0.03em] text-[#1E202B] sm:text-[3rem]">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.16em] text-[#5A5E73]">
          Axiom Software Labs · Colombo, Sri Lanka · Effective December 2026
        </p>

        <div className="mt-10 space-y-10 border-t border-[#ECEEF4] pt-8 text-[15px] leading-[1.75] text-[#4A4E63]">
          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              1. Introduction &amp; Scope
            </h2>
            <p className="mt-2.5">
              Axiom Software Labs (&ldquo;Axiom&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is a five-co-founder software engineering and digital product collective based in Colombo, Sri Lanka. We are committed to protecting the privacy, confidentiality, and security of the personal information entrusted to us by prospective clients, active partners, and visitors to our website at axiomsoftwarelabs.cstacks.app (the &ldquo;Site&rdquo;).
            </p>
            <p className="mt-3">
              This Privacy Policy explains what information we collect, how we use and safeguard it, the limited circumstances under which it may be processed by infrastructure providers, and the rights you hold regarding your personal data. By accessing or using our Site, submitting a project inquiry, or engaging our collective for software development services, you acknowledge the practices described in this document.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              2. Information We Collect
            </h2>
            <p className="mt-2.5">
              We adhere to a strict data-minimization principle: we only collect information that is directly necessary to evaluate your project, communicate with you, and deliver high-performance web or software builds.
            </p>
            <h3 className="mt-4 text-[16px] font-medium text-[#1E202B]">
              2.1 Information You Provide Directly
            </h3>
            <p className="mt-1.5">
              When you submit our Hero email capture form, complete the full Project Inquiry form, or contact us via email, we may collect:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Full name and business or organization name.</li>
              <li>Email address and telephone or WhatsApp contact number (including Sri Lankan or international formats).</li>
              <li>Selected service tier, project scope, target launch timeline, and any existing website URL or Google Maps listing link you choose to share.</li>
              <li>Any written notes, brand assets, menus, or technical requirements voluntarily included in your correspondence.</li>
            </ul>
            <h3 className="mt-4 text-[16px] font-medium text-[#1E202B]">
              2.2 Technical &amp; Edge Delivery Metadata
            </h3>
            <p className="mt-1.5">
              When you browse the Site, our static-edge hosting infrastructure automatically processes standard technical request headers—such as browser type, viewport dimensions, referring URL, approximate geographic region, and HTTP status codes—to route traffic, mitigate denial-of-service attacks, and maintain sub-second page delivery. We do not build invasive behavioral advertising profiles or track you across unrelated third-party websites.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              3. Cookies &amp; Local Storage
            </h2>
            <p className="mt-2.5">
              Our Site uses essential cookies and browser storage strictly necessary for core functionality and user experience:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                <strong className="font-medium text-[#1E202B]">Preference Storage:</strong> Remembers whether you accepted or rejected non-essential cookies via our Cookie Banner so you are not prompted repeatedly.
              </li>
              <li>
                <strong className="font-medium text-[#1E202B]">Performance &amp; Diagnostics:</strong> Aggregate, anonymized telemetry used solely to verify Core Web Vitals (such as Largest Contentful Paint and Cumulative Layout Shift) across mobile and desktop connections.
              </li>
            </ul>
            <p className="mt-3">
              You may clear cookies or adjust browser privacy controls at any time. Disabling essential storage may cause preference banners to reappear on subsequent visits.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              4. How We Use Your Information
            </h2>
            <p className="mt-2.5">
              We process collected information exclusively for legitimate business and engineering purposes, including:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Conducting 24-hour Google Maps, mobile usability, and domain speed audits requested by prospective clients.</li>
              <li>Preparing interactive concept previews, technical proposals, milestone schedules, and transparent starter pricing estimates.</li>
              <li>Communicating directly with you through our five co-founders—without automated spam sequences or third-party sales brokers.</li>
              <li>Managing active software builds, domain/SSL migrations, edge deployments, and post-launch support windows.</li>
              <li>Complying with applicable legal obligations, preventing fraudulent submissions, and enforcing our Terms of Service.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              5. Data Sharing, Subprocessors &amp; Zero Selling Policy
            </h2>
            <p className="mt-2.5">
              Axiom Software Labs does not sell, rent, lease, or trade your personal information to data brokers, advertisers, or marketing networks under any circumstances.
            </p>
            <p className="mt-3">
              We share limited data only with vetted technical subprocessors required to operate our infrastructure—such as global edge CDN providers, transactional email delivery services, and version-controlled code hosting—each bound by strict confidentiality and data-protection obligations. We may also disclose information if required to do so by a valid court order or applicable law in Sri Lanka or relevant jurisdictions.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              6. Data Retention &amp; Security Measures
            </h2>
            <p className="mt-2.5">
              We retain project inquiry records only for as long as necessary to evaluate a potential engagement, fulfill an active contract, or satisfy statutory accounting and legal requirements. If an inquiry does not progress to an active project, we periodically purge or anonymize contact records.
            </p>
            <p className="mt-3">
              All communications with our Site are encrypted in transit using TLS/HTTPS. Access to client repositories, environment credentials, and inquiry records is restricted strictly to our five co-founders using multi-factor authentication and least-privilege access controls. While no internet transmission is 100% immune to risk, we continuously review our engineering practices to uphold modern security standards.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              7. Your Privacy Rights
            </h2>
            <p className="mt-2.5">
              Regardless of your location, we extend clear, practical control over your personal data. Subject to applicable law, you have the right to:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Request confirmation of whether we hold personal data about you and obtain a copy of that data.</li>
              <li>Request correction of inaccurate or incomplete contact or business details.</li>
              <li>Request deletion (&ldquo;right to be forgotten&rdquo;) of your inquiry records when no active contractual obligation requires retention.</li>
              <li>Withdraw consent for optional communications at any time.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              8. Third-Party Links &amp; Children&apos;s Privacy
            </h2>
            <p className="mt-2.5">
              Our Site may reference external platforms or client concepts. Once you leave our Site, this Privacy Policy no longer governs, and we encourage you to review the privacy policies of any external service you visit. Our services are intended for businesses and adult decision-makers; we do not knowingly collect personal information from individuals under the age of 16.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              10. International Data Transfers &amp; Edge Caching
            </h2>
            <p className="mt-2.5">
              Because Axiom Software Labs serves clients both within Sri Lanka and internationally, and deploys websites onto global static-edge Content Delivery Networks (CDNs), technical request metadata may be routed through edge nodes located outside your immediate jurisdiction. Wherever data is processed across borders, we rely on reputable infrastructure partners that maintain strong contractual, organizational, and encryption safeguards.
            </p>
            <p className="mt-3">
              Static pages served from edge nodes contain no personal user data. Personal inquiry submissions are routed directly over encrypted HTTPS channels to our co-founders&apos; secure workspace and are never cached on public edge nodes.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              11. Automated Decision-Making &amp; Profiling
            </h2>
            <p className="mt-2.5">
              We do not use automated decision-making, algorithmic credit scoring, or behavioral profiling to evaluate prospective clients or website visitors. Every project inquiry, Google Maps audit, and concept preview request is personally reviewed by our five co-founders.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              12. Updates &amp; Contact Information
            </h2>
            <p className="mt-2.5">
              We may update this Privacy Policy periodically to reflect improvements in our architecture, new service offerings, or changes in applicable regulations. The effective date at the top of this page indicates the latest revision. For any privacy-related questions, data export requests, or deletion requests, please contact our co-founders directly at{" "}
              <span className="font-mono text-[#347455]">
                support@cstacks.app
              </span>
              .
            </p>
          </section>
          <div className="border-t border-[#ECEEF4] pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#5A5E73]">
            Last updated: December 12, 2026
          </div>
        </div>
      </main>
    </div>
  );
}
