import React, { useState } from 'react';
import { Share2, Check, Compass, Printer } from 'lucide-react';

export interface PresetOption {
  label: string;
  sublabel?: string;
  onClick: () => void;
  active?: boolean;
}

interface DynamicSEOPresetsProps {
  presetsTitle?: string;
  presets: PresetOption[];
  currentQuery?: string;
  canonicalPath: string;
  currentSummary?: string;
  onOpenPrintSheet?: () => void;
}

export const DynamicSEOPresets: React.FC<DynamicSEOPresetsProps> = ({
  presetsTitle = 'Popular Dimensions & Common Sizes',
  presets,
  currentQuery,
  canonicalPath,
  currentSummary,
  onOpenPrintSheet,
}) => {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopyLink = async () => {
    const liveSearch = typeof window !== 'undefined' && window.location.search ? window.location.search : '';
    const queryPart = currentQuery ? `?${currentQuery.replace(/^\?/, '')}` : liveSearch;
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.materialyardage.com';
    const fullUrl = `${origin}${canonicalPath}${queryPart}`;

    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(fullUrl);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok && typeof document !== 'undefined') {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = fullUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }

    setCopyState(ok ? 'copied' : 'error');
    setTimeout(() => setCopyState('idle'), 2500);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2 min-w-0">
          <Compass className="w-4 h-4 text-emerald-700 shrink-0" />
          <span className="text-xs font-bold text-slate-900">
            {presetsTitle}
          </span>
          {currentSummary && (
            <span className="hidden md:inline-block text-[11px] text-slate-500 font-mono tabular-nums truncate">
              · {currentSummary}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => {
              if (onOpenPrintSheet) {
                onOpenPrintSheet();
              } else if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('open-job-sheet-modal'));
              }
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
            title="Print clean job-site specification sheet"
          >
            <Printer className="w-3.5 h-3.5 text-slate-500" />
            <span>Print Sheet</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
            title="Copy direct shareable link with your current saved inputs"
          >
            {copyState === 'copied' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span className="text-emerald-800 font-semibold">Link Copied</span>
              </>
            ) : copyState === 'error' ? (
              <span className="text-amber-700 font-semibold">Copy Unavailable</span>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-slate-500" />
                <span>Copy Share Link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-3">
        {presets.map((preset, idx) => (
          <button
            key={idx}
            type="button"
            onClick={preset.onClick}
            className={`px-3 py-1.5 text-xs rounded-lg transition-colors border text-left cursor-pointer whitespace-nowrap ${
              preset.active
                ? 'bg-emerald-800 text-white border-emerald-800 font-semibold'
                : 'bg-slate-50/70 hover:bg-slate-100 text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            <span className="font-medium">{preset.label}</span>
            {preset.sublabel && (
              <span
                className={`ml-1.5 text-[11px] font-mono tabular-nums ${
                  preset.active ? 'text-emerald-100' : 'text-slate-500'
                }`}
              >
                ({preset.sublabel})
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
