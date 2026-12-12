import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Comprehensive Terms of Service governing website builds, interactive previews, intellectual property, and client engagements with Axiom Software Labs.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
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
          Terms of Service
        </h1>
        <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.16em] text-[#5A5E73]">
          Axiom Software Labs · Colombo, Sri Lanka · Effective December 2026
        </p>

        <div className="mt-10 space-y-10 border-t border-[#ECEEF4] pt-8 text-[15px] leading-[1.75] text-[#4A4E63]">
          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2.5">
              These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the website operated by Axiom Software Labs (&ldquo;Axiom&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) at axiomsoftwarelabs.cstacks.app, as well as any concept previews, technical audits, or custom software and web development services we provide. By accessing this Site or submitting a project inquiry, you agree to be bound by these Terms. If you are entering into these Terms on behalf of a business or organization, you represent that you have authority to bind that entity.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              2. Scope of Services &amp; Interactive Previews
            </h2>
            <p className="mt-2.5">
              Axiom Software Labs provides custom web storefronts, mobile-first redesigns, SSL/domain recovery, static-edge hosting configurations, and bespoke software applications.
            </p>
            <p className="mt-3">
              Where we offer a 24-hour Google Maps &amp; Speed Audit or an Interactive Concept Preview, such previews are provided on a non-binding, exploratory basis so you can evaluate our visual craft and performance engineering before committing to a full build. No production deployment, domain transfer, or paid milestone begins until both parties confirm the written project scope.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              3. Project Onboarding, Milestones &amp; Timelines
            </h2>
            <p className="mt-2.5">
              Estimated delivery windows—such as 5–7 days for Starter Storefronts or 7–10 days for Modern Redesigns—begin once the project scope is approved, the initial deposit is received, and all required client materials (such as brand logos, photography, menu or service lists, and domain registrar access) are provided.
            </p>
            <p className="mt-3">
              Delays in providing feedback, approvals, or required assets may extend the target launch date proportionally. We work in tight, transparent iteration loops directly with our five co-founders so every milestone is reviewed and approved before moving forward.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              4. Pricing, Invoicing &amp; Payment Terms
            </h2>
            <p className="mt-2.5">
              All starter packages, redesigns, and custom software quotes are scoped transparently in writing prior to kickoff. Unless otherwise specified in a separate Statement of Work:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Projects are typically structured into an upfront kickoff milestone and a final pre-launch delivery milestone.</li>
              <li>Third-party pass-through costs—such as custom domain registrations, paid font licenses, or external API usage—remain the responsibility of the client unless explicitly bundled.</li>
              <li>Invoices are payable within the agreed settlement window. We reserve the right to pause active staging previews or delay production cutover on overdue milestone invoices.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              5. Intellectual Property &amp; Client Ownership
            </h2>
            <p className="mt-2.5">
              We believe businesses should own their digital storefront outright without vendor lock-in. Upon full and final payment of all agreed project milestones:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                <strong className="font-medium text-[#1E202B]">Client Deliverables:</strong> You receive full ownership of the custom source code, compiled production assets, and bespoke UI components created specifically for your project.
              </li>
              <li>
                <strong className="font-medium text-[#1E202B]">Open-Source &amp; Tooling:</strong> Underlying open-source frameworks (such as Next.js, React, and Tailwind CSS) remain governed by their respective open-source licenses.
              </li>
              <li>
                <strong className="font-medium text-[#1E202B]">Pre-Launch Prototypes:</strong> Unpaid concept previews and exploratory prototypes remain the intellectual property of Axiom Software Labs until commissioned and settled.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              6. Client Content &amp; Responsibilities
            </h2>
            <p className="mt-2.5">
              You represent and warrant that all text, photography, trademarks, menus, and media you supply for inclusion in your website or application are owned by you or properly licensed for commercial web use. You agree not to request or deploy content that infringes third-party intellectual property, violates applicable laws, or introduces malicious code.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              7. Confidentiality &amp; Portfolio Rights
            </h2>
            <p className="mt-2.5">
              Both parties agree to treat non-public business strategies, credentials, and proprietary technical details shared during an engagement as confidential. Unless an explicit Non-Disclosure Agreement (NDA) restricts public attribution, Axiom Software Labs may showcase completed, publicly launched work or anonymized performance metrics in our portfolio.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              8. Warranties, Post-Launch Support &amp; Limitation of Liability
            </h2>
            <p className="mt-2.5">
              We engineer every build for clean semantic HTML, responsive layout integrity, and automated HTTPS delivery, and include a post-launch support window (such as 30 days on Modern Redesigns) to resolve any regressions or edge-case bugs attributable to our code.
            </p>
            <p className="mt-3">
              To the maximum extent permitted by law, Axiom Software Labs provides this Site and its services &ldquo;as is&rdquo; without implied warranties of merchantability or uninterrupted third-party hosting availability. In no event shall Axiom Software Labs or its co-founders be liable for indirect, incidental, or consequential damages, or for any aggregate liability exceeding the total fees paid by you for the specific project giving rise to the claim.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              10. Indemnification
            </h2>
            <p className="mt-2.5">
              You agree to indemnify, defend, and hold harmless Axiom Software Labs and its five co-founders from and against any third-party claims, damages, liabilities, costs, or reasonable legal fees arising out of: (a) any content, trademarks, photography, or data you provide for inclusion in your project; (b) your breach of these Terms; or (c) your violation of any applicable law or third-party right.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              11. Termination &amp; Project Handover
            </h2>
            <p className="mt-2.5">
              Either party may terminate an active project engagement in writing if the other party commits a material breach and fails to cure it within seven (7) business days of written notice. In the event of early termination without cause, the client shall compensate Axiom Software Labs for all completed milestones and documented engineering work performed up to the termination date, and Axiom will deliver all paid-for work-in-progress assets cleanly.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-medium text-[#1E202B]">
              12. Governing Law &amp; Contact
            </h2>
            <p className="mt-2.5">
              These Terms are governed by and construed in accordance with the laws of the Democratic Socialist Republic of Sri Lanka, without regard to conflict-of-law principles. Any disputes arising out of or relating to these Terms shall be resolved amicably in good faith first, and failing resolution, submitted to the competent courts of Colombo, Sri Lanka. For any questions regarding these Terms or an active engagement, please contact our co-founders directly at{" "}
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
