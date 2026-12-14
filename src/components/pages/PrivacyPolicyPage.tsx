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
          Last Updated: November 5, 2026 · Effective Date: January 1, 2026 · Published by Siva Kumar U (India)
        </p>
      </header>

      {/* Introduction */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <p>
          At <strong>Material Yardage</strong> (<span className="font-mono text-xs text-emerald-800">https://www.materialyardage.com</span>), published by <strong>Siva Kumar U (India)</strong>, protecting visitor privacy is a foundational priority. This Privacy Policy explains what limited browser and analytics data may be processed when you use our calculators and guides.
        </p>
      </section>

      {/* Core Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-slate-200 py-6">
        <div className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-sm">No Account Required</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Calculations run locally in your web browser. We do not collect, store on remote servers, or sell your project dimensions.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-sm">Advertising Disclosures</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Operates in accordance with Google AdSense third-party vendor policies, Consent Mode v2 controls, and ad cookie preferences.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-sm">GDPR &amp; CCPA Rights</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Respects California Consumer Privacy Act and European General Data Protection Regulation disclosure, deletion, and consent choices.
          </p>
        </div>
      </section>

      {/* Log Files */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">1. Log Files &amp; Anonymous Analytics</h2>
        <p>
          Material Yardage follows standard web hosting log practices and uses Google Analytics (GA4) to measure aggregate traffic trends and popular calculators. Technical metrics may include anonymized IP information, browser type, device viewport, timestamps, referring pages, and interaction events. These metrics are used solely to maintain site reliability and improve tool usability.
        </p>
      </section>

      {/* Cookies and Web Beacons */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">2. Browser LocalStorage &amp; Cookies</h2>
        <p>
          Browser <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> is used solely on your device to preserve selected measurement units (US Imperial vs. Metric), cookie consent choices, and saved Bill of Materials (BOM) project estimates. Clearing your browser storage removes these saved preferences immediately.
        </p>
      </section>

      {/* Google DoubleClick DART Cookie & AdSense */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600 bg-slate-50 p-6 rounded-xl border border-slate-200">
        <h2 className="text-lg font-bold text-slate-900">3. Google AdSense &amp; Advertising Partners</h2>
        <p>
          Google is a third-party vendor on Material Yardage and uses cookies (such as DART cookies, subject to regional consent settings) to serve advertisements based on your visit to www.materialyardage.com and other websites.
        </p>
        <p>
          Visitors may manage or opt out of personalized advertising by visiting Google&apos;s Ad Settings or reading the Google Ad and Content Network Privacy Policy at{' '}
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-800 underline font-semibold hover:text-emerald-950 break-all"
          >
            https://policies.google.com/technologies/ads
          </a>
          .
        </p>
        <p className="text-xs text-slate-500">
          Third-party ad networks use standard cookies or web technologies solely to deliver and measure ad performance in compliance with publisher and regional consent rules.
        </p>
      </section>

      {/* CCPA Privacy Rights */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">4. CCPA Privacy Rights (Do Not Sell My Personal Information)</h2>
        <p>Under the California Consumer Privacy Act (CCPA), California residents have the right to:</p>
        <ul className="list-disc list-inside space-y-1.5 pl-2">
          <li>Request disclosure of any personal data categories collected.</li>
          <li>Request deletion of personal data collected from you.</li>
          <li>Opt out of the sale of personal data. <strong>Material Yardage does not sell personal information.</strong></li>
        </ul>
      </section>

      {/* GDPR Data Protection Rights */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">5. GDPR Data Protection Rights</h2>
        <p>Visitors in the EEA, UK, and Switzerland retain the right to access, rectify, erase, restrict processing of, or export personal data, as well as withdraw cookie consent at any time via the Cookie Settings link in the footer.</p>
      </section>

      {/* Children's Information */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">6. Children&apos;s Information</h2>
        <p>
          Material Yardage does not knowingly collect Personal Identifiable Information from children under the age of 13. If you believe any such information was transmitted inadvertently, please contact us immediately so it can be promptly removed.
        </p>
      </section>

      {/* Publisher & Privacy Contact */}
      <section className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs text-slate-600">
        <h2 className="font-bold text-slate-900 text-sm">Publisher &amp; Privacy Contact</h2>
        <p>
          <strong>Published by:</strong> Siva Kumar U (India)
        </p>
        <p>
          If you have questions about this Privacy Policy or wish to exercise your privacy rights, email{' '}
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
