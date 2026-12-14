import React from 'react';
import { ArrowLeft, Compass, CheckCircle2, Mail } from 'lucide-react';
import { EDITORIAL_UPDATES } from '../../data/editorialUpdates';

interface AboutPageProps {
  onNavigate?: (calculatorId: string, slug?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent, tabId: string, slug: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(tabId, slug);
    }
  };

  return (
    <main className="max-w-5xl mx-auto py-8 sm:py-10 px-4 sm:px-6 lg:px-8 space-y-10 text-slate-800">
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
          <span className="font-medium text-slate-600">About Us</span>
        </nav>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
          <Compass className="w-4 h-4" />
          <span>Editorial &amp; Engineering Standards</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
          About Material Yardage
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          Precision quantity and 2D cutting layout tools built for homeowners, landscape contractors, concrete finishers, quilters, and professional upholsterers.
        </p>
      </header>

      {/* Our Mission */}
      <section className="space-y-4 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">
          Our Mission: Eliminate Costly Estimation Errors
        </h2>
        <p>
          Every year, substantial project budgets are wasted across construction jobsites and sewing workrooms due to flawed material estimation. Over-ordering leads to excess inventory, non-refundable freight fees, and landfill scrap; under-ordering halts projects mid-pour or mid-stitch, requiring costly secondary delivery fees and risking mismatched dye lots.
        </p>
        <p>
          <strong>Material Yardage</strong> bridges the gap between simplified academic geometry and real-world purchasing. Standard web calculators often ignore variables like <em>soil settlement factors</em>, <em>crushed stone compaction</em>, <em>fabric selvedges</em>, and <em>vertical pattern repeats</em>. Every tool here pairs transparent math with calibrated material densities so you can order with confidence.
        </p>
      </section>

      {/* Core Pillars (clean hairline editorial columns) */}
      <section className="border-y border-slate-200 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 text-sm">
            01. 2D Packing &amp; Algorithmic Geometry
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Rather than dividing raw square inches by bolt width, our 2D bin-packing visualizer models genuine roll layout, grainline rotation rules, and off-cut waste mapping.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 text-sm">
            02. Calibrated Bulk Densities
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            We cross-reference commercial quarry delivery slips and agricultural testing standards to supply realistic weight-to-volume ratios across mulches, soils, gravels, and sands.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 text-sm">
            03. Open &amp; Free Browser Access
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            No forced registrations, no hidden paywalls, and no account lock-in. Instant results with exportable Bills of Materials, CSV spreadsheets, and print specification sheets.
          </p>
        </div>
      </section>

      {/* Verification Standards */}
      <section className="space-y-4 text-sm leading-relaxed text-slate-600 bg-slate-50 p-6 rounded-xl border border-slate-200">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">
          Calculation &amp; Verification Standards
        </h2>
        <p>
          Every calculator on Material Yardage is checked against industry tolerances through a structured 3-step verification workflow:
        </p>
        <div className="space-y-3 text-xs sm:text-sm">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
            <div>
              <strong className="text-slate-900">Mathematical &amp; Volumetric Proofing:</strong> Formulas are verified against civil engineering standards (American Concrete Institute ACI-318, ASTM C33 for concrete aggregates) and textile manufacturing tolerances (ASTM D3774).
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
            <div>
              <strong className="text-slate-900">Real-World Field Calibration:</strong> Default compaction buffers, overage percentages, and bag yields align with typical residential concrete, landscaping, and upholstery workroom practices.
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
            <div>
              <strong className="text-slate-900">Ongoing Maintenance &amp; Review:</strong> Regional bulk densities and packaging sizes are periodically audited and updated based on supplier specs and user feedback.
            </div>
          </div>
        </div>
      </section>

      {/* Ongoing Curation Log */}
      <section className="space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            Editorial Curation &amp; Recent Calibration Updates
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Formula audits, retail bag-yield refinements, and guide expansions across the Material Yardage library.
          </p>
        </div>
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
          {EDITORIAL_UPDATES.map((item) => (
            <div key={item.isoDate} className="p-4 sm:p-5 space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <time dateTime={item.isoDate} className="font-mono font-semibold text-slate-700 tabular-nums">
                  {item.date}
                </time>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-emerald-800">{item.category}</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Publisher & Contact Attribution */}
      <section className="p-6 bg-white border border-slate-200 rounded-xl space-y-3 text-xs leading-relaxed text-slate-600">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Mail className="w-4 h-4 text-emerald-700" />
          <h2>Publisher &amp; Editorial Ownership</h2>
        </div>
        <p>
          <strong>Material Yardage</strong> (<span className="font-mono text-slate-800">https://www.materialyardage.com</span>) is independently published and maintained by{' '}
          <strong className="text-slate-900">Siva Kumar U (India)</strong>.
        </p>
        <p>
          For formula suggestions, bug reports, regional density corrections, privacy requests, or general inquiries, email{' '}
          <a
            href="mailto:okezonne@gmail.com"
            className="font-mono font-semibold text-emerald-800 underline hover:text-emerald-950"
          >
            okezonne@gmail.com
          </a>{' '}
          or visit the{' '}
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

      {/* Accuracy & Structural Disclaimer */}
      <section className="space-y-2 text-xs leading-relaxed text-slate-500 border-t border-slate-200 pt-6">
        <h3 className="font-bold text-slate-800 text-xs">Accuracy &amp; Structural Disclaimer</h3>
        <p>
          Estimates provided by Material Yardage are intended strictly for planning and budgetary purposes. Because real-world material compaction, moisture saturation, sub-base unevenness, fabric distortion, and supplier packaging variations are beyond our direct control, always confirm final quantities with your local supplier or project engineer prior to placing non-refundable orders. Read our{' '}
          <a
            href="/disclaimer"
            onClick={(e) => handleLink(e, 'disclaimer', 'disclaimer')}
            className="text-emerald-800 underline font-semibold hover:text-emerald-950"
          >
            Engineering Disclaimer
          </a>{' '}
          and{' '}
          <a
            href="/terms-of-service"
            onClick={(e) => handleLink(e, 'terms', 'terms-of-service')}
            className="text-emerald-800 underline font-semibold hover:text-emerald-950"
          >
            Terms of Service
          </a>
          .
        </p>
      </section>
    </main>
  );
};
