import React, { useState, useRef, useEffect } from 'react';
import {
  ShoppingBag,
  ArrowRightLeft,
  BookOpen,
  Menu,
  X,
  Printer,
  Scale,
  FolderKanban,
  Code2,
  ChevronDown,
} from 'lucide-react';
import { MeasurementSystem } from '../types';
import { CALCULATOR_GROUPS, CalculatorDirectoryItem } from '../data/calculatorsDirectory';

interface HeaderProps {
  activeTab: string;
  activeRoutePath?: string;
  onSelectTab: (tabId: string, customRoutePath?: string, subType?: string) => void;
  onNavigateHomeSection?: (sectionId: string) => void;
  bomCount: number;
  onOpenBOM: () => void;
  onOpenConverter: () => void;
  onOpenGuides: () => void;
  onOpenPrintSheet?: () => void;
  onOpenComparison?: () => void;
  onOpenProjectManager?: () => void;
  onOpenEmbed?: () => void;
  activeProjectName?: string;
  system?: MeasurementSystem;
  onToggleSystem?: (system: MeasurementSystem) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  activeRoutePath,
  onSelectTab,
  onNavigateHomeSection,
  bomCount,
  onOpenBOM,
  onOpenConverter,
  onOpenGuides,
  onOpenPrintSheet,
  onOpenComparison,
  onOpenProjectManager,
  onOpenEmbed,
  activeProjectName = 'My Estimate',
  system,
  onToggleSystem,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDirectoryOpen, setDesktopDirectoryOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen && !desktopDirectoryOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setDesktopDirectoryOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopDirectoryOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [mobileMenuOpen, desktopDirectoryOpen]);

  const handleNavClick = (id: string, path?: string, subType?: string) => {
    onSelectTab(id, path, subType);
    setMobileMenuOpen(false);
    setDesktopDirectoryOpen(false);
  };

  const handleDirectoryItemClick = (item: CalculatorDirectoryItem) => {
    setMobileMenuOpen(false);
    setDesktopDirectoryOpen(false);
    if (item.actionType === 'converter') {
      onOpenConverter();
      return;
    }
    onSelectTab(item.calculatorId, item.routePath, item.subType);
  };

  const isItemActive = (item: CalculatorDirectoryItem) => {
    const cleanActive = activeRoutePath?.replace(/^\/+|\/+$/g, '');
    if (cleanActive) {
      return cleanActive === item.routePath;
    }
    return activeTab === item.calculatorId && !item.subType;
  };

  const handleSectionClick = (sectionId: string, fallbackCalc: string, fallbackPath?: string) => {
    setMobileMenuOpen(false);
    setDesktopDirectoryOpen(false);
    if (onNavigateHomeSection) {
      onNavigateHomeSection(sectionId);
    } else {
      onSelectTab(fallbackCalc, fallbackPath);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            className="p-2 text-slate-600 hover:text-slate-900 lg:hidden rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', '');
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-emerald-800 transition-colors"
          >
            Material<span className="text-emerald-700 font-extrabold">Yardage</span>
          </a>
        </div>

        {/* Zone 2: Clean single-line navigation links + Unified Directory Dropdown */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-600" ref={dropdownRef}>
          <div className="relative">
            <button
              type="button"
              onClick={() => setDesktopDirectoryOpen((v) => !v)}
              aria-expanded={desktopDirectoryOpen}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1.5 px-2.5 rounded-lg transition-colors cursor-pointer ${
                desktopDirectoryOpen || activeTab === 'home'
                  ? 'bg-emerald-50 text-emerald-900 font-bold'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span>All Calculators (28)</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  desktopDirectoryOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {desktopDirectoryOpen && (
              <div className="absolute left-0 top-full mt-2 w-[760px] max-w-[90vw] bg-white border border-slate-200 rounded-2xl shadow-xl p-5 z-50">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Complete Material Yardage Calculator Directory
                    </p>
                    <p className="text-[11px] text-slate-500">
                      All 28 landscaping, aggregate, concrete, masonry, lawn, and sewing calculators
                    </p>
                  </div>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('home', '');
                    }}
                    className="text-xs font-bold text-emerald-800 hover:underline shrink-0"
                  >
                    View Home Directory &rarr;
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-x-6 gap-y-5 max-h-[68vh] overflow-y-auto pr-1">
                  {CALCULATOR_GROUPS.map((group) => (
                    <div key={group.id} className="space-y-1.5">
                      <div className="text-[11px] font-bold text-emerald-800 border-b border-slate-100 pb-1">
                        {group.shortHeading} ({group.items.length})
                      </div>
                      <ul className="space-y-0.5">
                        {group.items.map((item) => {
                          const active = isItemActive(item);
                          return (
                            <li key={item.id}>
                              <a
                                href={item.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleDirectoryItemClick(item);
                                }}
                                className={`block px-2 py-1 rounded-md text-xs transition-colors ${
                                  active
                                    ? 'bg-emerald-50 text-emerald-900 font-bold'
                                    : 'text-slate-700 hover:bg-slate-50 hover:text-emerald-800'
                                }`}
                              >
                                {item.shortLabel}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/#landscaping-materials"
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick('landscaping-materials', 'mulch_soil', 'topsoil-calculator');
            }}
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:underline transition-colors text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-xs cursor-pointer"
          >
            Soil &amp; Mulch
          </a>
          <a
            href="/#gravel-hardscaping"
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick('gravel-hardscaping', 'gravel_aggregate', 'gravel-calculator');
            }}
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:underline transition-colors text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-xs cursor-pointer"
          >
            Gravel &amp; Masonry
          </a>
          <a
            href="/#lawn-sod-fencing"
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick('lawn-sod-fencing', 'sod_turf', 'sod-calculator');
            }}
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:underline transition-colors text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-xs cursor-pointer"
          >
            Lawn &amp; Fence
          </a>
          <a
            href="/#fabric-sewing"
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick('fabric-sewing', 'fabric_cut', 'fabric-yardage-calculator');
            }}
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:underline transition-colors text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-xs cursor-pointer"
          >
            Fabric &amp; Sewing
          </a>
          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('guides', 'guides');
            }}
            className={`whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:underline transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-xs ${
              activeTab === 'guides' || activeTab === 'guide_detail'
                ? 'text-emerald-800 font-bold underline'
                : 'text-slate-600'
            }`}
          >
            Guides
          </a>
        </nav>

        {/* Zone 3: Unit Preference & Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {system && onToggleSystem && (
            <div
              className="hidden sm:flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200 text-xs shrink-0"
              title="Unit preference saved to browser"
            >
              <button
                type="button"
                onClick={() => onToggleSystem('imperial')}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${
                  system === 'imperial'
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Imperial Units (ft, in, yd) — Saved to browser"
              >
                US
              </button>
              <button
                type="button"
                onClick={() => onToggleSystem('metric')}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${
                  system === 'metric'
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Metric Units (m, cm, tonnes) — Saved to browser"
              >
                Metric
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenBOM}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0 shadow-2xs cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Project BOM</span>
            {bomCount > 0 && (
              <span className="font-mono text-[11px] text-emerald-200 tabular-nums">
                ({bomCount})
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu — Identical 28-Calculator Directory */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-4 text-xs max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-500 text-[11px]">All Calculators (28)</span>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home', '');
              }}
              className="text-xs font-semibold text-emerald-800 hover:underline cursor-pointer"
            >
              View Home Directory
            </a>
          </div>
          <div className="space-y-4">
            {CALCULATOR_GROUPS.map((group) => (
              <div key={group.id} className="space-y-1.5">
                <div className="font-bold text-slate-500 text-[11px]">
                  {group.heading} ({group.items.length})
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {group.items.map((calc) => {
                    const active = isItemActive(calc);
                    return (
                      <a
                        key={calc.id}
                        href={calc.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleDirectoryItemClick(calc);
                        }}
                        className={`text-left px-2.5 py-2.5 rounded-lg font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-emerald-50 text-emerald-900 font-bold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {calc.shortLabel}
                      </a>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="font-bold text-slate-500 text-[11px] pt-3 border-t border-slate-100">
            Tools &amp; Reference
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/guides"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('guides', 'guides');
              }}
              className="text-emerald-800 font-bold py-1 flex items-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Guides Library</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onOpenConverter();
                setMobileMenuOpen(false);
              }}
              className="text-slate-700 font-medium py-1 flex items-center gap-1 cursor-pointer"
            >
              <ArrowRightLeft className="w-3.5 h-3.5" />
              <span>Unit Converter</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenGuides();
                setMobileMenuOpen(false);
              }}
              className="text-slate-700 font-medium py-1 cursor-pointer"
            >
              Density Chart
            </button>
            {onOpenComparison && (
              <button
                type="button"
                onClick={() => {
                  onOpenComparison();
                  setMobileMenuOpen(false);
                }}
                className="text-slate-700 font-medium py-1 flex items-center gap-1 cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Compare</span>
              </button>
            )}
            {onOpenPrintSheet && (
              <button
                type="button"
                onClick={() => {
                  onOpenPrintSheet();
                  setMobileMenuOpen(false);
                }}
                className="text-slate-700 font-medium py-1 flex items-center gap-1 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Sheet</span>
              </button>
            )}
            {onOpenProjectManager && (
              <button
                type="button"
                onClick={() => {
                  onOpenProjectManager();
                  setMobileMenuOpen(false);
                }}
                className="text-slate-700 font-medium py-1 flex items-center gap-1 cursor-pointer"
              >
                <FolderKanban className="w-3.5 h-3.5" />
                <span>Projects ({activeProjectName})</span>
              </button>
            )}
            {onOpenEmbed && (
              <button
                type="button"
                onClick={() => {
                  onOpenEmbed();
                  setMobileMenuOpen(false);
                }}
                className="text-slate-700 font-medium py-1 flex items-center gap-1 cursor-pointer"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Embed Widget</span>
              </button>
            )}
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('about', 'about');
              }}
              className="text-slate-700 font-medium py-1 cursor-pointer hover:underline"
            >
              About
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact', 'contact');
              }}
              className="text-slate-700 font-medium py-1 cursor-pointer hover:underline"
            >
              Contact
            </a>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('privacy', 'privacy-policy');
              }}
              className="text-slate-700 font-medium py-1 cursor-pointer hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('terms', 'terms-of-service');
              }}
              className="text-slate-700 font-medium py-1 cursor-pointer hover:underline"
            >
              Terms
            </a>
          </div>

          {system && onToggleSystem && (
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">Unit Preference:</span>
              <div className="flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => onToggleSystem('imperial')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                    system === 'imperial' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-500'
                  }`}
                >
                  US Imperial
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSystem('metric')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                    system === 'metric' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-500'
                  }`}
                >
                  Metric
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
