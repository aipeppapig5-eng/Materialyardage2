import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

interface PrivacyPolicyPageProps {
  onNavigate?: (calculatorId: string, slug?: string) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent, tabId: string, slug: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(tabId, slug);
    }
  };

  return (
    <main className="max-w-5xl mx-auto py-8 sm:py-10 px-4 sm:px-6 lg:px-8 space-y-8 text-slate-800">
      {/* Breadcrumb & Page Header */}
      <header className="border-b border-slate-200 pb-6 space-y-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
          <a
            href="/"
            onClick={(e) => handleLink(e, 'home', '')}
            className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:text-emerald-950 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Calculators</span>
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-slate-600">Privacy Policy</span>
        </nav>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
          <ShieldCheck className="w-4 h-4" />
          <span>Legal &amp; Data Transparency</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500 tabular-nums">
          Last Updated: December 15, 2026 · Effective Date: January 1, 2026 · Published by Siva Kumar U (India)
        </p>
      </header>

      {/* Introduction */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <p>
          At <strong>Material Yardage</strong> (<span className="font-mono text-xs text-emerald-800">https://www.materialyardage.com</span>), published by <strong>Siva Kumar U (India)</strong>, protecting visitor privacy and maintaining clear disclosures is a priority. This Privacy Policy explains what information is processed locally in your browser, how analytics and optional advertising technologies operate, and how you can manage your privacy preferences.
        </p>
      </section>

      {/* Core Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-slate-200 py-6">
        <div className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-sm">Local Browser Processing</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            No account or registration is required. Calculator inputs and saved project lists stay inside your own browser&apos;s local storage and are never uploaded to our servers.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-sm">Consent Mode &amp; Ad Controls</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Google Analytics and any future Google AdSense advertising cookies are governed by Google Consent Mode v2 and your saved Cookie &amp; Privacy Preferences.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-sm">Global Privacy Rights</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Respects EEA/UK/Swiss GDPR, California CCPA/CPRA, and India DPDP transparency, consent withdrawal, access, and deletion requests.
          </p>
        </div>
      </section>

      {/* Section 1: Personal Data Collection & Processing */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">1. Personal Data Collection &amp; Local Browser Storage</h2>
        <p>
          Material Yardage does not require user accounts, login forms, or payment details. All dimension calculations, unit selections (US Imperial vs. Metric), and saved Bill of Materials (BOM) project estimates are processed client-side and stored exclusively in your browser&apos;s <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> on your device. Clearing your browser storage removes those saved entries immediately.
        </p>
        <p>
          If you voluntarily contact us by email at{' '}
          <a href="mailto:okezonne@gmail.com" className="font-mono text-emerald-800 underline hover:text-emerald-950">
            okezonne@gmail.com
          </a>
          , we receive your email address and message content solely for the purpose of replying to your support, editorial, or privacy inquiry. We do not sell, rent, or use contact correspondence for marketing lists.
        </p>
      </section>

      {/* Section 2: Google Analytics & Server Logs */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">2. Google Analytics (GA4) &amp; Standard Hosting Logs</h2>
        <p>
          Material Yardage uses <strong>Google Analytics 4</strong> (Measurement ID <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">G-08MTZ3F4Q1</code>) together with standard web hosting access logs to monitor site reliability and understand aggregate traffic trends (such as which calculators and guides are most helpful).
        </p>
        <p>
          Depending on your consent choices, Google Analytics may process technical interaction data including pages visited, approximate region, browser type, screen size, referring URLs, and truncated or anonymized IP information. For visitors in the EEA, UK, and Switzerland, analytics cookies remain denied by default until you explicitly accept analytics cookies via our consent banner.
        </p>
      </section>

      {/* Section 3: Google AdSense & Third-Party Advertising Cookies */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600 bg-slate-50 p-6 rounded-xl border border-slate-200">
        <h2 className="text-lg font-bold text-slate-900">3. Google AdSense &amp; Third-Party Advertising Disclosures</h2>
        <p>
          Material Yardage includes publisher integration for <strong>Google AdSense</strong> (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">ca-pub-2650221548917155</code>) to support free access to our calculators. Display advertisements only appear if and when our Google AdSense account is active and approved for ad serving on this domain.
        </p>
        <p>
          When Google AdSense is enabled, Google and approved third-party ad networks may use cookies, web beacons, or similar device identifiers to measure ad delivery, prevent invalid traffic, and—where permitted by law and your consent preferences—serve personalized or non-personalized advertisements based on your visits to this and other websites.
        </p>
        <p>
          You can review how Google uses information from sites or apps that use its services, adjust ad personalization, or opt out of personalized advertising through:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm">
          <li>
            <strong>Google My Ad Center / Ad Settings:</strong>{' '}
            <a
              href="https://myadcenter.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-800 underline font-semibold hover:text-emerald-950 break-all"
            >
              https://myadcenter.google.com/
            </a>
          </li>
          <li>
            <strong>Google Advertising &amp; Privacy Technologies:</strong>{' '}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-800 underline font-semibold hover:text-emerald-950 break-all"
            >
              https://policies.google.com/technologies/ads
            </a>
          </li>
          <li>
            <strong>Digital Advertising Alliance (US Opt-Out Portal):</strong>{' '}
            <a
              href="https://optout.aboutads.info/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-800 underline font-semibold hover:text-emerald-950 break-all"
            >
              https://optout.aboutads.info/
            </a>
          </li>
        </ul>
      </section>

      {/* Section 4: Consent & Cookie Preferences */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">4. Consent Management &amp; Cookie Preferences</h2>
        <p>
          Material Yardage implements <strong>Google Consent Mode v2</strong>. On first visit, you can accept all optional cookies, limit processing to essential local storage only, or customize Analytics and Advertising cookie permissions independently.
        </p>
        <p>
          You may update or withdraw your consent choices at any time by clicking <strong>Cookie Settings</strong> in the website footer, or by clearing or blocking cookies directly in your web browser settings.
        </p>
      </section>

      {/* Section 5: Applicable Privacy Rights */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">5. Applicable Privacy Rights (GDPR, CCPA/CPRA &amp; Regional Laws)</h2>
        <ul className="list-disc list-inside space-y-2 pl-2">
          <li>
            <strong>EEA, UK &amp; Switzerland (GDPR / UK GDPR):</strong> You have the right to request access to, correction of, erasure of, restriction of, or portability of personal data processed about you, as well as the right to withdraw cookie consent at any time without affecting prior lawful processing.
          </li>
          <li>
            <strong>California Residents (CCPA / CPRA):</strong> You have the right to know what categories of data may be collected, request deletion of personal data, and opt out of the sale or sharing of personal information for cross-context behavioral advertising. <strong>Material Yardage does not sell personal information.</strong>
          </li>
          <li>
            <strong>India (DPDP Act) &amp; International Visitors:</strong> You may contact the publisher at any time to request clarification, correction, or deletion of any direct email correspondence or inquiry details you have submitted.
          </li>
        </ul>
      </section>

      {/* Section 6: Children's Information */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">6. Children&apos;s Privacy</h2>
        <p>
          Material Yardage is a general-audience estimation and reference website and does not knowingly collect Personal Identifiable Information from children under 13 (or the applicable minimum age in your jurisdiction). If you believe such information was sent to us via email, please contact us so we can delete it promptly.
        </p>
      </section>

      {/* Publisher & Privacy Contact */}
      <section className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs text-slate-600">
        <h2 className="font-bold text-slate-900 text-sm">Publisher &amp; Privacy Contact</h2>
        <p>
          <strong>Published by:</strong> Siva Kumar U (India)
        </p>
        <p>
          To ask questions about this Privacy Policy, request deletion of email correspondence, or exercise applicable privacy rights, email{' '}
          <a
            href="mailto:okezonne@gmail.com"
            className="font-mono font-semibold text-emerald-800 underline hover:text-emerald-950"
          >
            okezonne@gmail.com
          </a>{' '}
          or visit our{' '}
          <a
            href="/contact"
            onClick={(e) => handleLink(e, 'contact', 'contact')}
            className="text-emerald-800 underline font-semibold hover:text-emerald-950"
          >
            Contact page
          </a>
          .
        </p>
      </section>
    </main>
  );
};
