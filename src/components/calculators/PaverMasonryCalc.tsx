import React, { useState, useMemo } from 'react';
import { BOMItem, MeasurementSystem } from '../../types';
import { PAVER_PRESETS } from '../../data/materialsData';
import { calculatePavers, calculateMasonry } from '../../utils/constructionMath';
import { ShoppingCart } from 'lucide-react';
import { useDynamicCalculatorSEO, readCalculatorQueryParams } from '../../utils/dynamicSEO';
import { DynamicSEOPresets } from '../DynamicSEOPresets';
import { ProjectPhotoPreview } from '../ProjectPhotoPreview';
import {
  CALC_INPUT_CLASS,
  CALC_SELECT_MONO_CLASS,
  CALC_PRIMARY_BTN_CLASS,
  CurrencyInput,
  CalcKpiCard,
} from './CalcUI';

interface PaverMasonryCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
  initialSubType?: string;
  routePath?: string;
}

export const PaverMasonryCalc: React.FC<PaverMasonryCalcProps> = ({
  onAddToBOM,
  initialSubType,
  routePath,
}) => {
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);
  const isMasonrySubType = initialSubType === 'mortar' || initialSubType === 'cmu' || initialSubType === 'brick';
  const [activeTab, setActiveTab] = useState<'pavers' | 'masonry'>(
    initialParams.type === 'masonry' || isMasonrySubType ? 'masonry' : 'pavers'
  );

  // Pavers
  const [patioLength, setPatioLength] = useState<number>(Number(initialParams.l) || 20);
  const [patioWidth, setPatioWidth] = useState<number>(Number(initialParams.w) || 15);
  const [selectedPaverId, setSelectedPaverId] = useState<string>(
    initialParams.paver || 'holland_4x8'
  );
  const [jointGap, setJointGap] = useState<number>(0.125);
  const [paverWaste, setPaverWaste] = useState<number>(10);
  const [baseGravelDepthIn, setBaseGravelDepthIn] = useState<number>(
    initialSubType === 'paver_base' ? 6 : 4
  );
  const [paverCostPerUnit, setPaverCostPerUnit] = useState<number>(0.85);

  // Masonry
  const [wallLength, setWallLength] = useState<number>(Number(initialParams.wl) || 30);
  const [wallHeight, setWallHeight] = useState<number>(Number(initialParams.wh) || 4);
  const [masonryType, setMasonryType] = useState<'brick' | 'cmu'>(
    initialParams.m === 'brick' || initialSubType === 'brick' || initialSubType === 'mortar' ? 'brick' : 'cmu'
  );
  const [masonryWaste, setMasonryWaste] = useState<number>(8);

  const selectedPaver = useMemo(() => {
    return PAVER_PRESETS.find(p => p.id === selectedPaverId) || PAVER_PRESETS[0];
  }, [selectedPaverId]);

  const patioAreaSqFt = patioLength * patioWidth;

  const paverRes = useMemo(() => {
    const base = calculatePavers(
      patioAreaSqFt,
      selectedPaver.lengthInches,
      selectedPaver.widthInches,
      jointGap,
      paverWaste
    );
    const customBaseCuYd = ((patioAreaSqFt * (baseGravelDepthIn / 12)) / 27) * 1.15;
    const customBaseTons = customBaseCuYd * 1.60;
    return {
      ...base,
      baseGravelCuYd: customBaseCuYd,
      baseGravelTons: customBaseTons,
    };
  }, [patioAreaSqFt, selectedPaver, jointGap, paverWaste, baseGravelDepthIn]);

  const masonryRes = useMemo(() => {
    return calculateMasonry(wallLength, wallHeight, masonryType, masonryWaste);
  }, [wallLength, wallHeight, masonryType, masonryWaste]);

  const resolvedCanonicalPath = routePath
    ? `/${routePath.replace(/^\/+|\/+$/g, '')}`
    : initialSubType === 'paver_base'
    ? '/paver-base-calculator'
    : activeTab === 'masonry'
    ? '/masonry/block'
    : '/paving/paver';

  const resolvedSeoKey =
    initialSubType === 'paver_base'
      ? 'paver_base'
      : activeTab === 'masonry' && masonryType === 'cmu'
      ? 'cmu_block'
      : 'paver_masonry';

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'paver_masonry',
      canonicalPathOverride: resolvedCanonicalPath,
      seoKeyOverride: resolvedSeoKey,
      subType: activeTab,
      patioLength,
      patioWidth,
      patioAreaSqFt,
      paverName: selectedPaver.name,
      totalPavers: paverRes.totalPavers,
      beddingSandTons: paverRes.beddingSandTons,
      polymericSandBags: paverRes.polymericSandBags,
      wallLength,
      wallHeight,
      masonryType,
      totalUnits: masonryRes.unitCount,
      mortarBags: masonryRes.mortarBags80lb,
      unitPrice: activeTab === 'pavers' ? paverCostPerUnit : undefined,
    },
    { updateUrlQuery: true }
  );

  const presets = [
    {
      label: "10' × 10' Patio",
      sublabel: '100 sq ft · 473 pavers',
      active: activeTab === 'pavers' && patioLength === 10 && patioWidth === 10,
      onClick: () => {
        setActiveTab('pavers');
        setPatioLength(10);
        setPatioWidth(10);
      },
    },
    {
      label: "12' × 15' Patio",
      sublabel: '180 sq ft · 851 pavers',
      active: activeTab === 'pavers' && patioLength === 12 && patioWidth === 15,
      onClick: () => {
        setActiveTab('pavers');
        setPatioLength(12);
        setPatioWidth(15);
      },
    },
    {
      label: "15' × 20' Backyard Patio",
      sublabel: '300 sq ft · 1,418 pavers',
      active: activeTab === 'pavers' && patioLength === 15 && patioWidth === 20,
      onClick: () => {
        setActiveTab('pavers');
        setPatioLength(15);
        setPatioWidth(20);
      },
    },
    {
      label: "20' × 25' Large Patio",
      sublabel: '500 sq ft · 2,364 pavers',
      active: activeTab === 'pavers' && patioLength === 20 && patioWidth === 25,
      onClick: () => {
        setActiveTab('pavers');
        setPatioLength(20);
        setPatioWidth(25);
      },
    },
    {
      label: "30' × 4' CMU Wall",
      sublabel: '146 blocks (+8%)',
      active: activeTab === 'masonry' && wallLength === 30 && wallHeight === 4 && masonryType === 'cmu',
      onClick: () => {
        setActiveTab('masonry');
        setWallLength(30);
        setWallHeight(4);
        setMasonryType('cmu');
      },
    },
  ];

  const handleAddPaversToBOM = () => {
    onAddToBOM({
      name: `${selectedPaver.name} (${patioAreaSqFt} sq ft patio)`,
      category: 'construction',
      calculatorType: 'Paver Patio & Walkway',
      primaryQuantity: paverRes.totalPavers,
      primaryUnit: 'pavers',
      secondarySummary: `${paverRes.beddingSandTons.toFixed(2)} tons bedding sand · ${paverRes.polymericSandBags} bags polymeric sand · ${paverRes.baseGravelTons.toFixed(2)} tons base`,
      unitPrice: paverCostPerUnit,
      notes: `Includes ${paverWaste}% cutting waste. Bedding sand: 1" screeded layer. Base rock: ${baseGravelDepthIn}" compacted.`,
    });
  };

  const handleAddMasonryToBOM = () => {
    onAddToBOM({
      name: `${masonryRes.unitName} (${wallLength}' × ${wallHeight}' Wall)`,
      category: 'construction',
      calculatorType: 'Brick & CMU Masonry',
      primaryQuantity: masonryRes.unitCount,
      primaryUnit: masonryType === 'brick' ? 'bricks' : 'blocks',
      secondarySummary: `${masonryRes.mortarBags80lb} bags (80 lb) mortar mix · ${masonryRes.wallAreaSqFt} sq ft face`,
      unitPrice: masonryType === 'brick' ? 0.75 : 2.50,
      notes: `Includes ${masonryWaste}% waste allowance. Wall area: ${masonryRes.wallAreaSqFt} sq ft.`,
    });
  };

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle={
          initialSubType === 'paver_base'
            ? 'Common Paver Patio & Sub-Base Sizes'
            : activeTab === 'masonry'
            ? 'Common CMU Block & Brick Wall Sizes'
            : 'Common Paver Patio & Wall Sizes'
        }
        presets={presets}
        canonicalPath={resolvedCanonicalPath}
        currentQuery={dynamicSEO?.queryString}
        currentSummary={dynamicSEO?.h1Context}
      />

      {/* Sub-mode tabs */}
      <div className="inline-flex items-center p-1 bg-slate-100 border border-slate-200 rounded-lg">
        <button
          type="button"
          onClick={() => setActiveTab('pavers')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            activeTab === 'pavers'
              ? 'bg-white text-slate-900 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Paver Patio &amp; Walkways
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('masonry')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            activeTab === 'masonry'
              ? 'bg-white text-slate-900 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Brick &amp; Concrete Block (CMU) Walls
        </button>
      </div>

      {activeTab === 'pavers' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
              <div className="space-y-5">
                <h2 className="text-base font-bold text-slate-900 tracking-tight border-b border-slate-100 pb-3">
                  Patio Dimensions &amp; Paver Selection
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Patio Length (feet)
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={patioLength}
                      onChange={e => setPatioLength(Number(e.target.value))}
                      className={CALC_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Patio Width (feet)
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={patioWidth}
                      onChange={e => setPatioWidth(Number(e.target.value))}
                      className={CALC_INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Standard Paver Sizes
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {PAVER_PRESETS.map(p => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPaverId(p.id)}
                        className={`px-3 py-2 text-xs rounded-lg border text-left transition-colors cursor-pointer ${
                          selectedPaverId === p.id
                            ? 'border-emerald-700 bg-emerald-50/80 text-emerald-950 font-semibold'
                            : 'border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="font-bold">{p.name}</div>
                        <div className="text-[10px] text-slate-500 font-mono tabular-nums">
                          {p.lengthInches}" × {p.widthInches}" ({p.depthInches}" thick)
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Gravel Base Depth
                  </label>
                  <select
                    value={baseGravelDepthIn}
                    onChange={e => setBaseGravelDepthIn(Number(e.target.value))}
                    className={CALC_SELECT_MONO_CLASS}
                  >
                    <option value={4}>4" Patio Base</option>
                    <option value={6}>6" Driveway Base</option>
                    <option value={8}>8" Heavy Load</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Joint Gap (in)
                  </label>
                  <select
                    value={jointGap}
                    onChange={e => setJointGap(Number(e.target.value))}
                    className={CALC_SELECT_MONO_CLASS}
                  >
                    <option value={0.0625}>1/16" Tight</option>
                    <option value={0.125}>1/8" Standard</option>
                    <option value={0.25}>1/4" Wide</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Cutting Waste (%)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="25"
                    step="1"
                    value={paverWaste}
                    onChange={e => setPaverWaste(Number(e.target.value))}
                    className={CALC_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Cost / Paver ($)
                  </label>
                  <CurrencyInput value={paverCostPerUnit} onChange={setPaverCostPerUnit} min={0} step={0.05} />
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Base Sub-layers Breakdown */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <ProjectPhotoPreview
                  calculatorId={
                    initialSubType === 'paver_base'
                      ? 'paver_base'
                      : initialSubType === 'cmu'
                      ? 'cmu_block'
                      : 'paver_masonry'
                  }
                  title="Patio Cross-Section & Photo"
                  metricsOverlay={{
                    primaryValue: `${paverRes.totalPavers} pavers`,
                    primaryLabel: 'Required Pavers',
                    secondaryValue: `${patioAreaSqFt} sq ft`,
                    secondaryLabel: 'Patio Area',
                  }}
                >
                  <div className="bg-slate-50/70 border border-slate-200 rounded-lg divide-y divide-slate-200/80 text-xs">
                    <div className="flex justify-between p-3">
                      <span className="text-slate-600">Patio Area:</span>
                      <strong className="font-mono tabular-nums text-slate-900">{patioAreaSqFt} sq ft</strong>
                    </div>
                    <div className="flex justify-between p-3">
                      <span className="text-slate-600">1" Bedding Sand:</span>
                      <strong className="font-mono tabular-nums text-emerald-800">
                        {paverRes.beddingSandCuYd.toFixed(2)} yd³ ({paverRes.beddingSandTons.toFixed(2)} tons)
                      </strong>
                    </div>
                    <div className="flex justify-between p-3">
                      <span className="text-slate-600">Polymeric Sand:</span>
                      <strong className="font-mono tabular-nums text-emerald-800">{paverRes.polymericSandBags} bags (50 lb)</strong>
                    </div>
                    <div className="flex justify-between p-3">
                      <span className="text-slate-600">{baseGravelDepthIn}" Compacted Base:</span>
                      <strong className="font-mono tabular-nums text-emerald-800">
                        {paverRes.baseGravelTons.toFixed(2)} tons ({paverRes.baseGravelCuYd.toFixed(2)} yd³)
                      </strong>
                    </div>
                  </div>
                </ProjectPhotoPreview>
                <p className="text-[11px] text-slate-500">
                  Proper base preparation prevents settling, rutting, and weed growth between joints.
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleAddPaversToBOM}
                  className={CALC_PRIMARY_BTN_CLASS}
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add Pavers to Project BOM</span>
                </button>
              </div>
            </div>
          </div>

          {/* Responsive 5-Card KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <CalcKpiCard
              primary
              label="Total Pavers Needed"
              value={`${paverRes.totalPavers} units`}
              sublabel={`Includes ${paverWaste}% cutting waste`}
            />
            <CalcKpiCard
              label={`${baseGravelDepthIn}" Gravel Base`}
              value={`${paverRes.baseGravelTons.toFixed(2)} tons`}
              sublabel={<span className="font-mono">{paverRes.baseGravelCuYd.toFixed(2)} cu yd crusher run</span>}
            />
            <CalcKpiCard
              label='Bedding Sand (1" Depth)'
              value={`${paverRes.beddingSandTons.toFixed(2)} tons`}
              sublabel={<span className="font-mono">{paverRes.beddingSandCuYd.toFixed(2)} cubic yards</span>}
            />
            <CalcKpiCard
              label="Polymeric Joint Sand"
              value={`${paverRes.polymericSandBags} bags`}
              sublabel="50 lb bags for joints"
            />
            <CalcKpiCard
              label="Estimated Paver Cost"
              value={`$${(paverRes.totalPavers * paverCostPerUnit).toFixed(2)}`}
              sublabel={`@ $${paverCostPerUnit}/paver`}
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed -mt-2">
            <strong>Assumption Note:</strong> Paver counts use module dimensions + joint gap (verify actual vs. nominal size). Diagonal/herringbone layouts and borders typically need 12%–20% waste. Conventional 1" bedding sand does not apply to permeable or mortar-set systems; polymeric sand yield (~60 sq ft/50-lb bag) varies with joint width and paver thickness.
          </p>
        </div>
      ) : (
        /* Masonry Tab */
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
              <div className="space-y-5">
                <h2 className="text-base font-bold text-slate-900 tracking-tight border-b border-slate-100 pb-3">
                  Masonry Wall Dimensions
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Wall Length (feet)
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={wallLength}
                      onChange={e => setWallLength(Number(e.target.value))}
                      className={CALC_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Wall Height (feet)
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={wallHeight}
                      onChange={e => setWallHeight(Number(e.target.value))}
                      className={CALC_INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Unit Type
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setMasonryType('cmu')}
                      className={`p-3.5 text-xs rounded-lg border text-left transition-colors cursor-pointer ${
                        masonryType === 'cmu'
                          ? 'border-emerald-700 bg-emerald-50/80 text-emerald-950 font-semibold'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="font-bold text-sm">8" × 8" × 16" Concrete CMU Block</div>
                      <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                        Standard foundation or retaining block (~1.125 blocks per sq ft)
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMasonryType('brick')}
                      className={`p-3.5 text-xs rounded-lg border text-left transition-colors cursor-pointer ${
                        masonryType === 'brick'
                          ? 'border-emerald-700 bg-emerald-50/80 text-emerald-950 font-semibold'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="font-bold text-sm">Standard Modular Clay Brick</div>
                      <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                        3-5/8" × 2-1/4" × 7-5/8" (~6.85 bricks per sq ft single wythe)
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Waste &amp; Breakage Allowance (%)
                </label>
                <input
                  type="number"
                  min="3"
                  max="20"
                  step="1"
                  value={masonryWaste}
                  onChange={e => setMasonryWaste(Number(e.target.value))}
                  className={`${CALC_INPUT_CLASS} sm:w-44`}
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-xs font-bold text-slate-800 mb-3">Wall Specification Summary</h3>
                <div className="bg-slate-50/70 border border-slate-200 rounded-lg divide-y divide-slate-200/80 text-xs">
                  <div className="flex justify-between p-3">
                    <span className="text-slate-600">Wall Face Area:</span>
                    <strong className="font-mono tabular-nums text-slate-900">{masonryRes.wallAreaSqFt} sq ft</strong>
                  </div>
                  <div className="flex justify-between p-3">
                    <span className="text-slate-600">{masonryRes.unitName}:</span>
                    <strong className="font-mono tabular-nums text-emerald-800">{masonryRes.unitCount} units</strong>
                  </div>
                  <div className="flex justify-between p-3">
                    <span className="text-slate-600">Type N/S Mortar:</span>
                    <strong className="font-mono tabular-nums text-emerald-800">{masonryRes.mortarBags80lb} bags (80 lb)</strong>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleAddMasonryToBOM}
                  className={CALC_PRIMARY_BTN_CLASS}
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add Masonry to Project BOM</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <CalcKpiCard
              primary
              label="Total Units Required"
              value={`${masonryRes.unitCount} ${masonryType === 'brick' ? 'bricks' : 'blocks'}`}
              sublabel={`Includes ${masonryWaste}% waste allowance`}
            />
            <CalcKpiCard
              label="Mortar Mix (80 lb Bags)"
              value={`${masonryRes.mortarBags80lb} bags`}
              sublabel="Type S or Type N masonry cement"
            />
            <CalcKpiCard
              label="Wall Surface Area"
              value={`${masonryRes.wallAreaSqFt} sq ft`}
              sublabel={`${wallLength}' long × ${wallHeight}' high`}
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed -mt-2">
            <strong>Masonry Note:</strong> Standard nominal 8"×8"×16" CMU assumes 1.125 blocks/sq ft (3/8" joint) and ~12.5 blocks per 80-lb mortar bag (face-shell bedding; ~8 bags per 100 blocks). Core grout, rebar, bond beams, and openings are not deducted/included automatically.
          </p>
        </div>
      )}
    </div>
  );
};
