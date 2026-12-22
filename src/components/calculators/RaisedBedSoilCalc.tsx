import React, { useState, useMemo } from 'react';
import { BOMItem, MeasurementSystem } from '../../types';
import { calculateRaisedBedSoil, RaisedBedMixPreset } from '../../utils/constructionMath';
import { ShoppingCart } from 'lucide-react';
import { DynamicSEOPresets } from '../DynamicSEOPresets';
import { ProjectPhotoPreview } from '../ProjectPhotoPreview';
import { VisualShapePreview } from '../VisualShapePreview';
import { readCalculatorQueryParams, useDynamicCalculatorSEO } from '../../utils/dynamicSEO';
import {
  CALC_INPUT_CLASS,
  CALC_SELECT_CLASS,
  CALC_PRIMARY_BTN_CLASS,
  CurrencyInput,
  CalcKpiCard,
  CalcResetButton,
} from './CalcUI';

interface RaisedBedSoilCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
}

export const RaisedBedSoilCalc: React.FC<RaisedBedSoilCalcProps> = ({
  system,
  onAddToBOM,
}) => {
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);
  const [lengthFt, setLengthFt] = useState<number>(Number(initialParams.l || initialParams.length) || 8);
  const [widthFt, setWidthFt] = useState<number>(Number(initialParams.w || initialParams.width) || 4);
  const [depthInches, setDepthInches] = useState<number>(Number(initialParams.depth) || 12);
  const [bedCount, setBedCount] = useState<number>(
    Number(initialParams.beds) || (initialParams.l || initialParams.length ? 1 : 2)
  );
  const [mixPreset, setMixPreset] = useState<RaisedBedMixPreset>('garden_50_30_20');
  const [customTopsoilPct, setCustomTopsoilPct] = useState<number>(50);
  const [customCompostPct, setCustomCompostPct] = useState<number>(30);
  const [customAerationPct, setCustomAerationPct] = useState<number>(20);
  const [settlementPercent, setSettlementPercent] = useState<number>(5);
  const [pricePerCuYd, setPricePerCuYd] = useState<number>(52);

  const res = useMemo(() => {
    return calculateRaisedBedSoil(
      lengthFt,
      widthFt,
      depthInches,
      bedCount,
      mixPreset,
      settlementPercent,
      { topsoil: customTopsoilPct, compost: customCompostPct, aeration: customAerationPct }
    );
  }, [lengthFt, widthFt, depthInches, bedCount, mixPreset, settlementPercent, customTopsoilPct, customCompostPct, customAerationPct]);

  const handleReset = () => {
    setLengthFt(8);
    setWidthFt(4);
    setDepthInches(12);
    setBedCount(2);
    setMixPreset('garden_50_30_20');
    setCustomTopsoilPct(50);
    setCustomCompostPct(30);
    setCustomAerationPct(20);
    setSettlementPercent(5);
    setPricePerCuYd(52);
  };

  const presets = [
    {
      label: '4×4 ft Bed (12" Tall)',
      sublabel: '16 cu ft · 0.62 yd³',
      active: lengthFt === 4 && widthFt === 4 && depthInches === 12 && bedCount === 1,
      onClick: () => {
        setLengthFt(4);
        setWidthFt(4);
        setDepthInches(12);
        setBedCount(1);
      },
    },
    {
      label: '4×8 ft Bed (12" Tall)',
      sublabel: '32 cu ft · 1.24 yd³',
      active: lengthFt === 8 && widthFt === 4 && depthInches === 12 && bedCount === 1,
      onClick: () => {
        setLengthFt(8);
        setWidthFt(4);
        setDepthInches(12);
        setBedCount(1);
      },
    },
    {
      label: '2× (4×8 ft) Deep Veggie Beds',
      sublabel: '12" depth · 2.49 yd³',
      active: lengthFt === 8 && widthFt === 4 && depthInches === 12 && bedCount === 2,
      onClick: () => {
        setLengthFt(8);
        setWidthFt(4);
        setDepthInches(12);
        setBedCount(2);
      },
    },
    {
      label: '4×8 ft Tall Bed (18" High)',
      sublabel: '48 cu ft · 1.87 yd³',
      active: lengthFt === 8 && widthFt === 4 && depthInches === 18 && bedCount === 1,
      onClick: () => {
        setLengthFt(8);
        setWidthFt(4);
        setDepthInches(18);
        setBedCount(1);
      },
    },
  ];

  const mixInfo = {
    garden_50_30_20: {
      label: 'Suggested Starting Blend (50% Topsoil / 30% Compost / 20% Aeration)',
      part1: 'Screened Topsoil (50%)',
      part2: 'Aged Compost (30%)',
      part3: 'Coarse Perlite / Pine Fines (20%)',
    },
    mels_mix: {
      label: "Mel's Square-Foot Mix (1/3 Peat-Coir / 1/3 Compost / 1/3 Vermiculite)",
      part1: 'Peat Moss or Coco Coir (33.3%)',
      part2: 'Blended Compost (33.3%)',
      part3: 'Coarse Vermiculite (33.3%)',
    },
    loam_compost_60_40: {
      label: 'Simple 60/40 Loam & Compost Blend',
      part1: 'Screened Garden Loam (60%)',
      part2: 'Organic Compost (40%)',
      part3: 'Aeration (0% - Optional)',
    },
    custom: {
      label: res.isCustomMixValid
        ? `Custom Blend (${Math.round(res.topsoilRatio * 100)}% / ${Math.round(res.compostRatio * 100)}% / ${Math.round(res.aerationRatio * 100)}%)`
        : 'Custom Blend — Invalid (0% Total)',
      part1: `Topsoil / Base (${Math.round(res.topsoilRatio * 100)}%)`,
      part2: `Compost (${Math.round(res.compostRatio * 100)}%)`,
      part3: `Aeration (${Math.round(res.aerationRatio * 100)}%)`,
    },
  }[mixPreset];

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'raised_bed_soil',
      lengthFt,
      widthFt,
      depthInches,
      bedCount,
      mixLabel: mixInfo.label,
      volumeCuYd: res.volumeCuYd,
      volumeCuFt: res.volumeCuFt,
      bags2CuFt: res.bags2CuFt,
      unitPrice: pricePerCuYd,
    },
    { updateUrlQuery: true }
  );

  const handleAddToBOM = () => {
    if (!res.isCustomMixValid) return;
    onAddToBOM({
      name: `Raised Bed Soil Blend (${bedCount}× ${lengthFt}'×${widthFt}' @ ${depthInches}")`,
      category: 'construction',
      calculatorType: 'Raised Bed Soil Calculator',
      primaryQuantity: Number(res.volumeCuYd.toFixed(2)),
      primaryUnit: 'cu yards',
      secondarySummary: `${res.volumeCuFt.toFixed(1)} ft³ · ${res.bags2CuFt} bags (2 cu ft)`,
      unitPrice: pricePerCuYd,
      notes: `${mixInfo.label}. Settlement allowance: ${settlementPercent}%.`,
    });
  };

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle="Standard Raised Bed Sizes"
        presets={presets}
        canonicalPath="/raised-bed-soil-calculator"
        currentQuery={dynamicSEO?.queryString}
        currentSummary={`${bedCount}× (${lengthFt}' × ${widthFt}' × ${depthInches}") = ${res.volumeCuYd.toFixed(2)} yd³`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-bold text-slate-900 tracking-tight">
                  Raised Bed Dimensions &amp; Mix Ratio
                </h2>
                <CalcResetButton onClick={handleReset} />
              </div>
              <span className="text-xs text-slate-500 tabular-nums">
                Total Planting Area: <strong className="font-mono text-slate-900">{res.totalSqFt.toFixed(0)} sq ft</strong>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Bed Length (ft)
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={lengthFt}
                  onChange={e => setLengthFt(Math.max(0.5, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Bed Width (ft)
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={widthFt}
                  onChange={e => setWidthFt(Math.max(0.5, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Soil Depth (in)
                </label>
                <input
                  type="number"
                  min="4"
                  max="36"
                  step="1"
                  value={depthInches}
                  onChange={e => setDepthInches(Math.max(2, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Number of Beds
                </label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  step="1"
                  value={bedCount}
                  onChange={e => setBedCount(Math.max(1, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Recommended Soil Mix Formula
                </label>
                <select
                  value={mixPreset}
                  onChange={e => setMixPreset(e.target.value as RaisedBedMixPreset)}
                  className={CALC_SELECT_CLASS}
                >
                  <option value="garden_50_30_20">Suggested Starting Blend (50% Topsoil / 30% Compost / 20% Aeration)</option>
                  <option value="mels_mix">Mel's Square-Foot Garden Mix (1/3 Peat or Coir / 1/3 Compost / 1/3 Vermiculite)</option>
                  <option value="loam_compost_60_40">Classic Vegetable Blend (60% Screened Loam / 40% Compost)</option>
                  <option value="custom">Custom Mix Percentages (Edit below)</option>
                </select>
                {mixPreset === 'custom' && (
                  <div className="space-y-2 mt-2">
                    <div className="grid grid-cols-3 gap-2">
                      <label className="text-[11px] text-slate-600">
                        Topsoil %
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={customTopsoilPct}
                          onChange={e => setCustomTopsoilPct(Math.max(0, Number(e.target.value) || 0))}
                          className={`${CALC_INPUT_CLASS} mt-0.5 ${!res.isCustomMixValid ? 'border-amber-500 bg-amber-50/40' : ''}`}
                        />
                      </label>
                      <label className="text-[11px] text-slate-600">
                        Compost %
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={customCompostPct}
                          onChange={e => setCustomCompostPct(Math.max(0, Number(e.target.value) || 0))}
                          className={`${CALC_INPUT_CLASS} mt-0.5 ${!res.isCustomMixValid ? 'border-amber-500 bg-amber-50/40' : ''}`}
                        />
                      </label>
                      <label className="text-[11px] text-slate-600">
                        Aeration %
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={customAerationPct}
                          onChange={e => setCustomAerationPct(Math.max(0, Number(e.target.value) || 0))}
                          className={`${CALC_INPUT_CLASS} mt-0.5 ${!res.isCustomMixValid ? 'border-amber-500 bg-amber-50/40' : ''}`}
                        />
                      </label>
                    </div>
                    {!res.isCustomMixValid ? (
                      <div
                        role="alert"
                        className="p-2.5 bg-amber-50 border border-amber-300 rounded-lg text-[11px] text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <span>
                          <strong>Invalid mix (total 0%):</strong> Enter positive percentages that add up to a valid blend (e.g. 100% total) to calculate topsoil, compost, and aeration volumes.
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setCustomTopsoilPct(50);
                            setCustomCompostPct(30);
                            setCustomAerationPct(20);
                          }}
                          className="px-2.5 py-1 bg-amber-900 text-white rounded font-semibold shrink-0 hover:bg-amber-800 cursor-pointer"
                        >
                          Use 50/30/20
                        </button>
                      </div>
                    ) : res.customMixSum !== 100 ? (
                      <p className="text-[11px] text-amber-800 bg-amber-50/70 border border-amber-200 rounded px-2.5 py-1.5">
                        Entered percentages total <strong className="font-mono">{res.customMixSum}%</strong> — normalized proportionally to 100% ({Math.round(res.topsoilRatio * 100)}% / {Math.round(res.compostRatio * 100)}% / {Math.round(res.aerationRatio * 100)}%).
                      </p>
                    ) : null}
                  </div>
                )}
                <p className="text-[11px] text-slate-500 mt-1.5">
                  Presets are common starting suggestions, not universal recipes—adjust ratios for crop type, drainage, and local climate.
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Bulk Price / yd³ ($)
                </label>
                <CurrencyInput value={pricePerCuYd} onChange={setPricePerCuYd} min={0} step={1} />
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="text-[11px] text-slate-500">Settling buffer:</span>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={settlementPercent}
                    onChange={e => setSettlementPercent(Number(e.target.value))}
                    className="w-12 px-1 py-0.5 text-[11px] bg-white border border-slate-300 rounded font-mono tabular-nums text-center focus:border-emerald-700 focus:outline-hidden"
                  />
                  <span className="text-[11px] text-slate-500">%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Ingredient Mix Breakdown */}
          <div className="space-y-2 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-bold text-slate-800">
              Ingredient Volume Breakdown (<span className="font-mono tabular-nums">{res.volumeCuFt.toFixed(1)} cu ft</span> total)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50/70 border border-slate-200 rounded-lg text-xs">
              <div className="p-3">
                <span className="text-slate-600 block">{mixInfo.part1}</span>
                <strong className="text-base font-mono text-slate-900 tabular-nums mt-0.5 block">
                  {res.isCustomMixValid ? `${res.topsoilCuFt.toFixed(1)} cu ft` : '—'}
                </strong>
                <span className="block text-[11px] text-slate-500 font-mono tabular-nums">
                  {res.isCustomMixValid ? `${(res.topsoilCuFt / 27).toFixed(2)} yd³` : 'Needs valid mix %'}
                </span>
              </div>
              <div className="p-3">
                <span className="text-slate-600 block">{mixInfo.part2}</span>
                <strong className="text-base font-mono text-slate-900 tabular-nums mt-0.5 block">
                  {res.isCustomMixValid ? `${res.compostCuFt.toFixed(1)} cu ft` : '—'}
                </strong>
                <span className="block text-[11px] text-slate-500 font-mono tabular-nums">
                  {res.isCustomMixValid ? `${(res.compostCuFt / 27).toFixed(2)} yd³` : 'Needs valid mix %'}
                </span>
              </div>
              <div className="p-3">
                <span className="text-slate-600 block">{mixInfo.part3}</span>
                <strong className="text-base font-mono text-slate-900 tabular-nums mt-0.5 block">
                  {res.isCustomMixValid ? `${res.aerationCuFt.toFixed(1)} cu ft` : '—'}
                </strong>
                <span className="block text-[11px] text-slate-500 font-mono tabular-nums">
                  {res.isCustomMixValid ? `${(res.aerationCuFt / 27).toFixed(2)} yd³` : 'Needs valid mix %'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Visual & BOM */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <ProjectPhotoPreview
              calculatorId="mulch_soil"
              title="Raised Planter Geometry"
              metricsOverlay={{
                primaryValue: `${res.volumeCuYd.toFixed(2)} yd³`,
                primaryLabel: `${bedCount} Bed${bedCount > 1 ? 's' : ''} Total`,
                secondaryValue: `${res.bags2CuFt} bags`,
                secondaryLabel: '2 cu ft Bags',
              }}
            >
              <VisualShapePreview
                shape="rectangle"
                dim1={lengthFt}
                dim2={widthFt}
                depthInches={depthInches}
                materialName="Raised Bed Mix"
                units={system}
              />
            </ProjectPhotoPreview>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-800 block">Retail Bag vs. Bulk Comparison</span>
              <div className="grid grid-cols-2 divide-x divide-slate-200 bg-slate-50/70 border border-slate-200 rounded-lg text-xs">
                <div className="p-2.5">
                  <span className="text-slate-500 block">1.5 cu ft bags</span>
                  <strong className="text-sm font-mono text-slate-900 tabular-nums">{res.bags1_5CuFt} bags</strong>
                </div>
                <div className="p-2.5">
                  <span className="text-slate-500 block">2.0 cu ft bags</span>
                  <strong className="text-sm font-mono text-slate-900 tabular-nums">{res.bags2CuFt} bags</strong>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 tabular-nums">
                Ordering bulk garden mix saves ~35% once volume exceeds 1.5 cubic yards ({res.bags2CuFt} retail bags).
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={handleAddToBOM}
              disabled={!res.isCustomMixValid}
              className={`${CALC_PRIMARY_BTN_CLASS} ${!res.isCustomMixValid ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{res.isCustomMixValid ? 'Add Raised Bed Soil to BOM' : 'Enter Valid Mix % to Add'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label={`Ordering Volume (+${settlementPercent}%)`}
          value={`${res.volumeCuYd.toFixed(2)} yd³`}
          sublabel={`Raw: ${res.rawCuYd.toFixed(2)} yd³ · ${res.volumeCuFt.toFixed(1)} ft³`}
        />
        <CalcKpiCard
          label="2 cu ft Garden Bags"
          value={`${res.bags2CuFt} bags`}
          sublabel={`Or ${res.bags1_5CuFt} × 1.5 cu ft bags`}
        />
        <CalcKpiCard
          label="Estimated Weight"
          value={`${res.estimatedWeightTons.toFixed(2)} tons`}
          sublabel="~1,700 lbs per cubic yard blend"
        />
        <CalcKpiCard
          label="Bulk Cost Estimate"
          value={`$${(res.volumeCuYd * pricePerCuYd).toFixed(2)}`}
          sublabel={`@ $${pricePerCuYd}/yd³ quote`}
        />
      </div>
    </div>
  );
};
