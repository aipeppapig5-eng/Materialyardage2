import React, { useState, useMemo } from 'react';
import { BOMItem, MeasurementSystem } from '../../types';
import { calculatePottingSoil, PlanterShape } from '../../utils/constructionMath';
import { ShoppingCart } from 'lucide-react';
import { DynamicSEOPresets } from '../DynamicSEOPresets';
import { ProjectPhotoPreview } from '../ProjectPhotoPreview';
import { readCalculatorQueryParams, useDynamicCalculatorSEO } from '../../utils/dynamicSEO';
import {
  CALC_INPUT_CLASS,
  CALC_PRIMARY_BTN_CLASS,
  CurrencyInput,
  CalcKpiCard,
  CalcResetButton,
} from './CalcUI';

interface PottingSoilCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
}

export const PottingSoilCalc: React.FC<PottingSoilCalcProps> = ({
  onAddToBOM,
}) => {
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);
  const [shape, setShape] = useState<PlanterShape>(
    (initialParams.shape as PlanterShape) || 'tapered_pot'
  );
  const [dim1, setDim1] = useState<number>(Number(initialParams.dim1 || initialParams.l) || 14);
  const [dim2, setDim2] = useState<number>(Number(initialParams.dim2 || initialParams.w) || 10);
  const [heightIn, setHeightIn] = useState<number>(Number(initialParams.h || initialParams.height) || 12);
  const [potCount, setPotCount] = useState<number>(initialParams.shape ? 1 : 4);
  const [fillRatioPct, setFillRatioPct] = useState<number>(92);
  const [pricePer32QtBag, setPricePer32QtBag] = useState<number>(16);

  const res = useMemo(() => {
    return calculatePottingSoil(shape, dim1, dim2, heightIn, potCount, Math.max(0.5, Math.min(1, fillRatioPct / 100)));
  }, [shape, dim1, dim2, heightIn, potCount, fillRatioPct]);

  const handleReset = () => {
    setShape('tapered_pot');
    setDim1(14);
    setDim2(10);
    setHeightIn(12);
    setPotCount(4);
    setFillRatioPct(92);
    setPricePer32QtBag(16);
  };

  const presets = [
    {
      label: '12" Standard Flower Pot',
      sublabel: '~13 dry quarts / pot',
      active: shape === 'tapered_pot' && dim1 === 12 && dim2 === 9 && heightIn === 11,
      onClick: () => {
        setShape('tapered_pot');
        setDim1(12);
        setDim2(9);
        setHeightIn(11);
      },
    },
    {
      label: '5-Gallon Fabric Grow Bag',
      sublabel: '12" Ø × 10" H (~15.5 qts)',
      active: shape === 'cylinder_growbag' && dim1 === 12 && heightIn === 10,
      onClick: () => {
        setShape('cylinder_growbag');
        setDim1(12);
        setDim2(12);
        setHeightIn(10);
      },
    },
    {
      label: '10-Gallon Tomato Grow Bag',
      sublabel: '16" Ø × 12" H (~33 qts)',
      active: shape === 'cylinder_growbag' && dim1 === 16 && heightIn === 12,
      onClick: () => {
        setShape('cylinder_growbag');
        setDim1(16);
        setDim2(16);
        setHeightIn(12);
      },
    },
    {
      label: '36" Deck Window Box',
      sublabel: '36"×8"×8" (~31.5 qts)',
      active: shape === 'window_box' && dim1 === 36 && dim2 === 8 && heightIn === 8,
      onClick: () => {
        setShape('window_box');
        setDim1(36);
        setDim2(8);
        setHeightIn(8);
      },
    },
  ];

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'potting_soil',
      shape,
      dim1,
      dim2,
      heightIn,
      potCount,
      dryQuarts: res.dryQuarts,
      gallons: res.gallons,
      bags32Qt: res.bags32Qt,
      unitPrice: pricePer32QtBag,
    },
    { updateUrlQuery: true }
  );

  const handleAddToBOM = () => {
    onAddToBOM({
      name: `Potting Mix (${potCount}× ${shape.replace('_', ' ')} planters)`,
      category: 'construction',
      calculatorType: 'Potting Mix & Planter Calculator',
      primaryQuantity: res.bags32Qt,
      primaryUnit: 'bags (32-qt)',
      secondarySummary: `${res.dryQuarts.toFixed(1)} dry quarts · ${res.gallons.toFixed(1)} gal · ${res.totalCuFt.toFixed(2)} cu ft`,
      unitPrice: pricePer32QtBag,
      notes: `Includes ~8% top watering rim headroom.`,
    });
  };

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle="Common Container & Grow Bag Presets"
        presets={presets}
        canonicalPath="/potting-soil-calculator"
        currentQuery={dynamicSEO?.queryString}
        currentSummary={`${potCount}× Containers = ${res.dryQuarts.toFixed(1)} Dry Quarts (${res.totalCuFt.toFixed(2)} cu ft)`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-bold text-slate-900 tracking-tight">
                  Planter Shape &amp; Container Dimensions
                </h2>
                <CalcResetButton onClick={handleReset} />
              </div>
              <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                {[
                  { id: 'tapered_pot', label: 'Round Tapered Pot' },
                  { id: 'cylinder_growbag', label: 'Grow Bag / Cylinder' },
                  { id: 'window_box', label: 'Window Box' },
                ].map(s => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setShape(s.id as PlanterShape)}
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {shape === 'window_box' ? 'Box Length (in)' : shape === 'tapered_pot' ? 'Top Diameter (in)' : 'Diameter (in)'}
                </label>
                <input
                  type="number"
                  min="2"
                  step="0.5"
                  value={dim1}
                  onChange={e => setDim1(Math.max(1, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              {shape !== 'cylinder_growbag' && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    {shape === 'window_box' ? 'Box Width (in)' : 'Base Diameter (in)'}
                  </label>
                  <input
                    type="number"
                    min="2"
                    step="0.5"
                    value={dim2}
                    onChange={e => setDim2(Math.max(1, Number(e.target.value)))}
                    className={CALC_INPUT_CLASS}
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Container Height (in)
                </label>
                <input
                  type="number"
                  min="2"
                  step="0.5"
                  value={heightIn}
                  onChange={e => setHeightIn(Math.max(1, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Number of Pots
                </label>
                <input
                  type="number"
                  min="1"
                  max="200"
                  step="1"
                  value={potCount}
                  onChange={e => setPotCount(Math.max(1, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 items-center">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Price per 32-Dry-Qt Bag ($)
              </label>
              <CurrencyInput value={pricePer32QtBag} onChange={setPricePer32QtBag} min={0} step={0.5} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <label className="font-medium">Fill factor:</label>
                <input
                  type="number"
                  min="60"
                  max="100"
                  value={fillRatioPct}
                  onChange={e => setFillRatioPct(Math.max(50, Math.min(100, Number(e.target.value))))}
                  className="w-16 px-1.5 py-1 text-xs bg-white border border-slate-300 rounded font-mono tabular-nums text-center focus:border-emerald-700 focus:outline-hidden"
                />
                <span>%</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Default 92% leaves ~1" watering lip (adjustable). 1 US dry qt = 67.2 in³; 1 US liq. gal = 231 in³ (≈3.44 dry qt).
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <ProjectPhotoPreview
              calculatorId="mulch_soil"
              title="Potting Mix Bag Sizing"
              metricsOverlay={{
                primaryValue: `${res.dryQuarts.toFixed(1)} Dry Qt`,
                primaryLabel: 'Total Mix Volume',
                secondaryValue: `${res.gallons.toFixed(1)} gal`,
                secondaryLabel: `${res.liters.toFixed(1)} Liters`,
              }}
            >
              <div className="bg-slate-50/70 border border-slate-200 rounded-lg divide-y divide-slate-200/80 text-xs">
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">8-Quart Bags (Houseplants):</span>
                  <strong className="font-mono tabular-nums text-slate-900">{res.bags8Qt} bags</strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">16-Quart Bags:</span>
                  <strong className="font-mono tabular-nums text-slate-900">{res.bags16Qt} bags</strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">32-Quart Bags (Standard):</span>
                  <strong className="font-mono tabular-nums text-emerald-800">{res.bags32Qt} bags</strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">2 Cu Ft Large Bags (~51 qt):</span>
                  <strong className="font-mono tabular-nums text-emerald-800">{res.bags2CuFt} bags</strong>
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
              <span>Add Potting Mix to BOM</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label="Total US Dry Quarts"
          value={`${res.dryQuarts.toFixed(1)} dry qt`}
          sublabel={`${res.liters.toFixed(1)} L · ${res.totalCuFt.toFixed(2)} cu ft`}
        />
        <CalcKpiCard
          label="US Liquid Gallons"
          value={`${res.gallons.toFixed(1)} liq gal`}
          sublabel={`Across ${potCount} container${potCount > 1 ? 's' : ''} (231 in³/gal)`}
        />
        <CalcKpiCard
          label="32-Qt Potting Bags"
          value={`${res.bags32Qt} bags`}
          sublabel={`Or ${res.bags2CuFt} × 2 cu ft bags`}
        />
        <CalcKpiCard
          label="Estimated Cost"
          value={`$${(res.bags32Qt * pricePer32QtBag).toFixed(2)}`}
          sublabel={`@ $${pricePer32QtBag}/32-qt bag`}
        />
      </div>
    </div>
  );
};
