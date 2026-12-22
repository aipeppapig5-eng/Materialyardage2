import React, { useState, useMemo } from 'react';
import { BOMItem, MeasurementSystem } from '../../types';
import { calculateFenceProject } from '../../utils/constructionMath';
import { ShoppingCart } from 'lucide-react';
import { DynamicSEOPresets } from '../DynamicSEOPresets';
import { ProjectPhotoPreview } from '../ProjectPhotoPreview';
import { readCalculatorQueryParams, useDynamicCalculatorSEO } from '../../utils/dynamicSEO';
import {
  CALC_INPUT_CLASS,
  CALC_SELECT_MONO_CLASS,
  CALC_PRIMARY_BTN_CLASS,
  CurrencyInput,
  CalcKpiCard,
} from './CalcUI';

interface FencePostCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
}

export const FencePostCalc: React.FC<FencePostCalcProps> = ({
  onAddToBOM,
}) => {
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);
  const [linearFeet, setLinearFeet] = useState<number>(Number(initialParams.linearFeet || initialParams.l) || 120);
  const [postSpacingFt, setPostSpacingFt] = useState<number>(Number(initialParams.spacing) || 8);
  const [fenceHeightFt, setFenceHeightFt] = useState<number>(Number(initialParams.h || initialParams.height) || 6);
  const [railsPerSection, setRailsPerSection] = useState<number>(3);
  const [picketWidthIn, setPicketWidthIn] = useState<number>(5.5);
  const [picketGapIn, setPicketGapIn] = useState<number>(0.125);
  const [holeDiameterIn, setHoleDiameterIn] = useState<number>(10);
  const [holeDepthIn, setHoleDepthIn] = useState<number>(30);
  const [extraPosts, setExtraPosts] = useState<number>(2);
  const [postActualSizeIn, setPostActualSizeIn] = useState<number>(3.5);
  const [bag50YieldCuFt, setBag50YieldCuFt] = useState<number>(0.375);
  const [costPer50lbBag, setCostPer50lbBag] = useState<number>(5.75);

  const res = useMemo(() => {
    return calculateFenceProject(
      linearFeet,
      postSpacingFt,
      fenceHeightFt,
      railsPerSection,
      picketWidthIn,
      picketGapIn,
      holeDiameterIn,
      holeDepthIn,
      extraPosts,
      { postActualSizeIn, bag50YieldCuFt }
    );
  }, [
    linearFeet,
    postSpacingFt,
    fenceHeightFt,
    railsPerSection,
    picketWidthIn,
    picketGapIn,
    holeDiameterIn,
    holeDepthIn,
    extraPosts,
    postActualSizeIn,
    bag50YieldCuFt,
  ]);

  const presets = [
    {
      label: '100 ft Backyard Run (8\' Spacing)',
      sublabel: '16 posts · 55× 50-lb / 34× 80-lb bags',
      active: linearFeet === 100 && postSpacingFt === 8,
      onClick: () => {
        setLinearFeet(100);
        setPostSpacingFt(8);
        setFenceHeightFt(6);
      },
    },
    {
      label: '160 ft Full Yard Perimeter',
      sublabel: '23 posts · 359 pickets · 79× 50-lb',
      active: linearFeet === 160 && postSpacingFt === 8,
      onClick: () => {
        setLinearFeet(160);
        setPostSpacingFt(8);
        setFenceHeightFt(6);
      },
    },
    {
      label: '80 ft Heavy Duty (6\' Spacing)',
      sublabel: '17 posts · 58× 50-lb / 37× 80-lb bags',
      active: linearFeet === 80 && postSpacingFt === 6,
      onClick: () => {
        setLinearFeet(80);
        setPostSpacingFt(6);
        setFenceHeightFt(6);
      },
    },
  ];

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'fence_post',
      linearFeet,
      postSpacingFt,
      fenceHeightFt,
      totalPosts: res.totalPosts,
      totalRails: res.totalRails,
      totalPickets: res.totalPickets,
      bags50lbTotal: res.bags50lbTotal,
      bags80lbTotal: res.bags80lbTotal,
      unitPrice: costPer50lbBag,
    },
    { updateUrlQuery: true }
  );

  const handleAddToBOM = () => {
    onAddToBOM({
      name: `${fenceHeightFt}' Wood Fence (${linearFeet} lin ft) — Posts & Concrete`,
      category: 'construction',
      calculatorType: 'Fence Post & Concrete Calculator',
      primaryQuantity: res.bags50lbTotal,
      primaryUnit: '50-lb concrete bags',
      secondarySummary: `${res.totalPosts} posts · ${res.totalRails} rails · ${res.totalPickets} pickets`,
      unitPrice: costPer50lbBag,
      notes: `${postSpacingFt}' spacing, ${holeDiameterIn}" Ø × ${holeDepthIn}" post holes.`,
    });
  };

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle="Common Residential Fence Runs"
        presets={presets}
        canonicalPath="/fence-post-calculator"
        currentQuery={dynamicSEO?.queryString}
        currentSummary={`${linearFeet} lin ft = ${res.totalPosts} Posts & ${res.bags50lbTotal} Concrete Bags`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 tracking-tight">
                Fence Run, Framing &amp; Post Hole Footings
              </h2>
              <span className="text-xs text-slate-500 tabular-nums">
                Total Bays: <strong className="font-mono text-slate-900">{res.sectionsCount} sections</strong>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Linear Feet</label>
                <input
                  type="number"
                  min="8"
                  step="2"
                  value={linearFeet}
                  onChange={e => setLinearFeet(Math.max(4, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Post Spacing</label>
                <select
                  value={postSpacingFt}
                  onChange={e => setPostSpacingFt(Number(e.target.value))}
                  className={CALC_SELECT_MONO_CLASS}
                >
                  <option value={6}>6 ft Centers</option>
                  <option value={8}>8 ft Centers (Std)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Fence Height</label>
                <select
                  value={fenceHeightFt}
                  onChange={e => setFenceHeightFt(Number(e.target.value))}
                  className={CALC_SELECT_MONO_CLASS}
                >
                  <option value={4}>4 ft Picket</option>
                  <option value={6}>6 ft Privacy (Std)</option>
                  <option value={8}>8 ft Tall Privacy</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Extra Gate/Corner</label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  step="1"
                  value={extraPosts}
                  onChange={e => setExtraPosts(Math.max(0, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Hole Diameter</label>
                <select
                  value={holeDiameterIn}
                  onChange={e => setHoleDiameterIn(Number(e.target.value))}
                  className={CALC_SELECT_MONO_CLASS}
                >
                  <option value={8}>8" Hole (Light)</option>
                  <option value={10}>10" Hole (Standard)</option>
                  <option value={12}>12" Hole (Gate/Heavy)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Hole Depth (in)</label>
                <select
                  value={holeDepthIn}
                  onChange={e => setHoleDepthIn(Number(e.target.value))}
                  className={CALC_SELECT_MONO_CLASS}
                >
                  <option value={24}>24" (Mild Frost)</option>
                  <option value={30}>30" (Standard 6' Fence)</option>
                  <option value={36}>36" (Deep Frost Line)</option>
                  <option value={42}>42" (Northern Frost)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Rails per Bay</label>
                <select
                  value={railsPerSection}
                  onChange={e => setRailsPerSection(Number(e.target.value))}
                  className={CALC_SELECT_MONO_CLASS}
                >
                  <option value={2}>2 Rails (4' Fence)</option>
                  <option value={3}>3 Rails (6' Fence)</option>
                  <option value={4}>4 Rails (8' Fence)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Picket Width (in)</label>
                <select
                  value={picketWidthIn}
                  onChange={e => setPicketWidthIn(Number(e.target.value))}
                  className={CALC_SELECT_MONO_CLASS}
                >
                  <option value={3.5}>3.5" Narrow Dog-Ear</option>
                  <option value={5.5}>5.5" Standard 1×6</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Post Actual Size</label>
              <select
                value={postActualSizeIn}
                onChange={e => setPostActualSizeIn(Number(e.target.value))}
                className={CALC_SELECT_MONO_CLASS}
              >
                <option value={3.5}>4×4 (3.5" actual)</option>
                <option value={5.5}>6×6 (5.5" actual)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">50-lb Bag Yield (ft³)</label>
              <input
                type="number"
                min="0.25"
                max="0.55"
                step="0.025"
                value={bag50YieldCuFt}
                onChange={e => setBag50YieldCuFt(Math.max(0.2, Number(e.target.value)))}
                className={CALC_INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Picket Gap (inches)</label>
              <select
                value={picketGapIn}
                onChange={e => setPicketGapIn(Number(e.target.value))}
                className={CALC_SELECT_MONO_CLASS}
              >
                <option value={0}>0" Tight Butted Privacy</option>
                <option value={0.125}>1/8" Standard Shrinkage Gap</option>
                <option value={1}>1" Spaced Picket</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Price / 50-lb Bag ($)</label>
              <CurrencyInput value={costPer50lbBag} onChange={setCostPer50lbBag} min={0} step={0.25} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <ProjectPhotoPreview
              calculatorId="concrete_calc"
              title="Post Hole & Hardware Summary"
              metricsOverlay={{
                primaryValue: `${res.totalPosts} Posts`,
                primaryLabel: `${res.bags50lbTotal} × 50lb Bags`,
                secondaryValue: `${res.totalPickets} Pickets`,
                secondaryLabel: `${res.totalRails} Rails`,
              }}
            >
              <div className="bg-slate-50/70 border border-slate-200 rounded-lg divide-y divide-slate-200/80 text-xs">
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">50-lb Fast-Set Bags / Post:</span>
                  <strong className="font-mono tabular-nums text-slate-900">~{res.bags50lbPerPost} bags</strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Total 50-lb Bags (incl. 8%):</span>
                  <strong className="font-mono tabular-nums text-emerald-800">{res.bags50lbTotal} bags</strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Or Total 80-lb Mix Bags:</span>
                  <strong className="font-mono tabular-nums text-slate-900">{res.bags80lbTotal} bags</strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">4" Hole Drainage Gravel:</span>
                  <strong className="font-mono tabular-nums text-slate-900">{res.totalGravelCuFt.toFixed(1)} cu ft</strong>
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
              <span>Add Fence Posts &amp; Concrete to BOM</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label="Total Fence Posts"
          value={`${res.totalPosts} posts`}
          sublabel={`${res.sectionsCount} bays @ ${postSpacingFt}' + ${extraPosts} extra`}
        />
        <CalcKpiCard
          label="50-lb Concrete Bags"
          value={`${res.bags50lbTotal} bags`}
          sublabel={`Or ${res.bags80lbTotal} × 80-lb bags`}
        />
        <CalcKpiCard
          label="Framing Rails & Pickets"
          value={`${res.totalPickets} pickets`}
          sublabel={`${res.totalRails} horizontal 2×4 rails`}
        />
        <CalcKpiCard
          label="Post Concrete Cost"
          value={`$${(res.bags50lbTotal * costPer50lbBag).toFixed(2)}`}
          sublabel={`@ $${costPer50lbBag}/50-lb bag`}
        />
      </div>
    </div>
  );
};
