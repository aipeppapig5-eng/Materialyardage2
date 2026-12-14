import React, { useState, useMemo } from 'react';
import { BedShape, BOMItem, MeasurementSystem } from '../../types';
import { LANDSCAPE_MATERIALS } from '../../data/materialsData';
import { calculateAreaSqFt, calculateMulch, generateCoverageMatrix } from '../../utils/constructionMath';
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
} from './CalcUI';

interface MulchSoilCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
  initialSubType?: string;
}

export const MulchSoilCalc: React.FC<MulchSoilCalcProps> = ({
  system,
  onAddToBOM,
  initialSubType,
}) => {
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);
  const defaultMaterialFromSubType =
    initialSubType === 'topsoil'
      ? 'topsoil_screened'
      : initialSubType === 'compost'
      ? 'compost_organic'
      : initialSubType === 'fill_dirt'
      ? 'fill_dirt'
      : initialSubType === 'playground'
      ? 'wood_chips'
      : 'bark_shredded';

  const defaultDepthFromSubType =
    initialSubType === 'compost'
      ? 2
      : initialSubType === 'topsoil'
      ? 4
      : initialSubType === 'fill_dirt'
      ? 6
      : initialSubType === 'playground'
      ? 9
      : 3;

  const [shape, setShape] = useState<BedShape>(
    (initialParams.shape as BedShape) || 'rectangle'
  );
  const [dim1, setDim1] = useState<number>(
    Number(initialParams.area || initialParams.l || initialParams.dim1) || 20
  );
  const [dim2, setDim2] = useState<number>(Number(initialParams.w || initialParams.dim2) || 15);
  const [depthInches, setDepthInches] = useState<number>(
    Number(initialParams.depth) || defaultDepthFromSubType
  );
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>(
    initialParams.mat || defaultMaterialFromSubType
  );
  const [compactionPercent, setCompactionPercent] = useState<number>(
    initialSubType === 'fill_dirt' ? 15 : 5
  );
  const [pricePerCuYd, setPricePerCuYd] = useState<number>(38);

  const materials = useMemo(() => {
    return LANDSCAPE_MATERIALS.filter(m => m.category === 'mulch' || m.category === 'soil');
  }, []);

  const activeMaterial = useMemo(() => {
    return materials.find(m => m.id === selectedMaterialId) || materials[0];
  }, [materials, selectedMaterialId]);

  const areaSqFt = useMemo(() => {
    return calculateAreaSqFt(shape, dim1, dim2);
  }, [shape, dim1, dim2]);

  const res = useMemo(() => {
    return calculateMulch(areaSqFt, depthInches, activeMaterial.tonsPerCuYd, compactionPercent);
  }, [areaSqFt, depthInches, activeMaterial, compactionPercent]);

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'mulch_soil',
      materialName: activeMaterial.name,
      shape,
      dim1,
      dim2,
      areaSqFt,
      depthInches,
      volumeCuYd: res.volumeCuYd,
      bags2CuFt: res.bags2CuFt,
      weightTons: res.weightTons,
      unitPrice: pricePerCuYd,
    },
    { updateUrlQuery: true }
  );

  const presets = [
    {
      label: '100 Sq Ft Flowerbed',
      sublabel: '3" depth · 0.9 yd³',
      active: shape === 'rectangle' && dim1 === 10 && dim2 === 10 && depthInches === 3,
      onClick: () => {
        setShape('rectangle');
        setDim1(10);
        setDim2(10);
        setDepthInches(3);
      },
    },
    {
      label: '250 Sq Ft Island Bed',
      sublabel: '3" depth · 2.3 yd³',
      active: shape === 'rectangle' && dim1 === 25 && dim2 === 10 && depthInches === 3,
      onClick: () => {
        setShape('rectangle');
        setDim1(25);
        setDim2(10);
        setDepthInches(3);
      },
    },
    {
      label: '500 Sq Ft Yard Border',
      sublabel: '3" depth · 4.6 yd³',
      active: shape === 'rectangle' && dim1 === 50 && dim2 === 10 && depthInches === 3,
      onClick: () => {
        setShape('rectangle');
        setDim1(50);
        setDim2(10);
        setDepthInches(3);
      },
    },
    {
      label: '1,000 Sq Ft Landscape',
      sublabel: '2" depth · 6.2 yd³',
      active: shape === 'rectangle' && dim1 === 50 && dim2 === 20 && depthInches === 2,
      onClick: () => {
        setShape('rectangle');
        setDim1(50);
        setDim2(20);
        setDepthInches(2);
      },
    },
    {
      label: '14 Ft Tree Ring Bed',
      sublabel: 'Outer Ø 14\', Inner Ø 4\'',
      active: shape === 'ring' && dim1 === 14 && dim2 === 4,
      onClick: () => {
        setShape('ring');
        setDim1(14);
        setDim2(4);
        setDepthInches(3);
      },
    },
  ];

  const coverageMatrix = useMemo(() => {
    return generateCoverageMatrix(areaSqFt, activeMaterial.tonsPerCuYd);
  }, [areaSqFt, activeMaterial]);

  const handleAddEstimateToBOM = () => {
    onAddToBOM({
      name: `${activeMaterial.name} (${areaSqFt.toFixed(0)} sq ft @ ${depthInches}" depth)`,
      category: 'construction',
      calculatorType: 'Mulch & Soil Calculator',
      primaryQuantity: Number(res.volumeCuYd.toFixed(2)),
      primaryUnit: 'cu yards',
      secondarySummary: `${res.bags2CuFt} bags (2 cu ft) · ${res.weightTons.toFixed(2)} tons · ${res.volumeCuM.toFixed(2)} m³`,
      unitPrice: pricePerCuYd,
      notes: `Shape: ${shape}. Area: ${areaSqFt.toFixed(1)} sq ft. Compaction factor: ${compactionPercent}%.`,
    });
  };

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle="Common Long-Tail Mulch & Soil Projects"
        presets={presets}
        canonicalPath="/mulch-calculator"
        currentQuery={dynamicSEO?.queryString}
        currentSummary={dynamicSEO?.h1Context}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Cols: Form Controls */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 tracking-tight">
                Bed Geometry &amp; Dimensions
              </h2>
              <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                {[
                  { id: 'rectangle', label: 'Rectangle' },
                  { id: 'circle', label: 'Circle' },
                  { id: 'ring', label: 'Ring' },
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

            {/* Dimension Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {shape === 'rectangle' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Bed Length (feet)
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
                      Bed Width (feet)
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
                    Bed Diameter (feet)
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

              {shape === 'ring' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Outer Diameter (feet)
                    </label>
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
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Inner Diameter (Tree/Pit feet)
                    </label>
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

              {shape === 'triangle' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Base Length (feet)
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
                      Height / Altitude (feet)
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
                    Total Measured Area (sq ft)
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
                  Target Depth (inches)
                </label>
                <input
                  type="number"
                  min="0.5"
                  max="24"
                  step="0.5"
                  value={depthInches}
                  onChange={e => setDepthInches(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
            </div>

            {/* Quick Depth Presets */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">Standard Depths:</span>
              {[
                { d: 2, label: '2" Top Dressing' },
                { d: 3, label: '3" Standard Beds' },
                { d: 4, label: '4" Weed Barrier' },
                { d: 6, label: '6" Playground/Fill' },
              ].map(dp => (
                <button
                  key={dp.d}
                  type="button"
                  onClick={() => setDepthInches(dp.d)}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                    depthInches === dp.d
                      ? 'bg-emerald-50 border-emerald-700 text-emerald-950 font-semibold'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {dp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Material & Pricing Select */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Mulch or Soil Type (with typical bulk density)
              </label>
              <select
                value={selectedMaterialId}
                onChange={e => setSelectedMaterialId(e.target.value)}
                className={CALC_SELECT_CLASS}
              >
                {materials.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} (~{m.tonsPerCuYd} tons/yd³)
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1.5">{activeMaterial.description}</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Price per Cubic Yard ($)
              </label>
              <CurrencyInput value={pricePerCuYd} onChange={setPricePerCuYd} min={0} step={1} />
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-[11px] text-slate-500">Compaction factor:</span>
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

        {/* Right 5 Cols: Visual Preview & BOM trigger */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <ProjectPhotoPreview
              calculatorId={
                initialSubType === 'topsoil'
                  ? 'topsoil_calc'
                  : initialSubType === 'compost'
                  ? 'compost_calc'
                  : initialSubType === 'fill_dirt'
                  ? 'fill_dirt'
                  : initialSubType === 'playground'
                  ? 'playground_mulch'
                  : 'mulch_soil'
              }
              title="Bed Shape & Field Photo"
              metricsOverlay={{
                primaryValue: `${res.volumeCuYd.toFixed(2)} yd³`,
                primaryLabel: 'Required Volume',
                secondaryValue: `${res.bags2CuFt} bags`,
                secondaryLabel: '2 cu ft Bags',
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
              <span className="text-xs font-bold text-slate-800 block">Retail Bag Equivalency</span>
              <div className="grid grid-cols-3 divide-x divide-slate-200 bg-slate-50/70 border border-slate-200 rounded-lg text-xs">
                <div className="p-2.5">
                  <span className="text-slate-500 block">40 lb bags</span>
                  <strong className="text-sm font-mono text-slate-900 tabular-nums">{res.bags40lb}</strong>
                </div>
                <div className="p-2.5">
                  <span className="text-slate-500 block">2 cu ft bags</span>
                  <strong className="text-sm font-mono text-slate-900 tabular-nums">{res.bags2CuFt}</strong>
                </div>
                <div className="p-2.5">
                  <span className="text-slate-500 block">3 cu ft bags</span>
                  <strong className="text-sm font-mono text-slate-900 tabular-nums">{res.bags3CuFt}</strong>
                </div>
              </div>
              {initialSubType === 'playground' ? (
                <div className="pt-1 space-y-1.5">
                  <span className="text-[11px] font-semibold text-slate-700 block">
                    ASTM Playground Fall-Height Depth:
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { depth: 6, label: '6" (4 ft fall)' },
                      { depth: 9, label: '9" (7 ft fall)' },
                      { depth: 12, label: '12" (10 ft fall)' },
                    ].map(item => (
                      <button
                        key={item.depth}
                        type="button"
                        onClick={() => setDepthInches(item.depth)}
                        className={`px-2 py-1 text-[11px] rounded-md border transition-colors cursor-pointer ${
                          depthInches === item.depth
                            ? 'bg-emerald-800 text-white border-emerald-800 font-semibold'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-[11px] text-slate-500 tabular-nums">
                  1 cu yd = 13.5 bags (2 cu ft), 9 bags (3 cu ft), or 36 bags (40-lb topsoil).
                </p>
              )}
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
                        id: 'temp_mulch_compare',
                        name: `${activeMaterial.name} (${areaSqFt.toFixed(0)} sq ft @ ${depthInches}" depth)`,
                        category: 'construction',
                        calculatorType: 'Mulch & Soil Calculator',
                        primaryQuantity: Number(res.volumeCuYd.toFixed(2)),
                        primaryUnit: 'cu yards',
                        secondarySummary: `${res.bags2CuFt} bags (2 cu ft) · ${res.weightTons.toFixed(2)} tons`,
                        unitPrice: pricePerCuYd,
                        timestamp: Date.now(),
                      },
                    },
                  })
                );
              }}
              className={CALC_COMPARE_BTN_CLASS}
              title="Compare Pine Bark vs Cedar vs Topsoil costs & volume adjustments"
            >
              <Scale className="w-3.5 h-3.5 text-emerald-700" />
              <span>Compare Materials (Pine vs Cedar vs Topsoil)</span>
            </button>

            <button
              type="button"
              onClick={handleAddEstimateToBOM}
              className={CALC_PRIMARY_BTN_CLASS}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add Mulch to Project BOM</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary KPI Outputs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label="Volume Required"
          value={`${res.volumeCuYd.toFixed(2)} yd³`}
          sublabel={`${res.volumeCuM.toFixed(2)} m³ · ${res.volumeCuFt.toFixed(0)} ft³`}
        />
        <CalcKpiCard
          label="Standard Bags Needed"
          value={`${res.bags2CuFt} bags`}
          sublabel="Based on standard 2 cu ft retail bags"
        />
        <CalcKpiCard
          label="Estimated Weight"
          value={`${res.weightTons.toFixed(2)} tons`}
          sublabel={<span className="font-mono">{res.weightTonnes.toFixed(2)} metric tonnes</span>}
        />
        <CalcKpiCard
          label="Bulk Material Cost"
          value={`$${(res.volumeCuYd * pricePerCuYd).toFixed(2)}`}
          sublabel={`@ $${pricePerCuYd}/yd³ bulk quote`}
        />
      </div>

      {/* Coverage Depth Matrix Table */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs">
        <h3 className="text-sm font-bold text-slate-900 mb-1">
          Coverage Depth Comparison Matrix for {areaSqFt.toFixed(0)} sq ft
        </h3>
        <p className="text-xs text-slate-500 mb-3">
          Compare bulk volume and bag counts across common application depths:
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-semibold">
              <tr>
                <th className="py-2.5 px-3">Depth</th>
                <th className="py-2.5 px-3">Cubic Yards</th>
                <th className="py-2.5 px-3">2 cu ft Bags</th>
                <th className="py-2.5 px-3">3 cu ft Bags</th>
                <th className="py-2.5 px-3">Est. Weight</th>
                <th className="py-2.5 px-3">Best Recommended Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {coverageMatrix.map(row => (
                <tr
                  key={row.depth}
                  className={row.depth === depthInches ? 'bg-emerald-50/70 font-semibold text-emerald-950' : 'hover:bg-slate-50/70'}
                >
                  <td className="py-2.5 px-3 font-mono tabular-nums">{row.depth}"</td>
                  <td className="py-2.5 px-3 font-mono tabular-nums">{row.cuYd.toFixed(2)} yd³</td>
                  <td className="py-2.5 px-3 font-mono tabular-nums">{row.bags2CuFt} bags</td>
                  <td className="py-2.5 px-3 font-mono tabular-nums">{row.bags3CuFt} bags</td>
                  <td className="py-2.5 px-3 font-mono tabular-nums">{row.weightTons.toFixed(2)} tons</td>
                  <td className="py-2.5 px-3 text-slate-600 font-normal">
                    {row.depth === 1.5 && 'Light annual color refresh over existing mulch'}
                    {row.depth === 2 && 'Top dressing around annuals and shallow-root perennials'}
                    {row.depth === 3 && 'Optimal weed suppression and moisture conservation for trees & shrubs'}
                    {row.depth === 4 && 'Woodland pathways, heavy weed mitigation'}
                    {row.depth === 5 && 'Deep playground shock absorption or new construction grade'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
