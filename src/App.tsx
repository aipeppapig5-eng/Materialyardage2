import React, { useState, useEffect } from 'react';
import { MeasurementSystem, CategoryMode, BOMItem } from './types';
import { Header } from './components/Header';
import { FabricYardageCalc } from './components/calculators/FabricYardageCalc';
import { CurtainDraperyCalc } from './components/calculators/CurtainDraperyCalc';
import { QuiltBackingCalc } from './components/calculators/QuiltBackingCalc';
import { UpholsteryCalc } from './components/calculators/UpholsteryCalc';
import { MulchSoilCalc } from './components/calculators/MulchSoilCalc';
import { GravelAggregateCalc } from './components/calculators/GravelAggregateCalc';
import { ConcreteCalc } from './components/calculators/ConcreteCalc';
import { PaverMasonryCalc } from './components/calculators/PaverMasonryCalc';
import { SodTurfCalc } from './components/calculators/SodTurfCalc';
import { RetainingWallCalc } from './components/calculators/RetainingWallCalc';
import { WallpaperCalc } from './components/calculators/WallpaperCalc';
import { RaisedBedSoilCalc } from './components/calculators/RaisedBedSoilCalc';
import { PottingSoilCalc } from './components/calculators/PottingSoilCalc';
import { PineStrawCalc } from './components/calculators/PineStrawCalc';
import { GrassSeedCalc } from './components/calculators/GrassSeedCalc';
import { FencePostCalc } from './components/calculators/FencePostCalc';
import { ProjectBOMModal } from './components/ProjectBOMModal';
import { ProjectManagerModal, SavedProject } from './components/ProjectManagerModal';
import { UnitConverterModal } from './components/UnitConverterModal';
import { ReferenceGuidesModal } from './components/ReferenceGuidesModal';
import { PrintJobSheetModal } from './components/PrintJobSheetModal';
import { MaterialComparisonModal } from './components/MaterialComparisonModal';
import { CalculatorSkeleton } from './components/CalculatorSkeleton';
import { SEOGuideSection } from './components/SEOGuideSection';
import { RelatedCalculators } from './components/RelatedCalculators';
import { AdSlot } from './components/AdSlot';
import { PrivacyPolicyPage } from './components/pages/PrivacyPolicyPage';
import { TermsOfServicePage } from './components/pages/TermsOfServicePage';
import { DisclaimerPage } from './components/pages/DisclaimerPage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { GuidesHubPage } from './components/pages/GuidesHubPage';
import { GuideDetailPage } from './components/pages/GuideDetailPage';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { GUIDES_DATA } from './data/guidesData';
import { SEO_PAGES } from './data/seoData';
import { CALCULATOR_IMAGES } from './data/uiImages';
import { GSC_INDEXED_ROUTES, resolveGSCPath, GSCIndexedRoute } from './data/gscIndexedRoutes';
import { updateDocumentSEO } from './utils/useSEO';
import { DimensionLookupMatrix } from './components/DimensionLookupMatrix';
import { EmbedWidgetModal } from './components/EmbedWidgetModal';
import { HomePage } from './components/pages/HomePage';
import { getInitialMeasurementSystem } from './utils/localeDetection';
import {
  Scissors,
  TreePine,
  Search,
  ArrowRightLeft,
  BookOpen,
  ShieldCheck,
  Compass,
  MessageSquare,
  Printer,
  Scale,
  FolderKanban,
  Code2,
  ArrowLeft,
} from 'lucide-react';

export default function App() {
  const [categoryMode, setCategoryMode] = useState<CategoryMode>('fabric');
  const [activeCalculator, setActiveCalculator] = useState<string>('home');
  const [activeSubType, setActiveSubType] = useState<string | undefined>(undefined);
  // Auto-detect browser locale on first visit (US/Liberia/Myanmar -> Imperial; Rest of World -> Metric)
  // while honoring manual override saved in localStorage
  const [system, setSystem] = useState<MeasurementSystem>(() => getInitialMeasurementSystem());

  const handleToggleSystem = (newSystem: MeasurementSystem) => {
    setSystem(newSystem);
    try {
      localStorage.setItem('materialyardage_unitsystem', newSystem);
    } catch (e) {
      console.error('Failed to save preferred unit system to localStorage', e);
    }
  };

  // Modals
  const [isBOMOpen, setIsBOMOpen] = useState<boolean>(false);
  const [isConverterOpen, setIsConverterOpen] = useState<boolean>(false);
  const [isGuidesOpen, setIsGuidesOpen] = useState<boolean>(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState<boolean>(false);
  const [isComparisonModalOpen, setIsComparisonModalOpen] = useState<boolean>(false);
  const [isEmbedModalOpen, setIsEmbedModalOpen] = useState<boolean>(false);
  const [isCookieSettingsOpen, setIsCookieSettingsOpen] = useState<boolean>(false);
  const [comparisonTargetItem, setComparisonTargetItem] = useState<BOMItem | null>(null);
  const [activeGuideSlug, setActiveGuideSlug] = useState<string | null>(null);
  const [isCalculatorLoading, setIsCalculatorLoading] = useState<boolean>(false);
  const [isProjectManagerOpen, setIsProjectManagerOpen] = useState<boolean>(false);
  const [activeGSCRoute, setActiveGSCRoute] = useState<GSCIndexedRoute | null>(null);
  const [presetVersion, setPresetVersion] = useState<number>(0);

  // Search query
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Multi-project state with LocalStorage
  const [projects, setProjects] = useState<SavedProject[]>(() => {
    try {
      const savedProjects = localStorage.getItem('materialyardage_projects');
      if (savedProjects) {
        const parsed = JSON.parse(savedProjects);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      // Migrate legacy single project if exists
      const legacyBOM = localStorage.getItem('materialyardage_bom');
      const legacyItems: BOMItem[] = legacyBOM ? JSON.parse(legacyBOM) : [];
      return [
        {
          id: 'proj_default',
          name: 'My Material Estimate',
          items: legacyItems,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      ];
    } catch {
      return [
        {
          id: 'proj_default',
          name: 'My Material Estimate',
          items: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      ];
    }
  });

  const [activeProjectId, setActiveProjectId] = useState<string>(() => {
    try {
      const savedId = localStorage.getItem('materialyardage_active_project_id');
      return savedId || 'proj_default';
    } catch {
      return 'proj_default';
    }
  });

  const activeProject = projects.find(p => p.id === activeProjectId) || projects[0] || {
    id: 'proj_default',
    name: 'My Material Estimate',
    items: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  const bomItems = activeProject.items;

  const setBomItems = (newItemsOrUpdater: BOMItem[] | ((prev: BOMItem[]) => BOMItem[])) => {
    setProjects(prevProjects => {
      return prevProjects.map(p => {
        if (p.id === activeProject.id) {
          const updatedItems =
            typeof newItemsOrUpdater === 'function'
              ? newItemsOrUpdater(p.items)
              : newItemsOrUpdater;
          return {
            ...p,
            items: updatedItems,
            updatedAt: Date.now(),
          };
        }
        return p;
      });
    });
  };

  useEffect(() => {
    try {
      localStorage.setItem('materialyardage_projects', JSON.stringify(projects));
      localStorage.setItem('materialyardage_active_project_id', activeProjectId);
      localStorage.setItem('materialyardage_bom', JSON.stringify(activeProject.items));
    } catch (e) {
      console.error(e);
    }
  }, [projects, activeProjectId, activeProject]);

  const handleCreateProject = (name: string, templateItems?: Omit<BOMItem, 'id' | 'timestamp'>[]) => {
    const newId = `proj_${Date.now()}`;
    const items: BOMItem[] = templateItems
      ? templateItems.map((it, idx) => ({
          ...it,
          id: `item_${Date.now()}_${idx}`,
          timestamp: Date.now() + idx,
        }))
      : [];
    const newProject: SavedProject = {
      id: newId,
      name,
      items,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setProjects(prev => [newProject, ...prev]);
    setActiveProjectId(newId);
  };

  const handleDuplicateProject = (id: string) => {
    const target = projects.find(p => p.id === id);
    if (!target) return;
    const dupId = `proj_${Date.now()}`;
    const dup: SavedProject = {
      ...target,
      id: dupId,
      name: `${target.name} (Copy)`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setProjects(prev => [dup, ...prev]);
    setActiveProjectId(dupId);
  };

  const handleDeleteProject = (id: string) => {
    if (projects.length <= 1) return;
    const remaining = projects.filter(p => p.id !== id);
    setProjects(remaining);
    if (activeProjectId === id) {
      setActiveProjectId(remaining[0].id);
    }
  };

  const handleRenameProject = (id: string, newName: string) => {
    setProjects(prev =>
      prev.map(p => (p.id === id ? { ...p, name: newName, updatedAt: Date.now() } : p))
    );
  };

  const handleImportProjects = (imported: SavedProject[]) => {
    setProjects(imported);
    if (imported.length > 0) {
      setActiveProjectId(imported[0].id);
    }
  };

  // Quick tools list for tabs & search
  const tools = [
    // Fabric
    { id: 'fabric_cut', label: '2D Fabric Cut Planner', category: 'fabric', desc: 'Interactive roll bin-packing with offcut waste diagrams & pattern repeats' },
    { id: 'curtains_drapery', label: 'Curtains & Drapery', category: 'fabric', desc: 'Window drop, fullness 1.5x–2.5x, double hems, headings & pattern matches' },
    { id: 'quilt_backing', label: 'Quilt Backing & Binding', category: 'fabric', desc: 'Backing seam layouts (horizontal vs vertical vs 108" wide) and binding strips' },
    { id: 'upholstery_cushions', label: 'Upholstery & Cushions', category: 'fabric', desc: 'Box cushions, foam thickness, boxing strips & welting/piping cord yards' },
    { id: 'wallpaper_calc', label: 'Wallpaper & Decor', category: 'fabric', desc: 'Single accent wall or 4-room walls, pattern repeat drops, window deductions, and paste' },
    // Construction & Landscaping
    { id: 'mulch_soil', label: 'Mulch & Topsoil', category: 'construction', desc: 'Topsoil, hardwood mulch, compost, fill dirt, playground chips, and retail bags' },
    { id: 'raised_bed_soil', label: 'Raised Bed Soil', category: 'construction', desc: '4×4 and 4×8 raised garden beds with topsoil, compost, and aeration blend' },
    { id: 'potting_soil', label: 'Potting Soil & Pots', category: 'construction', desc: 'Dry quarts & gallons for tapered pots, grow bags, and window boxes' },
    { id: 'pine_straw', label: 'Pine Straw Bales', category: 'construction', desc: 'Standard square (~38 sq ft) & longleaf jumbo (~65 sq ft) pine needle bales' },
    { id: 'gravel_aggregate', label: 'Gravel & Aggregates', category: 'construction', desc: 'Pea gravel, #57 crushed stone, decomposed granite, river rock, and lawn sand' },
    { id: 'concrete_calc', label: 'Concrete Slabs & Footings', category: 'construction', desc: 'Slabs, Sonotube columns, stairs, 40/60/80lb ready-mix bags, and 1:2:4 mix' },
    { id: 'paver_masonry', label: 'Paver Base & Masonry', category: 'construction', desc: 'Compacted gravel base, 1" bedding sand, pavers, polymeric sand, and CMU walls' },
    { id: 'retaining_wall', label: 'Retaining Wall & Drainage', category: 'construction', desc: 'Blocks, buried base courses, capstones, 6" leveling gravel, and 12" drainage rock chimney' },
    { id: 'sod_turf', label: 'Sod & Turf Grass', category: 'construction', desc: 'Lawn square footage, 2\'×5\' sod rolls, whole pallets, and edge cutting waste' },
    { id: 'grass_seed', label: 'Grass Seed Coverage', category: 'construction', desc: 'New bare-lawn vs overseeding rates across Tall Fescue, Bluegrass & Bermuda' },
    { id: 'fence_post', label: 'Fence Post & Concrete Bags', category: 'construction', desc: 'Fence posts, 2×4 horizontal rails, pickets, drainage gravel, and 50/80-lb concrete bags' },
  ];

  // Clean URL Router sync for direct URL navigation, back/forward buttons, and SEO
  useEffect(() => {
    const handleRouteChange = () => {
      // 1. Check pathname (e.g. /concrete-calculator or /guides/how-to-calculate-cubic-yards)
      const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '');
      // 2. Check hash as fallback for legacy links
      const hash = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');

      const currentRoute = pathname || hash;
      if (!currentRoute || currentRoute === 'index.html') {
        setActiveCalculator('home');
        setActiveGuideSlug(null);
        setActiveSubType(undefined);
        setActiveGSCRoute(GSC_INDEXED_ROUTES[''] || null);
        return;
      }

      // 1. Check Google Search Console Indexed Pages Registry First
      const gscMatch = resolveGSCPath(currentRoute);
      if (gscMatch) {
        setActiveGSCRoute(gscMatch);
        setActiveSubType(gscMatch.subType);
        if (gscMatch.guideSlug) {
          setActiveCalculator('guide_detail');
          setActiveGuideSlug(gscMatch.guideSlug);
        } else {
          setActiveCalculator(gscMatch.targetCalculator);
          setActiveGuideSlug(null);
        }
        if (gscMatch.category === 'fabric' || gscMatch.category === 'construction') {
          setCategoryMode(gscMatch.category);
        }
        if (gscMatch.isModalTrigger === 'converter') {
          setIsConverterOpen(true);
        } else if (gscMatch.isModalTrigger === 'reference') {
          setIsGuidesOpen(true);
        } else if (gscMatch.isModalTrigger === 'comparison') {
          setIsComparisonModalOpen(true);
        }
        return;
      }

      setActiveGSCRoute(null);
      setActiveSubType(undefined);

      if (currentRoute === 'privacy-policy' || currentRoute === 'privacy') {
        setActiveCalculator('privacy');
        setActiveGuideSlug(null);
      } else if (currentRoute === 'terms-of-service' || currentRoute === 'terms') {
        setActiveCalculator('terms');
        setActiveGuideSlug(null);
      } else if (currentRoute === 'disclaimer') {
        setActiveCalculator('disclaimer');
        setActiveGuideSlug(null);
      } else if (currentRoute === 'about' || currentRoute === 'about-us') {
        setActiveCalculator('about');
        setActiveGuideSlug(null);
      } else if (currentRoute === 'contact') {
        setActiveCalculator('contact');
        setActiveGuideSlug(null);
      } else if (currentRoute === 'guides' || currentRoute === 'guides-library' || currentRoute === 'reference') {
        setActiveCalculator('guides');
        setActiveGuideSlug(null);
      } else if (currentRoute.startsWith('guides/')) {
        const slug = currentRoute.replace(/^guides\//, '');
        if (GUIDES_DATA[slug]) {
          setActiveCalculator('guide_detail');
          setActiveGuideSlug(slug);
        } else {
          setActiveCalculator('guides');
          setActiveGuideSlug(null);
        }
      } else {
        setActiveGuideSlug(null);
        // Find calculator by slug or id
        const matched = Object.entries(SEO_PAGES).find(
          ([id, seo]) => seo.slug === currentRoute || id === currentRoute
        );
        if (matched) {
          setActiveCalculator(matched[0]);
          const tool = tools.find(t => t.id === matched[0]);
          if (tool) setCategoryMode(tool.category as CategoryMode);
        }
      }
    };

    handleRouteChange();
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);

    const handleOpenPrintModal = () => setIsPrintModalOpen(true);
    const handleOpenCompareModal = (e: Event) => {
      const customEvent = e as CustomEvent<{ item?: BOMItem }>;
      setComparisonTargetItem(customEvent.detail?.item || null);
      setIsComparisonModalOpen(true);
    };
    window.addEventListener('open-job-sheet-modal', handleOpenPrintModal);
    window.addEventListener('open-material-comparison', handleOpenCompareModal);

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('open-job-sheet-modal', handleOpenPrintModal);
      window.removeEventListener('open-material-comparison', handleOpenCompareModal);
    };
  }, []);

  // Update document title, meta tags, OpenGraph, and Schema JSON-LD with clean URL
  useEffect(() => {
    let targetPath = '/';
    if (activeGSCRoute) {
      const seoBase = activeGSCRoute.seoKey && SEO_PAGES[activeGSCRoute.seoKey]
        ? SEO_PAGES[activeGSCRoute.seoKey]
        : SEO_PAGES[activeGSCRoute.targetCalculator];
      const mergedSeo = seoBase
        ? { ...seoBase, ...activeGSCRoute }
        : activeGSCRoute;
      updateDocumentSEO(mergedSeo, activeGSCRoute.fullUrl);
      targetPath = activeGSCRoute.path ? `/${activeGSCRoute.path}` : '/';
    } else if (activeCalculator === 'home') {
      const homeGsc = GSC_INDEXED_ROUTES[''];
      if (homeGsc) updateDocumentSEO(homeGsc, homeGsc.fullUrl);
      targetPath = '/';
    } else if (activeCalculator === 'privacy') {
      updateDocumentSEO({
        title: 'Privacy Policy',
        metaDescription: 'Material Yardage privacy policy covering browser storage, Google AdSense DART cookies, GDPR, and CCPA rights.',
        h1: 'Privacy Policy',
      }, 'https://www.materialyardage.com/privacy-policy');
      targetPath = '/privacy-policy';
    } else if (activeCalculator === 'terms') {
      updateDocumentSEO({
        title: 'Terms of Service',
        metaDescription: 'Terms of Service and usage guidelines for Material Yardage calculators, 2D cutting planners, and embed widgets.',
        h1: 'Terms of Service',
      }, 'https://www.materialyardage.com/terms-of-service');
      targetPath = '/terms-of-service';
    } else if (activeCalculator === 'disclaimer') {
      updateDocumentSEO({
        title: 'Disclaimer',
        metaDescription: 'Engineering, bulk material variance, textile tolerance, and advertising disclaimer for Material Yardage.',
        h1: 'Disclaimer',
      }, 'https://www.materialyardage.com/disclaimer');
      targetPath = '/disclaimer';
    } else if (activeCalculator === 'about') {
      updateDocumentSEO({
        title: 'About Us & Calculation Methodology',
        metaDescription: 'Learn about the engineering algorithms, ASTM/ACI verification standards, and team behind Material Yardage.',
        h1: 'About Material Yardage',
      }, 'https://www.materialyardage.com/about');
      targetPath = '/about';
    } else if (activeCalculator === 'contact') {
      updateDocumentSEO({
        title: 'Contact Support & Editors',
        metaDescription: 'Contact the Material Yardage engineering and editorial team for formula questions or trade feedback.',
        h1: 'Contact Material Yardage',
      }, 'https://www.materialyardage.com/contact');
      targetPath = '/contact';
    } else if (activeCalculator === 'guides') {
      updateDocumentSEO({
        title: 'Material Calculation Guides & Engineering Reference',
        metaDescription: 'Comprehensive material estimation knowledge base with step-by-step formulas and density reference charts.',
        h1: 'Material & Fabric Calculation Guides Library',
      }, 'https://www.materialyardage.com/guides');
      targetPath = '/guides';
    } else if (activeCalculator === 'guide_detail' && activeGuideSlug && GUIDES_DATA[activeGuideSlug]) {
      const guide = GUIDES_DATA[activeGuideSlug];
      updateDocumentSEO({
        title: guide.metaTitle,
        metaDescription: guide.metaDescription,
        h1: guide.title,
        faqs: guide.faq,
      }, `https://www.materialyardage.com/guides/${guide.slug}`);
      targetPath = `/guides/${guide.slug}`;
    } else {
      const currentSeo = SEO_PAGES[activeCalculator];
      if (currentSeo) {
        updateDocumentSEO(currentSeo);
        targetPath = `/${currentSeo.slug}`;
      }
    }

    // Upgrade URL to clean path without '#'
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.replaceState(null, '', targetPath);
    }

    // Background Google Analytics page view tracking (strictly non-visual)
    try {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'page_view', {
          page_title: document.title,
          page_location: window.location.href,
          page_path: targetPath,
        });
      }
    } catch {
      // Ignore background analytics errors
    }
  }, [activeCalculator, activeGuideSlug, activeGSCRoute]);

  const handleAddToBOM = (item: Omit<BOMItem, 'id' | 'timestamp'>) => {
    const newItem: BOMItem = {
      ...item,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    setBomItems(prev => [newItem, ...prev]);
    setIsBOMOpen(true);
  };

  const handleRemoveBOMItem = (id: string) => {
    setBomItems(prev => prev.filter(i => i.id !== id));
  };

  const handleClearBOM = () => {
    setBomItems([]);
  };

  const handleUpdateItemPrice = (id: string, price: number) => {
    setBomItems(prev => prev.map(i => i.id === id ? { ...i, unitPrice: price } : i));
  };

  const handleReplaceBOMItem = (id: string, updated: Omit<BOMItem, 'id' | 'timestamp'>) => {
    setBomItems(prev =>
      prev.map(i => (i.id === id ? { ...updated, id, timestamp: i.timestamp } : i))
    );
  };

  const handleOpenComparison = (item?: BOMItem) => {
    setComparisonTargetItem(item || null);
    setIsComparisonModalOpen(true);
  };

  const handleApplyMatrixPreset = (params: Record<string, string | number>) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.search = '';
    const keyMap: Record<string, string[]> = {
      length: ['length', 'l', 'dim1'],
      width: ['width', 'w', 'dim2'],
      thickness: ['thickness', 't'],
      depth: ['depth'],
      d: ['d'],
      area: ['area'],
      shape: ['shape', 'type'],
      type: ['type'],
      height: ['height', 'h'],
      linearFeet: ['linearFeet', 'l'],
      spacing: ['spacing'],
      mode: ['mode'],
      dim1: ['dim1', 'l'],
      dim2: ['dim2', 'w'],
      rod: ['rod'],
      drop: ['drop'],
      fullness: ['fullness'],
      bolt: ['bolt'],
      yield: ['yield'],
      count: ['count'],
      paver: ['paver'],
      wl: ['wl'],
      wh: ['wh'],
      m: ['m'],
      preset: ['preset'],
    };
    Object.entries(params).forEach(([k, v]) => {
      const mapped = keyMap[k] || [k];
      mapped.forEach((targetKey) => url.searchParams.set(targetKey, String(v)));
    });
    window.history.replaceState(null, '', `${url.pathname}?${url.searchParams.toString()}`);
    setPresetVersion((v) => v + 1);
    const el = document.getElementById('calculator-workspace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectGuide = (slug: string) => {
    setActiveGuideSlug(slug);
    setActiveSubType(undefined);
    const gscGuide = resolveGSCPath(`guides/${slug}`);
    setActiveGSCRoute(gscGuide);
    setActiveCalculator('guide_detail');
    const targetPath = `/guides/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tabId: string, customRoutePath?: string, subType?: string) => {
    setActiveGuideSlug(null);

    if (tabId === 'home') {
      setIsCalculatorLoading(false);
      setActiveCalculator('home');
      setActiveSubType(undefined);
      setActiveGSCRoute(GSC_INDEXED_ROUTES[''] || null);
      if (window.location.pathname !== '/') {
        window.history.pushState(null, '', '/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const SUB_ROUTE_ALIASES: Record<string, { id: string; path: string; subType?: string }> = {
      crushed_stone: { id: 'gravel_aggregate', path: 'crushed-stone-calculator', subType: 'crushed_stone' },
      topsoil_calc: { id: 'mulch_soil', path: 'topsoil-calculator', subType: 'topsoil' },
      compost_calc: { id: 'mulch_soil', path: 'compost-calculator', subType: 'compost' },
      fill_dirt: { id: 'mulch_soil', path: 'fill-dirt-calculator', subType: 'fill_dirt' },
      lawn_leveling_sand: { id: 'gravel_aggregate', path: 'lawn-leveling-sand-calculator', subType: 'lawn_sand' },
      pea_gravel: { id: 'gravel_aggregate', path: 'pea-gravel-calculator', subType: 'pea_gravel' },
      decomposed_granite: { id: 'gravel_aggregate', path: 'decomposed-granite-calculator', subType: 'decomposed_granite' },
      river_rock: { id: 'gravel_aggregate', path: 'river-rock-calculator', subType: 'river_rock' },
      paver_base: { id: 'paver_masonry', path: 'paver-base-calculator', subType: 'paver_base' },
      playground_mulch: { id: 'mulch_soil', path: 'playground-mulch-calculator', subType: 'playground' },
    };

    const alias = SUB_ROUTE_ALIASES[tabId];
    const resolvedTabId = alias ? alias.id : tabId;
    const resolvedRoutePath = customRoutePath !== undefined ? customRoutePath : alias?.path;
    const resolvedSubType = subType !== undefined ? subType : alias?.subType;

    setIsCalculatorLoading(true);
    setActiveCalculator(resolvedTabId);
    setActiveSubType(resolvedSubType);

    const gscMatch = resolvedRoutePath !== undefined ? resolveGSCPath(resolvedRoutePath) : null;
    setActiveGSCRoute(gscMatch);

    let targetPath = '/';
    if (gscMatch) {
      targetPath = gscMatch.path ? `/${gscMatch.path}` : '/';
      if (gscMatch.category === 'fabric' || gscMatch.category === 'construction') {
        setCategoryMode(gscMatch.category);
      }
    } else if (resolvedTabId === 'privacy') {
      targetPath = '/privacy-policy';
    } else if (resolvedTabId === 'terms') {
      targetPath = '/terms-of-service';
    } else if (resolvedTabId === 'disclaimer') {
      targetPath = '/disclaimer';
    } else if (resolvedTabId === 'about') {
      targetPath = '/about';
    } else if (resolvedTabId === 'contact') {
      targetPath = '/contact';
    } else if (resolvedTabId === 'guides') {
      targetPath = '/guides';
    } else {
      const tool = tools.find(t => t.id === resolvedTabId);
      if (tool) {
        setCategoryMode(tool.category as CategoryMode);
      }
      const seo = SEO_PAGES[resolvedTabId];
      if (seo) {
        targetPath = `/${seo.slug}`;
      }
    }

    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Smooth transition timeout to allow clean skeleton rendering
    setTimeout(() => {
      setIsCalculatorLoading(false);
    }, 160);
  };

  const handleNavigateHomeSection = (sectionId: string) => {
    const scrollTarget = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (activeCalculator !== 'home') {
      setActiveGuideSlug(null);
      setIsCalculatorLoading(false);
      setActiveCalculator('home');
      setActiveSubType(undefined);
      setActiveGSCRoute(GSC_INDEXED_ROUTES[''] || null);
      if (window.location.pathname !== '/') {
        window.history.pushState(null, '', '/');
      }
      setTimeout(scrollTarget, 60);
    } else {
      scrollTarget();
    }
  };

  const filteredTools = searchQuery.trim()
    ? tools.filter(t =>
        t.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.desc.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : tools.filter(t => t.category === categoryMode);

  const activeSeo =
    (activeGSCRoute?.seoKey && SEO_PAGES[activeGSCRoute.seoKey]) ||
    SEO_PAGES[activeCalculator];

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 flex flex-col font-sans">
      {/* Top Header */}
      <Header
        activeTab={activeCalculator}
        onSelectTab={handleSelectTab}
        onNavigateHomeSection={handleNavigateHomeSection}
        bomCount={bomItems.length}
        onOpenBOM={() => setIsBOMOpen(true)}
        onOpenConverter={() => setIsConverterOpen(true)}
        onOpenGuides={() => setIsGuidesOpen(true)}
        onOpenPrintSheet={() => setIsPrintModalOpen(true)}
        onOpenComparison={() => handleOpenComparison()}
        onOpenProjectManager={() => setIsProjectManagerOpen(true)}
        onOpenEmbed={() => setIsEmbedModalOpen(true)}
        activeProjectName={activeProject.name}
        system={system}
        onToggleSystem={handleToggleSystem}
      />

      {/* Clean Home Directory Page */}
      {activeCalculator === 'home' && (
        <HomePage
          onSelectCalculator={handleSelectTab}
          onSelectGuide={handleSelectGuide}
          onOpenConverter={() => setIsConverterOpen(true)}
          onOpenReference={() => setIsGuidesOpen(true)}
          onOpenComparison={() => handleOpenComparison()}
          onOpenPrintSheet={() => setIsPrintModalOpen(true)}
          onOpenBOM={() => setIsBOMOpen(true)}
          onOpenProjectManager={() => setIsProjectManagerOpen(true)}
          onOpenEmbed={() => setIsEmbedModalOpen(true)}
          bomCount={bomItems.length}
          projectsCount={projects.length}
          activeProjectName={activeProject.name}
        />
      )}

      {/* Render Dedicated Legal / Company Pages */}
      {activeCalculator === 'privacy' && <PrivacyPolicyPage onNavigate={handleSelectTab} />}
      {activeCalculator === 'terms' && <TermsOfServicePage onNavigate={handleSelectTab} />}
      {activeCalculator === 'disclaimer' && <DisclaimerPage onNavigate={handleSelectTab} />}
      {activeCalculator === 'about' && <AboutPage onNavigate={handleSelectTab} />}
      {activeCalculator === 'contact' && <ContactPage onNavigate={handleSelectTab} />}

      {/* Render Guides Hub & Individual Guide Pages */}
      {activeCalculator === 'guides' && (
        <GuidesHubPage
          onSelectGuide={handleSelectGuide}
          onSelectCalculator={handleSelectTab}
        />
      )}
      {activeCalculator === 'guide_detail' && activeGuideSlug && GUIDES_DATA[activeGuideSlug] && (
        <GuideDetailPage
          guide={GUIDES_DATA[activeGuideSlug]}
          onBackToGuides={() => handleSelectTab('guides')}
          onOpenCalculator={handleSelectTab}
          onSelectGuide={handleSelectGuide}
        />
      )}

      {/* Main Calculator Workspace */}
      {activeCalculator !== 'home' &&
        activeCalculator !== 'privacy' &&
        activeCalculator !== 'terms' &&
        activeCalculator !== 'disclaimer' &&
        activeCalculator !== 'about' &&
        activeCalculator !== 'contact' &&
        activeCalculator !== 'guides' &&
        activeCalculator !== 'guide_detail' && (
        <>
          {/* Calculator Workspace Header */}
          <section className="bg-white border-b border-slate-200 py-7 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <a
                      href="/"
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectTab('home', '');
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:text-emerald-950 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>All Calculators</span>
                    </a>
                    {(CALCULATOR_IMAGES[activeGSCRoute?.seoKey || ''] || CALCULATOR_IMAGES[activeCalculator]) && (
                      <>
                        <span aria-hidden="true">/</span>
                        <span className="font-medium text-slate-600">
                          {(CALCULATOR_IMAGES[activeGSCRoute?.seoKey || ''] || CALCULATOR_IMAGES[activeCalculator]).badge}
                        </span>
                      </>
                    )}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
                    {activeGSCRoute?.h1 || activeSeo?.h1 || 'Material & Fabric Yardage Calculator'}
                  </h1>
                  <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
                    {activeGSCRoute?.metaDescription || activeSeo?.lead || 'Real-time quantity estimation with interactive 2D cutting diagrams, exact material bulk densities, and integrated multi-zone project billing.'}
                  </p>
                </div>

                {/* Primary Workspace Actions */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <div className="flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() => handleToggleSystem('imperial')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        system === 'imperial'
                          ? 'bg-white text-slate-900 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                      title="Imperial (ft, in, yd) — Saved across sessions"
                    >
                      US Imperial
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleSystem('metric')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        system === 'metric'
                          ? 'bg-white text-slate-900 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                      title="Metric (m, cm, tonnes) — Saved across sessions"
                    >
                      Metric
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsProjectManagerOpen(true)}
                    className="px-3 py-2 text-xs font-semibold bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    title="Manage saved project estimates"
                  >
                    <FolderKanban className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="max-w-[140px] truncate">{activeProject.name}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPrintModalOpen(true)}
                    className="px-3.5 py-2 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    title="Open print-friendly job-site specification sheet"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Spec Sheet</span>
                  </button>
                </div>
              </div>

              {/* Workspace Control Bar: Domain Switcher, Utilities & Search */}
              <div className="pt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Segmented Domain Switcher */}
                  <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() => {
                        setCategoryMode('construction');
                        handleSelectTab('mulch_soil');
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        categoryMode === 'construction'
                          ? 'bg-emerald-800 text-white shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <TreePine className="w-3.5 h-3.5" />
                      <span>Landscaping &amp; Construction</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setCategoryMode('fabric');
                        handleSelectTab('fabric_cut');
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        categoryMode === 'fabric'
                          ? 'bg-emerald-800 text-white shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Scissors className="w-3.5 h-3.5" />
                      <span>Sewing &amp; Fabric</span>
                    </button>
                  </div>

                  {/* Secondary Engineering Tools */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsConverterOpen(true)}
                      className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <ArrowRightLeft className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Converter</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsGuidesOpen(true)}
                      className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Density Chart</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenComparison()}
                      className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      title="Compare bulk material density, yield, and cost"
                    >
                      <Scale className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Compare</span>
                    </button>
                  </div>
                </div>

                {/* Instant Filter Search */}
                <div className="relative w-full lg:w-64 shrink-0">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Filter tools (mulch, slab, curtains...)"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    aria-label="Filter calculators"
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:bg-white focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden transition-colors"
                  />
                </div>
              </div>

              {/* Sub-tool Selector Strip */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar" role="tablist" aria-label="Calculator tools">
                {filteredTools.map(tool => (
                  <button
                    key={tool.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCalculator === tool.id}
                    onClick={() => handleSelectTab(tool.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                      activeCalculator === tool.id
                        ? 'bg-emerald-900 text-white shadow-2xs'
                        : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/70 hover:text-slate-900'
                    }`}
                  >
                    {tool.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Main Workspace Viewport */}
          <main id="calculator-workspace" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 scroll-mt-20">
            {/* Top Responsive Leaderboard Ad Slot */}
            <AdSlot format="auto" label="Advertisement" />

            {/* Active Calculator Component with Smooth Loading Skeleton */}
            {isCalculatorLoading ? (
              <CalculatorSkeleton />
            ) : (
              <div key={`${activeCalculator}-${activeSubType || 'default'}-${presetVersion}`}>
                {activeCalculator === 'fabric_cut' && (
                  <FabricYardageCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'curtains_drapery' && (
                  <CurtainDraperyCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'quilt_backing' && (
                  <QuiltBackingCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'upholstery_cushions' && (
                  <UpholsteryCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'wallpaper_calc' && (
                  <WallpaperCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'mulch_soil' && (
                  <MulchSoilCalc
                    system={system}
                    onAddToBOM={handleAddToBOM}
                    initialSubType={activeSubType}
                  />
                )}

                {activeCalculator === 'gravel_aggregate' && (
                  <GravelAggregateCalc
                    system={system}
                    onAddToBOM={handleAddToBOM}
                    initialSubType={activeSubType}
                  />
                )}

                {activeCalculator === 'raised_bed_soil' && (
                  <RaisedBedSoilCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'potting_soil' && (
                  <PottingSoilCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'pine_straw' && (
                  <PineStrawCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'grass_seed' && (
                  <GrassSeedCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'fence_post' && (
                  <FencePostCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'concrete_calc' && (
                  <ConcreteCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'paver_masonry' && (
                  <PaverMasonryCalc
                    system={system}
                    onAddToBOM={handleAddToBOM}
                    initialSubType={activeSubType}
                  />
                )}

                {activeCalculator === 'retaining_wall' && (
                  <RetainingWallCalc system={system} onAddToBOM={handleAddToBOM} />
                )}

                {activeCalculator === 'sod_turf' && (
                  <SodTurfCalc system={system} onAddToBOM={handleAddToBOM} />
                )}
              </div>
            )}

            {/* Common Dimensions & Quantity Lookup Matrix */}
            <DimensionLookupMatrix
              calculatorId={activeCalculator}
              onApplyPreset={handleApplyMatrixPreset}
              system={system}
            />

            {/* On-Page SEO Guide, Formulas, Worked Example, and Rich FAQ Accordion */}
            {activeSeo && (
              <SEOGuideSection
                seo={activeSeo}
                calculatorId={activeCalculator}
                seoKey={activeGSCRoute?.seoKey}
                subType={activeSubType}
                onSelectGuide={handleSelectGuide}
                onNavigate={handleSelectTab}
              />
            )}

            {/* Up Next & Related Calculators */}
            <RelatedCalculators
              currentId={activeCalculator}
              onSelectCalculator={handleSelectTab}
            />
          </main>

          {/* Engineering Highlights Strip */}
          <section className="bg-white border-t border-slate-200 py-10 px-4 sm:px-6 lg:px-8 mt-12">
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                    Engineered Precision for Homeowners, Crafters &amp; Contractors
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Calculations account for real geometric packing, quarry bulk densities, and job-site compaction allowances.
                  </p>
                </div>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('about', 'about');
                  }}
                  className="text-xs font-semibold text-emerald-800 hover:underline whitespace-nowrap shrink-0"
                >
                  Review calculation standards
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-slate-600 leading-relaxed">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900">01. 2D Bolt Cut Optimization</h3>
                  <p>
                    Rather than basic area division, our 2D bin-packing planner tests piece rotations, bolt width margins, and vertical repeat alignment to reduce yardage waste.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900">02. Verified Bulk Densities</h3>
                  <p>
                    Aggregates and mulches vary sharply in weight—from pine bark (~0.28 tons/yd³) to dense road base (~1.60 tons/yd³)—helping prevent delivery overloads and shortfalls.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900">03. Multi-Zone Project BOM</h3>
                  <p>
                    Combine mulch, patio gravel, sod, concrete, and cushions into a unified Bill of Materials with delivery pricing, tax rates, and clean CSV or printable order sheets.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-10 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-slate-800 pb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('home', '');
                  }}
                  className="font-bold text-white text-base hover:text-emerald-300 transition-colors"
                >
                  Material Yardage
                </a>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="text-slate-400 text-xs">Professional estimation &amp; cutting layout tools</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400">
                <a
                  href="/topsoil-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('mulch_soil', 'topsoil-calculator', 'topsoil');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Topsoil
                </a>
                <a
                  href="/raised-bed-soil-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('raised_bed_soil', 'raised-bed-soil-calculator');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Raised Bed Soil
                </a>
                <a
                  href="/mulch-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('mulch_soil', 'mulch-calculator', 'mulch');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Mulch
                </a>
                <a
                  href="/gravel-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('gravel_aggregate', 'gravel-calculator');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Gravel
                </a>
                <a
                  href="/paving/paver"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('paver_masonry', 'paving/paver', 'pavers');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Pavers
                </a>
                <a
                  href="/retaining-wall-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('retaining_wall', 'retaining-wall-calculator');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Retaining Wall
                </a>
                <a
                  href="/sod-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('sod_turf', 'sod-calculator');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Sod
                </a>
                <a
                  href="/concrete-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('concrete_calc', 'concrete-calculator');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Concrete
                </a>
                <a
                  href="/fabric-yardage-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('fabric_cut', 'fabric-yardage-calculator');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Fabric Yardage
                </a>
                <a
                  href="/curtain-fabric-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('curtains_drapery', 'curtain-fabric-calculator');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Curtains
                </a>
                <a
                  href="/quilt-backing-binding-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab('quilt_backing', 'quilt-backing-binding-calculator');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Quilt Backing
                </a>
                <a href="/sitemap.xml" className="hover:text-white transition-colors">
                  XML Sitemap
                </a>
              </div>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab('about', 'about');
                }}
                className="hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>About Us</span>
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab('contact', 'contact');
                }}
                className="hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Contact</span>
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab('privacy', 'privacy-policy');
                }}
                className="hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Privacy Policy</span>
              </a>
              <a
                href="/terms-of-service"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab('terms', 'terms-of-service');
                }}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Terms of Service
              </a>
              <a
                href="/disclaimer"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab('disclaimer', 'disclaimer');
                }}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Disclaimer
              </a>
              <a
                href="/guides"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab('guides', 'guides');
                }}
                className="hover:text-white transition-colors flex items-center gap-1 font-semibold text-emerald-300 whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Guides Library</span>
              </a>
              <button type="button" onClick={() => setIsGuidesOpen(true)} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
                Density Guide
              </button>
              <button type="button" onClick={() => setIsConverterOpen(true)} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
                Unit Converter
              </button>
              <button type="button" onClick={() => setIsPrintModalOpen(true)} className="hover:text-white transition-colors flex items-center gap-1 text-emerald-400 font-semibold cursor-pointer whitespace-nowrap">
                <Printer className="w-3.5 h-3.5" />
                <span>Print Spec Sheet</span>
              </button>
              <button
                type="button"
                onClick={() => setIsEmbedModalOpen(true)}
                className="hover:text-emerald-300 transition-colors flex items-center gap-1 text-slate-300 cursor-pointer whitespace-nowrap"
                title="Embed free calculation widget on your blog or website"
              >
                <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Embed Widget</span>
              </button>
              <button
                type="button"
                onClick={() => setIsProjectManagerOpen(true)}
                className="hover:text-white transition-colors flex items-center gap-1 text-slate-300 cursor-pointer whitespace-nowrap"
              >
                <FolderKanban className="w-3.5 h-3.5 text-emerald-400" />
                <span>Projects ({projects.length})</span>
              </button>
              <button type="button" onClick={() => setIsBOMOpen(true)} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
                Project BOM ({bomItems.length})
              </button>
            </nav>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400 text-[11px]">
            <p className="text-center sm:text-left">
              © 2026 Material Yardage. Published by <strong className="text-slate-200 font-semibold">Siva Kumar U (India)</strong> ·{' '}
              <a href="mailto:okezonne@gmail.com" className="text-slate-300 hover:text-white underline">
                okezonne@gmail.com
              </a>
              . Calculations are provided for planning and estimation purposes.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsCookieSettingsOpen(true)}
                className="hover:text-white underline transition-colors cursor-pointer"
              >
                Cookie Settings
              </button>
              <span aria-hidden="true">·</span>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab('privacy', 'privacy-policy');
                }}
                className="hover:text-white transition-colors"
              >
                GDPR / CCPA
              </a>
            </div>
          </div>
        </div>
      </footer>

      <CookieConsentBanner
        forceOpen={isCookieSettingsOpen}
        onCloseForceOpen={() => setIsCookieSettingsOpen(false)}
        onNavigatePrivacy={() => {
          setIsCookieSettingsOpen(false);
          handleSelectTab('privacy', 'privacy-policy');
        }}
      />

      {/* Modals */}
      <ProjectBOMModal
        isOpen={isBOMOpen}
        onClose={() => setIsBOMOpen(false)}
        items={bomItems}
        onRemoveItem={handleRemoveBOMItem}
        onClearAll={handleClearBOM}
        onUpdateItemPrice={handleUpdateItemPrice}
        onReplaceItem={handleReplaceBOMItem}
        onOpenComparisonModal={handleOpenComparison}
        onOpenProjectManager={() => setIsProjectManagerOpen(true)}
      />

      <ProjectManagerModal
        isOpen={isProjectManagerOpen}
        onClose={() => setIsProjectManagerOpen(false)}
        projects={projects}
        activeProjectId={activeProjectId}
        onSelectProject={id => setActiveProjectId(id)}
        onCreateProject={handleCreateProject}
        onDuplicateProject={handleDuplicateProject}
        onDeleteProject={handleDeleteProject}
        onRenameProject={handleRenameProject}
        onImportProjects={handleImportProjects}
      />

      <MaterialComparisonModal
        isOpen={isComparisonModalOpen}
        onClose={() => setIsComparisonModalOpen(false)}
        onAddToBOM={handleAddToBOM}
        targetBOMItem={comparisonTargetItem}
        onReplaceBOMItem={handleReplaceBOMItem}
      />

      <UnitConverterModal
        isOpen={isConverterOpen}
        onClose={() => setIsConverterOpen(false)}
      />

      <ReferenceGuidesModal
        isOpen={isGuidesOpen}
        onClose={() => setIsGuidesOpen(false)}
      />

      <PrintJobSheetModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        system={system}
      />

      <EmbedWidgetModal
        isOpen={isEmbedModalOpen}
        onClose={() => setIsEmbedModalOpen(false)}
        defaultCalculator={activeCalculator}
      />
    </div>
  );
}
