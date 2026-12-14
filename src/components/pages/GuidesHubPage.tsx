import React, { useState } from 'react';
import { GUIDES_DATA } from '../../data/guidesData';
import { CALCULATOR_IMAGES } from '../../data/uiImages';
import { EDITORIAL_UPDATES } from '../../data/editorialUpdates';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Search,
  TreePine,
  Scissors,
} from 'lucide-react';

interface GuidesHubPageProps {
  onSelectGuide: (slug: string) => void;
  onSelectCalculator: (calculatorId: string, slug?: string) => void;
}

export const GuidesHubPage: React.FC<GuidesHubPageProps> = ({
  onSelectGuide,
  onSelectCalculator,
}) => {
  const [filterCategory, setFilterCategory] = useState<'all' | 'construction' | 'fabric'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const guidesList = Array.from(
    new Map(Object.values(GUIDES_DATA).map((g) => [g.slug, g])).values()
  );
  const constructionCount = guidesList.filter((g) => g.category === 'construction').length;
  const fabricCount = guidesList.filter((g) => g.category === 'fabric').length;

  const filteredGuides = guidesList.filter((guide) => {
    const matchesCategory = filterCategory === 'all' || guide.category === filterCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      guide.title.toLowerCase().includes(q) ||
      guide.summary.toLowerCase().includes(q) ||
      guide.categoryLabel.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10 text-slate-800">
      {/* Breadcrumb & Editorial Header */}
      <header className="border-b border-slate-200 pb-7 space-y-5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onSelectCalculator('home', '');
            }}
            className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:text-emerald-950 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Calculators</span>
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-slate-600">Guides Library</span>
        </nav>

        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
            <BookOpen className="w-4 h-4" />
            <span>Engineering &amp; Textile Reference Library</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
            Material Yardage Guides &amp; Calculation Reference
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            In-depth formulas, bulk aggregate density tables, concrete bag yields, fabric bolt widths, and step-by-step contractor measuring walkthroughs.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="pt-2 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div
            className="inline-flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter calculation guides by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filterCategory === 'all'}
              onClick={() => setFilterCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filterCategory === 'all'
                  ? 'bg-emerald-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
              }`}
            >
              <span>All Guides</span>
              <span
                className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                  filterCategory === 'all' ? 'text-emerald-200' : 'text-slate-400'
                }`}
              >
                {guidesList.length}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filterCategory === 'construction'}
              onClick={() => setFilterCategory('construction')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filterCategory === 'construction'
                  ? 'bg-emerald-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
              }`}
            >
              <TreePine className="w-3.5 h-3.5" />
              <span>Landscaping &amp; Construction</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  filterCategory === 'construction' ? 'text-emerald-200' : 'text-slate-400'
                }`}
              >
                {constructionCount}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filterCategory === 'fabric'}
              onClick={() => setFilterCategory('fabric')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filterCategory === 'fabric'
                  ? 'bg-emerald-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Sewing &amp; Decor</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  filterCategory === 'fabric' ? 'text-emerald-200' : 'text-slate-400'
                }`}
              >
                {fabricCount}
              </span>
            </button>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search guides (cubic yards, bags, curtains...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search guides"
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden"
            />
          </div>
        </div>
      </header>

      {/* Guides Grid */}
      {filteredGuides.length === 0 ? (
        <div className="py-12 px-6 text-center border border-slate-200 rounded-xl bg-slate-50 space-y-3">
          <p className="text-sm font-semibold text-slate-800">No guides matched your search.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFilterCategory('all');
            }}
            className="px-4 py-2 text-xs font-semibold bg-emerald-800 text-white rounded-lg hover:bg-emerald-900 transition-colors cursor-pointer"
          >
            Show All Guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
          {filteredGuides.map((guide) => {
            const img = CALCULATOR_IMAGES[guide.calculatorId];
            return (
              <article
                key={guide.id}
                className="group bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  {img && (
                    <a
                      href={`/guides/${guide.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectGuide(guide.slug);
                      }}
                      className="block relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                        loading="lazy"
                      />
                    </a>
                  )}

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-emerald-800">{guide.categoryLabel}</span>
                    <span className="text-slate-400 font-medium tabular-nums">{guide.readTime}</span>
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-slate-900 group-hover:text-emerald-900 transition-colors leading-snug">
                      <a
                        href={`/guides/${guide.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectGuide(guide.slug);
                        }}
                      >
                        {guide.title}
                      </a>
                    </h2>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
                      {guide.summary}
                    </p>
                  </div>

                  {/* Clean Key Formula Reference Line */}
                  <div className="pt-3 border-t border-slate-100 space-y-1">
                    <div className="text-[11px] font-semibold text-slate-700">Key Formula Note</div>
                    <p className="truncate text-slate-500 font-mono text-[11px] tabular-nums">
                      {guide.keyTakeaways[0]}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectCalculator(guide.calculatorId)}
                    className="text-xs font-semibold text-slate-600 hover:text-emerald-800 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Calculator className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Open Tool</span>
                  </button>

                  <a
                    href={`/guides/${guide.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectGuide(guide.slug);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Editorial Curation Log */}
      <section className="border-t border-slate-200 pt-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Recent Guide &amp; Material Data Updates
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Ongoing audits of ASTM aggregate tables, concrete bag yields, and textile specs · Published by Siva Kumar U (India).
            </p>
          </div>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onSelectCalculator('about', 'about');
            }}
            className="text-xs font-semibold text-emerald-800 hover:underline whitespace-nowrap shrink-0"
          >
            Review methodology &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EDITORIAL_UPDATES.map((item) => (
            <div key={item.isoDate} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center gap-2 text-xs text-slate-500">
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
    </main>
  );
};
