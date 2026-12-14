import React, { useState, useMemo } from 'react';
import { BOMItem, MeasurementSystem } from '../../types';
import { calculateCurtains, CurtainParams } from '../../utils/fabricMath';
import { ShoppingCart } from 'lucide-react';
import { useDynamicCalculatorSEO, readCalculatorQueryParams } from '../../utils/dynamicSEO';
import { DynamicSEOPresets } from '../DynamicSEOPresets';
import { ProjectPhotoPreview } from '../ProjectPhotoPreview';
import {
  CALC_INPUT_CLASS,
  CALC_SELECT_MONO_CLASS,
  CALC_CHECKBOX_CLASS,
  CALC_PRIMARY_BTN_CLASS,
  CurrencyInput,
  CalcKpiCard,
} from './CalcUI';

interface CurtainDraperyCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
}

export const CurtainDraperyCalc: React.FC<CurtainDraperyCalcProps> = ({
  system,
  onAddToBOM,
}) => {
  const units = system === 'imperial' ? 'in' : 'cm';
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);

  const [trackWidth, setTrackWidth] = useState<number>(Number(initialParams.rod) || 72);
  const [finishedDrop, setFinishedDrop] = useState<number>(Number(initialParams.drop) || 84);
  const [pairOfCurtains, setPairOfCurtains] = useState<boolean>(true);
  const [fullness, setFullness] = useState<number>(Number(initialParams.fullness) || 2.0);
  const [fabricWidth, setFabricWidth] = useState<number>(Number(initialParams.bolt) || 54);
  const [headerAllowance, setHeaderAllowance] = useState<number>(6);
  const [bottomHem, setBottomHem] = useState<number>(8);
  const [puddle] = useState<number>(0);
  const [verticalRepeat, setVerticalRepeat] = useState<number>(0);
  const [includeLining, setIncludeLining] = useState<boolean>(true);
  const [pricePerYard, setPricePerYard] = useState<number>(28);

  const params: CurtainParams = {
    trackWidthInches: trackWidth,
    finishedDropInches: finishedDrop,
    pairOfCurtains,
    fullness,
    fabricWidthInches: fabricWidth,
    headerAllowanceInches: headerAllowance,
    bottomHemInches: bottomHem,
    puddleInches: puddle,
    verticalRepeatInches: verticalRepeat,
  };

  const res = useMemo(() => calculateCurtains(params), [params]);

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'curtains_drapery',
      trackWidthInches: trackWidth,
      finishedDropInches: finishedDrop,
      fullness,
      pairOfCurtains,
      fabricWidthInches: fabricWidth,
      totalYards: res.totalYards,
      totalWidthsNeeded: res.totalWidthsNeeded,
      includeLining,
      unitPrice: pricePerYard,
    },
    { updateUrlQuery: true }
  );

  const presets = [
    {
      label: '63" Sill Drop (72" Rod)',
      sublabel: '2x Fullness · 8.3 yds',
      active: finishedDrop === 63 && trackWidth === 72,
      onClick: () => {
        setFinishedDrop(63);
        setTrackWidth(72);
        setFullness(2.0);
      },
    },
    {
      label: '84" Floor Drop (72" Rod)',
      sublabel: '2x Fullness · 10.9 yds',
      active: finishedDrop === 84 && trackWidth === 72,
      onClick: () => {
        setFinishedDrop(84);
        setTrackWidth(72);
        setFullness(2.0);
      },
    },
    {
      label: '96" High Ceiling (72" Rod)',
      sublabel: '2x Fullness · 12.2 yds',
      active: finishedDrop === 96 && trackWidth === 72,
      onClick: () => {
        setFinishedDrop(96);
        setTrackWidth(72);
        setFullness(2.0);
      },
    },
    {
      label: '108" Luxury Puddle (96" Rod)',
      sublabel: '2.5x Fullness · 20.3 yds',
      active: finishedDrop === 108 && trackWidth === 96 && fullness === 2.5,
      onClick: () => {
        setFinishedDrop(108);
        setTrackWidth(96);
        setFullness(2.5);
      },
    },
  ];

  const handleAddEstimateToBOM = () => {
    onAddToBOM({
      name: `Curtain Fabric (${pairOfCurtains ? 'Pair' : 'Single'} - ${finishedDrop}" Drop × ${fullness}x Fullness)`,
      category: 'fabric',
      calculatorType: 'Curtains & Drapery Yardage',
      primaryQuantity: Number(res.totalYards.toFixed(2)),
      primaryUnit: 'yards',
      secondarySummary: `${res.totalWidthsNeeded} widths of fabric, ${res.adjustedCutLength}" cut length`,
      unitPrice: pricePerYard,
      notes: `${includeLining ? `Includes ${res.liningYards.toFixed(2)} yd lining. ` : ''}${verticalRepeat > 0 ? `Matched to ${verticalRepeat}" vertical repeat.` : 'Plain solid fabric.'}`,
    });
  };

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle="Common Long-Tail Curtain Drops & Rod Sizes"
        presets={presets}
        canonicalPath="/curtain-fabric-calculator"
        currentQuery={dynamicSEO?.queryString}
        currentSummary={dynamicSEO?.h1Context}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Cols: Inputs */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <h2 className="text-base font-bold text-slate-900 tracking-tight border-b border-slate-100 pb-3">
              Curtain &amp; Window Specifications
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Track / Rod Width ({units})
                </label>
                <input
                  type="number"
                  min="10"
                  step="1"
                  value={trackWidth}
                  onChange={e => setTrackWidth(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Finished Drop / Length ({units})
                </label>
                <input
                  type="number"
                  min="10"
                  step="1"
                  value={finishedDrop}
                  onChange={e => setFinishedDrop(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
            </div>

            {/* Fullness & Panel configuration */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Fullness Multiplier
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: '1.5x Light', val: 1.5 },
                    { label: '2.0x Standard', val: 2.0 },
                    { label: '2.5x Luxury', val: 2.5 },
                  ].map(opt => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setFullness(opt.val)}
                      className={`py-2 px-2 text-xs rounded-lg border text-center transition-colors cursor-pointer ${
                        fullness === opt.val
                          ? 'bg-emerald-50/80 border-emerald-700 text-emerald-950 font-semibold'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Panel Configuration
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPairOfCurtains(true)}
                    className={`py-2 px-2 text-xs rounded-lg border text-center transition-colors cursor-pointer ${
                      pairOfCurtains
                        ? 'bg-emerald-50/80 border-emerald-700 text-emerald-950 font-semibold'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Pair (2 Panels)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPairOfCurtains(false)}
                    className={`py-2 px-2 text-xs rounded-lg border text-center transition-colors cursor-pointer ${
                      !pairOfCurtains
                        ? 'bg-emerald-50/80 border-emerald-700 text-emerald-950 font-semibold'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Single Panel
                  </button>
                </div>
              </div>
            </div>

            {/* Allowances & Repeats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  Fabric Width ({units})
                </label>
                <select
                  value={fabricWidth}
                  onChange={e => setFabricWidth(Number(e.target.value))}
                  className={CALC_SELECT_MONO_CLASS}
                >
                  <option value={44}>44" Cotton</option>
                  <option value={54}>54" Decor</option>
                  <option value={60}>60" Drapery</option>
                  <option value={118}>118" Wide</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  Header ({units})
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={headerAllowance}
                  onChange={e => setHeaderAllowance(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  Bottom Hem ({units})
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={bottomHem}
                  onChange={e => setBottomHem(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  Pattern Repeat ({units})
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={verticalRepeat}
                  onChange={e => setVerticalRepeat(Number(e.target.value))}
                  placeholder="0 if solid"
                  className={CALC_INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeLining}
                onChange={e => setIncludeLining(e.target.checked)}
                className={CALC_CHECKBOX_CLASS}
              />
              <span className="text-xs text-slate-700 font-medium tabular-nums">
                Include blackout / thermal lining yardage ({res.liningYards.toFixed(2)} yd)
              </span>
            </label>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600 font-medium">Price / yd:</span>
              <CurrencyInput value={pricePerYard} onChange={setPricePerYard} min={0} step={1} className="w-24" />
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Visual Diagram */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <ProjectPhotoPreview
              calculatorId="curtains_drapery"
              title="Window & Tailored Drapery Photo"
              metricsOverlay={{
                primaryValue: `${res.totalYards.toFixed(2)} yds`,
                primaryLabel: 'Required Fabric',
                secondaryValue: `${res.totalWidthsNeeded} widths`,
                secondaryLabel: 'Panel Cuts',
              }}
            >
              <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3 flex flex-col items-center justify-center relative overflow-hidden h-52">
                <div className="w-4/5 h-2 bg-slate-700 rounded-full relative mb-1 flex items-center justify-between px-1">
                  <div className="w-2.5 h-2.5 bg-slate-800 rounded-full -ml-2" />
                  <div className="w-2.5 h-2.5 bg-slate-800 rounded-full -mr-2" />
                </div>

                <div className="w-3/5 h-36 border-4 border-slate-300 bg-sky-50/60 relative flex items-center justify-center">
                  <div className="w-full h-0.5 bg-slate-300 absolute top-1/2" />
                  <div className="h-full w-0.5 bg-slate-300 absolute left-1/2" />

                  <div
                    className="absolute left-0 top-0 bottom-0 bg-emerald-800/85 border-r border-emerald-950 flex flex-col justify-between"
                    style={{ width: pairOfCurtains ? '45%' : '90%' }}
                  >
                    <div className="w-full h-full opacity-30 bg-[repeating-linear-gradient(90deg,transparent,transparent_6px,rgba(0,0,0,0.4)_6px,rgba(0,0,0,0.4)_12px)]" />
                  </div>

                  {pairOfCurtains && (
                    <div className="absolute right-0 top-0 bottom-0 w-[45%] bg-emerald-800/85 border-l border-emerald-950">
                      <div className="w-full h-full opacity-30 bg-[repeating-linear-gradient(90deg,transparent,transparent_6px,rgba(0,0,0,0.4)_6px,rgba(0,0,0,0.4)_12px)]" />
                    </div>
                  )}
                </div>
              </div>
            </ProjectPhotoPreview>

            <div className="grid grid-cols-2 divide-x divide-slate-200 bg-slate-50/70 border border-slate-200 rounded-lg text-xs">
              <div className="p-2.5">
                <span className="text-slate-500 block">Widths Joined</span>
                <strong className="text-sm font-mono text-slate-900 tabular-nums">
                  {res.widthsPerPanel} / panel
                </strong>
              </div>
              <div className="p-2.5">
                <span className="text-slate-500 block">Raw Cut Drop</span>
                <strong className="text-sm font-mono text-slate-900 tabular-nums">
                  {res.adjustedCutLength}"
                </strong>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={handleAddEstimateToBOM}
              className={CALC_PRIMARY_BTN_CLASS}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add Curtains to Project BOM</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label="Fabric Required"
          value={`${res.totalYards.toFixed(2)} yd`}
          sublabel={`${res.totalMeters.toFixed(2)} meters`}
        />
        <CalcKpiCard
          label="Fabric Widths Required"
          value={`${res.totalWidthsNeeded} widths`}
          sublabel={<span className="font-mono">{res.widthsPerPanel} per panel × {res.panelsCount} panels</span>}
        />
        <CalcKpiCard
          label="Cut Length Per Width"
          value={`${res.adjustedCutLength}"`}
          sublabel={`Base ${res.baseCutLength}" ${verticalRepeat > 0 ? '+ pattern repeat' : ''}`}
        />
        <CalcKpiCard
          label="Estimated Fabric Cost"
          value={`$${(res.totalYards * pricePerYard).toFixed(2)}`}
          sublabel={`@ $${pricePerYard}/yard`}
        />
      </div>
    </div>
  );
};
