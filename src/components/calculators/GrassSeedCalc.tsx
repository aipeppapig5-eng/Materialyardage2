import React, { useState, useMemo } from 'react';
import { BOMItem, MeasurementSystem } from '../../types';
import { calculateGrassSeed } from '../../utils/constructionMath';
import { ShoppingCart } from 'lucide-react';
import { DynamicSEOPresets } from '../DynamicSEOPresets';
import { ProjectPhotoPreview } from '../ProjectPhotoPreview';
import { readCalculatorQueryParams, useDynamicCalculatorSEO } from '../../utils/dynamicSEO';
import {
  CALC_INPUT_CLASS,
  CALC_SELECT_CLASS,
  CALC_PRIMARY_BTN_CLASS,
  CurrencyInput,
  CalcKpiCard,
} from './CalcUI';

interface GrassSeedCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
}

const GRASS_SPECIES = [
  { id: 'tall_fescue', name: 'Tall Fescue / Turf-Type Fescue', newRate: 8, overseedRate: 4, sun: 'Sun / Partial Shade' },
  { id: 'kentucky_bluegrass', name: 'Kentucky Bluegrass', newRate: 3, overseedRate: 1.5, sun: 'Full Sun Cool-Season' },
  { id: 'perennial_ryegrass', name: 'Perennial Ryegrass', newRate: 8, overseedRate: 4, sun: 'Fast Germination / Cool-Season' },
  { id: 'fine_fescue', name: 'Fine Fescue Shade Blend', newRate: 5, overseedRate: 3, sun: 'Dense Shade' },
  { id: 'bermuda', name: 'Bermuda Grass (Hulled)', newRate: 2.5, overseedRate: 1.5, sun: 'Hot Southern Sun' },
  { id: 'zoysia', name: 'Zoysia Grass Seed', newRate: 2, overseedRate: 1, sun: 'Warm-Season Drought Tolerant' },
];

export const GrassSeedCalc: React.FC<GrassSeedCalcProps> = ({
  onAddToBOM,
}) => {
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);
  const [lawnLength, setLawnLength] = useState<number>(Number(initialParams.l || initialParams.length) || 60);
  const [lawnWidth, setLawnWidth] = useState<number>(Number(initialParams.w || initialParams.width) || 40);
  const [seedMode, setSeedMode] = useState<'new_lawn' | 'overseed'>(
    initialParams.mode === 'overseed' ? 'overseed' : 'new_lawn'
  );
  const [speciesId, setSpeciesId] = useState<string>('tall_fescue');
  const [wastePercent, setWastePercent] = useState<number>(5);
  const [pricePerLb, setPricePerLb] = useState<number>(4.5);

  const areaSqFt = lawnLength * lawnWidth;
  const activeSpecies = useMemo(
    () => GRASS_SPECIES.find(g => g.id === speciesId) || GRASS_SPECIES[0],
    [speciesId]
  );

  const ratePer1000 = seedMode === 'new_lawn' ? activeSpecies.newRate : activeSpecies.overseedRate;

  const res = useMemo(
    () => calculateGrassSeed(areaSqFt, ratePer1000, wastePercent),
    [areaSqFt, ratePer1000, wastePercent]
  );

  const presets = [
    {
      label: '1,000 Sq Ft Yard Patch',
      sublabel: 'New Tall Fescue · 8.4 lbs',
      active: lawnLength === 40 && lawnWidth === 25 && seedMode === 'new_lawn',
      onClick: () => {
        setLawnLength(40);
        setLawnWidth(25);
        setSeedMode('new_lawn');
      },
    },
    {
      label: '5,000 Sq Ft Suburban Lawn',
      sublabel: 'Overseeding · 21 lbs Fescue',
      active: lawnLength === 100 && lawnWidth === 50 && seedMode === 'overseed',
      onClick: () => {
        setLawnLength(100);
        setLawnWidth(50);
        setSeedMode('overseed');
      },
    },
    {
      label: '10,000 Sq Ft Quarter Acre',
      sublabel: 'New Lawn · 84 lbs Tall Fescue',
      active: lawnLength === 100 && lawnWidth === 100 && seedMode === 'new_lawn',
      onClick: () => {
        setLawnLength(100);
        setLawnWidth(100);
        setSeedMode('new_lawn');
      },
    },
  ];

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'grass_seed',
      lawnLength,
      lawnWidth,
      areaSqFt,
      seedMode,
      speciesName: activeSpecies.name,
      ratePer1000,
      totalLbs: res.totalLbs,
      bags25lb: res.bags25lb,
      starterFertilizerLbs: res.starterFertilizerLbs,
      unitPrice: pricePerLb,
    },
    { updateUrlQuery: true }
  );

  const handleAddToBOM = () => {
    onAddToBOM({
      name: `${activeSpecies.name} Seed (${seedMode === 'new_lawn' ? 'New Lawn' : 'Overseed'})`,
      category: 'construction',
      calculatorType: 'Grass Seed Coverage Calculator',
      primaryQuantity: Number(res.totalLbs.toFixed(1)),
      primaryUnit: 'lbs',
      secondarySummary: `${areaSqFt.toLocaleString()} sq ft @ ${ratePer1000} lbs/1,000 sq ft · +${res.starterFertilizerLbs} lbs starter fertilizer`,
      unitPrice: pricePerLb,
      notes: `Recommended retail packaging: ${res.bags25lb} × 25-lb bags or ${res.bags10lb} × 10-lb bags.`,
    });
  };

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle="Common Lawn Seeding Scenarios"
        presets={presets}
        canonicalPath="/grass-seed-calculator"
        currentQuery={dynamicSEO?.queryString}
        currentSummary={`${areaSqFt.toLocaleString()} sq ft (${seedMode === 'new_lawn' ? 'New Lawn' : 'Overseeding'}) = ${res.totalLbs.toFixed(1)} lbs`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 tracking-tight">
                Lawn Size, Grass Species &amp; Seeding Rate
              </h2>
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setSeedMode('new_lawn')}
                  className={`px-3 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                    seedMode === 'new_lawn' ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  New Bare Soil
                </button>
                <button
                  type="button"
                  onClick={() => setSeedMode('overseed')}
                  className={`px-3 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                    seedMode === 'overseed' ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Overseeding Turf
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Lawn Length (ft)</label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={lawnLength}
                  onChange={e => setLawnLength(Math.max(1, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Lawn Width (ft)</label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={lawnWidth}
                  onChange={e => setLawnWidth(Math.max(1, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Seed Margin (%)</label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  step="1"
                  value={wastePercent}
                  onChange={e => setWastePercent(Math.max(0, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Grass Seed Species</label>
              <select
                value={speciesId}
                onChange={e => setSpeciesId(e.target.value)}
                className={CALC_SELECT_CLASS}
              >
                {GRASS_SPECIES.map(g => (
                  <option key={g.id} value={g.id}>
                    {g.name} ({seedMode === 'new_lawn' ? g.newRate : g.overseedRate} lbs / 1,000 sq ft)
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1.5 tabular-nums">
                {activeSpecies.sun} · Active rate: {ratePer1000} lbs per 1,000 sq ft
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Price per lb ($)</label>
              <CurrencyInput value={pricePerLb} onChange={setPricePerLb} min={0} step={0.25} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <ProjectPhotoPreview
              calculatorId="sod_turf"
              title="Grass Seed Bag Breakdown"
              metricsOverlay={{
                primaryValue: `${res.totalLbs.toFixed(1)} lbs`,
                primaryLabel: seedMode === 'new_lawn' ? 'New Lawn Rate' : 'Overseeding Rate',
                secondaryValue: `${areaSqFt.toLocaleString()} sq ft`,
                secondaryLabel: `${ratePer1000} lbs/1k sq ft`,
              }}
            >
              <div className="bg-slate-50/70 border border-slate-200 rounded-lg divide-y divide-slate-200/80 text-xs">
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">5-lb Bags:</span>
                  <strong className="font-mono tabular-nums text-slate-900">{res.bags5lb} bags</strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">10-lb Bags:</span>
                  <strong className="font-mono tabular-nums text-slate-900">{res.bags10lb} bags</strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">25-lb Contractor Bags:</span>
                  <strong className="font-mono tabular-nums text-emerald-800">{res.bags25lb} bags</strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Starter Fertilizer Needed:</span>
                  <strong className="font-mono tabular-nums text-emerald-800">{res.starterFertilizerLbs} lbs</strong>
                </div>
              </div>
            </ProjectPhotoPreview>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={handleAddToBOM}
              className={CALC_PRIMARY_BTN_CLASS}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add Grass Seed to BOM</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label="Total Seed Required"
          value={`${res.totalLbs.toFixed(1)} lbs`}
          sublabel={`${res.totalKg.toFixed(1)} kg total`}
        />
        <CalcKpiCard
          label="Recommended 25-lb Bags"
          value={`${res.bags25lb} bags`}
          sublabel={`Or ${res.bags10lb} × 10-lb bags`}
        />
        <CalcKpiCard
          label="Starter Fertilizer (Optional)"
          value={`${res.starterFertilizerLbs} lbs`}
          sublabel="Approx. 3.5 lb/1k — follow label & soil test"
        />
        <CalcKpiCard
          label="Seed Cost Estimate"
          value={`$${(res.totalLbs * pricePerLb).toFixed(2)}`}
          sublabel={`@ $${pricePerLb}/lb average`}
        />
      </div>
      <p className="text-[11px] text-slate-500 leading-relaxed -mt-2">
        <strong>Label-Rate Note:</strong> Preset seeding rates are representative averages; coated seed products and cultivar blends carry specific rates on the bag label. Starter fertilizer is optional and may be restricted locally unless supported by a soil test.
      </p>
    </div>
  );
};
