import React from 'react';
import { ArrowLeft, AlertTriangle, HardHat, Scale, CheckCircle2 } from 'lucide-react';

interface DisclaimerPageProps {
  onNavigate?: (calculatorId: string, slug?: string) => void;
}

export const DisclaimerPage: React.FC<DisclaimerPageProps> = ({ onNavigate }) => {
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
          <span className="font-medium text-slate-600">Disclaimer</span>
        </nav>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
          <AlertTriangle className="w-4 h-4" />
          <span>Calculation &amp; Engineering Notice</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
          Disclaimer
        </h1>
        <p className="text-xs text-slate-500 tabular-nums">
          Last Updated: November 19, 2026 · Published by Siva Kumar U (India)
        </p>
      </header>

      {/* Overview */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <p>
          All calculators, 2D cutting planners, volume-to-tonnage conversions, and instructional guides published on <strong>Material Yardage</strong> (<span className="font-mono text-xs text-emerald-800">https://www.materialyardage.com</span>) are provided strictly for informational, budgeting, and preliminary project planning purposes.
        </p>
      </section>

      {/* Core Notice Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <HardHat className="w-4 h-4 text-emerald-700" />
            <h2>Not Licensed Engineering Advice</h2>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Results for concrete slabs, footings, retaining walls, geogrid reinforcement, and fence post embeds do not replace site-specific soil testing, structural blueprints, or local building code inspections. Always consult a licensed structural engineer or building official for load-bearing structures.
          </p>
        </div>

        <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <Scale className="w-4 h-4 text-emerald-700" />
            <h2>Bulk Material &amp; Weight Variances</h2>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Bulk aggregates, soils, and mulches vary significantly by quarry geology, organic fiber composition, and moisture saturation. A cubic yard of damp topsoil or crushed limestone can weigh 10% to 25% more than dry stock. Confirm exact weights and coverage with your supplier before delivery.
          </p>
        </div>
      </div>

      {/* Section 1 */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">1. Sub-Base Grading, Compaction &amp; Site Waste</h2>
        <p>
          Real-world excavations are rarely geometrically flat. Low spots in sub-grades, irregular trench walls, aggregate compaction under plate compactors (commonly 15%–20% for decomposed granite and road base), and spillage during placement increase actual consumption beyond theoretical volume. Always review waste allowances and confirm order quantities with your installer.
        </p>
      </section>

      {/* Section 2 */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">2. Textile, Upholstery &amp; Wallpaper Tolerances</h2>
        <p>
          Our 2D fabric cutting diagrams and drapery estimators assume accurate measurements of usable fabric width inside selvedges. Manufacturers may vary bolt width by ±0.5 to 1 inch, and natural fibers such as cotton, linen, and canvas may shrink upon pre-washing. Verify dye-lot consistency, directional nap, and pattern repeats prior to cutting yardage.
        </p>
      </section>

      {/* Section 3 */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">3. Cost Estimates &amp; Retail Pricing</h2>
        <p>
          Any unit prices, bag prices, freight estimates, or tax rates displayed or entered in the Bill of Materials (BOM) calculator are user-editable placeholders for personal budgeting. Material Yardage does not guarantee supplier pricing, stock availability, or regional delivery rates.
        </p>
      </section>

      {/* Section 4 */}
      <section className="space-y-3 text-sm leading-relaxed text-slate-600 bg-slate-50 p-6 rounded-xl border border-slate-200">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          <span>4. Advertising Disclosure</span>
        </h2>
        <p>
          Material Yardage may display third-party advertisements through Google AdSense when advertising is enabled and active on this domain. Any advertisements shown are separated from editorial formulas and calculator outputs and do not influence our engineering density presets or calculations. See our{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => handleLink(e, 'privacy', 'privacy-policy')}
            className="text-emerald-800 underline font-semibold hover:text-emerald-950"
          >
            Privacy Policy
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

      {/* Contact */}
      <section className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs text-slate-600">
        <h2 className="font-bold text-slate-900 text-sm">Report a Specification or Formula Correction</h2>
        <p>
          <strong>Published by:</strong> Siva Kumar U (India)
        </p>
        <p>
          Notice a regional material density or retail bag yield that needs updating? Email{' '}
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
