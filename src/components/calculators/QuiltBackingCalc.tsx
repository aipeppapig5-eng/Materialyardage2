import React, { useState, useMemo } from 'react';
import { BOMItem, MeasurementSystem } from '../../types';
import { calculateQuiltBacking, QuiltParams } from '../../utils/fabricMath';
import { ShoppingCart } from 'lucide-react';
import { useDynamicCalculatorSEO, readCalculatorQueryParams } from '../../utils/dynamicSEO';
import { DynamicSEOPresets } from '../DynamicSEOPresets';
import { ProjectPhotoPreview } from '../ProjectPhotoPreview';
import {
  CALC_INPUT_CLASS,
  CALC_PRIMARY_BTN_CLASS,
  CurrencyInput,
  CalcKpiCard,
} from './CalcUI';

interface QuiltBackingCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
}

export const QuiltBackingCalc: React.FC<QuiltBackingCalcProps> = ({
  system,
  onAddToBOM,
}) => {
  const units = system === 'imperial' ? 'in' : 'cm';
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);

  const [topWidth, setTopWidth] = useState<number>(Number(initialParams.w) || 60);
  const [topLength, setTopLength] = useState<number>(Number(initialParams.l) || 80);
  const [overhang, setOverhang] = useState<number>(4);
  const [fabricWidth, setFabricWidth] = useState<number>(Number(initialParams.bolt) || 44);
  const [bindingWidth, setBindingWidth] = useState<number>(2.5);
  const [pricePerYard, setPricePerYard] = useState<number>(14);

  const params: QuiltParams = {
    topWidthInches: topWidth,
    topLengthInches: topLength,
    overhangInches: overhang,
    fabricWidthInches: fabricWidth,
    bindingWidthInches: bindingWidth,
    miterSeamAllowanceInches: 12,
  };

  const res = useMemo(() => calculateQuiltBacking(params), [params]);

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'quilt_backing',
      topWidthInches: topWidth,
      topLengthInches: topLength,
      fabricWidthInches: fabricWidth,
      totalYards: res.totalProjectYards,
      backingYards: res.backingYards,
      bindingYards: res.bindingYards,
      seamOrientation: res.seamOrientation,
      unitPrice: pricePerYard,
    },
    { updateUrlQuery: true }
  );

  const presets = [
    {
      label: 'Baby / Crib (36" × 52")',
      sublabel: '2.5 yds on 44"',
      active: topWidth === 36 && topLength === 52,
      onClick: () => {
        setTopWidth(36);
        setTopLength(52);
      },
    },
    {
      label: 'Throw Quilt (60" × 80")',
      sublabel: '5.6 yds on 44"',
      active: topWidth === 60 && topLength === 80,
      onClick: () => {
        setTopWidth(60);
        setTopLength(80);
      },
    },
    {
      label: 'Twin Quilt (70" × 90")',
      sublabel: '6.2 yds on 44"',
      active: topWidth === 70 && topLength === 90,
      onClick: () => {
        setTopWidth(70);
        setTopLength(90);
      },
    },
    {
      label: 'Queen Quilt (90" × 108")',
      sublabel: '9.2 yds on 44"',
      active: topWidth === 90 && topLength === 108,
      onClick: () => {
        setTopWidth(90);
        setTopLength(108);
      },
    },
    {
      label: 'King Quilt (110" × 108")',
      sublabel: '10.1 yds on 44"',
      active: topWidth === 110 && topLength === 108,
      onClick: () => {
        setTopWidth(110);
        setTopLength(108);
      },
    },
  ];

  const handleAddEstimateToBOM = () => {
    onAddToBOM({
      name: `Quilt Backing & Binding (${topWidth}" × ${topLength}" Quilt Top)`,
      category: 'fabric',
      calculatorType: 'Quilt Backing & Binding',
      primaryQuantity: Number(res.totalProjectYards.toFixed(2)),
      primaryUnit: 'yards',
      secondarySummary: `${res.backingYards.toFixed(2)} yd backing (${res.seamOrientation} seam) + ${res.bindingYards.toFixed(2)} yd binding`,
      unitPrice: pricePerYard,
      notes: `${res.panelsNeeded} backing panels on ${fabricWidth}" fabric. ${res.stripsNeeded} binding strips (${bindingWidth}" wide).`,
    });
  };

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle="Standard Quilt Size Dimensions"
        presets={presets}
        canonicalPath="/quilt-backing-binding-calculator"
        currentQuery={dynamicSEO?.queryString}
        currentSummary={dynamicSEO?.h1Context}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <h2 className="text-base font-bold text-slate-900 tracking-tight border-b border-slate-100 pb-3">
              Quilt Dimensions &amp; Fabric
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Quilt Top Width ({units})
                </label>
                <input
                  type="number"
                  min="10"
                  step="1"
                  value={topWidth}
                  onChange={e => setTopWidth(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Quilt Top Length ({units})
                </label>
                <input
                  type="number"
                  min="10"
                  step="1"
                  value={topLength}
                  onChange={e => setTopLength(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Longarm Overhang ({units})
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={overhang}
                  onChange={e => setOverhang(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Backing Fabric Bolt Width
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: '42" Quilting', val: 42 },
                    { label: '44" Standard', val: 44 },
                    { label: '108" Wide', val: 108 },
                  ].map(opt => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setFabricWidth(opt.val)}
                      className={`py-2 px-2 text-xs rounded-lg border text-center transition-colors cursor-pointer ${
                        fabricWidth === opt.val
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
                  Binding Strip Width ({units})
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: '2.25" French', val: 2.25 },
                    { label: '2.5" Standard', val: 2.5 },
                    { label: '3.0" Wide', val: 3.0 },
                  ].map(opt => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setBindingWidth(opt.val)}
                      className={`py-2 px-2 text-xs rounded-lg border text-center transition-colors cursor-pointer ${
                        bindingWidth === opt.val
                          ? 'bg-emerald-50/80 border-emerald-700 text-emerald-950 font-semibold'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 text-xs">
            <span className="text-slate-600 tabular-nums">
              Total required backing size: <strong className="text-slate-900 font-mono">{res.totalWidthNeeded}" × {res.totalLengthNeeded}"</strong> (incl. {overhang}" borders)
            </span>
            <div className="flex items-center gap-2">
              <span className="text-slate-600 font-medium">Price / yd:</span>
              <CurrencyInput value={pricePerYard} onChange={setPricePerYard} min={0} step={0.5} className="w-24" />
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Visual Diagram */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <ProjectPhotoPreview
              calculatorId="quilt_backing"
              title="Backing Seams & Quilt Studio Photo"
              metricsOverlay={{
                primaryValue: `${res.backingYards.toFixed(2)} yd`,
                primaryLabel: 'Backing Yardage',
                secondaryValue: `${res.bindingYards.toFixed(2)} yd`,
                secondaryLabel: 'Binding Yardage',
              }}
            >
              <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3 flex flex-col items-center justify-center relative h-52">
                <div className="w-48 h-40 border-2 border-dashed border-emerald-600 bg-emerald-50/60 relative flex items-center justify-center">
                  <div className="w-36 h-28 border border-slate-700 bg-white flex flex-col items-center justify-center text-center p-1">
                    <span className="text-xs font-semibold text-slate-800">Quilt Top</span>
                    <span className="text-[10px] font-mono tabular-nums text-slate-500">{topWidth}" × {topLength}"</span>
                  </div>

                  {res.seamOrientation === 'vertical' && (
                    <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-red-400 border-r border-dashed border-red-600" />
                  )}
                  {res.seamOrientation === 'horizontal' && (
                    <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-red-400 border-b border-dashed border-red-600" />
                  )}
                </div>
              </div>
            </ProjectPhotoPreview>

            <div className="grid grid-cols-2 divide-x divide-slate-200 bg-slate-50/70 border border-slate-200 rounded-lg text-xs">
              <div className="p-2.5">
                <span className="text-slate-500 block">Seam Layout</span>
                <strong className="text-sm text-emerald-800 capitalize tabular-nums">
                  {res.seamOrientation} ({res.panelsNeeded} {res.panelsNeeded === 1 ? 'panel' : 'panels'})
                </strong>
              </div>
              <div className="p-2.5">
                <span className="text-slate-500 block">Perimeter &amp; Binding</span>
                <strong className="text-sm font-mono text-slate-900 tabular-nums">
                  {res.perimeterInches}" ({res.stripsNeeded} strips)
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
              <span>Add Quilt to Project BOM</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label="Backing Yardage"
          value={`${res.backingYards.toFixed(2)} yd`}
          sublabel={`${res.panelsNeeded} panel(s) of ${fabricWidth}" fabric`}
        />
        <CalcKpiCard
          label="Binding Yardage"
          value={`${res.bindingYards.toFixed(2)} yd`}
          sublabel={`${res.stripsNeeded} strips @ ${bindingWidth}" width`}
        />
        <CalcKpiCard
          label="Total Project Fabric"
          value={`${res.totalProjectYards.toFixed(2)} yd`}
          sublabel="Backing + Binding combined"
        />
        <CalcKpiCard
          label="Estimated Fabric Cost"
          value={`$${(res.totalProjectYards * pricePerYard).toFixed(2)}`}
          sublabel={`@ $${pricePerYard}/yard`}
        />
      </div>
    </div>
  );
};
