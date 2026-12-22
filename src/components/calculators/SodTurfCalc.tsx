import React, { useState, useMemo } from 'react';
import { BOMItem, MeasurementSystem } from '../../types';
import { calculateSod } from '../../utils/constructionMath';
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

interface SodTurfCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
}

export const SodTurfCalc: React.FC<SodTurfCalcProps> = ({
  onAddToBOM,
}) => {
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);
  const [lawnLength, setLawnLength] = useState<number>(Number(initialParams.l) || 50);
  const [lawnWidth, setLawnWidth] = useState<number>(Number(initialParams.w) || 30);
  const [palletSizeSqFt, setPalletSizeSqFt] = useState<number>(Number(initialParams.yield) || 450);
  const [cuttingWaste, setCuttingWaste] = useState<number>(8);
  const [costPerPallet, setCostPerPallet] = useState<number>(250);

  const rawArea = lawnLength * lawnWidth;
  const res = useMemo(() => {
    return calculateSod(rawArea, 2, 5, palletSizeSqFt, cuttingWaste);
  }, [rawArea, palletSizeSqFt, cuttingWaste]);

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'sod_turf',
      lawnLength,
      lawnWidth,
      areaSqFt: rawArea,
      palletSizeSqFt,
      wholePallets: res.wholePallets,
      rollsNeeded: res.rollsNeeded,
      totalAreaWithWaste: res.totalAreaWithWaste,
      unitPrice: costPerPallet,
    },
    { updateUrlQuery: true }
  );

  const presets = [
    {
      label: '500 Sq Ft Front Lawn',
      sublabel: '2 pallets · 54 rolls',
      active: lawnLength === 25 && lawnWidth === 20,
      onClick: () => {
        setLawnLength(25);
        setLawnWidth(20);
      },
    },
    {
      label: '1,000 Sq Ft Lawn',
      sublabel: '3 pallets · 108 rolls',
      active: lawnLength === 40 && lawnWidth === 25,
      onClick: () => {
        setLawnLength(40);
        setLawnWidth(25);
      },
    },
    {
      label: "1,500 Sq Ft (50'×30')",
      sublabel: '4 pallets · 162 rolls',
      active: lawnLength === 50 && lawnWidth === 30,
      onClick: () => {
        setLawnLength(50);
        setLawnWidth(30);
      },
    },
    {
      label: '2,500 Sq Ft Back Lawn',
      sublabel: '6 pallets · 270 rolls',
      active: lawnLength === 50 && lawnWidth === 50,
      onClick: () => {
        setLawnLength(50);
        setLawnWidth(50);
      },
    },
    {
      label: '5,000 Sq Ft Large Lot',
      sublabel: '12 pallets · 540 rolls',
      active: lawnLength === 100 && lawnWidth === 50,
      onClick: () => {
        setLawnLength(100);
        setLawnWidth(50);
      },
    },
  ];

  const handleAddEstimateToBOM = () => {
    onAddToBOM({
      name: `Sod / Turf Grass (${rawArea} sq ft lawn)`,
      category: 'construction',
      calculatorType: 'Sod & Turf Lawn Calculator',
      primaryQuantity: res.wholePallets,
      primaryUnit: 'pallets',
      secondarySummary: `${res.rollsNeeded} rolls (2'×5') · ${res.totalAreaWithWaste.toFixed(0)} sq ft total`,
      unitPrice: costPerPallet,
      notes: `Includes ${cuttingWaste}% perimeter cutting waste. Pallet yield: ${palletSizeSqFt} sq ft.`,
    });
  };

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle="Common Long-Tail Lawn Sizes"
        presets={presets}
        canonicalPath="/sod-calculator"
        currentQuery={dynamicSEO?.queryString}
        currentSummary={dynamicSEO?.h1Context}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <h2 className="text-base font-bold text-slate-900 tracking-tight border-b border-slate-100 pb-3">
              Lawn Dimensions &amp; Pallet Sizes
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Lawn Length (feet)
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={lawnLength}
                  onChange={e => setLawnLength(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Lawn Width (feet)
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={lawnWidth}
                  onChange={e => setLawnWidth(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Pallet Size (Sq Ft)
              </label>
              <select
                value={palletSizeSqFt}
                onChange={e => setPalletSizeSqFt(Number(e.target.value))}
                className={CALC_SELECT_MONO_CLASS}
              >
                <option value={450}>450 sq ft (East/Midwest)</option>
                <option value={500}>500 sq ft (West/South)</option>
                <option value={400}>400 sq ft (Bluegrass)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Cutting Waste (%)
              </label>
              <input
                type="number"
                min="3"
                max="20"
                step="1"
                value={cuttingWaste}
                onChange={e => setCuttingWaste(Number(e.target.value))}
                className={CALC_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Cost per Pallet ($)
              </label>
              <CurrencyInput value={costPerPallet} onChange={setCostPerPallet} min={0} step={5} />
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Visual and info */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <ProjectPhotoPreview
              calculatorId="sod_turf"
              title="Lawn Area & Sod Pallets Photo"
              metricsOverlay={{
                primaryValue: `${res.wholePallets} pallets`,
                primaryLabel: 'Whole Pallets',
                secondaryValue: `${res.totalAreaWithWaste.toFixed(0)} sq ft`,
                secondaryLabel: 'Total Sod Area',
              }}
            >
              <div className="bg-slate-50/70 border border-slate-200 rounded-lg divide-y divide-slate-200/80 text-xs">
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Net Measured Lawn:</span>
                  <strong className="font-mono tabular-nums text-slate-900">{rawArea} sq ft</strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Total with {cuttingWaste}% Waste:</span>
                  <strong className="font-mono tabular-nums text-emerald-800">{res.totalAreaWithWaste.toFixed(0)} sq ft</strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Single Roll Size:</span>
                  <span className="font-mono tabular-nums text-slate-700">2' × 5' (10 sq ft)</span>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Pallets (Rounded Up):</span>
                  <strong className="font-mono tabular-nums text-emerald-800">{res.wholePallets} pallets ({res.palletsNeeded.toFixed(1)} unrounded)</strong>
                </div>
              </div>
            </ProjectPhotoPreview>
            <p className="text-[11px] text-slate-500">
              Pallet coverage is supplier-specific (commonly 400–500 sq ft)—verify whether partial pallets or individual rolls are sold. Install sod promptly (typically within 24–48 hours).
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={handleAddEstimateToBOM}
              className={CALC_PRIMARY_BTN_CLASS}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add Sod to Project BOM</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label="Whole Pallets to Order"
          value={`${res.wholePallets} pallets`}
          sublabel={`Unrounded: ${res.palletsNeeded.toFixed(1)} pallets`}
        />
        <CalcKpiCard
          label="Individual Rolls (2' × 5')"
          value={`${res.rollsNeeded} rolls`}
          sublabel={<span className="font-mono">10 sq ft per roll</span>}
        />
        <CalcKpiCard
          label="Total Area with Waste"
          value={`${res.totalAreaWithWaste.toFixed(0)} sq ft`}
          sublabel={`${cuttingWaste}% allowance included`}
        />
        <CalcKpiCard
          label="Estimated Sod Cost"
          value={`$${(res.wholePallets * costPerPallet).toFixed(2)}`}
          sublabel={`@ $${costPerPallet}/pallet`}
        />
      </div>
    </div>
  );
};
