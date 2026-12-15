import React from 'react';
import { BedShape } from '../types';

interface VisualShapePreviewProps {
  shape: BedShape;
  dim1: number; // length / diameter / base
  dim2?: number; // width / inner diameter / height
  depthInches: number;
  materialName?: string;
  units?: 'imperial' | 'metric';
}

export const VisualShapePreview: React.FC<VisualShapePreviewProps> = ({
  shape,
  dim1,
  dim2 = 0,
  depthInches,
  materialName = 'Material',
  units = 'imperial',
}) => {
  const lengthUnit = units === 'imperial' ? 'ft' : 'm';
  const depthUnit = units === 'imperial' ? 'in' : 'cm';

  return (
    <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 flex flex-col items-center justify-center">
      <div className="w-full flex items-center justify-between text-xs text-slate-500 mb-2">
        <span className="font-semibold text-slate-700">Bed Geometry &amp; Depth</span>
        <span className="font-mono tabular-nums text-[11px] text-slate-700 font-semibold">
          Depth: {depthInches} {depthUnit}
        </span>
      </div>

      <div className="w-full h-44 flex items-center justify-center relative bg-white border border-slate-200/80 rounded-lg px-8 py-5 overflow-hidden">
        {shape === 'rectangle' && (
          <div className="flex flex-col items-center justify-center w-full h-full">
            <div className="relative border-2 border-emerald-700 bg-emerald-50/70 rounded-md flex flex-col items-center justify-center w-full max-w-[180px] h-24">
              <span className="text-xs font-semibold text-emerald-950 truncate max-w-[90%]">{materialName}</span>
              <span className="text-[11px] font-mono tabular-nums text-emerald-800">
                {dim1} {lengthUnit} × {dim2} {lengthUnit}
              </span>
              {/* Length indicator */}
              <div className="absolute -top-5 inset-x-0 flex items-center justify-center text-[10px] font-mono tabular-nums text-slate-600 font-medium whitespace-nowrap">
                ← {dim1} {lengthUnit} →
              </div>
              {/* Width indicator */}
              <div className="absolute -right-7 inset-y-0 flex items-center justify-center text-[10px] font-mono tabular-nums text-slate-600 font-medium rotate-90 whitespace-nowrap">
                {dim2} {lengthUnit}
              </div>
            </div>
          </div>
        )}

        {shape === 'circle' && (
          <div className="relative flex flex-col items-center justify-center">
            <div className="w-28 h-28 rounded-full border-2 border-emerald-700 bg-emerald-50/70 flex flex-col items-center justify-center">
              <span className="text-xs font-semibold text-emerald-950">{materialName}</span>
              <span className="text-[11px] font-mono tabular-nums text-emerald-800">Ø {dim1} {lengthUnit}</span>
            </div>
            <div className="mt-1.5 text-[10px] font-mono tabular-nums text-slate-600 font-medium">
              Diameter: {dim1} {lengthUnit}
            </div>
          </div>
        )}

        {shape === 'ring' && (
          <div className="relative flex flex-col items-center justify-center">
            <div className="w-32 h-32 rounded-full border-2 border-emerald-700 bg-emerald-50/70 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full border border-slate-300 bg-white flex flex-col items-center justify-center text-center p-1">
                <span className="text-[9px] text-slate-500 font-semibold leading-tight">Inner</span>
                <span className="text-[9px] font-mono tabular-nums text-slate-600">{dim2} {lengthUnit}</span>
              </div>
            </div>
            <div className="mt-1.5 text-[10px] font-mono tabular-nums text-slate-600 font-medium">
              Outer Ø: {dim1} {lengthUnit} · Inner Ø: {dim2} {lengthUnit}
            </div>
          </div>
        )}

        {shape === 'triangle' && (
          <div className="relative flex flex-col items-center justify-center">
            <svg width="150" height="104" viewBox="0 0 150 104" className="overflow-visible">
              <polygon
                points="75,8 140,92 10,92"
                fill="#ecfdf5"
                stroke="#047857"
                strokeWidth="2"
              />
              <text x="75" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#064e3b">
                {materialName}
              </text>
              <text x="75" y="74" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#065f46">
                {dim1} {lengthUnit} base
              </text>
            </svg>
            <div className="text-[10px] font-mono tabular-nums text-slate-600 font-medium mt-1">
              Base: {dim1} {lengthUnit} · Height: {dim2} {lengthUnit}
            </div>
          </div>
        )}

        {shape === 'direct_area' && (
          <div className="flex flex-col items-center justify-center text-center p-4">
            <div className="w-40 h-24 border-2 border-dashed border-emerald-600 bg-emerald-50/60 rounded-lg flex flex-col items-center justify-center">
              <span className="text-xs font-semibold text-emerald-950">Measured Area</span>
              <span className="text-sm font-mono tabular-nums font-bold text-emerald-800 mt-1">
                {dim1} {units === 'imperial' ? 'sq ft' : 'm²'}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="w-full flex items-center justify-between text-[11px] text-slate-500 mt-2">
        <span className="tabular-nums">Cross-section: <strong className="text-slate-700 font-mono">{depthInches} {depthUnit}</strong></span>
        <span className="text-emerald-800 font-medium">Top-down plan</span>
      </div>
    </div>
  );
};
