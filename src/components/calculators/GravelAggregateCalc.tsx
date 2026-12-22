import React, { useState, useMemo } from 'react';
import { BedShape, BOMItem, MeasurementSystem } from '../../types';
import { LANDSCAPE_MATERIALS } from '../../data/materialsData';
import { calculateAreaSqFt, calculateAggregate } from '../../utils/constructionMath';
import { VisualShapePreview } from '../VisualShapePreview';
import { ShoppingCart, Scale } from 'lucide-react';
import { useDynamicCalculatorSEO, readCalculatorQueryParams } from '../../utils/dynamicSEO';
import { DynamicSEOPresets } from '../DynamicSEOPresets';
import { ProjectPhotoPreview } from '../ProjectPhotoPreview';
import {
  CALC_INPUT_CLASS,
  CALC_SELECT_CLASS,
  CALC_PRIMARY_BTN_CLASS,
  CALC_COMPARE_BTN_CLASS,
  CurrencyInput,
  CalcKpiCard,
  CalcResetButton,
  CalcValidationNotice,
} from './CalcUI';

interface GravelAggregateCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
  initialSubType?: string;
  routePath?: string;
}

export const GravelAggregateCalc: React.FC<GravelAggregateCalcProps> = ({
  system,
  onAddToBOM,
  initialSubType,
  routePath,
}) => {
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);
  const defaultMaterialFromSubType =
    initialSubType === 'pea_gravel'
      ? 'pea_gravel'
      : initialSubType === 'decomposed_granite'
      ? 'decomposed_granite'
      : initialSubType === 'river_rock'
      ? 'river_rock_large'
      : initialSubType === 'lawn_sand'
      ? 'mason_sand'
      : 'crushed_stone_57';

  const defaultDepthFromSubType =
    initialSubType === 'lawn_sand'
      ? 0.5
      : initialSubType === 'pea_gravel'
      ? 2.5
      : initialSubType === 'crushed_stone'
      ? 4
      : 3;

  const defaultCompactionFromSubType =
    initialSubType === 'decomposed_granite'
      ? 18
      : initialSubType === 'lawn_sand'
      ? 5
      : initialSubType === 'river_rock'
      ? 8
      : 12;

  const [shape, setShape] = useState<BedShape>(
    (initialParams.shape as BedShape) || 'rectangle'
  );
  const [dim1, setDim1] = useState<number>(Number(initialParams.l || initialParams.dim1) || 30);
  const [dim2, setDim2] = useState<number>(Number(initialParams.w || initialParams.dim2) || 10);
  const [depthInches, setDepthInches] = useState<number>(
    Number(initialParams.depth) || defaultDepthFromSubType
  );
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>(
    initialParams.mat || defaultMaterialFromSubType
  );
  const [compactionPercent, setCompactionPercent] = useState<number>(defaultCompactionFromSubType);
  const [customDensity, setCustomDensity] = useState<number | null>(null);
  const [pricePerTon, setPricePerTon] = useState<number>(45);

  const aggregates = useMemo(() => {
    return LANDSCAPE_MATERIALS.filter(m => m.category === 'gravel' || m.category === 'sand' || m.category === 'stone');
  }, []);

  const activeMaterial = useMemo(() => {
    return aggregates.find(m => m.id === selectedMaterialId) || aggregates[0];
  }, [aggregates, selectedMaterialId]);

  const effectiveDensity = customDensity !== null && customDensity > 0 ? customDensity : activeMaterial.tonsPerCuYd;

  const areaSqFt = useMemo(() => {
    return calculateAreaSqFt(shape, dim1, dim2);
  }, [shape, dim1, dim2]);

  const res = useMemo(() => {
    return calculateAggregate(areaSqFt, depthInches, effectiveDensity, compactionPercent);
  }, [areaSqFt, depthInches, effectiveDensity, compactionPercent]);

  const validationMsg =
    dim1 <= 0 || ((shape === 'rectangle' || shape === 'triangle') && dim2 <= 0) || depthInches <= 0
      ? 'Enter positive dimensions and depth greater than 0.'
      : null;

  const handleReset = () => {
    setShape('rectangle');
    setDim1(30);
    setDim2(10);
    setDepthInches(defaultDepthFromSubType);
    setSelectedMaterialId(defaultMaterialFromSubType);
    setCompactionPercent(defaultCompactionFromSubType);
    setCustomDensity(null);
    setPricePerTon(45);
  };

  const subTypeConfig = useMemo(() => {
    switch (initialSubType) {
      case 'pea_gravel':
        return {
          seoKey: 'pea_gravel',
          canonicalPath: routePath ? `/${routePath.replace(/^\/+|\/+$/g, '')}` : '/pea-gravel-calculator',
          presetsTitle: 'Common Pea Gravel Walkways & Patios',
          previewTitle: 'Pea Gravel Area & Field Photo',
          bomLabel: 'Add Pea Gravel to Project BOM',
          geometryTitle: 'Walkway, Dog Run or Patio Dimensions',
        };
      case 'crushed_stone':
        return {
          seoKey: 'crushed_stone',
          canonicalPath: routePath ? `/${routePath.replace(/^\/+|\/+$/g, '')}` : '/crushed-stone-calculator',
          presetsTitle: 'Common Crushed Stone #57 Driveways & Pads',
          previewTitle: 'Crushed Stone Base & Field Photo',
          bomLabel: 'Add Crushed Stone to Project BOM',
          geometryTitle: 'Driveway, Drain or Pad Dimensions',
        };
      case 'decomposed_granite':
        return {
          seoKey: 'decomposed_granite',
          canonicalPath: routePath ? `/${routePath.replace(/^\/+|\/+$/g, '')}` : '/decomposed-granite-calculator',
          presetsTitle: 'Common Decomposed Granite Paths & Patios',
          previewTitle: 'Decomposed Granite Path & Photo',
          bomLabel: 'Add Decomposed Granite to Project BOM',
          geometryTitle: 'DG Pathway or Courtyard Dimensions',
        };
      case 'river_rock':
        return {
          seoKey: 'river_rock',
          canonicalPath: routePath ? `/${routePath.replace(/^\/+|\/+$/g, '')}` : '/river-rock-calculator',
          presetsTitle: 'Common River Rock & Dry Creek Sizes',
          previewTitle: 'River Rock Bed & Field Photo',
          bomLabel: 'Add River Rock to Project BOM',
          geometryTitle: 'Dry Creek or Rock Bed Dimensions',
        };
      case 'lawn_sand':
        return {
          seoKey: 'lawn_leveling_sand',
          canonicalPath: routePath ? `/${routePath.replace(/^\/+|\/+$/g, '')}` : '/lawn-leveling-sand-calculator',
          presetsTitle: 'Common Lawn Leveling & Topdressing Sizes',
          previewTitle: 'Lawn Topdressing Area & Photo',
          bomLabel: 'Add Lawn Sand to Project BOM',
          geometryTitle: 'Lawn Area & Leveling Depth',
        };
      default:
        return {
          seoKey: 'gravel_aggregate',
          canonicalPath: routePath ? `/${routePath.replace(/^\/+|\/+$/g, '')}` : '/gravel-calculator',
          presetsTitle: 'Common Driveway & Pathway Aggregate Sizes',
          previewTitle: 'Driveway Shape & Field Photo',
          bomLabel: 'Add Gravel to Project BOM',
          geometryTitle: 'Pathway or Driveway Dimensions',
        };
    }
  }, [initialSubType, routePath]);

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'gravel_aggregate',
      canonicalPathOverride: subTypeConfig.canonicalPath,
      seoKeyOverride: subTypeConfig.seoKey,
      materialName: activeMaterial.name,
      shape,
      dim1,
      dim2,
      areaSqFt,
      depthInches,
      weightTons: res.weightTons,
      volumeCuYd: res.volumeCuYd,
      bags50lb: res.bags50lb,
      truckloads: res.truckLoads10Yd,
      unitPrice: pricePerTon,
    },
    { updateUrlQuery: true }
  );

  const presets = [
    {
      label: "30' × 10' Pathway",
      sublabel: '3" depth · 3.8 tons',
      active: shape === 'rectangle' && dim1 === 30 && dim2 === 10 && depthInches === 3,
      onClick: () => {
        setShape('rectangle');
        setDim1(30);
        setDim2(10);
        setDepthInches(3);
      },
    },
    {
      label: "50' × 10' Single Driveway",
      sublabel: '4" depth · 8.4 tons',
      active: shape === 'rectangle' && dim1 === 50 && dim2 === 10 && depthInches === 4,
      onClick: () => {
        setShape('rectangle');
        setDim1(50);
        setDim2(10);
        setDepthInches(4);
      },
    },
    {
      label: "100' × 12' Rural Driveway",
      sublabel: '4" depth · 20.2 tons',
      active: shape === 'rectangle' && dim1 === 100 && dim2 === 12 && depthInches === 4,
      onClick: () => {
        setShape('rectangle');
        setDim1(100);
        setDim2(12);
        setDepthInches(4);
      },
    },
    {
      label: "20' × 20' Paver Sub-Base",
      sublabel: '4" depth · 6.7 tons',
      active: shape === 'rectangle' && dim1 === 20 && dim2 === 20 && depthInches === 4,
      onClick: () => {
        setShape('rectangle');
        setDim1(20);
        setDim2(20);
        setDepthInches(4);
      },
    },
  ];

  const handleAddEstimateToBOM = () => {
    onAddToBOM({
      name: `${activeMaterial.name} (${areaSqFt.toFixed(0)} sq ft @ ${depthInches}" depth)`,
      category: 'construction',
      calculatorType: 'Gravel & Aggregate Calculator',
      primaryQuantity: Number(res.weightTons.toFixed(2)),
      primaryUnit: 'tons',
      secondarySummary: `${res.volumeCuYd.toFixed(2)} yd³ · ${res.bags50lb} bags (50 lb) · ${res.truckLoads10Yd} truckloads`,
      unitPrice: pricePerTon,
      notes: `Compacted base layer. Bulk density ~${activeMaterial.tonsPerCuYd} tons/yd³.`,
    });
  };

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle={subTypeConfig.presetsTitle}
        presets={presets}
        canonicalPath={subTypeConfig.canonicalPath}
        currentQuery={dynamicSEO?.queryString}
        currentSummary={dynamicSEO?.h1Context}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-bold text-slate-900 tracking-tight">
                  {subTypeConfig.geometryTitle}
                </h2>
                <CalcResetButton onClick={handleReset} />
              </div>
              <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                {[
                  { id: 'rectangle', label: 'Rectangle' },
                  { id: 'circle', label: 'Circle' },
                  { id: 'triangle', label: 'Triangle' },
                  { id: 'direct_area', label: 'Direct Area' },
                ].map(s => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setShape(s.id as BedShape)}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                      shape === s.id
                        ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <CalcValidationNotice message={validationMsg} />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {shape === 'rectangle' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Length (feet)
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={dim1}
                      onChange={e => setDim1(Number(e.target.value))}
                      className={CALC_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Width (feet)
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={dim2}
                      onChange={e => setDim2(Number(e.target.value))}
                      className={CALC_INPUT_CLASS}
                    />
                  </div>
                </>
              )}

              {shape === 'circle' && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Diameter (feet)
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    value={dim1}
                    onChange={e => setDim1(Number(e.target.value))}
                    className={CALC_INPUT_CLASS}
                  />
                </div>
              )}

              {shape === 'triangle' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Base (feet)
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={dim1}
                      onChange={e => setDim1(Number(e.target.value))}
                      className={CALC_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Height (feet)
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={dim2}
                      onChange={e => setDim2(Number(e.target.value))}
                      className={CALC_INPUT_CLASS}
                    />
                  </div>
                </>
              )}

              {shape === 'direct_area' && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Measured Area (sq ft)
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={dim1}
                    onChange={e => setDim1(Number(e.target.value))}
                    className={CALC_INPUT_CLASS}
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Compacted Depth (inches)
                </label>
                <input
                  type="number"
                  min="0.25"
                  max="24"
                  step="0.25"
                  value={depthInches}
                  onChange={e => setDepthInches(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
                {initialSubType === 'lawn_sand' && (
                  <div className="flex items-center gap-1.5 mt-1.5">
                    {[0.25, 0.5, 1].map(d => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDepthInches(d)}
                        className={`px-2 py-0.5 text-[11px] rounded border transition-colors cursor-pointer font-mono tabular-nums ${
                          depthInches === d
                            ? 'bg-emerald-800 text-white border-emerald-800 font-semibold'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {d}"
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Aggregate or Stone Type
              </label>
              <select
                value={selectedMaterialId}
                onChange={e => {
                  setSelectedMaterialId(e.target.value);
                  setCustomDensity(null);
                }}
                className={CALC_SELECT_CLASS}
              >
                {aggregates.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} (~{m.tonsPerCuYd} tons/yd³)
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1.5">{activeMaterial.description}</p>
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-[11px] text-slate-500">Loose bulk density:</span>
                <input
                  type="number"
                  min="0.5"
                  max="2.5"
                  step="0.05"
                  value={effectiveDensity}
                  onChange={e => setCustomDensity(Math.max(0.1, Number(e.target.value)))}
                  className="w-16 px-1.5 py-0.5 text-[11px] bg-white border border-slate-300 rounded font-mono tabular-nums text-center focus:border-emerald-700 focus:outline-hidden"
                />
                <span className="text-[11px] text-slate-500">tons/yd³ (varies by moisture &amp; grading)</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Price per Ton ($)
              </label>
              <CurrencyInput value={pricePerTon} onChange={setPricePerTon} min={0} step={1} />
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-[11px] text-slate-500">Compaction settlement:</span>
                <input
                  type="number"
                  min="0"
                  max="25"
                  value={compactionPercent}
                  onChange={e => setCompactionPercent(Number(e.target.value))}
                  className="w-12 px-1 py-0.5 text-[11px] bg-white border border-slate-300 rounded font-mono tabular-nums text-center focus:border-emerald-700 focus:outline-hidden"
                />
                <span className="text-[11px] text-slate-500">%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Visual & Deliveries */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <ProjectPhotoPreview
              calculatorId={subTypeConfig.seoKey}
              title={subTypeConfig.previewTitle}
              metricsOverlay={{
                primaryValue: `${res.weightTons.toFixed(2)} US Tons`,
                primaryLabel: 'Required Weight',
                secondaryValue: `${res.volumeCuYd.toFixed(2)} yd³`,
                secondaryLabel: 'Bulk Volume',
              }}
            >
              <VisualShapePreview
                shape={shape}
                dim1={dim1}
                dim2={dim2}
                depthInches={depthInches}
                materialName={activeMaterial.name.split(' ')[0]}
                units={system}
              />
            </ProjectPhotoPreview>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-800 block">Delivery &amp; Packaging</span>
              <div className="grid grid-cols-2 divide-x divide-slate-200 bg-slate-50/70 border border-slate-200 rounded-lg text-xs">
                <div className="p-2.5">
                  <span className="text-slate-500 block">50 lb Bag Yield</span>
                  <strong className="text-sm font-mono text-slate-900 tabular-nums">{res.bags50lb} bags</strong>
                </div>
                <div className="p-2.5">
                  <span className="text-slate-500 block">Tandem Trucks</span>
                  <strong className="text-sm font-mono text-slate-900 tabular-nums">{res.truckLoads10Yd} loads</strong>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 tabular-nums">
                1 ton of gravel equals 2,000 lbs (40 × 50-lb bags). Tandem trucks haul ~10–12 tons.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent('open-material-comparison', {
                    detail: {
                      item: {
                        id: 'temp_aggregate_compare',
                        name: `${activeMaterial.name} (${areaSqFt.toFixed(0)} sq ft @ ${depthInches}" depth)`,
                        category: 'construction',
                        calculatorType: 'Gravel & Aggregate Calculator',
                        primaryQuantity: Number(res.volumeCuYd.toFixed(2)),
                        primaryUnit: 'cu yards',
                        secondarySummary: `${res.weightTons.toFixed(2)} tons · ${res.bags50lb} bags (50lb)`,
                        unitPrice: pricePerTon,
                        timestamp: Date.now(),
                      },
                    },
                  })
                );
              }}
              className={CALC_COMPARE_BTN_CLASS}
              title="Compare Pea Gravel vs Crushed Stone vs Road Base"
            >
              <Scale className="w-3.5 h-3.5 text-emerald-700" />
              <span>Compare Aggregates (Pea Gravel vs Stone vs Base)</span>
            </button>

            <button
              type="button"
              onClick={handleAddEstimateToBOM}
              className={CALC_PRIMARY_BTN_CLASS}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{subTypeConfig.bomLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label="Estimated Weight"
          value={`${res.weightTons.toFixed(2)} tons`}
          sublabel={`${res.weightTonnes.toFixed(2)} metric tonnes`}
        />
        <CalcKpiCard
          label={`Bulk Volume (+${compactionPercent}%)`}
          value={`${res.volumeCuYd.toFixed(2)} yd³`}
          sublabel={<span className="font-mono">Raw: {(res.rawVolumeCuYd ?? res.volumeCuYd).toFixed(2)} yd³ · {res.volumeCuM.toFixed(2)} m³</span>}
        />
        <CalcKpiCard
          label="50 lb Bags (Retail)"
          value={`${res.bags50lb} bags`}
          sublabel="Approx. weight equivalent (40 bags/ton)"
        />
        <CalcKpiCard
          label="Estimated Material Cost"
          value={`$${(res.weightTons * pricePerTon).toFixed(2)}`}
          sublabel={`@ $${pricePerTon}/ton quote`}
        />
      </div>
      <p className="text-[11px] text-slate-500 leading-relaxed -mt-2">
        <strong>Material &amp; Compaction Note:</strong> Clean #57 stone (~1.40 tons/yd³) drains freely and compacts minimally; dense-graded crusher-run base (~1.60 tons/yd³) and decomposed granite (~1.50 tons/yd³) contain fines that compact substantially. Default density is loose bulk basis.
      </p>
    </div>
  );
};
