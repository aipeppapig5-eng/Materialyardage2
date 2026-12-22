import React, { useState, useMemo } from 'react';
import { BedShape, BOMItem, MeasurementSystem } from '../../types';
import { calculateAreaSqFt, calculatePineStraw, PineStrawBaleType } from '../../utils/constructionMath';
import { ShoppingCart } from 'lucide-react';
import { DynamicSEOPresets } from '../DynamicSEOPresets';
import { ProjectPhotoPreview } from '../ProjectPhotoPreview';
import { VisualShapePreview } from '../VisualShapePreview';
import { readCalculatorQueryParams, useDynamicCalculatorSEO } from '../../utils/dynamicSEO';
import {
  CALC_INPUT_CLASS,
  CALC_SELECT_CLASS,
  CALC_SELECT_MONO_CLASS,
  CALC_PRIMARY_BTN_CLASS,
  CurrencyInput,
  CalcKpiCard,
  CalcResetButton,
} from './CalcUI';

interface PineStrawCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
}

export const PineStrawCalc: React.FC<PineStrawCalcProps> = ({
  system,
  onAddToBOM,
}) => {
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);
  const [shape, setShape] = useState<BedShape>(
    initialParams.area ? 'direct_area' : ((initialParams.shape as BedShape) || 'rectangle')
  );
  const [dim1, setDim1] = useState<number>(
    Number(initialParams.area || initialParams.l || initialParams.length) || 30
  );
  const [dim2, setDim2] = useState<number>(Number(initialParams.w || initialParams.width) || 12);
  const [depthInches, setDepthInches] = useState<number>(Number(initialParams.depth) || 3);
  const [baleType, setBaleType] = useState<PineStrawBaleType>('standard_square');
  const [customCoverage3In, setCustomCoverage3In] = useState<number | null>(null);
  const [wastePercent, setWastePercent] = useState<number>(10);
  const [pricePerBale, setPricePerBale] = useState<number>(7.5);

  const defaultCov = baleType === 'standard_square' ? 38 : 65;
  const effectiveCov3In = customCoverage3In !== null && customCoverage3In > 0 ? customCoverage3In : defaultCov;

  const areaSqFt = useMemo(() => calculateAreaSqFt(shape, dim1, dim2), [shape, dim1, dim2]);
  const res = useMemo(
    () => calculatePineStraw(areaSqFt, depthInches, baleType, wastePercent, effectiveCov3In),
    [areaSqFt, depthInches, baleType, wastePercent, effectiveCov3In]
  );

  const handleReset = () => {
    setShape('rectangle');
    setDim1(30);
    setDim2(12);
    setDepthInches(3);
    setBaleType('standard_square');
    setCustomCoverage3In(null);
    setWastePercent(10);
    setPricePerBale(7.5);
  };

  const presets = [
    {
      label: '360 Sq Ft Front Bed',
      sublabel: '3" depth · ~11 standard bales',
      active: shape === 'rectangle' && dim1 === 30 && dim2 === 12 && baleType === 'standard_square',
      onClick: () => {
        setShape('rectangle');
        setDim1(30);
        setDim2(12);
        setDepthInches(3);
      },
    },
    {
      label: '1,000 Sq Ft Natural Area',
      sublabel: '3" depth · ~29 standard bales',
      active: shape === 'direct_area' && dim1 === 1000 && depthInches === 3,
      onClick: () => {
        setShape('direct_area');
        setDim1(1000);
        setDepthInches(3);
      },
    },
    {
      label: '16 Ft Tree Ring Surround',
      sublabel: 'Outer Ø 16\', Inner Ø 4\'',
      active: shape === 'ring' && dim1 === 16 && dim2 === 4,
      onClick: () => {
        setShape('ring');
        setDim1(16);
        setDim2(4);
        setDepthInches(3);
      },
    },
  ];

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'pine_straw',
      areaSqFt,
      depthInches,
      baleType,
      totalBales: res.totalBales,
      totalWeightLbs: res.totalWeightLbs,
      unitPrice: pricePerBale,
    },
    { updateUrlQuery: true }
  );

  const handleAddToBOM = () => {
    onAddToBOM({
      name: `Pine Straw (${baleType === 'longleaf_jumbo' ? 'Longleaf Jumbo' : 'Standard Square'} Bales)`,
      category: 'construction',
      calculatorType: 'Pine Straw Bale Calculator',
      primaryQuantity: res.totalBales,
      primaryUnit: 'bales',
      secondarySummary: `${areaSqFt.toFixed(0)} sq ft @ ${depthInches}" depth · ~${res.totalWeightLbs} lbs`,
      unitPrice: pricePerBale,
      notes: `Coverage: ~${res.coveragePerBaleSqFt.toFixed(0)} sq ft/bale + ${wastePercent}% margin.`,
    });
  };

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle="Common Pine Needle Bed Presets"
        presets={presets}
        canonicalPath="/pine-straw-calculator"
        currentQuery={dynamicSEO?.queryString}
        currentSummary={`${areaSqFt.toFixed(0)} sq ft = ${res.totalBales} Bales`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-bold text-slate-900 tracking-tight">
                  Bed Dimensions &amp; Pine Straw Bale Type
                </h2>
                <CalcResetButton onClick={handleReset} />
              </div>
              <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                {[
                  { id: 'rectangle', label: 'Rectangle' },
                  { id: 'ring', label: 'Tree Ring' },
                  { id: 'circle', label: 'Circle' },
                  { id: 'direct_area', label: 'Direct Sq Ft' },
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {shape === 'rectangle' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Length (ft)</label>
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
                    <label className="block text-xs font-medium text-slate-700 mb-1">Width (ft)</label>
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

              {shape === 'ring' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Outer Diameter (ft)</label>
                    <input
                      type="number"
                      min="2"
                      step="0.5"
                      value={dim1}
                      onChange={e => setDim1(Number(e.target.value))}
                      className={CALC_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Tree Trunk Dia. (ft)</label>
                    <input
                      type="number"
                      min="0"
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
                  <label className="block text-xs font-medium text-slate-700 mb-1">Circle Diameter (ft)</label>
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

              {shape === 'direct_area' && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Total Bed Area (sq ft)</label>
                  <input
                    type="number"
                    min="10"
                    step="10"
                    value={dim1}
                    onChange={e => setDim1(Number(e.target.value))}
                    className={CALC_INPUT_CLASS}
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Target Depth</label>
                <select
                  value={depthInches}
                  onChange={e => setDepthInches(Number(e.target.value))}
                  className={CALC_SELECT_MONO_CLASS}
                >
                  <option value={2}>2" Light Top Refresh</option>
                  <option value={3}>3" Standard New Bed</option>
                  <option value={4}>4" Heavy Slope / Erosion</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Bale Format</label>
              <select
                value={baleType}
                onChange={e => {
                  setBaleType(e.target.value as PineStrawBaleType);
                  setCustomCoverage3In(null);
                }}
                className={CALC_SELECT_CLASS}
              >
                <option value="standard_square">Standard Square Bale (~35–40 sq ft @ 3" depth)</option>
                <option value="longleaf_jumbo">Longleaf Jumbo Bale / Roll (~65 sq ft @ 3" depth)</option>
              </select>
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-[11px] text-slate-500">Supplier yield @ 3":</span>
                <input
                  type="number"
                  min="15"
                  max="120"
                  step="1"
                  value={effectiveCov3In}
                  onChange={e => setCustomCoverage3In(Math.max(10, Number(e.target.value)))}
                  className="w-16 px-1.5 py-0.5 text-[11px] bg-white border border-slate-300 rounded font-mono tabular-nums text-center focus:border-emerald-700 focus:outline-hidden"
                />
                <span className="text-[11px] text-slate-500">sq ft/bale</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Price per Bale ($)</label>
              <CurrencyInput value={pricePerBale} onChange={setPricePerBale} min={0} step={0.25} />
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-[11px] text-slate-500">Edge tuck/waste:</span>
                <input
                  type="number"
                  min="0"
                  max="25"
                  value={wastePercent}
                  onChange={e => setWastePercent(Number(e.target.value))}
                  className="w-12 px-1 py-0.5 text-[11px] bg-white border border-slate-300 rounded font-mono tabular-nums text-center focus:border-emerald-700 focus:outline-hidden"
                />
                <span className="text-[11px] text-slate-500">%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <ProjectPhotoPreview
              calculatorId="mulch_soil"
              title="Pine Straw Coverage Preview"
              metricsOverlay={{
                primaryValue: `${res.totalBales} Bales`,
                primaryLabel: baleType === 'longleaf_jumbo' ? 'Jumbo Longleaf' : 'Standard Square',
                secondaryValue: `${areaSqFt.toFixed(0)} sq ft`,
                secondaryLabel: `@ ${depthInches}" depth`,
              }}
            >
              <VisualShapePreview
                shape={shape}
                dim1={dim1}
                dim2={dim2}
                depthInches={depthInches}
                materialName="Pine Straw"
                units={system}
              />
            </ProjectPhotoPreview>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={handleAddToBOM}
              className={CALC_PRIMARY_BTN_CLASS}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add Pine Straw Bales to BOM</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label="Total Bales Required"
          value={`${res.totalBales} bales`}
          sublabel={`Includes ${wastePercent}% border tuck margin`}
        />
        <CalcKpiCard
          label="Coverage Per Bale"
          value={`${res.coveragePerBaleSqFt.toFixed(0)} sq ft`}
          sublabel={`At ${depthInches}" settled thickness`}
        />
        <CalcKpiCard
          label="Estimated Total Weight"
          value={`${res.totalWeightLbs} lbs`}
          sublabel="Dry clean needle load"
        />
        <CalcKpiCard
          label="Estimated Bale Cost"
          value={`$${(res.totalBales * pricePerBale).toFixed(2)}`}
          sublabel={`@ $${pricePerBale}/bale`}
        />
      </div>
    </div>
  );
};
