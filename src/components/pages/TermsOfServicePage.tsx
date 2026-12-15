import React from 'react';
import { ArrowLeft, Scale } from 'lucide-react';

interface TermsOfServicePageProps {
  onNavigate?: (calculatorId: string, slug?: string) => void;
}

export const TermsOfServicePage: React.FC<TermsOfServicePageProps> = ({ onNavigate }) => {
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
          <span className="font-medium text-slate-600">Terms of Service</span>
        </nav>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
          <Scale className="w-4 h-4" />
          <span>Legal Terms &amp; Usage Agreement</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-500 tabular-nums">
          Last Updated: November 19, 2026 · Effective Date: January 1, 2026 · Published by Siva Kumar U (India)
        </p>
      </header>

      {/* Introduction */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <p>
          Welcome to <strong>Material Yardage</strong> (<span className="font-mono text-xs text-emerald-800">https://www.materialyardage.com</span>), published by <strong>Siva Kumar U (India)</strong>. By accessing or using our online material calculators, 2D cutting planners, reference guides, Bill of Materials (BOM) exporter, or embeddable widgets (collectively, the &ldquo;Service&rdquo;), you agree to be bound by these Terms of Service.
        </p>
      </section>

      {/* Key Terms Overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-slate-200 py-6">
        <div className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-sm">Free Planning Access</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            All calculators and reference guides are free for personal, homeowner, craft, and contractor project estimation.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-sm">Estimation Only</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Outputs are mathematical planning estimates and must be confirmed against supplier specifications before placing orders.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-bold text-slate-900 text-sm">Local Browser Storage</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Project lists and unit preferences remain locally in your browser&apos;s storage without requiring user accounts.
          </p>
        </div>
      </section>

      {/* Section 1 */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">1. Use of Calculators &amp; Tools</h2>
        <p>
          You may use Material Yardage calculators, unit converters, printable job specification sheets, and CSV BOM exports for personal DIY projects, residential remodeling, landscaping, textile workrooms, and commercial bid preparation. You agree not to:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-2">
          <li>Scrape, mirror, or automatically harvest calculators or lookup tables in a manner that degrades server stability.</li>
          <li>Bypass security controls, redistribute proprietary client scripts as competing hosted tools, or frame pages outside our official Embed Widget snippet.</li>
          <li>Use automated scripts to generate artificial ad impressions or fraudulent clicks.</li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">2. Intellectual Property &amp; Embeddable Widgets</h2>
        <p>
          All original calculator logic, 2D bin-packing visualizers, written reference guides, structural tables, and interface designs on Material Yardage are protected under applicable copyright laws. Publishers who embed our calculators using the built-in Embed Widget snippet receive a non-exclusive, revocable license provided attribution links back to Material Yardage remain intact.
        </p>
      </section>

      {/* Section 3 */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">3. Accuracy &amp; No Engineering Warranty</h2>
        <p>
          While formulas are calibrated against standard civil engineering, agricultural, and textile references, Material Yardage provides all tools on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind. Real-world variables including sub-base settlement, material moisture content, compaction ratios, fabric shrinkage, and supplier bag weights vary by location. Please review our{' '}
          <a
            href="/disclaimer"
            onClick={(e) => handleLink(e, 'disclaimer', 'disclaimer')}
            className="text-emerald-800 underline font-semibold hover:text-emerald-950"
          >
            Engineering &amp; Estimation Disclaimer
          </a>{' '}
          before placing material orders.
        </p>
      </section>

      {/* Section 4 */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">4. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by applicable law, Material Yardage, its publisher (Siva Kumar U), and contributors shall not be liable for any indirect, incidental, special, consequential, or punitive damages—including surplus material costs, re-delivery freight charges, project delays, or property damage—arising out of reliance on any calculation output or guide article.
        </p>
      </section>

      {/* Section 5 */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">5. Third-Party Links &amp; Advertising</h2>
        <p>
          Material Yardage may display third-party advertisements (such as Google AdSense when enabled) and references industry standards organizations. We do not control the content or pricing of external websites. Ad cookie and consent practices are described in our{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => handleLink(e, 'privacy', 'privacy-policy')}
            className="text-emerald-800 underline font-semibold hover:text-emerald-950"
          >
            Privacy Policy
          </a>
          .
        </p>
      </section>

      {/* Section 6 */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">6. Modifications</h2>
        <p>
          We may update calculators, material density presets, or these Terms of Service at any time without prior notice. Continued use of the website after updates are posted constitutes acceptance of the revised terms.
        </p>
      </section>

      {/* Contact */}
      <section className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs text-slate-600">
        <h2 className="font-bold text-slate-900 text-sm">Publisher &amp; Questions Regarding These Terms</h2>
        <p>
          <strong>Published by:</strong> Siva Kumar U (India)
        </p>
        <p>
          If you have any questions about these Terms of Service or widget licensing, email{' '}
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
