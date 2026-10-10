import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata, siteConfig } from "@/lib/seo";
import { CONSENT_STORAGE_KEY, GA_MEASUREMENT_ID } from "@/lib/analytics";
import CookieSettingsButton from "@/components/CookieSettingsButton";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Youth Activism Nepal collects, uses, and protects personal information, including our use of cookies and analytics.",
  path: "/privacy-policy",
});

const LAST_UPDATED = "October 11, 2026";

const cookies = [
  { name: "_ga", provider: "Google Analytics", purpose: "Distinguishes unique visitors.", duration: "2 years" },
  { name: `_ga_${GA_MEASUREMENT_ID.replace(/^G-/, "")}`, provider: "Google Analytics", purpose: "Keeps track of the current session.", duration: "2 years" },
  { name: CONSENT_STORAGE_KEY, provider: "Youth Activism Nepal (browser storage)", purpose: "Remembers your cookie choice so we don't ask again.", duration: "Until you clear it" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-bold text-textBlue">{title}</h2>
      <div className="mt-3 space-y-3 text-textBlue/80 [&_a]:underline [&_li]:ml-5 [&_ul]:list-disc [&_ul]:space-y-2">{children}</div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-[75vh] bg-offWhite px-6 py-16 sm:px-10 lg:px-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#DB1920]">Legal</p>
        <h1 className="mt-3 text-4xl font-black text-textBlue sm:text-5xl">Privacy Policy</h1>
        <p className="mt-5 max-w-2xl text-textBlue/80">
          This policy explains what personal information {siteConfig.name} collects through this website, why we collect it, and the choices you have.
        </p>
        <p className="mt-2 text-sm text-textBlue/60">Last updated: {LAST_UPDATED}</p>

        <Section title="Who we are">
          <p>
            {siteConfig.name} (&ldquo;YAN&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a youth-led organization based in {siteConfig.address}. We are responsible for the personal information described in this policy. You can reach us at{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </Section>

        <Section title="Information we collect">
          <ul>
            <li>
              <strong>When you contact us</strong> by email, phone, or social media: your name, contact details, and the content of your message.
            </li>
            <li>
              <strong>When you donate</strong>: we do not process payments on this website. If you donate by bank transfer, we receive the details your bank shares with us (such as your name, the amount, and the payment reference).
            </li>
            <li>
              <strong>When you browse the website</strong>: if analytics is enabled, Google Analytics collects information such as the pages you visit, how long you stay, your device and browser type, the website that referred you, and your approximate location (country or city). Google Analytics 4 does not log or store full IP addresses.
            </li>
            <li>
              <strong>Embedded videos</strong>: some project pages include YouTube videos, loaded in YouTube&rsquo;s privacy-enhanced mode. When you play a video, YouTube (Google) may collect information under its own privacy policy.
            </li>
            <li>
              <strong>Technical data</strong>: like most websites, our hosting and content providers automatically process technical data such as IP addresses to deliver pages securely.
            </li>
          </ul>
          <p>We do not ask for sensitive personal information on this website.</p>
        </Section>

        <Section title="How we use your information">
          <ul>
            <li>To reply to your messages and coordinate volunteering, partnerships, and events.</li>
            <li>To record and acknowledge donations and meet our accounting and legal obligations.</li>
            <li>To understand how the website is used so we can improve it.</li>
            <li>To keep the website secure and working properly.</li>
          </ul>
          <p>We do not sell your personal information, and we do not use it for advertising.</p>
        </Section>

        <Section title="Legal bases (EEA, UK and Switzerland)">
          <p>If you are in the European Economic Area, the United Kingdom, or Switzerland, we rely on:</p>
          <ul>
            <li><strong>Consent</strong> for analytics cookies. You can withdraw it at any time.</li>
            <li><strong>Legitimate interests</strong> for replying to your messages and keeping the website secure.</li>
            <li><strong>Legal obligation</strong> for keeping donation records.</li>
          </ul>
        </Section>

        <Section title="Cookies and similar technologies">
          <p>
            We only use cookies for analytics. Visitors in the EEA, the UK, and Switzerland are asked for permission first, and analytics cookies are not set unless they accept. Visitors elsewhere have analytics enabled by default and can turn it off at any time.
          </p>
          <div className="overflow-x-auto">
            <table className="mt-2 w-full min-w-[32rem] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-textBlue">
                  <th className="py-2 pr-4 font-semibold">Name</th>
                  <th className="py-2 pr-4 font-semibold">Provider</th>
                  <th className="py-2 pr-4 font-semibold">Purpose</th>
                  <th className="py-2 font-semibold">Duration</th>
                </tr>
              </thead>
              <tbody>
                {cookies.map((cookie) => (
                  <tr key={cookie.name} className="border-b border-gray-100 align-top">
                    <td className="py-2 pr-4 font-mono text-xs">{cookie.name}</td>
                    <td className="py-2 pr-4">{cookie.provider}</td>
                    <td className="py-2 pr-4">{cookie.purpose}</td>
                    <td className="py-2">{cookie.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            To change your choice, use{" "}
            <CookieSettingsButton className="font-semibold text-[#DB1920] underline" />. You can also block cookies in your browser settings or install the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out browser add-on</a>.
          </p>
        </Section>

        <Section title="Who we share information with">
          <ul>
            <li>
              <strong>Google</strong>, which provides Google Analytics and YouTube. See{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google&rsquo;s Privacy Policy</a>.
            </li>
            <li><strong>Hosting and infrastructure providers</strong> that host this website and its content.</li>
            <li><strong>Authorities</strong>, when we are legally required to share information.</li>
          </ul>
          <p>
            Some of these providers are located outside Nepal, including in the United States. Where required, transfers are protected by safeguards such as the European Commission&rsquo;s Standard Contractual Clauses.
          </p>
        </Section>

        <Section title="How long we keep information">
          <ul>
            <li>Google Analytics data is kept for up to 14 months and then deleted automatically.</li>
            <li>Messages are kept for as long as needed to respond and follow up, then deleted.</li>
            <li>Donation records are kept for as long as Nepali accounting and tax law requires.</li>
          </ul>
        </Section>

        <Section title="Your rights">
          <p>
            Depending on where you live, including under Nepal&rsquo;s Individual Privacy Act, 2075 (2018) and the EU/UK General Data Protection Regulation, you may have the right to:
          </p>
          <ul>
            <li>access the personal information we hold about you;</li>
            <li>correct inaccurate information;</li>
            <li>ask us to delete your information;</li>
            <li>object to or restrict how we use it;</li>
            <li>receive a copy of it in a portable format;</li>
            <li>withdraw your consent at any time.</li>
          </ul>
          <p>
            To use any of these rights, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. We will reply within 30 days. If you are in the EEA, the UK, or Switzerland, you can also complain to your local data protection authority.
          </p>
        </Section>

        <Section title="Young people">
          <p>
            Many people in our community are young. This website does not knowingly collect personal information from children under 16 without a parent or guardian&rsquo;s permission. If you think a child has sent us personal information, contact us and we will delete it.
          </p>
        </Section>

        <Section title="Security">
          <p>
            We use reasonable technical and organizational measures to protect personal information. No website or online service can be completely secure, however.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            We may update this policy from time to time. When we do, we will change the &ldquo;Last updated&rdquo; date at the top of this page.
          </p>
        </Section>

        <Section title="Contact us">
          <p>
            {siteConfig.name}, {siteConfig.address}
            <br />
            Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <br />
            Phone: {siteConfig.phone}
          </p>
        </Section>
      </div>
    </main>
  );
}
