import React from 'react';
import {
  ArrowRight,
  Scissors,
  TreePine,
  CheckCircle,
  LayoutGrid,
} from 'lucide-react';
import { CALCULATOR_IMAGES } from '../data/uiImages';
import {
  CALCULATOR_GROUPS,
  ALL_DIRECTORY_CALCULATORS,
  CalculatorDirectoryItem,
} from '../data/calculatorsDirectory';

interface RelatedCalculatorsProps {
  currentId: string;
  currentRoutePath?: string;
  onSelectCalculator: (calculatorId: string, customRoutePath?: string, subType?: string) => void;
  onOpenConverter?: () => void;
}

const PAIRED_SLUGS_BY_ROUTE: Record<string, string[]> = {
  'topsoil-calculator': ['raised-bed-soil-calculator', 'compost-calculator', 'sod-calculator', 'grass-seed-calculator'],
  'compost-calculator': ['topsoil-calculator', 'raised-bed-soil-calculator', 'mulch-calculator', 'grass-seed-calculator'],
  'fill-dirt-calculator': ['topsoil-calculator', 'crushed-stone-calculator', 'retaining-wall-calculator', 'sod-calculator'],
  'playground-mulch-calculator': ['mulch-calculator', 'pine-straw-calculator', 'pea-gravel-calculator', 'fence-post-calculator'],
  'mulch-calculator': ['pine-straw-calculator', 'topsoil-calculator', 'raised-bed-soil-calculator', 'playground-mulch-calculator'],
  'raised-bed-soil-calculator': ['potting-soil-calculator', 'compost-calculator', 'topsoil-calculator', 'mulch-calculator'],
  'potting-soil-calculator': ['raised-bed-soil-calculator', 'compost-calculator', 'topsoil-calculator', 'mulch-calculator'],
  'pine-straw-calculator': ['mulch-calculator', 'playground-mulch-calculator', 'topsoil-calculator', 'sod-calculator'],
  'lawn-leveling-sand-calculator': ['topsoil-calculator', 'sod-calculator', 'grass-seed-calculator', 'compost-calculator'],
  'pea-gravel-calculator': ['crushed-stone-calculator', 'decomposed-granite-calculator', 'river-rock-calculator', 'paver-base-calculator'],
  'crushed-stone-calculator': ['gravel-calculator', 'paver-base-calculator', 'concrete-calculator', 'retaining-wall-calculator'],
  'decomposed-granite-calculator': ['pea-gravel-calculator', 'paving/paver', 'paver-base-calculator', 'retaining-wall-calculator'],
  'river-rock-calculator': ['pea-gravel-calculator', 'crushed-stone-calculator', 'mulch-calculator', 'retaining-wall-calculator'],
  'gravel-calculator': ['crushed-stone-calculator', 'pea-gravel-calculator', 'paver-base-calculator', 'concrete-calculator'],
  'paver-base-calculator': ['paving/paver', 'crushed-stone-calculator', 'retaining-wall-calculator', 'concrete-calculator'],
  'paving/paver': ['paver-base-calculator', 'retaining-wall-calculator', 'crushed-stone-calculator', 'masonry/block'],
  'paver-calculator': ['paver-base-calculator', 'retaining-wall-calculator', 'crushed-stone-calculator', 'masonry/block'],
  'masonry/block': ['concrete-calculator', 'retaining-wall-calculator', 'paving/paver', 'paver-base-calculator'],
  'masonry/mortar': ['masonry/block', 'concrete-calculator', 'paving/paver', 'retaining-wall-calculator'],
  'retaining-wall-calculator': ['crushed-stone-calculator', 'paver-base-calculator', 'paving/paver', 'fill-dirt-calculator'],
  'concrete-calculator': ['crushed-stone-calculator', 'fence-post-calculator', 'paving/paver', 'masonry/block'],
  'concrete/slab': ['crushed-stone-calculator', 'fence-post-calculator', 'paving/paver', 'masonry/block'],
  'sod-calculator': ['grass-seed-calculator', 'topsoil-calculator', 'lawn-leveling-sand-calculator', 'fence-post-calculator'],
  'grass-seed-calculator': ['sod-calculator', 'topsoil-calculator', 'compost-calculator', 'lawn-leveling-sand-calculator'],
  'fence-post-calculator': ['concrete-calculator', 'crushed-stone-calculator', 'sod-calculator', 'topsoil-calculator'],
  'fabric-yardage-calculator': ['curtain-fabric-calculator', 'upholstery-cushion-calculator', 'quilt-backing-binding-calculator', 'wallpaper-calculator'],
  'curtain-fabric-calculator': ['fabric-yardage-calculator', 'upholstery-cushion-calculator', 'wallpaper-calculator', 'quilt-backing-binding-calculator'],
  'quilt-backing-binding-calculator': ['fabric-yardage-calculator', 'curtain-fabric-calculator', 'upholstery-cushion-calculator', 'wallpaper-calculator'],
  'upholstery-cushion-calculator': ['fabric-yardage-calculator', 'curtain-fabric-calculator', 'quilt-backing-binding-calculator', 'wallpaper-calculator'],
  'wallpaper-calculator': ['curtain-fabric-calculator', 'upholstery-cushion-calculator', 'fabric-yardage-calculator', 'quilt-backing-binding-calculator'],
};

export const RelatedCalculators: React.FC<RelatedCalculatorsProps> = ({
  currentId,
  currentRoutePath,
  onSelectCalculator,
  onOpenConverter,
}) => {
  const cleanRoute = currentRoutePath?.replace(/^\/+|\/+$/g, '') || '';
  const currentItem =
    ALL_DIRECTORY_CALCULATORS.find((c) => cleanRoute && c.routePath === cleanRoute) ||
    ALL_DIRECTORY_CALCULATORS.find((c) => c.calculatorId === currentId);
  const currentDomain = currentItem?.domain || 'construction';

  const pairedPaths =
    PAIRED_SLUGS_BY_ROUTE[cleanRoute] ||
    (currentItem ? PAIRED_SLUGS_BY_ROUTE[currentItem.routePath] : undefined) ||
    [];

  const pairedItems = pairedPaths
    .map((path) => ALL_DIRECTORY_CALCULATORS.find((c) => c.routePath === path))
    .filter((c): c is CalculatorDirectoryItem => Boolean(c));

  const sameDomainFallback = ALL_DIRECTORY_CALCULATORS.filter(
    (c) =>
      c.domain === currentDomain &&
      c.routePath !== cleanRoute &&
      !pairedItems.some((p) => p.routePath === c.routePath)
  );

  const displayList = [...pairedItems, ...sameDomainFallback].slice(0, 4);

  const oppositeCategory = ALL_DIRECTORY_CALCULATORS.filter(
    (c) => c.domain !== currentDomain && c.actionType !== 'converter'
  ).slice(0, 3);

  const handleOpenItem = (item: CalculatorDirectoryItem) => {
    if (item.actionType === 'converter') {
      if (onOpenConverter) {
        onOpenConverter();
      } else {
        onSelectCalculator(item.calculatorId, item.routePath, item.subType);
      }
      return;
    }
    onSelectCalculator(item.calculatorId, item.routePath, item.subType);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Related Material Calculators and Complete Directory"
      className="mt-12 pt-10 border-t border-slate-200 space-y-8"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-emerald-800 mb-1">
            Up Next &amp; Related Estimation Tools
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight text-balance">
            Commonly Paired Calculators for Your Project
          </h3>
          <p className="text-xs text-slate-600 mt-1 max-w-2xl">
            Combine quantities across our full suite of 28 calculators into one consolidated Bill of Materials (BOM) with estimated delivery weights and transparent ordering allowances.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0 text-xs text-slate-500">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-700" />
          <span>Integrated BOM workflow</span>
        </div>
      </div>

      {/* Primary Recommended Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {displayList.map((item) => {
          const isFabric = item.domain === 'fabric';
          const imgMeta =
            (item.seoKey ? CALCULATOR_IMAGES[item.seoKey] : undefined) ||
            CALCULATOR_IMAGES[item.calculatorId];
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleOpenItem(item);
              }}
              className="group relative bg-white border border-slate-200 hover:border-emerald-500 rounded-2xl p-4 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
            >
              <div>
                {imgMeta && (
                  <div className="relative h-28 w-full rounded-xl overflow-hidden mb-3 border border-slate-200/80 bg-slate-100">
                    <img
                      src={imgMeta.src}
                      alt={imgMeta.alt}
                      width={1024}
                      height={572}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-emerald-800">
                    <span>{imgMeta?.badge || item.group}</span>
                    {isFabric ? (
                      <Scissors className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    ) : (
                      <TreePine className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    )}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-900 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end text-xs">
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 group-hover:translate-x-0.5 transition-transform">
                  <span>Open Calculator</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </a>
          );
        })}
      </div>

      {/* Cross-Domain Exploration Banner */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-emerald-800 shadow-2xs shrink-0">
            {currentDomain === 'fabric' ? (
              <TreePine className="w-5 h-5" />
            ) : (
              <Scissors className="w-5 h-5" />
            )}
          </div>
          <div>
            <h5 className="text-xs font-bold text-slate-900">
              {currentDomain === 'fabric'
                ? 'Also Planning Outdoor Renovations?'
                : 'Also Working on Interior Decor or Sewing?'}
            </h5>
            <p className="text-[11px] text-slate-500">
              {currentDomain === 'fabric'
                ? 'Calculate topsoil, mulch cubic yards, concrete bags, gravel tonnage, and pavers in our Landscaping Suite.'
                : 'Plan fabric yardage, curtains with drop allowances, quilt backing seams, and box cushions.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-stretch md:self-auto shrink-0">
          {oppositeCategory.map((opp) => (
            <a
              key={opp.id}
              href={opp.href}
              onClick={(e) => {
                e.preventDefault();
                handleOpenItem(opp);
              }}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-emerald-600 hover:text-emerald-800 text-slate-700 transition-colors shadow-2xs"
            >
              {opp.shortLabel}
            </a>
          ))}
        </div>
      </div>

      {/* Complete 28-Calculator Directory Visible on Every Calculator Page */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-2xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-emerald-700 shrink-0" />
            <h4 className="text-sm font-bold text-slate-900">
              All {ALL_DIRECTORY_CALCULATORS.length} Material Yardage Calculators
            </h4>
          </div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onSelectCalculator('home', '');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs font-semibold text-emerald-800 hover:underline"
          >
            Browse full visual directory &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CALCULATOR_GROUPS.map((group) => (
            <div key={group.id} className="space-y-2">
              <div className="text-xs font-bold text-slate-800 border-b border-slate-100 pb-1 flex items-center justify-between">
                <span>{group.heading}</span>
                <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                  {group.items.length}
                </span>
              </div>
              <ul className="space-y-1">
                {group.items.map((calc) => {
                  const isActive =
                    cleanRoute === calc.routePath ||
                    (!cleanRoute && currentId === calc.calculatorId && !calc.subType);
                  return (
                    <li key={calc.id}>
                      <a
                        href={calc.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleOpenItem(calc);
                        }}
                        className={`flex items-center justify-between gap-2 px-2 py-1 rounded-md text-xs transition-colors ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-900 font-bold'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-800'
                        }`}
                      >
                        <span className="truncate">{calc.title}</span>
                        {isActive && (
                          <span className="text-[10px] font-semibold text-emerald-800 shrink-0">
                            Current
                          </span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
