import React, { useMemo, useState } from 'react';
import {
  Search,
  X,
  ArrowRight,
  BookOpen,
  Scale,
  ArrowRightLeft,
  Printer,
  FolderKanban,
  ShoppingBag,
  Calculator,
  Compass,
  Code2,
} from 'lucide-react';
import { CALCULATOR_IMAGES } from '../../data/uiImages';
import { GUIDES_DATA, TopicClusterId } from '../../data/guidesData';
import {
  CALCULATOR_GROUPS,
  CalculatorDirectoryItem,
  DirectoryGroupId,
} from '../../data/calculatorsDirectory';
import { AdSlot } from '../AdSlot';

export interface HomePageProps {
  onSelectCalculator: (calculatorId: string, customRoutePath?: string, subType?: string) => void;
  onSelectGuide: (slug: string) => void;
  onOpenConverter: () => void;
  onOpenReference: () => void;
  onOpenComparison: () => void;
  onOpenPrintSheet: () => void;
  onOpenBOM: () => void;
  onOpenProjectManager: () => void;
  onOpenEmbed: () => void;
  bomCount: number;
  projectsCount: number;
  activeProjectName?: string;
  homeFilterResetKey?: number;
}

interface HomeCardItem {
  id: string;
  calculatorId: string;
  title: string;
  subtitle: string;
  href: string;
  routePath: string;
  subType?: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  keywords: string;
  actionType?: 'converter';
}

const IMAGE_POSITION_OVERRIDES: Record<string, string> = {
  grass_seed: 'object-bottom',
  gravel_hub: 'object-top',
};

function mapDirectoryGroupToCards(groupId: DirectoryGroupId): HomeCardItem[] {
  const group = CALCULATOR_GROUPS.find((g) => g.id === groupId);
  if (!group) return [];
  return group.items.map((item: CalculatorDirectoryItem) => {
    const imgMeta =
      (item.seoKey ? CALCULATOR_IMAGES[item.seoKey] : undefined) ||
      CALCULATOR_IMAGES[item.calculatorId];
    return {
      id: item.id,
      calculatorId: item.calculatorId,
      title: item.title,
      subtitle: item.subtitle,
      href: item.href,
      routePath: item.routePath,
      subType: item.subType,
      imageSrc: imgMeta?.src || CALCULATOR_IMAGES.mulch_soil.src,
      imageAlt: imgMeta?.alt || item.title,
      imagePosition: IMAGE_POSITION_OVERRIDES[item.id] || 'object-center',
      keywords: item.keywords,
      actionType: item.actionType,
    };
  });
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectCalculator,
  onSelectGuide,
  onOpenConverter,
  onOpenReference,
  onOpenComparison,
  onOpenPrintSheet,
  onOpenBOM,
  onOpenProjectManager,
  onOpenEmbed,
  bomCount,
  projectsCount,
  activeProjectName = 'My Material Estimate',
  homeFilterResetKey = 0,
}) => {
  type CategoryFilter = 'all' | DirectoryGroupId;

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [guideCategory, setGuideCategory] = useState<'all' | TopicClusterId>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    if (homeFilterResetKey > 0) {
      setSearchQuery('');
      setActiveCategory('all');
    }
  }, [homeFilterResetKey]);

  const soilGardenCards = useMemo(() => mapDirectoryGroupToCards('soil'), []);
  const gravelStoneCards = useMemo(() => mapDirectoryGroupToCards('gravel'), []);
  const mulchGroundCards = useMemo(() => mapDirectoryGroupToCards('mulch'), []);
  const lawnFenceCards = useMemo(() => mapDirectoryGroupToCards('lawn'), []);
  const constructionCards = useMemo(() => mapDirectoryGroupToCards('concrete'), []);
  const fabricCards = useMemo(() => mapDirectoryGroupToCards('fabric'), []);

  const totalCalculatorsCount = CALCULATOR_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  const categoryTabs: { id: CategoryFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Calculators', count: totalCalculatorsCount },
    ...CALCULATOR_GROUPS.map((g) => ({
      id: g.id as CategoryFilter,
      label: g.shortHeading,
      count: g.items.length,
    })),
  ];

  const allCards = useMemo(
    () => [
      ...soilGardenCards,
      ...gravelStoneCards,
      ...mulchGroundCards,
      ...lawnFenceCards,
      ...constructionCards,
      ...fabricCards,
    ],
    [
      soilGardenCards,
      gravelStoneCards,
      mulchGroundCards,
      lawnFenceCards,
      constructionCards,
      fabricCards,
    ]
  );

  const allGuides = useMemo(
    () => Array.from(new Map(Object.values(GUIDES_DATA).map((g) => [g.slug, g])).values()),
    []
  );

  const query = searchQuery.trim().toLowerCase();

  const matchingCards = useMemo(() => {
    if (!query) return [];
    return allCards.filter(
      (c) =>
        c.title.toLowerCase().includes(query) ||
        c.subtitle.toLowerCase().includes(query) ||
        c.keywords.toLowerCase().includes(query)
    );
  }, [allCards, query]);

  const matchingGuides = useMemo(() => {
    if (!query) return [];
    return allGuides.filter(
      (g) =>
        g.title.toLowerCase().includes(query) ||
        g.summary.toLowerCase().includes(query) ||
        g.clusterLabel.toLowerCase().includes(query) ||
        g.primaryKeyword.toLowerCase().includes(query) ||
        g.secondaryKeywords.some((k) => k.toLowerCase().includes(query))
    );
  }, [allGuides, query]);

  const handleCardClick = (e: React.MouseEvent, card: HomeCardItem) => {
    e.preventDefault();
    if (card.actionType === 'converter') {
      onOpenConverter();
      return;
    }
    onSelectCalculator(card.calculatorId, card.routePath, card.subType);
  };

  const renderCard = (card: HomeCardItem) => {
    const imgBroken = failedImages[card.id];
    return (
      <a
        key={card.id}
        href={card.href}
        onClick={(e) => handleCardClick(e, card)}
        className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-xl"
      >
        <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200/90 transition-colors group-hover:border-emerald-600/60">
          {!imgBroken ? (
            <img
              src={card.imageSrc}
              alt={card.imageAlt}
              width={1024}
              height={572}
              decoding="async"
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setFailedImages((prev) => ({ ...prev, [card.id]: true }))}
              className={`w-full h-full object-cover ${
                card.imagePosition || 'object-center'
              } transition-transform duration-300 group-hover:scale-[1.03]`}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-100 to-emerald-50 flex flex-col items-center justify-center p-4 text-center">
              <Calculator className="w-7 h-7 text-emerald-700 mb-1.5" />
              <span className="text-xs font-semibold text-slate-700">{card.title}</span>
            </div>
          )}
        </div>
        <div className="mt-2.5 px-0.5">
          <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 group-hover:text-emerald-800 transition-colors flex items-center justify-between gap-2">
            <span>{card.title}</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-emerald-700 transition-all shrink-0" />
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 leading-snug">{card.subtitle}</p>
        </div>
      </a>
    );
  };

  return (
    <main className="flex-1 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Centered Hero, Search & Interactive Category Filter */}
        <section className="text-center space-y-4">
          <p className="text-xs sm:text-sm font-semibold text-emerald-800 tracking-tight">
            MaterialYardage.com
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
            Free Material Calculators for Every Project
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Calculate material quantities, estimate project costs and plan your next project with confidence.
          </p>

          <div className="max-w-2xl mx-auto pt-2 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search calculators, materials and guides..."
                aria-label="Search calculators, materials and guides"
                className="w-full pl-11 pr-10 py-3 text-sm bg-slate-100/90 hover:bg-slate-100 focus:bg-white border border-slate-200 focus:border-emerald-700 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-700/15 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded-md cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {!query && (
              <div className="space-y-3 pt-1">
                <div
                  className="flex items-center sm:flex-wrap sm:justify-center gap-1.5 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
                  role="tablist"
                  aria-label="Filter calculator categories"
                >
                  {categoryTabs.map((tab) => {
                    const isActive = activeCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(tab.id)}
                        className={`px-3 py-2 sm:py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-emerald-900 text-white shadow-2xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                        }`}
                      >
                        <span>{tab.label}</span>
                        <span
                          className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                            isActive ? 'text-emerald-200' : 'text-slate-400'
                          }`}
                        >
                          {tab.count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
                  <span className="font-medium text-slate-400">Popular:</span>
                  {[
                    { label: 'Topsoil', id: 'mulch_soil', path: 'topsoil-calculator', subType: 'topsoil' },
                    { label: 'Raised Bed Soil', id: 'raised_bed_soil', path: 'raised-bed-soil-calculator' },
                    { label: 'Pea Gravel', id: 'gravel_aggregate', path: 'pea-gravel-calculator', subType: 'pea_gravel' },
                    { label: 'Concrete Slab', id: 'concrete_calc', path: 'concrete-calculator' },
                    { label: 'Mulch', id: 'mulch_soil', path: 'mulch-calculator', subType: 'mulch' },
                    { label: 'Fabric Yardage', id: 'fabric_cut', path: 'fabric-yardage-calculator' },
                  ].map((item) => (
                    <a
                      key={item.path}
                      href={`/${item.path}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectCalculator(item.id, item.path, item.subType);
                      }}
                      className="font-semibold text-emerald-800 hover:text-emerald-950 hover:underline transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {bomCount > 0 && !query && (
            <div className="max-w-3xl mx-auto pt-2">
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-left">
                <div className="flex items-center gap-2 min-w-0">
                  <ShoppingBag className="w-4 h-4 text-emerald-800 shrink-0" />
                  <span className="text-slate-700 truncate">
                    Active project: <strong className="text-slate-900">{activeProjectName}</strong>{' '}
                    <span className="text-emerald-800 font-semibold tabular-nums">
                      ({bomCount} {bomCount === 1 ? 'item' : 'items'} in BOM)
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={onOpenBOM}
                    className="font-semibold text-emerald-900 hover:underline cursor-pointer"
                  >
                    Review BOM
                  </button>
                  <span aria-hidden="true" className="text-emerald-300">·</span>
                  <button
                    type="button"
                    onClick={onOpenPrintSheet}
                    className="font-semibold text-slate-700 hover:text-slate-900 hover:underline cursor-pointer"
                  >
                    Print Spec Sheet
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Live Search Results Mode */}
        {query ? (
          <section className="space-y-8 border-t border-slate-200 pt-8" aria-label="Search results">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-slate-900">
                Search Results for "{searchQuery.trim()}"
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline cursor-pointer"
              >
                Show all sections
              </button>
            </div>

            {matchingCards.length === 0 && matchingGuides.length === 0 ? (
              <div className="py-12 px-6 text-center border border-slate-200 rounded-xl bg-slate-50/70 space-y-3">
                <p className="text-sm font-semibold text-slate-800">
                  No matching calculators or guides found.
                </p>
                <p className="text-xs text-slate-500">
                  Try searching for topsoil, raised bed, pea gravel, pine straw, grass seed, fence post, concrete, or curtains.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 text-xs font-semibold bg-emerald-800 text-white rounded-lg hover:bg-emerald-900 transition-colors cursor-pointer"
                >
                  Browse All Calculators
                </button>
              </div>
            ) : (
              <>
                {matchingCards.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-500 tracking-wide">
                      Calculators ({matchingCards.length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
                      {matchingCards.map(renderCard)}
                    </div>
                  </div>
                )}

                {matchingGuides.length > 0 && (
                  <div className="space-y-4 pt-6 border-t border-slate-200">
                    <h3 className="text-xs font-bold text-slate-500 tracking-wide">
                      Project Guides ({matchingGuides.length})
                    </h3>
                    <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                      {matchingGuides.map((guide) => (
                        <a
                          key={guide.id}
                          href={`/guides/${guide.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectGuide(guide.slug);
                          }}
                          className="block p-4 hover:bg-slate-50 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <h4 className="text-sm font-bold text-slate-900">{guide.title}</h4>
                              <p className="text-xs text-slate-500 mt-1">
                                {guide.categoryLabel} · {guide.readTime}
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-emerald-700 shrink-0" />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </section>
        ) : (
          <>
            {/* 1. Bulk Soil & Garden Beds */}
            {(activeCategory === 'all' || activeCategory === 'soil') && (
              <section id="landscaping-materials" className="border-t border-slate-200 pt-8 space-y-6 scroll-mt-20">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    1. Bulk Soil &amp; Garden Beds
                  </h2>
                  <div className="flex items-center gap-3 text-xs text-slate-500 whitespace-nowrap tabular-nums">
                    <span>6 calculators</span>
                    {activeCategory !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setActiveCategory('all')}
                        className="font-semibold text-emerald-800 hover:underline cursor-pointer"
                      >
                        Show all 28
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
                  {soilGardenCards.map(renderCard)}
                </div>
              </section>
            )}

            {/* 2. Gravel, Stone & Hardscaping */}
            {(activeCategory === 'all' || activeCategory === 'gravel') && (
              <section id="gravel-hardscaping" className="border-t border-slate-200 pt-8 space-y-6 scroll-mt-20">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    2. Gravel, Stone &amp; Hardscaping
                  </h2>
                  <div className="flex items-center gap-3 text-xs text-slate-500 whitespace-nowrap tabular-nums">
                    <span>6 calculators</span>
                    {activeCategory !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setActiveCategory('all')}
                        className="font-semibold text-emerald-800 hover:underline cursor-pointer"
                      >
                        Show all 28
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
                  {gravelStoneCards.map(renderCard)}
                </div>
              </section>
            )}

            {/* 3. Mulch & Ground Cover */}
            {(activeCategory === 'all' || activeCategory === 'mulch') && (
              <section id="mulch-ground-cover" className="border-t border-slate-200 pt-8 space-y-6 scroll-mt-20">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    3. Mulch &amp; Ground Cover
                  </h2>
                  <div className="flex items-center gap-3 text-xs text-slate-500 whitespace-nowrap tabular-nums">
                    <span>3 calculators</span>
                    {activeCategory !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setActiveCategory('all')}
                        className="font-semibold text-emerald-800 hover:underline cursor-pointer"
                      >
                        Show all 28
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
                  {mulchGroundCards.map(renderCard)}
                </div>
              </section>
            )}

            {/* 4. Lawn, Sod & Fencing */}
            {(activeCategory === 'all' || activeCategory === 'lawn') && (
              <section id="lawn-sod-fencing" className="border-t border-slate-200 pt-8 space-y-6 scroll-mt-20">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    4. Lawn, Sod &amp; Fencing
                  </h2>
                  <div className="flex items-center gap-3 text-xs text-slate-500 whitespace-nowrap tabular-nums">
                    <span>3 calculators</span>
                    {activeCategory !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setActiveCategory('all')}
                        className="font-semibold text-emerald-800 hover:underline cursor-pointer"
                      >
                        Show all 28
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
                  {lawnFenceCards.map(renderCard)}
                </div>
              </section>
            )}

            {/* 5. Concrete & Masonry Construction */}
            {(activeCategory === 'all' || activeCategory === 'concrete') && (
              <section id="construction-materials" className="border-t border-slate-200 pt-8 space-y-6 scroll-mt-20">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    5. Concrete &amp; Masonry Construction
                  </h2>
                  <div className="flex items-center gap-3 text-xs text-slate-500 whitespace-nowrap tabular-nums">
                    <span>4 calculators</span>
                    {activeCategory !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setActiveCategory('all')}
                        className="font-semibold text-emerald-800 hover:underline cursor-pointer"
                      >
                        Show all 28
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
                  {constructionCards.map(renderCard)}
                </div>
              </section>
            )}

            {/* 6. Fabric & Sewing */}
            {(activeCategory === 'all' || activeCategory === 'fabric') && (
              <section id="fabric-sewing" className="border-t border-slate-200 pt-8 space-y-6 scroll-mt-20">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    6. Fabric &amp; Sewing
                  </h2>
                  <div className="flex items-center gap-3 text-xs text-slate-500 whitespace-nowrap tabular-nums">
                    <span>6 tools</span>
                    {activeCategory !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setActiveCategory('all')}
                        className="font-semibold text-emerald-800 hover:underline cursor-pointer"
                      >
                        Show all 28
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
                  {fabricCards.map(renderCard)}
                </div>
              </section>
            )}

            {/* Responsive Mid-Page AdSense Placement */}
            <AdSlot format="auto" label="Advertisement" />

            {/* Multi-Zone Project Starter Workflows */}
            <section id="project-workflows" className="border-t border-slate-200 pt-8 space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  Common Multi-Material Project Workflows
                </h2>
                <button
                  type="button"
                  onClick={onOpenBOM}
                  className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 whitespace-nowrap flex items-center gap-1 cursor-pointer"
                >
                  <span>Open Project BOM</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    title: 'Backyard Paver Patio & Fire Pit',
                    summary: 'Size patio pavers, 4" compacted gravel base, bedding sand, and wall blocks together.',
                    steps: [
                      { label: 'Pavers', id: 'paver_masonry', path: 'paving/paver', subType: 'pavers' },
                      { label: 'Gravel Base', id: 'gravel_aggregate', path: 'crushed-stone-calculator', subType: 'crushed_stone' },
                      { label: 'Retaining Wall', id: 'retaining_wall', path: 'retaining-wall-calculator' },
                    ],
                  },
                  {
                    title: 'Raised Bed Vegetable Garden',
                    summary: 'Combine Mel’s Mix soil ratios, compost top-ups, and surrounding bark mulch paths.',
                    steps: [
                      { label: 'Raised Bed', id: 'raised_bed_soil', path: 'raised-bed-soil-calculator' },
                      { label: 'Compost', id: 'mulch_soil', path: 'compost-calculator', subType: 'compost' },
                      { label: 'Mulch Paths', id: 'mulch_soil', path: 'mulch-calculator', subType: 'mulch' },
                    ],
                  },
                  {
                    title: 'Privacy Fence & Full Lawn Prep',
                    summary: 'Plan fence posts, 50/80-lb concrete bags, leveling topsoil, and sod or grass seed.',
                    steps: [
                      { label: 'Fence & Bags', id: 'fence_post', path: 'fence-post-calculator' },
                      { label: 'Topsoil', id: 'mulch_soil', path: 'topsoil-calculator', subType: 'topsoil' },
                      { label: 'Sod Pallets', id: 'sod_turf', path: 'sod-calculator' },
                    ],
                  },
                  {
                    title: 'Living Room Drapery & Seating',
                    summary: 'Calculate double-hem curtains, box sofa cushions with welt piping, and accent walls.',
                    steps: [
                      { label: 'Curtains', id: 'curtains_drapery', path: 'curtain-fabric-calculator' },
                      { label: 'Cushions', id: 'upholstery_cushions', path: 'upholstery-cushion-calculator' },
                      { label: 'Wallpaper', id: 'wallpaper_calc', path: 'wallpaper-calculator' },
                    ],
                  },
                ].map((workflow) => (
                  <div
                    key={workflow.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-bold text-slate-900">{workflow.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{workflow.summary}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-200/80">
                      {workflow.steps.map((step) => (
                        <a
                          key={step.label}
                          href={`/${step.path}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectCalculator(step.id, step.path, step.subType);
                          }}
                          className="px-2.5 py-1 text-[11px] font-semibold bg-white border border-slate-200 hover:border-emerald-600 hover:text-emerald-800 text-slate-700 rounded-md transition-colors"
                        >
                          {step.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. Material Reference Centre */}
            <section id="reference-centre" className="border-t border-slate-200 pt-8 space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  7. Material Reference Centre
                </h2>
                <span className="text-xs text-slate-500">Engineering tables &amp; workspace tools</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <a
                  href="/reference/material-density-chart"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenReference();
                  }}
                  className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 hover:border-emerald-600/60 hover:bg-slate-50/60 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Scale className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">
                        Material Density &amp; Weight Chart
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        Tons per cubic yard and tonnes per cubic meter
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </a>

                <a
                  href="/reference/conversion-tables"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenConverter();
                  }}
                  className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 hover:border-emerald-600/60 hover:bg-slate-50/60 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ArrowRightLeft className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">
                        Unit Conversion Tables
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        Cubic yards, cubic feet, liters, meters and bags
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </a>

                <a
                  href="/materials"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenComparison();
                  }}
                  className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 hover:border-emerald-600/60 hover:bg-slate-50/60 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Calculator className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">
                        Side-by-Side Material Comparison
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        Compare pine bark, cedar mulch, gravel, soil and sand
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={onOpenBOM}
                  className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 hover:border-emerald-600/60 hover:bg-slate-50/60 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ShoppingBag className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">
                        Multi-Zone Project BOM ({bomCount} items)
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        Combined cost sheet, delivery estimator and CSV export
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onOpenPrintSheet}
                  className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 hover:border-emerald-600/60 hover:bg-slate-50/60 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Printer className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">
                        Print Job-Site Specification Sheet
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        Clean supplier order checklist across {projectsCount} saved projects
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onOpenProjectManager}
                  className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 hover:border-emerald-600/60 hover:bg-slate-50/60 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FolderKanban className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">
                        Saved Projects ({projectsCount})
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        Switch, duplicate, import or export saved project estimates
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              </div>
            </section>

            {/* 8. Project Planning Guides */}
            <section id="project-guides" className="border-t border-slate-200 pt-8 space-y-5 scroll-mt-20">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    8. Project Planning Guides
                  </h2>
                  <a
                    href="/guides"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCalculator('guides', 'guides');
                    }}
                    className="sm:hidden text-xs font-semibold text-emerald-800 hover:text-emerald-950 whitespace-nowrap flex items-center gap-1"
                  >
                    <span>All {allGuides.length}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <div className="flex items-center gap-1 overflow-x-auto no-scrollbar" role="tablist" aria-label="Filter project guides">
                    {[
                      { id: 'all', label: 'Featured' },
                      { id: 'soil', label: 'Soil' },
                      { id: 'landscaping', label: 'Landscaping' },
                      { id: 'concrete', label: 'Concrete' },
                      { id: 'gravel', label: 'Gravel' },
                      { id: 'fabric', label: 'Fabric' },
                    ].map((gTab) => (
                      <button
                        key={gTab.id}
                        type="button"
                        role="tab"
                        aria-selected={guideCategory === gTab.id}
                        onClick={() => setGuideCategory(gTab.id as typeof guideCategory)}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                          guideCategory === gTab.id
                            ? 'bg-emerald-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                        }`}
                      >
                        {gTab.label}
                      </button>
                    ))}
                  </div>
                  <a
                    href="/guides"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCalculator('guides', 'guides');
                    }}
                    className="hidden sm:flex text-xs font-semibold text-emerald-800 hover:text-emerald-950 whitespace-nowrap items-center gap-1"
                  >
                    <span>Browse all {allGuides.length} guides</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {(guideCategory === 'all'
                  ? allGuides.slice(0, 8)
                  : allGuides.filter((g) => g.cluster === guideCategory)
                ).map((guide) => (
                  <a
                    key={guide.id}
                    href={`/guides/${guide.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectGuide(guide.slug);
                    }}
                    className="flex items-center justify-between gap-4 p-4 hover:bg-slate-50 transition-colors group"
                  >
                    <div className="min-w-0 space-y-1">
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                        {guide.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-1">{guide.summary}</p>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400">
                        <span>{guide.clusterLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{guide.readTime}</span>
                      </div>
                    </div>
                    <BookOpen className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 shrink-0 transition-colors" />
                  </a>
                ))}
              </div>
            </section>

            {/* 9. How Our Calculations Work */}
            <section id="how-calculations-work" className="border-t border-slate-200 pt-8 space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  9. How Our Calculations Work
                </h2>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCalculator('about', 'about');
                  }}
                  className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 whitespace-nowrap flex items-center gap-1"
                >
                  <span>Engineering methodology</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600 leading-relaxed">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900">Calibrated Bulk Densities</h3>
                  <p>
                    Bulk weight conversions cross-reference commercial quarry and agricultural standards so cubic yards convert accurately into US short tons and metric tonnes.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900">2D Bolt &amp; Pattern Nesting</h3>
                  <p>
                    Textile calculators model real bolt widths (44", 54", 60", 108"), grainline constraints, seam allowances, and vertical pattern repeat rounding.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900">Compaction &amp; Waste Buffers</h3>
                  <p>
                    Construction and masonry estimates include configurable sub-base settlement, concrete pour spillage margins, and mitered corner or edge cut allowances.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                <button
                  type="button"
                  onClick={onOpenProjectManager}
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-emerald-800 cursor-pointer"
                >
                  <FolderKanban className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Saved Projects ({projectsCount})</span>
                </button>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={onOpenEmbed}
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-emerald-800 cursor-pointer"
                >
                  <Code2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Embed Free Calculator Widget</span>
                </button>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCalculator('about', 'about');
                  }}
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-emerald-800"
                >
                  <Compass className="w-3.5 h-3.5 text-emerald-700" />
                  <span>About &amp; Standards</span>
                </a>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-slate-500">
                  Published by <strong className="text-slate-800 font-semibold">Siva Kumar U (India)</strong> ·{' '}
                  <a href="mailto:okezonne@gmail.com" className="text-emerald-800 hover:underline font-medium">
                    okezonne@gmail.com
                  </a>
                </span>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
};
