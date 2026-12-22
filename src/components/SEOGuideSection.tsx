import React, { useState, useMemo } from 'react';
import { PageSEO, SEO_PAGES } from '../data/seoData';
import { ChevronDown, ChevronUp, BookOpen, Calculator, HelpCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { AdSlot } from './AdSlot';
import { CALCULATOR_IMAGES } from '../data/uiImages';
import { GUIDES_DATA, GuideArticle } from '../data/guidesData';

interface SEOGuideSectionProps {
  seo: PageSEO;
  calculatorId?: string;
  seoKey?: string;
  subType?: string;
  onSelectGuide?: (slug: string) => void;
  onNavigate?: (calculatorId: string, slug?: string) => void;
}

const RELATED_CALC_GUIDE_FALLBACKS: Record<string, string[]> = {
  mulch_soil: ['mulch_soil', 'topsoil_calc', 'playground_mulch', 'pine_straw'],
  topsoil_calc: ['topsoil_calc', 'lawn_leveling_sand', 'raised_bed_soil', 'mulch_soil'],
  compost_calc: ['topsoil_calc', 'lawn_leveling_sand', 'raised_bed_soil', 'mulch_soil'],
  fill_dirt: ['topsoil_calc', 'gravel_aggregate', 'retaining_wall'],
  raised_bed_soil: ['raised_bed_soil', 'potting_soil', 'topsoil_calc', 'mulch_soil'],
  potting_soil: ['potting_soil', 'raised_bed_soil', 'topsoil_calc', 'mulch_soil'],
  gravel_aggregate: ['gravel_aggregate', 'crushed_stone', 'decomposed_granite', 'paver_masonry'],
  crushed_stone: ['crushed_stone', 'gravel_aggregate', 'decomposed_granite', 'retaining_wall'],
  pea_gravel: ['decomposed_granite', 'gravel_aggregate', 'crushed_stone', 'paver_masonry'],
  decomposed_granite: ['decomposed_granite', 'gravel_aggregate', 'paver_masonry', 'crushed_stone'],
  river_rock: ['decomposed_granite', 'gravel_aggregate', 'crushed_stone', 'mulch_soil'],
  lawn_leveling_sand: ['lawn_leveling_sand', 'topsoil_calc', 'sod_turf', 'grass_seed'],
  concrete_calc: ['concrete_calc', 'fence_post', 'paver_masonry', 'cmu_block'],
  paver_masonry: ['paver_masonry', 'cmu_block', 'decomposed_granite', 'retaining_wall'],
  paver_base: ['paver_masonry', 'decomposed_granite', 'gravel_aggregate', 'crushed_stone'],
  cmu_block: ['cmu_block', 'paver_masonry', 'concrete_calc', 'retaining_wall'],
  retaining_wall: ['retaining_wall', 'crushed_stone', 'paver_masonry', 'cmu_block'],
  sod_turf: ['sod_turf', 'grass_seed', 'lawn_leveling_sand', 'topsoil_calc'],
  grass_seed: ['grass_seed', 'sod_turf', 'lawn_leveling_sand', 'topsoil_calc'],
  fence_post: ['fence_post', 'concrete_calc', 'crushed_stone'],
  pine_straw: ['pine_straw', 'mulch_soil', 'playground_mulch', 'raised_bed_soil'],
  playground_mulch: ['playground_mulch', 'mulch_soil', 'pine_straw', 'gravel_aggregate'],
  fabric_cut: ['fabric_cut', 'upholstery_cushions', 'quilt_backing'],
  curtains_drapery: ['curtains_drapery', 'wallpaper_calc', 'fabric_cut'],
  quilt_backing: ['quilt_backing', 'fabric_cut', 'curtains_drapery'],
  upholstery_cushions: ['upholstery_cushions', 'fabric_cut', 'curtains_drapery'],
  wallpaper_calc: ['wallpaper_calc', 'curtains_drapery', 'fabric_cut'],
};

export const SEOGuideSection: React.FC<SEOGuideSectionProps> = ({
  seo,
  calculatorId,
  seoKey,
  subType,
  onSelectGuide,
  onNavigate,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(prev => (prev === idx ? null : idx));
  };

  const matchingEntry = Object.entries(SEO_PAGES).find(([_, p]) => p.slug === seo.slug);
  const resolvedSeoKey = seoKey || (matchingEntry ? matchingEntry[0] : '') || calculatorId || '';
  const imgMeta =
    CALCULATOR_IMAGES[resolvedSeoKey] ||
    (calculatorId ? CALCULATOR_IMAGES[calculatorId] : undefined);

  const matchingGuides: GuideArticle[] = useMemo(() => {
    const uniqueGuides = Array.from(
      new Map(Object.values(GUIDES_DATA).map((g) => [g.slug, g])).values()
    );
    const targetKeys = [
      resolvedSeoKey,
      subType || '',
      calculatorId || '',
      ...(RELATED_CALC_GUIDE_FALLBACKS[resolvedSeoKey] || []),
      ...(calculatorId ? RELATED_CALC_GUIDE_FALLBACKS[calculatorId] || [] : []),
    ].filter(Boolean);

    const ordered: GuideArticle[] = [];
    const seen = new Set<string>();
    for (const key of targetKeys) {
      for (const guide of uniqueGuides) {
        if (!seen.has(guide.slug) && (guide.calculatorId === key || guide.imageKey === key)) {
          ordered.push(guide);
          seen.add(guide.slug);
          if (ordered.length >= 3) break;
        }
      }
      if (ordered.length >= 3) break;
    }
    return ordered;
  }, [resolvedSeoKey, subType, calculatorId]);

  return (
    <section className="mt-12 space-y-8 border-t border-slate-200 pt-10 text-slate-800">
      {/* Mid-content AdSlot */}
      <AdSlot format="auto" label="Advertisement" />

      {/* Guide Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
            <BookOpen className="w-4 h-4" />
            <span>Calculation Methodology &amp; Guide</span>
          </div>
          <a
            href="/guides"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('guides', 'guides');
              }
            }}
            className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 hover:underline flex items-center gap-1 whitespace-nowrap"
          >
            <span>Browse all guides &rarr;</span>
          </a>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight text-balance">
          Calculation Guide &amp; Formula: {seo.h1}
        </h2>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          {seo.lead}
        </p>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-1">
          <span>
            Reviewed by <strong className="text-slate-700 font-semibold">Material Yardage Estimating Team</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>ASTM &amp; ACI Reference Standards</span>
          <span aria-hidden="true">·</span>
          <a
            href="/about"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('about', 'about');
              }
            }}
            className="text-emerald-800 hover:underline font-medium"
          >
            Methodology
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="/disclaimer"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('disclaimer', 'disclaimer');
              }
            }}
            className="text-emerald-800 hover:underline font-medium"
          >
            Disclaimer
          </a>
        </div>
      </div>

      {/* Real-World Application Visual Banner */}
      {imgMeta && (
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 group shadow-2xs">
          <div className="relative h-44 sm:h-56 w-full overflow-hidden">
            <img
              src={imgMeta.src}
              alt={imgMeta.alt}
              width={1024}
              height={572}
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />
            <div className="absolute bottom-3.5 left-4 right-4 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-emerald-300">{imgMeta.badge}</p>
                <p className="text-sm sm:text-base font-bold text-white mt-0.5">{imgMeta.title}</p>
                <p className="text-xs text-slate-200 mt-0.5 line-clamp-1">{imgMeta.caption}</p>
              </div>
              <span className="text-[11px] text-slate-200 font-medium shrink-0">
                {imgMeta.materialTips[0]}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Formula & Worked Example Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mathematical Formula Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <Calculator className="w-4 h-4 text-emerald-700" />
            <span>{seo.formula.title}</span>
          </div>
          <div className="p-3.5 bg-slate-900 text-emerald-300 font-mono text-xs rounded-xl overflow-x-auto select-all">
            {seo.formula.expression}
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {seo.formula.explanation}
          </p>
        </div>

        {/* Worked Real-World Example Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>{seo.workedExample.title}</span>
          </div>
          <p className="text-xs text-slate-700 font-medium">
            <strong>Scenario:</strong> {seo.workedExample.scenario}
          </p>
          <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside">
            {seo.workedExample.steps.map((step, idx) => (
              <li key={idx} className="leading-relaxed">{step}</li>
            ))}
          </ul>
          <div className="pt-2 border-t border-slate-200 text-xs font-bold text-emerald-950 font-mono tabular-nums">
            {seo.workedExample.result}
          </div>
        </div>
      </div>

      {/* Assumptions, Limitations & Reference Sources */}
      {(seo.assumptions?.length || seo.limitations?.length || seo.sources?.length) ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {seo.assumptions && seo.assumptions.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <h3 className="text-xs font-bold text-slate-900">Key Assumptions</h3>
              <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside leading-relaxed">
                {seo.assumptions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {seo.limitations && seo.limitations.length > 0 && (
            <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-4 space-y-2">
              <h3 className="text-xs font-bold text-amber-950">Limitations &amp; Field Checks</h3>
              <ul className="space-y-1.5 text-xs text-amber-900/90 list-disc list-inside leading-relaxed">
                {seo.limitations.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {seo.sources && seo.sources.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
              <h3 className="text-xs font-bold text-slate-900">Reference Sources</h3>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                {seo.sources.map((src, idx) => (
                  <li key={idx}>
                    <strong className="text-slate-800">{src.label}:</strong>{' '}
                    <span>{src.detail}</span>
                    {src.url && (
                      <>
                        {' '}
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-800 hover:underline font-medium"
                        >
                          Source
                        </a>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : null}

      {/* Matching Step-by-Step Field Guides */}
      {matchingGuides.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <BookOpen className="w-4 h-4 text-emerald-700" />
              <span>Recommended Deep-Dive Field Guides</span>
            </div>
            <a
              href="/guides"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('guides', 'guides');
                }
              }}
              className="text-xs font-semibold text-emerald-800 hover:underline"
            >
              All Guides &rarr;
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {matchingGuides.map((guide) => (
              <a
                key={guide.id}
                href={`/guides/${guide.slug}`}
                onClick={(e) => {
                  if (onSelectGuide) {
                    e.preventDefault();
                    onSelectGuide(guide.slug);
                  }
                }}
                className="group bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-4 flex flex-col justify-between gap-3 transition-colors shadow-2xs"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-emerald-800">{guide.clusterLabel || guide.categoryLabel}</span>
                    <span className="text-slate-400 tabular-nums">{guide.readTime}</span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-900 leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {guide.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 group-hover:translate-x-0.5 transition-transform">
                  <span>Read Field Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
          <HelpCircle className="w-5 h-5 text-emerald-700" />
          <h3>Frequently Asked Questions</h3>
        </div>
        <p className="text-xs text-slate-500">
          Answers to common questions regarding measuring, ordering allowances, and material specifications.
        </p>

        <div className="space-y-3">
          {seo.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full py-3.5 px-4 text-left flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm text-slate-900 hover:text-emerald-800 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Leaderboard AdSlot */}
      <AdSlot format="horizontal" label="Advertisement" />
    </section>
  );
};
