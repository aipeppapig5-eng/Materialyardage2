import React, { useState, useMemo } from 'react';
import { GUIDES_DATA, TOPIC_CLUSTER_META, TopicClusterId } from '../../data/guidesData';
import { CALCULATOR_IMAGES } from '../../data/uiImages';
import { EDITORIAL_UPDATES } from '../../data/editorialUpdates';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Search,
} from 'lucide-react';

interface GuidesHubPageProps {
  onSelectGuide: (slug: string) => void;
  onSelectCalculator: (calculatorId: string, slug?: string, subType?: string) => void;
}

const CLUSTER_ORDER: TopicClusterId[] = ['soil', 'landscaping', 'concrete', 'gravel', 'fabric'];

export const GuidesHubPage: React.FC<GuidesHubPageProps> = ({
  onSelectGuide,
  onSelectCalculator,
}) => {
  const [filterCluster, setFilterCluster] = useState<'all' | TopicClusterId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const guidesList = useMemo(
    () => Array.from(new Map(Object.values(GUIDES_DATA).map((g) => [g.slug, g])).values()),
    []
  );

  const clusterCounts = useMemo(() => {
    const counts: Record<TopicClusterId, number> = {
      soil: 0,
      landscaping: 0,
      concrete: 0,
      gravel: 0,
      fabric: 0,
    };
    for (const guide of guidesList) {
      if (guide.cluster in counts) {
        counts[guide.cluster] += 1;
      }
    }
    return counts;
  }, [guidesList]);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return guidesList.filter((guide) => {
      const matchesCluster = filterCluster === 'all' || guide.cluster === filterCluster;
      const matchesSearch =
        !q ||
        guide.title.toLowerCase().includes(q) ||
        guide.summary.toLowerCase().includes(q) ||
        guide.clusterLabel.toLowerCase().includes(q) ||
        guide.primaryKeyword.toLowerCase().includes(q) ||
        guide.secondaryKeywords.some((kw) => kw.toLowerCase().includes(q));
      return matchesCluster && matchesSearch;
    });
  }, [guidesList, filterCluster, searchQuery]);

  const activeClusterMeta = filterCluster !== 'all' ? TOPIC_CLUSTER_META[filterCluster] : null;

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
            <span>Engineering &amp; Textile Reference Library · Updated December 15, 2026</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
            Material Yardage Guides &amp; Calculation Reference
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Browse 27 structured field guides organized across Soil &amp; Lawns, Mulch &amp; Landscaping, Concrete &amp; Masonry, Gravel &amp; Drainage, and Fabric &amp; Decor—complete with worked math, density tables, and FAQs.
          </p>
        </div>

        {/* Search & 5-Cluster Filter Controls */}
        <div className="pt-2 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div
            className="flex items-center sm:flex-wrap gap-1.5 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
            role="tablist"
            aria-label="Filter calculation guides by topic cluster"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filterCluster === 'all'}
              onClick={() => setFilterCluster('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filterCluster === 'all'
                  ? 'bg-emerald-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
              }`}
            >
              <span>All Guides</span>
              <span
                className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                  filterCluster === 'all' ? 'text-emerald-200' : 'text-slate-400'
                }`}
              >
                {guidesList.length}
              </span>
            </button>

            {CLUSTER_ORDER.map((clusterId) => {
              const meta = TOPIC_CLUSTER_META[clusterId];
              const isSelected = filterCluster === clusterId;
              return (
                <button
                  key={clusterId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilterCluster(clusterId)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-emerald-900 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
                  }`}
                >
                  <span>{meta.shortLabel}</span>
                  <span
                    className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-emerald-200' : 'text-slate-400'
                    }`}
                  >
                    {clusterCounts[clusterId]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search guides (cubic yards, mortar, fabric...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search guides"
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Active Topic Cluster Context Banner */}
        {activeClusterMeta && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="space-y-0.5">
              <span className="font-bold text-slate-900">{activeClusterMeta.label} Cluster: </span>
              <span className="text-slate-600">{activeClusterMeta.description}</span>
            </div>
            <button
              type="button"
              onClick={() => setFilterCluster('all')}
              className="font-semibold text-emerald-800 hover:underline whitespace-nowrap self-start sm:self-center cursor-pointer"
            >
              Show all {guidesList.length} guides
            </button>
          </div>
        )}
      </header>

      {/* Guides Grid */}
      {filteredGuides.length === 0 ? (
        <div className="py-12 px-6 text-center border border-slate-200 rounded-xl bg-slate-50 space-y-3">
          <p className="text-sm font-semibold text-slate-800">No guides matched your search.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFilterCluster('all');
            }}
            className="px-4 py-2 text-xs font-semibold bg-emerald-800 text-white rounded-lg hover:bg-emerald-900 transition-colors cursor-pointer"
          >
            Show All Guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
          {filteredGuides.map((guide) => {
            const img =
              CALCULATOR_IMAGES[guide.imageKey || guide.calculatorId] ||
              CALCULATOR_IMAGES[guide.calculatorId];
            const primaryCalc = guide.companionCalculators?.[0];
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
                        alt={guide.imageAlt || img.alt}
                        width={1024}
                        height={572}
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                        loading="lazy"
                      />
                    </a>
                  )}

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-emerald-800">{guide.clusterLabel}</span>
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

                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      primaryCalc
                        ? onSelectCalculator(primaryCalc.calculatorId, primaryCalc.routePath, primaryCalc.subType)
                        : onSelectCalculator(guide.calculatorId)
                    }
                    className="text-xs font-semibold text-slate-600 hover:text-emerald-800 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Calculator className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Open Tool</span>
                  </button>

                  <a
                    href={`/guides/${guide.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectGuide(guide.slug);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors shrink-0"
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
