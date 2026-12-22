import React, { useState, useMemo } from 'react';
import { BOMItem, MeasurementSystem } from '../../types';
import { calculateRetainingWall } from '../../utils/constructionMath';
import { ShoppingCart, ShieldAlert, Scale, Info, Check } from 'lucide-react';
import { useDynamicCalculatorSEO, readCalculatorQueryParams } from '../../utils/dynamicSEO';
import { DynamicSEOPresets } from '../DynamicSEOPresets';
import { ProjectPhotoPreview } from '../ProjectPhotoPreview';
import {
  CALC_INPUT_CLASS,
  CALC_CHECKBOX_CLASS,
  CALC_PRIMARY_BTN_CLASS,
  CALC_COMPARE_BTN_CLASS,
  CurrencyInput,
  CalcKpiCard,
} from './CalcUI';

interface RetainingWallCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
}

const BLOCK_PRESETS = [
  {
    id: 'garden_12x4x8',
    name: '12" × 4" × 8" Garden Wall Block',
    widthInches: 12,
    heightInches: 4,
    depthInches: 8,
    weightLbs: 25,
    unitPrice: 2.85,
    maxHeightFt: 3.0,
    desc: 'Lightweight landscape block ideal for curved garden borders and flower bed terraces up to 3 ft tall.',
  },
  {
    id: 'heavy_16x6x12',
    name: '16" × 6" × 12" Structural Anchor Block',
    widthInches: 16,
    heightInches: 6,
    depthInches: 12,
    weightLbs: 58,
    unitPrice: 5.75,
    maxHeightFt: 6.0,
    desc: 'Heavy-duty commercial block with rear alignment lip for structural grade retention up to 6 ft tall.',
  },
  {
    id: 'jumbo_18x8x12',
    name: '18" × 8" × 12" Jumbo Split-Face Block',
    widthInches: 18,
    heightInches: 8,
    depthInches: 12,
    weightLbs: 78,
    unitPrice: 8.50,
    maxHeightFt: 8.0,
    desc: 'Deep setback split-face gravity block designed for steep slope retention and engineered soil walls.',
  },
  {
    id: 'custom',
    name: 'Custom Dimension Block',
    widthInches: 12,
    heightInches: 4,
    depthInches: 8,
    weightLbs: 30,
    unitPrice: 3.50,
    maxHeightFt: 4.0,
    desc: 'User-specified block dimensions for specialty or architectural units.',
  },
];

export const RetainingWallCalc: React.FC<RetainingWallCalcProps> = ({
  onAddToBOM,
}) => {
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);

  const [wallLength, setWallLength] = useState<number>(Number(initialParams.l) || 25);
  const [wallHeight, setWallHeight] = useState<number>(Number(initialParams.h) || 3.5);
  const [selectedBlockId, setSelectedBlockId] = useState<string>(
    initialParams.block || 'garden_12x4x8'
  );

  // Custom block dimensions
  const [customWidth, setCustomWidth] = useState<number>(12);
  const [customHeight, setCustomHeight] = useState<number>(4);
  const [customDepth, setCustomDepth] = useState<number>(8);
  const [customPrice, setCustomPrice] = useState<number>(3.25);

  // Options
  const [includeCapstones, setIncludeCapstones] = useState<boolean>(true);
  const [capstonePrice] = useState<number>(3.80);
  const [wastePercent, setWastePercent] = useState<number>(8);
  const [addedItemSuccess, setAddedItemSuccess] = useState<string | null>(null);

  const selectedPreset = useMemo(() => {
    return BLOCK_PRESETS.find(b => b.id === selectedBlockId) || BLOCK_PRESETS[0];
  }, [selectedBlockId]);

  const blockW = selectedBlockId === 'custom' ? customWidth : selectedPreset.widthInches;
  const blockH = selectedBlockId === 'custom' ? customHeight : selectedPreset.heightInches;
  const blockD = selectedBlockId === 'custom' ? customDepth : selectedPreset.depthInches;
  const blockPrice = selectedBlockId === 'custom' ? customPrice : selectedPreset.unitPrice;

  const result = useMemo(() => {
    return calculateRetainingWall(
      wallLength,
      wallHeight,
      blockW,
      blockH,
      blockD,
      undefined,
      includeCapstones,
      12,
      wastePercent
    );
  }, [wallLength, wallHeight, blockW, blockH, blockD, includeCapstones, wastePercent]);

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'retaining_wall',
      wallLength,
      wallHeight,
      exposedSqFt: result.exposedSqFt,
      totalBlocks: result.totalWallBlocks,
      capstonesCount: result.capstonesCount,
      baseGravelTons: result.baseTrenchGravelTons,
      drainageStoneTons: result.drainageStoneTons,
      blockName: selectedPreset.name,
      unitPrice: blockPrice,
    },
    { updateUrlQuery: true }
  );

  const handleAddAllToBOM = () => {
    onAddToBOM({
      name: `Retaining Wall Blocks (${selectedPreset.name})`,
      category: 'construction',
      calculatorType: 'Retaining Wall Calculator',
      primaryQuantity: result.totalWallBlocks,
      primaryUnit: 'blocks',
      secondarySummary: `${result.totalCourses} courses (${result.exposedCourses} exposed, ${result.buriedCourses} buried base) for ${wallLength}ft × ${wallHeight}ft wall (${wastePercent}% waste)`,
      unitPrice: blockPrice,
      notes: `${blockW}"W × ${blockH}"H × ${blockD}"D units`,
    });

    if (includeCapstones && result.capstonesCount > 0) {
      onAddToBOM({
        name: 'Retaining Wall Capstones (12" Double-Sided)',
        category: 'construction',
        calculatorType: 'Retaining Wall Calculator',
        primaryQuantity: result.capstonesCount,
        primaryUnit: 'caps',
        secondarySummary: `Wall top cap course with 5% cutting allowance and 2-sided split texture`,
        unitPrice: capstonePrice,
        notes: `Requires ~${result.adhesiveTubes} tubes of heavy-duty polyurethane landscape adhesive`,
      });
    }

    onAddToBOM({
      name: 'Crushed Stone Leveling Base (#57 or 21A)',
      category: 'construction',
      calculatorType: 'Retaining Wall Calculator',
      primaryQuantity: Number(result.baseTrenchGravelTons.toFixed(2)),
      primaryUnit: 'tons',
      secondarySummary: `6" deep compacted trench base course (${result.baseTrenchGravelCuYd.toFixed(2)} cu yd)`,
      unitPrice: 42,
      notes: 'Compact with vibratory plate in 2-inch lifts prior to first buried course',
    });

    onAddToBOM({
      name: 'Clean Drainage Stone (#57 Washed Gravel)',
      category: 'construction',
      calculatorType: 'Retaining Wall Calculator',
      primaryQuantity: Number(result.drainageStoneTons.toFixed(2)),
      primaryUnit: 'tons',
      secondarySummary: `12" drainage chimney zone directly behind wall (${result.drainageStoneCuYd.toFixed(2)} cu yd)`,
      unitPrice: 46,
      notes: 'Prevents hydrostatic water pressure buildup behind wall face',
    });

    setAddedItemSuccess('Complete Retaining Wall System added to Project BOM');
    setTimeout(() => setAddedItemSuccess(null), 3000);
  };

  const presets = [
    {
      label: "20' × 3' Terrace",
      sublabel: '60 sq ft · Garden Wall',
      active: wallLength === 20 && wallHeight === 3,
      onClick: () => {
        setWallLength(20);
        setWallHeight(3);
        setSelectedBlockId('garden_12x4x8');
      },
    },
    {
      label: "35' × 4' Stepped Slope",
      sublabel: '140 sq ft · Structural Block',
      active: wallLength === 35 && wallHeight === 4,
      onClick: () => {
        setWallLength(35);
        setWallHeight(4);
        setSelectedBlockId('heavy_16x6x12');
      },
    },
    {
      label: "50' × 5' Heavy Gravity",
      sublabel: '250 sq ft · Geogrid Reinforcement',
      active: wallLength === 50 && wallHeight === 5,
      onClick: () => {
        setWallLength(50);
        setWallHeight(5);
        setSelectedBlockId('jumbo_18x8x12');
      },
    },
  ];

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle="Common Retaining Wall Dimensions"
        presets={presets}
        canonicalPath="/retaining-wall-calculator"
        currentQuery={dynamicSEO?.queryString}
        currentSummary={`${wallLength}' × ${wallHeight}' Wall = ${result.totalWallBlocks} Blocks`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Cols: Inputs */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              Wall Dimensions &amp; Segmental Block System
            </h2>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              {result.exposedSqFt} sq ft exposed face · {result.totalCourses} courses
            </span>
          </div>

          {/* Wall Length & Height */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="font-medium text-slate-700">Wall Length (feet)</label>
                <span className="font-mono tabular-nums font-semibold text-emerald-800">{wallLength} ft</span>
              </div>
              <input
                type="number"
                min="1"
                max="300"
                step="1"
                value={wallLength}
                onChange={e => setWallLength(Math.max(1, Number(e.target.value)))}
                className={CALC_INPUT_CLASS}
              />
              <input
                type="range"
                min="4"
                max="100"
                step="1"
                value={Math.min(100, wallLength)}
                onChange={e => setWallLength(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="font-medium text-slate-700">Exposed Wall Height (feet)</label>
                <span className="font-mono tabular-nums font-semibold text-emerald-800">{wallHeight} ft</span>
              </div>
              <input
                type="number"
                min="0.5"
                max="12"
                step="0.25"
                value={wallHeight}
                onChange={e => setWallHeight(Math.max(0.5, Number(e.target.value)))}
                className={CALC_INPUT_CLASS}
              />
              <input
                type="range"
                min="1"
                max="8"
                step="0.25"
                value={Math.min(8, wallHeight)}
                onChange={e => setWallHeight(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
            </div>
          </div>

          {wallHeight >= 4.0 && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2.5 text-xs text-amber-900">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Engineering Code Notice:</span> Walls 4 ft or taller typically require structural permits, geogrid soil reinforcement layers ({result.geogridLayers} layers estimated), and local inspection.
              </div>
            </div>
          )}

          {/* Block Type Selector */}
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <label className="block text-xs font-medium text-slate-700">
              Segmental Retaining Wall Block Format
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BLOCK_PRESETS.map(b => (
                <label
                  key={b.id}
                  className={`flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedBlockId === b.id
                      ? 'border-emerald-700 bg-emerald-50/70'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="blockPreset"
                    checked={selectedBlockId === b.id}
                    onChange={() => setSelectedBlockId(b.id)}
                    className="mt-0.5 accent-emerald-800 cursor-pointer shrink-0"
                  />
                  <div className="flex-1 text-xs min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 truncate">{b.name}</span>
                      <span className="font-mono tabular-nums text-emerald-800 font-semibold shrink-0">
                        ${b.unitPrice.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{b.desc}</p>
                  </div>
                </label>
              ))}
            </div>

            {selectedBlockId === 'custom' && (
              <div className="p-3.5 bg-slate-50/70 border border-slate-200 rounded-lg grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block text-slate-600 text-[11px] font-medium mb-1">Width (in)</label>
                  <input
                    type="number"
                    value={customWidth}
                    onChange={e => setCustomWidth(Number(e.target.value))}
                    className={CALC_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-slate-600 text-[11px] font-medium mb-1">Height (in)</label>
                  <input
                    type="number"
                    value={customHeight}
                    onChange={e => setCustomHeight(Number(e.target.value))}
                    className={CALC_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-slate-600 text-[11px] font-medium mb-1">Depth (in)</label>
                  <input
                    type="number"
                    value={customDepth}
                    onChange={e => setCustomDepth(Number(e.target.value))}
                    className={CALC_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-slate-600 text-[11px] font-medium mb-1">Price / Block ($)</label>
                  <CurrencyInput value={customPrice} onChange={setCustomPrice} min={0} step={0.05} />
                </div>
              </div>
            )}
          </div>

          {/* Capstones & Waste Buffer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 items-center">
            <label className="flex items-center gap-2.5 p-3 bg-slate-50/70 border border-slate-200 rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={includeCapstones}
                onChange={e => setIncludeCapstones(e.target.checked)}
                className={CALC_CHECKBOX_CLASS}
              />
              <div className="text-xs">
                <span className="font-semibold text-slate-800 block">Include Top Capstones</span>
                <span className="text-[11px] text-slate-500 font-mono tabular-nums">
                  {result.capstonesCount} caps + {result.adhesiveTubes} adhesive tubes
                </span>
              </div>
            </label>

            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <label className="font-medium text-slate-700">Cutting &amp; Split Waste (%)</label>
                <span className="font-mono tabular-nums font-semibold text-emerald-800">{wastePercent}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="20"
                step="1"
                value={wastePercent}
                onChange={e => setWastePercent(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
              <span className="text-[11px] text-slate-500 block mt-1">
                8% for straight walls; 12–15% for curved terraces
              </span>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Preview & Complete System BOM */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <ProjectPhotoPreview
              calculatorId="retaining_wall"
              title="Retaining Wall Elevation & Photo"
              metricsOverlay={{
                primaryValue: `${result.totalWallBlocks} Blocks`,
                primaryLabel: `${result.totalCourses} Total Courses`,
                secondaryValue: `${(result.baseTrenchGravelTons + result.drainageStoneTons).toFixed(1)} tons`,
                secondaryLabel: 'Base + Drain Stone',
              }}
            >
              <div className="bg-slate-50/70 border border-slate-200 rounded-lg divide-y divide-slate-200/80 text-xs">
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Buried Base Course:</span>
                  <strong className="font-mono tabular-nums text-slate-900">
                    {result.buriedCourses} course ({result.blocksPerCourse * result.buriedCourses} blocks)
                  </strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Wall Capstones:</span>
                  <strong className="font-mono tabular-nums text-emerald-800">
                    {includeCapstones ? `${result.capstonesCount} caps (~${result.adhesiveTubes} adhesive)` : 'Excluded'}
                  </strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">6" Compacted Base Gravel:</span>
                  <strong className="font-mono tabular-nums text-slate-900">
                    {result.baseTrenchGravelTons.toFixed(1)} tons ({result.baseTrenchGravelCuYd.toFixed(2)} yd³)
                  </strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">12" #57 Drainage Stone:</span>
                  <strong className="font-mono tabular-nums text-slate-900">
                    {result.drainageStoneTons.toFixed(1)} tons ({result.drainPipeLinearFt}' drain tile)
                  </strong>
                </div>
                {result.geogridSqYd > 0 && (
                  <div className="flex justify-between p-3 bg-amber-50/60">
                    <span className="font-semibold text-amber-900">Geogrid Soil Reinforcement:</span>
                    <strong className="font-mono tabular-nums text-amber-900">
                      {result.geogridSqYd} yd² ({result.geogridLayers} layers)
                    </strong>
                  </div>
                )}
              </div>
            </ProjectPhotoPreview>
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent('open-material-comparison', {
                    detail: {
                      item: {
                        id: 'compare_wall',
                        name: `Retaining Wall (${wallLength}ft × ${wallHeight}ft)`,
                        category: 'construction',
                        calculatorType: 'Retaining Wall Calculator',
                        primaryQuantity: result.totalWallBlocks,
                        primaryUnit: 'blocks',
                        secondarySummary: `${result.baseTrenchGravelTons.toFixed(1)}t base + ${result.drainageStoneTons.toFixed(1)}t drain stone`,
                        unitPrice: blockPrice,
                        timestamp: Date.now(),
                      },
                    },
                  })
                );
              }}
              className={CALC_COMPARE_BTN_CLASS}
            >
              <Scale className="w-3.5 h-3.5 text-emerald-700" />
              <span>Compare Stone &amp; Block Materials</span>
            </button>

            <button
              type="button"
              onClick={handleAddAllToBOM}
              className={CALC_PRIMARY_BTN_CLASS}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add Complete Retaining Wall Kit to BOM</span>
            </button>

            {addedItemSuccess && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg text-xs flex items-center gap-2 font-medium">
                <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{addedItemSuccess}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Primary KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label="Total Wall Blocks"
          value={`${result.totalWallBlocks} blocks`}
          sublabel={`${result.exposedCourses} exposed + ${result.buriedCourses} buried course`}
        />
        <CalcKpiCard
          label="Capstones & Adhesive"
          value={includeCapstones ? `${result.capstonesCount} caps` : 'None'}
          sublabel={includeCapstones ? `~${result.adhesiveTubes} polyurethane adhesive tubes` : 'Not included'}
        />
        <CalcKpiCard
          label="Base & Drainage Aggregate"
          value={`${(result.baseTrenchGravelTons + result.drainageStoneTons).toFixed(1)} tons`}
          sublabel={<span className="font-mono">{result.baseTrenchGravelTons.toFixed(1)}t base + {result.drainageStoneTons.toFixed(1)}t #57 drain</span>}
        />
        <CalcKpiCard
          label="Estimated Block Cost"
          value={`$${(result.totalWallBlocks * blockPrice).toFixed(2)}`}
          sublabel={`@ $${blockPrice.toFixed(2)}/block (${result.drainPipeLinearFt}' drain pipe)`}
        />
      </div>
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs text-amber-950">
        <div className="flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="font-bold text-amber-950">
            When a Gravity-Wall Material Estimate Is Insufficient (Engineered Design Required)
          </p>
        </div>
        <p className="leading-relaxed text-amber-900">
          This calculator provides preliminary block, cap, and aggregate quantities only—it does <strong>not</strong> verify sliding, overturning, bearing capacity, or global slope stability. Consult a licensed civil/geotechnical engineer and your local building department whenever any of the following apply:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-amber-900 leading-relaxed">
          <li><strong>Wall height over local code limit:</strong> Many jurisdictions require stamped plans and permits for walls exceeding <strong>3–4 ft</strong> (measured from the bottom of the footing/buried course, not just exposed height).</li>
          <li><strong>Surcharge loads:</strong> Driveways, parked vehicles, buildings, decks, pools, or heavy fences sitting within ~2× the wall height behind the wall face.</li>
          <li><strong>Sloped backfill or toe:</strong> Steep terrain rising above the top of the wall or dropping away in front of the buried base course.</li>
          <li><strong>Poor soils, water, or tiers:</strong> Expansive clay, uncompacted fill, high groundwater/seepage, freeze-thaw exposure, or tiered walls spaced closer than 2× the lower wall height.</li>
        </ul>
      </div>

      {/* 2D Architectural Cross-Section Elevation Schematic */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Info className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>Structural Cross-Section Elevation Schematic</span>
          </h3>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            6" Base Trench · 12" Drainage Chimney · 4" Perforated Drain Tile
          </span>
        </div>

        <div className="w-full bg-slate-900 rounded-xl p-4 flex items-center justify-center border border-slate-800 overflow-hidden">
          <svg viewBox="0 0 520 300" className="w-full max-w-2xl h-auto select-none">
            <rect x="0" y="0" width="520" height="300" fill="#0f172a" />
            <rect x="0" y="210" width="520" height="90" fill="#1e293b" />
            <line x1="0" y1="210" x2="520" y2="210" stroke="#334155" strokeWidth="2" strokeDasharray="4,4" />
            <text x="15" y="235" fill="#64748b" fontSize="10" fontFamily="monospace">Native Soil Sub-grade</text>

            <rect x="90" y="210" width="130" height="40" fill="#475569" stroke="#64748b" strokeWidth="1.5" />
            <text x="96" y="234" fill="#cbd5e1" fontSize="9" fontFamily="monospace">6" Compacted Gravel</text>

            <rect x="180" y="70" width="100" height="140" fill="#334155" stroke="#475569" strokeWidth="1.5" />
            {[...Array(24)].map((_, i) => (
              <circle
                key={i}
                cx={195 + (i % 4) * 22}
                cy={85 + Math.floor(i / 4) * 20}
                r="3"
                fill="#64748b"
              />
            ))}
            <text x="190" y="145" fill="#94a3b8" fontSize="10" fontFamily="sans-serif" fontWeight="bold">
              12" #57 Stone
            </text>
            <text x="190" y="158" fill="#64748b" fontSize="8" fontFamily="sans-serif">
              Drainage Chimney
            </text>

            <circle cx="230" cy="190" r="14" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="230" cy="190" r="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2,2" />
            <text x="250" y="194" fill="#38bdf8" fontSize="9" fontFamily="monospace">4" Drain Tile</text>

            {result.geogridSqYd > 0 && (
              <g>
                <line x1="170" y1="130" x2="440" y2="130" stroke="#34d399" strokeWidth="3" strokeDasharray="6,3" />
                <text x="320" y="122" fill="#6ee7b7" fontSize="9" fontFamily="sans-serif" fontWeight="bold">
                  Geogrid Soil Layer
                </text>
              </g>
            )}

            <rect x="100" y="180" width="75" height="30" fill="#52525b" stroke="#71717a" strokeWidth="1.5" rx="1" />
            <text x="108" y="198" fill="#e4e4e7" fontSize="9" fontFamily="sans-serif" fontWeight="bold">
              Buried Course
            </text>

            <rect x="103" y="150" width="75" height="30" fill="#71717a" stroke="#a1a1aa" strokeWidth="1.5" rx="1" />
            <rect x="106" y="120" width="75" height="30" fill="#71717a" stroke="#a1a1aa" strokeWidth="1.5" rx="1" />
            <rect x="109" y="90" width="75" height="30" fill="#71717a" stroke="#a1a1aa" strokeWidth="1.5" rx="1" />

            {includeCapstones && (
              <g>
                <rect x="108" y="74" width="83" height="16" fill="#a1a1aa" stroke="#d4d4d8" strokeWidth="1.5" rx="2" />
                <text x="120" y="86" fill="#18181b" fontSize="8" fontFamily="sans-serif" fontWeight="bold">
                  Cap Course
                </text>
              </g>
            )}

            <line x1="0" y1="180" x2="100" y2="180" stroke="#22c55e" strokeWidth="2.5" />
            <text x="15" y="174" fill="#22c55e" fontSize="9" fontFamily="sans-serif">Finished Grade</text>

            <path d="M 280,110 Q 380,80 520,60" fill="none" stroke="#22c55e" strokeWidth="2.5" />
            <text x="400" y="75" fill="#22c55e" fontSize="9" fontFamily="sans-serif">Retained Slope</text>

            <line x1="80" y1="90" x2="80" y2="180" stroke="#f59e0b" strokeWidth="1.5" />
            <polyline points="76,98 80,90 84,98" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
            <polyline points="76,172 80,180 84,172" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="20" y="140" fill="#f59e0b" fontSize="10" fontFamily="sans-serif" fontWeight="bold">
              {wallHeight} ft Exposed
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};
