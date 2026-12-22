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
  CalcResetButton,
  CalcValidationNotice,
} from './CalcUI';

interface MulchSoilCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
  initialSubType?: string;
  routePath?: string;
}

export const MulchSoilCalc: React.FC<MulchSoilCalcProps> = ({
  system,
  onAddToBOM,
  initialSubType,
  routePath,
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
  const [bag40lbCuFt, setBag40lbCuFt] = useState<number>(0.75);
  const [customDensity, setCustomDensity] = useState<number | null>(null);
  const [pricePerCuYd, setPricePerCuYd] = useState<number>(38);

  const materials = useMemo(() => {
    return LANDSCAPE_MATERIALS.filter(m => m.category === 'mulch' || m.category === 'soil');
  }, []);

  const activeMaterial = useMemo(() => {
    return materials.find(m => m.id === selectedMaterialId) || materials[0];
  }, [materials, selectedMaterialId]);

  const effectiveDensity = customDensity !== null && customDensity > 0 ? customDensity : activeMaterial.tonsPerCuYd;

  const areaSqFt = useMemo(() => {
    return calculateAreaSqFt(shape, dim1, dim2);
  }, [shape, dim1, dim2]);

  const isFillDirt = initialSubType === 'fill_dirt';

  const res = useMemo(() => {
    return calculateMulch(areaSqFt, depthInches, effectiveDensity, compactionPercent, {
      bag40lbCuFt,
      useShrinkageFormula: isFillDirt,
    });
  }, [areaSqFt, depthInches, effectiveDensity, compactionPercent, bag40lbCuFt, isFillDirt]);

  const validationMsg =
    dim1 <= 0 || ((shape === 'rectangle' || shape === 'triangle') && dim2 <= 0) || depthInches <= 0
      ? 'Enter positive dimensions and depth greater than 0.'
      : shape === 'ring' && dim2 >= dim1
      ? 'Inner diameter must be smaller than outer diameter.'
      : isFillDirt && compactionPercent >= 50
      ? 'Shrinkage over 50% is unusually high; typical earthwork fill shrinkage is 10%–25%.'
      : null;

  const handleReset = () => {
    setShape('rectangle');
    setDim1(20);
    setDim2(15);
    setDepthInches(defaultDepthFromSubType);
    setSelectedMaterialId(defaultMaterialFromSubType);
    setCompactionPercent(initialSubType === 'fill_dirt' ? 15 : 5);
    setBag40lbCuFt(0.75);
    setCustomDensity(null);
    setPricePerCuYd(38);
  };

  const subTypeConfig = useMemo(() => {
    switch (initialSubType) {
      case 'topsoil':
        return {
          seoKey: 'topsoil_calc',
          canonicalPath: routePath ? `/${routePath.replace(/^\/+|\/+$/g, '')}` : '/topsoil-calculator',
          materialLabel: 'Topsoil',
          calcType: 'Topsoil Calculator',
          presetsTitle: 'Common Topsoil & Lawn Grading Projects',
          previewTitle: 'Topsoil Area & Field Photo',
          compareLabel: 'Compare Soil, Compost & Mulch',
          bomButtonLabel: 'Add Topsoil to Project BOM',
          selectLabel: 'Topsoil or Landscape Soil Blend (with typical bulk density)',
          geometryTitle: 'Lawn or Garden Bed Dimensions',
        };
      case 'compost':
        return {
          seoKey: 'compost_calc',
          canonicalPath: routePath ? `/${routePath.replace(/^\/+|\/+$/g, '')}` : '/compost-calculator',
          materialLabel: 'Compost',
          calcType: 'Compost Calculator',
          presetsTitle: 'Common Compost Topdressing & Bed Sizes',
          previewTitle: 'Compost Bed & Field Photo',
          compareLabel: 'Compare Compost, Topsoil & Mulch',
          bomButtonLabel: 'Add Compost to Project BOM',
          selectLabel: 'Compost or Organic Soil Blend (with typical bulk density)',
          geometryTitle: 'Bed or Lawn Area Dimensions',
        };
      case 'fill_dirt':
        return {
          seoKey: 'fill_dirt',
          canonicalPath: routePath ? `/${routePath.replace(/^\/+|\/+$/g, '')}` : '/fill-dirt-calculator',
          materialLabel: 'Fill Dirt',
          calcType: 'Fill Dirt Calculator',
          presetsTitle: 'Common Fill Dirt Grading & Backfill Sizes',
          previewTitle: 'Grading Zone & Field Photo',
          compareLabel: 'Compare Fill Dirt, Topsoil & Gravel',
          bomButtonLabel: 'Add Fill Dirt to Project BOM',
          selectLabel: 'Fill Dirt or Soil Type (with typical bulk density)',
          geometryTitle: 'Excavation or Grading Dimensions',
        };
      case 'playground':
        return {
          seoKey: 'playground_mulch',
          canonicalPath: routePath ? `/${routePath.replace(/^\/+|\/+$/g, '')}` : '/playground-mulch-calculator',
          materialLabel: 'Playground Mulch',
          calcType: 'Playground Mulch Calculator',
          presetsTitle: 'Common Playground Surfacing & Fall-Depth Sizes',
          previewTitle: 'Playground Pit & Field Photo',
          compareLabel: 'Compare Wood Chips, Rubber Mulch & Pea Gravel',
          bomButtonLabel: 'Add Playground Mulch to Project BOM',
          selectLabel: 'Playground Surfacing Type (with typical bulk density)',
          geometryTitle: 'Playground Pit Dimensions',
        };
      default:
        return {
          seoKey: 'mulch_soil',
          canonicalPath: routePath ? `/${routePath.replace(/^\/+|\/+$/g, '')}` : '/mulch-calculator',
          materialLabel: 'Mulch',
          calcType: 'Mulch & Soil Calculator',
          presetsTitle: 'Common Mulch Bed & Landscaping Sizes',
          previewTitle: 'Bed Shape & Field Photo',
          compareLabel: 'Compare Materials (Pine vs Cedar vs Topsoil)',
          bomButtonLabel: 'Add Mulch to Project BOM',
          selectLabel: 'Mulch or Soil Type (with typical bulk density)',
          geometryTitle: 'Bed Geometry & Dimensions',
        };
    }
  }, [initialSubType, routePath]);

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'mulch_soil',
      canonicalPathOverride: subTypeConfig.canonicalPath,
      seoKeyOverride: subTypeConfig.seoKey,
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

  const presets = useMemo(() => {
    if (initialSubType === 'topsoil') {
      return [
        {
          label: "4' × 8' Raised Bed",
          sublabel: '8" · 0.79 yd³ raw (0.83 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 8 && dim2 === 4 && depthInches === 8,
          onClick: () => {
            setShape('rectangle');
            setDim1(8);
            setDim2(4);
            setDepthInches(8);
          },
        },
        {
          label: '100 Sq Ft Lawn Patch',
          sublabel: '3" · 0.93 yd³ raw (0.97 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 10 && dim2 === 10 && depthInches === 3,
          onClick: () => {
            setShape('rectangle');
            setDim1(10);
            setDim2(10);
            setDepthInches(3);
          },
        },
        {
          label: '300 Sq Ft Garden Bed',
          sublabel: '4" · 3.70 yd³ raw (3.89 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 20 && dim2 === 15 && depthInches === 4,
          onClick: () => {
            setShape('rectangle');
            setDim1(20);
            setDim2(15);
            setDepthInches(4);
          },
        },
        {
          label: '500 Sq Ft Topdress',
          sublabel: '2" · 3.09 yd³ raw (3.24 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 25 && dim2 === 20 && depthInches === 2,
          onClick: () => {
            setShape('rectangle');
            setDim1(25);
            setDim2(20);
            setDepthInches(2);
          },
        },
        {
          label: '1,000 Sq Ft Yard Grade',
          sublabel: '4" · 12.35 yd³ raw (12.96 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 50 && dim2 === 20 && depthInches === 4,
          onClick: () => {
            setShape('rectangle');
            setDim1(50);
            setDim2(20);
            setDepthInches(4);
          },
        },
      ];
    }

    if (initialSubType === 'compost') {
      return [
        {
          label: '500 Sq Ft Lawn Topdress',
          sublabel: '0.5" · 0.77 yd³ raw (0.81 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 25 && dim2 === 20 && depthInches === 0.5,
          onClick: () => {
            setShape('rectangle');
            setDim1(25);
            setDim2(20);
            setDepthInches(0.5);
          },
        },
        {
          label: "4' × 8' Bed Amendment",
          sublabel: '3" · 0.30 yd³ raw (0.31 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 8 && dim2 === 4 && depthInches === 3,
          onClick: () => {
            setShape('rectangle');
            setDim1(8);
            setDim2(4);
            setDepthInches(3);
          },
        },
        {
          label: '300 Sq Ft Veggie Plot',
          sublabel: '2" · 1.85 yd³ raw (1.94 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 20 && dim2 === 15 && depthInches === 2,
          onClick: () => {
            setShape('rectangle');
            setDim1(20);
            setDim2(15);
            setDepthInches(2);
          },
        },
        {
          label: '1,000 Sq Ft Turf Aerate',
          sublabel: '0.5" · 1.54 yd³ raw (1.62 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 50 && dim2 === 20 && depthInches === 0.5,
          onClick: () => {
            setShape('rectangle');
            setDim1(50);
            setDim2(20);
            setDepthInches(0.5);
          },
        },
      ];
    }

    if (initialSubType === 'fill_dirt') {
      return [
        {
          label: "10' × 10' Low Spot Fill",
          sublabel: '6" · 1.85 yd³ finished (2.18 loose)',
          active: shape === 'rectangle' && dim1 === 10 && dim2 === 10 && depthInches === 6,
          onClick: () => {
            setShape('rectangle');
            setDim1(10);
            setDim2(10);
            setDepthInches(6);
          },
        },
        {
          label: "20' × 15' Lawn Regrade",
          sublabel: '6" · 5.56 yd³ finished (6.54 loose)',
          active: shape === 'rectangle' && dim1 === 20 && dim2 === 15 && depthInches === 6,
          onClick: () => {
            setShape('rectangle');
            setDim1(20);
            setDim2(15);
            setDepthInches(6);
          },
        },
        {
          label: "20' × 20' Pool Backfill",
          sublabel: '12" · 14.81 yd³ finished (17.43 loose)',
          active: shape === 'rectangle' && dim1 === 20 && dim2 === 20 && depthInches === 12,
          onClick: () => {
            setShape('rectangle');
            setDim1(20);
            setDim2(20);
            setDepthInches(12);
          },
        },
        {
          label: "50' × 10' Trench Fill",
          sublabel: '8" · 12.35 yd³ finished (14.52 loose)',
          active: shape === 'rectangle' && dim1 === 50 && dim2 === 10 && depthInches === 8,
          onClick: () => {
            setShape('rectangle');
            setDim1(50);
            setDim2(10);
            setDepthInches(8);
          },
        },
      ];
    }

    if (initialSubType === 'playground') {
      return [
        {
          label: "12' × 12' Swing Pit",
          sublabel: '9" · 4.00 yd³ raw (4.20 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 12 && dim2 === 12 && depthInches === 9,
          onClick: () => {
            setShape('rectangle');
            setDim1(12);
            setDim2(12);
            setDepthInches(9);
          },
        },
        {
          label: "20' × 15' Backyard Play",
          sublabel: '9" · 8.33 yd³ raw (8.75 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 20 && dim2 === 15 && depthInches === 9,
          onClick: () => {
            setShape('rectangle');
            setDim1(20);
            setDim2(15);
            setDepthInches(9);
          },
        },
        {
          label: "20' × 20' Tall Fall Zone",
          sublabel: '12" · 14.81 yd³ raw (15.56 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 20 && dim2 === 20 && depthInches === 12,
          onClick: () => {
            setShape('rectangle');
            setDim1(20);
            setDim2(20);
            setDepthInches(12);
          },
        },
        {
          label: "30' × 20' Park Zone",
          sublabel: '9" · 16.67 yd³ raw (17.50 w/ +5%)',
          active: shape === 'rectangle' && dim1 === 30 && dim2 === 20 && depthInches === 9,
          onClick: () => {
            setShape('rectangle');
            setDim1(30);
            setDim2(20);
            setDepthInches(9);
          },
        },
      ];
    }

    return [
      {
        label: '100 Sq Ft Flowerbed',
        sublabel: '3" · 0.93 yd³ raw (0.97 w/ +5%)',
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
        sublabel: '3" · 2.31 yd³ raw (2.43 w/ +5%)',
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
        sublabel: '3" · 4.63 yd³ raw (4.86 w/ +5%)',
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
        sublabel: '2" · 6.17 yd³ raw (6.48 w/ +5%)',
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
        sublabel: "Outer Ø 14', Inner Ø 4'",
        active: shape === 'ring' && dim1 === 14 && dim2 === 4,
        onClick: () => {
          setShape('ring');
          setDim1(14);
          setDim2(4);
          setDepthInches(3);
        },
      },
    ];
  }, [initialSubType, shape, dim1, dim2, depthInches]);

  const coverageMatrix = useMemo(() => {
    return generateCoverageMatrix(areaSqFt, activeMaterial.tonsPerCuYd);
  }, [areaSqFt, activeMaterial]);

  const handleAddEstimateToBOM = () => {
    onAddToBOM({
      name: `${activeMaterial.name} (${areaSqFt.toFixed(0)} sq ft @ ${depthInches}" depth)`,
      category: 'construction',
      calculatorType: subTypeConfig.calcType,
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
        presetsTitle={subTypeConfig.presetsTitle}
        presets={presets}
        canonicalPath={subTypeConfig.canonicalPath}
        currentQuery={dynamicSEO?.queryString}
        currentSummary={dynamicSEO?.h1Context}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Cols: Form Controls */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-bold text-slate-900 tracking-tight">
                  {subTypeConfig.geometryTitle}
                </h2>
                <CalcResetButton onClick={handleReset} />
              </div>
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

            <CalcValidationNotice message={validationMsg} />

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
              {(initialSubType === 'topsoil'
                ? [
                    { d: 1, label: '1" Topdress' },
                    { d: 2, label: '2" Lawn Seed' },
                    { d: 4, label: '4" Garden Bed' },
                    { d: 6, label: '6" Deep Regrade' },
                  ]
                : initialSubType === 'compost'
                ? [
                    { d: 0.5, label: '0.5" Lawn Topdress' },
                    { d: 1, label: '1" Soil Boost' },
                    { d: 2, label: '2" Bed Blend' },
                    { d: 3, label: '3" Heavy Amendment' },
                  ]
                : initialSubType === 'fill_dirt'
                ? [
                    { d: 4, label: '4" Light Grade' },
                    { d: 6, label: '6" Standard Lift' },
                    { d: 8, label: '8" Trench Fill' },
                    { d: 12, label: '12" Deep Backfill' },
                  ]
                : initialSubType === 'playground'
                ? [
                    { d: 6, label: '6" (4 ft fall)' },
                    { d: 9, label: '9" (7 ft fall)' },
                    { d: 12, label: '12" (10 ft fall)' },
                  ]
                : [
                    { d: 2, label: '2" Top Dressing' },
                    { d: 3, label: '3" Standard Beds' },
                    { d: 4, label: '4" Weed Barrier' },
                    { d: 6, label: '6" Deep Cover' },
                  ]
              ).map(dp => (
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
                {subTypeConfig.selectLabel}
              </label>
              <select
                value={selectedMaterialId}
                onChange={e => {
                  setSelectedMaterialId(e.target.value);
                  setCustomDensity(null);
                }}
                className={CALC_SELECT_CLASS}
              >
                {materials.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} (~{m.tonsPerCuYd} tons/yd³)
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1.5">{activeMaterial.description}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-slate-500">Bulk density (loose):</span>
                  <input
                    type="number"
                    min="0.1"
                    max="3"
                    step="0.05"
                    value={effectiveDensity}
                    onChange={e => setCustomDensity(Math.max(0.05, Number(e.target.value)))}
                    className="w-16 px-1.5 py-0.5 text-[11px] bg-white border border-slate-300 rounded font-mono tabular-nums text-center focus:border-emerald-700 focus:outline-hidden"
                  />
                  <span className="text-[11px] text-slate-500">tons/yd³</span>
                </div>
                {(initialSubType === 'topsoil' || !initialSubType) && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-500">40-lb bag vol:</span>
                    <input
                      type="number"
                      min="0.4"
                      max="1.2"
                      step="0.05"
                      value={bag40lbCuFt}
                      onChange={e => setBag40lbCuFt(Math.max(0.25, Number(e.target.value)))}
                      className="w-14 px-1.5 py-0.5 text-[11px] bg-white border border-slate-300 rounded font-mono tabular-nums text-center focus:border-emerald-700 focus:outline-hidden"
                    />
                    <span className="text-[11px] text-slate-500">ft³</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Price per Cubic Yard ($)
              </label>
              <CurrencyInput value={pricePerCuYd} onChange={setPricePerCuYd} min={0} step={1} />
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-[11px] text-slate-500">
                  {isFillDirt ? 'Shrinkage (s, 1/(1−s)):' : 'Settlement/overage:'}
                </span>
                <input
                  type="number"
                  min="0"
                  max={isFillDirt ? '40' : '30'}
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
              calculatorId={subTypeConfig.seoKey}
              title={subTypeConfig.previewTitle}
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
                    Example Loose-Fill Depths (Verify Manufacturer Rating):
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { depth: 6, label: '6" Example' },
                      { depth: 9, label: '9" Example' },
                      { depth: 12, label: '12" Example' },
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
                  <p className="text-[10px] text-amber-900 bg-amber-50 border border-amber-200 rounded-md px-2 py-1.5 leading-snug">
                    Generic depths are NOT a safety guarantee. Select and maintain depth per manufacturer ASTM F1292 critical fall-height test data and the CPSC Public Playground Safety Handbook.
                  </p>
                </div>
              ) : (
                <p className="text-[11px] text-slate-500 tabular-nums">
                  1 yd³ = 13.5 bags (2 ft³), 9 bags (3 ft³), or {Math.round(27 / bag40lbCuFt)} bags (40-lb @ {bag40lbCuFt.toFixed(2)} ft³).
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
              <span>{subTypeConfig.compareLabel}</span>
            </button>

            <button
              type="button"
              onClick={handleAddEstimateToBOM}
              className={CALC_PRIMARY_BTN_CLASS}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{subTypeConfig.bomButtonLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary KPI Outputs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label={isFillDirt ? 'Loose Volume to Order' : 'Ordering Volume'}
          value={`${res.volumeCuYd.toFixed(2)} yd³`}
          sublabel={`Raw: ${(res.rawVolumeCuYd ?? res.volumeCuYd).toFixed(2)} yd³ · ${res.volumeCuM.toFixed(2)} m³`}
        />
        <CalcKpiCard
          label="Standard Bags Needed"
          value={`${res.bags2CuFt} bags`}
          sublabel={`2 cu ft bags (${res.bags40lb} × 40-lb @ ${bag40lbCuFt.toFixed(2)} ft³)`}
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

      <p className="text-[11px] text-slate-500 leading-relaxed -mt-2">
        <strong>Density &amp; Allowance Note:</strong> Weight multiplies ordered loose volume ({res.volumeCuYd.toFixed(2)} yd³) by loose bulk density ({effectiveDensity.toFixed(2)} US tons/yd³ for {activeMaterial.name}).
        {isFillDirt
          ? ` Shrinkage conversion uses V_loose = V_compacted ÷ (1 − ${compactionPercent / 100}) = ${res.effectiveFactor?.toFixed(3)}×.`
          : ` Theoretical 0.5" coverage: 648 sq ft/yd³ raw (~${Math.round(648 / (1 + compactionPercent / 100))} sq ft/yd³ w/ +${compactionPercent}% allowance).`}{' '}
        Actual delivered weight varies with moisture, composition, and compaction.
      </p>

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
