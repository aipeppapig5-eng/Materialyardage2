import React from 'react';

export const CALC_INPUT_CLASS =
  'w-full px-3 py-2.5 sm:py-2 text-base sm:text-xs bg-white border border-slate-300 rounded-lg font-mono tabular-nums text-slate-900 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden transition-colors';

export const CALC_SELECT_CLASS =
  'w-full px-3 py-2.5 sm:py-2 text-base sm:text-xs bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden transition-colors cursor-pointer';

export const CALC_SELECT_MONO_CLASS =
  'w-full px-3 py-2.5 sm:py-2 text-base sm:text-xs bg-white border border-slate-300 rounded-lg font-mono tabular-nums text-slate-900 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden transition-colors cursor-pointer';

export const CALC_CHECKBOX_CLASS =
  'w-4 h-4 rounded border-slate-300 accent-emerald-800 cursor-pointer shrink-0';

export const CALC_PRIMARY_BTN_CLASS =
  'w-full min-h-[42px] sm:min-h-0 py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer';

export const CALC_SECONDARY_BTN_CLASS =
  'w-full min-h-[40px] sm:min-h-0 py-2 px-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer';

export const CALC_COMPARE_BTN_CLASS =
  'w-full min-h-[40px] sm:min-h-0 py-2 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-950 border border-emerald-200 hover:border-emerald-300 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer';

interface CurrencyInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  step?: number;
  className?: string;
}

export const CurrencyInput: React.FC<CurrencyInputProps> = ({
  value,
  onChange,
  min = 0,
  step = 1,
  className = '',
}) => (
  <div className={`relative ${className}`}>
    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm sm:text-xs text-slate-400 pointer-events-none select-none">
      $
    </span>
    <input
      type="number"
      min={min}
      step={step}
      value={value}
      onChange={e => onChange(Number(e.target.value))}
      className="w-full pl-6 pr-3 py-2.5 sm:py-2 text-base sm:text-xs bg-white border border-slate-300 rounded-lg font-mono tabular-nums text-slate-900 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden transition-colors"
    />
  </div>
);

interface CalcKpiCardProps {
  label: string;
  value: React.ReactNode;
  sublabel?: React.ReactNode;
  primary?: boolean;
  action?: React.ReactNode;
}

export const CalcKpiCard: React.FC<CalcKpiCardProps> = ({
  label,
  value,
  sublabel,
  primary = false,
  action,
}) => {
  if (primary) {
    return (
      <div className="bg-emerald-900 text-white border border-emerald-900 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
        <div>
          <p className="text-xs text-emerald-200 font-medium">{label}</p>
          <p className="text-2xl font-bold font-mono tracking-tight mt-1 tabular-nums">
            {value}
          </p>
        </div>
        {sublabel && (
          <p className="text-[11px] text-emerald-200/90 mt-1.5 font-mono tabular-nums">
            {sublabel}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
      <div>
        <p className="text-xs text-slate-500 font-medium">{label}</p>
        <p className="text-2xl font-bold font-mono tracking-tight text-slate-900 mt-1 tabular-nums">
          {value}
        </p>
      </div>
      {sublabel && (
        <p className="text-[11px] text-slate-500 mt-1.5 tabular-nums">
          {sublabel}
        </p>
      )}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
};

interface CalcResetButtonProps {
  onClick: () => void;
  label?: string;
}

export const CalcResetButton: React.FC<CalcResetButtonProps> = ({
  onClick,
  label = 'Reset',
}) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
    aria-label="Reset calculator inputs to defaults"
  >
    <span>↺</span>
    <span>{label}</span>
  </button>
);

interface CalcValidationNoticeProps {
  message: string | null | undefined;
}

export const CalcValidationNotice: React.FC<CalcValidationNoticeProps> = ({ message }) => {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="px-3 py-2 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-xs leading-relaxed"
    >
      <strong className="font-semibold">Check inputs:</strong> {message}
    </div>
  );
};
