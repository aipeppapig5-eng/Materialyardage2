import React, { useState, useMemo } from 'react';
import { GuideArticle, GUIDES_DATA } from '../../data/guidesData';
import {
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Calculator,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Share2,
  Check,
} from 'lucide-react';
import { AdSlot } from '../AdSlot';
import { CALCULATOR_IMAGES } from '../../data/uiImages';

interface GuideDetailPageProps {
  guide: GuideArticle;
  onBackToGuides: () => void;
  onOpenCalculator: (calculatorId: string, slug?: string) => void;
  onSelectGuide?: (slug: string) => void;
}

export const GuideDetailPage: React.FC<GuideDetailPageProps> = ({
  guide,
  onBackToGuides,
  onOpenCalculator,
  onSelectGuide,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const heroImage = CALCULATOR_IMAGES[guide.calculatorId];

  const relatedGuides = useMemo(() => {
    const unique = Array.from(
      new Map(Object.values(GUIDES_DATA).map((g) => [g.slug, g])).values()
    ).filter((g) => g.slug !== guide.slug);

    const sameCategory = unique.filter((g) => g.category === guide.category);
    const otherCategory = unique.filter((g) => g.category !== guide.category);
    return [...sameCategory, ...otherCategory].slice(0, 3);
  }, [guide.slug, guide.category]);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 text-slate-800">
      <article className="space-y-8">
        {/* Breadcrumb & Share Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 min-w-0">
            <a
              href="/guides"
              onClick={(e) => {
                e.preventDefault();
                onBackToGuides();
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 hover:text-emerald-950 transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Guides Library</span>
            </a>
            <span aria-hidden="true">/</span>
            <span className="truncate font-medium text-slate-600">{guide.title}</span>
          </nav>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 hover:border-slate-300 rounded-lg text-slate-700 transition-colors cursor-pointer shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied' : 'Share Guide'}</span>
          </button>
        </div>

        {/* Article Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-emerald-800">{guide.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{guide.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>
              Published by <strong className="text-slate-700 font-semibold">Siva Kumar U (India)</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Updated December 2026</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight text-balance">
            {guide.title}
          </h1>

          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
            {guide.summary}
          </p>

          {/* Real-World Application Photo */}
          {heroImage && (
            <div className="relative aspect-video sm:h-72 w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
              <img
                src={heroImage.src}
                alt={heroImage.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <p className="text-sm font-bold text-white drop-shadow-sm">
                  {heroImage.title}
                </p>
                <p className="text-xs text-slate-200 line-clamp-1 mt-0.5">
                  {heroImage.caption}
                </p>
              </div>
            </div>
          )}

          {/* Interactive Tool Banner Callout */}
          <div className="bg-slate-900 text-white rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
                <Calculator className="w-4 h-4" />
                <span>Interactive Companion Tool</span>
              </div>
              <div className="text-sm font-bold text-white">
                Calculate exact quantities with the {guide.calculatorName}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenCalculator(guide.calculatorId)}
              className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Launch Calculator
            </button>
          </div>
        </header>

        {/* Key Takeaways Box */}
        <section className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <BookOpen className="w-4 h-4 text-emerald-700" />
            <h2>Key Rules of Thumb &amp; Takeaways</h2>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-700">
            {guide.keyTakeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-700 font-bold tabular-nums">{idx + 1}.</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Mid-article Advertisement Placement */}
        <AdSlot format="auto" label="Advertisement" />

        {/* Main Guide Content */}
        <div className="space-y-8 text-slate-800 text-sm leading-relaxed">
          {guide.content.map((block, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
                {block.heading}
              </h2>
              {block.text.map((p, pIdx) => (
                <p key={pIdx} className="text-slate-600 leading-relaxed text-sm">
                  {p}
                </p>
              ))}

              {block.callout && (
                <div className="bg-slate-900 text-white rounded-xl p-4 my-3 font-mono text-xs border border-slate-800">
                  <div className="text-emerald-300 font-semibold text-xs mb-1">
                    {block.callout.title}
                  </div>
                  <div className="text-white text-sm font-bold tabular-nums">
                    {block.callout.body}
                  </div>
                </div>
              )}

              {block.table && (
                <div className="border border-slate-200 rounded-xl overflow-x-auto my-4 bg-white">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        {block.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="py-2.5 px-3 whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {block.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/60">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 px-3 tabular-nums ${
                                cIdx === 0 ? 'font-semibold text-slate-900' : 'text-slate-600'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Frequently Asked Questions */}
        {guide.faq && guide.faq.length > 0 && (
          <section className="pt-6 border-t border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <HelpCircle className="w-5 h-5 text-emerald-700" />
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="space-y-3">
              {guide.faq.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-3.5 px-4 text-left flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm text-slate-900 hover:text-emerald-800 transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-2 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Bottom Tool CTA Card */}
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              Ready to calculate your project?
            </h3>
            <p className="text-xs text-slate-600">
              Open the {guide.calculatorName} to enter your exact project dimensions and waste allowance.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenCalculator(guide.calculatorId)}
            className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs rounded-lg transition-colors shrink-0 cursor-pointer"
          >
            Open {guide.calculatorName}
          </button>
        </div>

        {/* Related Field Guides */}
        {relatedGuides.length > 0 && (
          <section className="pt-6 border-t border-slate-200 space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                Related Field Guides
              </h2>
              <a
                href="/guides"
                onClick={(e) => {
                  e.preventDefault();
                  onBackToGuides();
                }}
                className="text-xs font-semibold text-emerald-800 hover:underline whitespace-nowrap"
              >
                Browse all guides &rarr;
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedGuides.map((rel) => (
                <a
                  key={rel.id}
                  href={`/guides/${rel.slug}`}
                  onClick={(e) => {
                    if (onSelectGuide) {
                      e.preventDefault();
                      onSelectGuide(rel.slug);
                    }
                  }}
                  className="group bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-4 flex flex-col justify-between gap-3 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-emerald-800">{rel.categoryLabel}</span>
                      <span className="text-slate-400 tabular-nums">{rel.readTime}</span>
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-900 leading-snug">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {rel.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 group-hover:translate-x-0.5 transition-transform">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Publisher & Calculation Verification Block */}
        <aside className="p-5 bg-white border border-slate-200 rounded-xl text-xs text-slate-600 space-y-1.5">
          <div className="font-bold text-slate-900">
            Publisher &amp; Calculation Verification
          </div>
          <p className="leading-relaxed">
            Published by <strong>Siva Kumar U (India)</strong> (
            <a href="mailto:okezonne@gmail.com" className="font-mono text-emerald-800 underline hover:text-emerald-950">
              okezonne@gmail.com
            </a>
            ) and cross-checked against ASTM C33 aggregate specifications, ACI-318 concrete volume standards, and ASTM D3774 textile bolt tolerances. Read our{' '}
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onOpenCalculator('about', 'about');
              }}
              className="text-emerald-800 underline font-semibold hover:text-emerald-950"
            >
              Methodology &amp; Verification Standards
            </a>{' '}
            or review our{' '}
            <a
              href="/disclaimer"
              onClick={(e) => {
                e.preventDefault();
                onOpenCalculator('disclaimer', 'disclaimer');
              }}
              className="text-emerald-800 underline font-semibold hover:text-emerald-950"
            >
              Engineering &amp; Estimation Disclaimer
            </a>
            .
          </p>
        </aside>

        {/* Bottom Ad */}
        <AdSlot format="horizontal" label="Advertisement" />
      </article>
    </main>
  );
};
