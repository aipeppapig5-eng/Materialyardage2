import React from 'react';

export const CalculatorSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Presets bar skeleton */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-4 w-56 bg-slate-200 rounded" />
          <div className="flex items-center gap-2">
            <div className="h-7 w-24 bg-slate-100 rounded-lg" />
            <div className="h-7 w-24 bg-slate-100 rounded-lg" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
          <div className="h-8 w-36 bg-slate-100 rounded-lg" />
          <div className="h-8 w-40 bg-slate-100 rounded-lg" />
          <div className="h-8 w-32 bg-slate-100 rounded-lg" />
        </div>
      </div>

      {/* Main 2-column workspace skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="h-5 w-48 bg-slate-200 rounded pb-3 border-b border-slate-100" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="h-14 bg-slate-100 rounded-lg" />
            <div className="h-14 bg-slate-100 rounded-lg" />
            <div className="h-14 bg-slate-100 rounded-lg" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div className="h-14 bg-slate-100 rounded-lg" />
            <div className="h-14 bg-slate-100 rounded-lg" />
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="h-44 w-full bg-slate-100 rounded-xl" />
          <div className="h-10 w-full bg-emerald-800/15 rounded-lg" />
        </div>
      </div>

      {/* KPI Strip Skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="h-24 bg-emerald-900/15 rounded-xl" />
        <div className="h-24 bg-white border border-slate-200 rounded-xl" />
        <div className="h-24 bg-white border border-slate-200 rounded-xl" />
        <div className="h-24 bg-white border border-slate-200 rounded-xl" />
      </div>
    </div>
  );
};
