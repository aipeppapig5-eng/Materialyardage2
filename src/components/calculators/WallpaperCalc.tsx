import React, { useState, useMemo } from 'react';
import { BOMItem, MeasurementSystem } from '../../types';
import {
  calculateWallpaper,
  WALLPAPER_ROLL_SPECS,
  WallpaperRollType,
  PatternMatchType,
  WallpaperCutoutInput,
} from '../../utils/fabricMath';
import {
  ShoppingCart,
  Scale,
  Plus,
  Trash2,
  Check,
  Info,
} from 'lucide-react';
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

interface WallpaperCalcProps {
  system: MeasurementSystem;
  onAddToBOM: (item: Omit<BOMItem, 'id' | 'timestamp'>) => void;
}

export const WallpaperCalc: React.FC<WallpaperCalcProps> = ({
  onAddToBOM,
}) => {
  const initialParams = useMemo(() => readCalculatorQueryParams(), []);

  const [wallMode, setWallMode] = useState<'single' | 'room'>(
    initialParams.mode === 'room' ? 'room' : 'single'
  );
  const [singleWidth, setSingleWidth] = useState<number>(Number(initialParams.w || initialParams.width) || 14);
  const [singleHeight, setSingleHeight] = useState<number>(Number(initialParams.h || initialParams.height) || 9);

  const [roomLength, setRoomLength] = useState<number>(Number(initialParams.l || initialParams.length) || 14);
  const [roomWidth, setRoomWidth] = useState<number>(Number(initialParams.w || initialParams.width) || 12);
  const [roomHeight, setRoomHeight] = useState<number>(Number(initialParams.h || initialParams.height) || 9);

  const [cutouts, setCutouts] = useState<WallpaperCutoutInput[]>([
    { id: 'win1', name: 'Standard Window', widthFt: 3, heightFt: 4.5, count: 1 },
    { id: 'door1', name: 'Interior Door', widthFt: 2.67, heightFt: 6.67, count: 1 },
  ]);

  const [rollType, setRollType] = useState<WallpaperRollType>('double_roll_us');
  const [patternMatch, setPatternMatch] = useState<PatternMatchType>('straight');
  const [patternRepeat, setPatternRepeat] = useState<number>(21);
  const [rollPrice, setRollPrice] = useState<number>(45.0);
  const [wastePercent] = useState<number>(10);
  const [addedItemSuccess, setAddedItemSuccess] = useState<string | null>(null);

  const walls = useMemo(() => {
    if (wallMode === 'single') {
      return [{ id: 'w1', name: 'Accent Wall', widthFt: singleWidth, heightFt: singleHeight }];
    }
    return [
      { id: 'w1', name: 'North Wall', widthFt: roomLength, heightFt: roomHeight },
      { id: 'w2', name: 'South Wall', widthFt: roomLength, heightFt: roomHeight },
      { id: 'w3', name: 'East Wall', widthFt: roomWidth, heightFt: roomHeight },
      { id: 'w4', name: 'West Wall', widthFt: roomWidth, heightFt: roomHeight },
    ];
  }, [wallMode, singleWidth, singleHeight, roomLength, roomWidth, roomHeight]);

  const result = useMemo(() => {
    return calculateWallpaper(
      walls,
      cutouts,
      rollType,
      patternMatch,
      patternRepeat,
      wastePercent
    );
  }, [walls, cutouts, rollType, patternMatch, patternRepeat, wastePercent]);

  const selectedRollSpec = WALLPAPER_ROLL_SPECS[rollType];

  const dynamicSEO = useDynamicCalculatorSEO(
    {
      calculatorId: 'wallpaper_calc',
      subType: wallMode,
      wallWidth: singleWidth,
      wallHeight: singleHeight,
      netSqFt: result.netAreaSqFt,
      totalStrips: result.totalStripsNeeded,
      rollsNeeded: result.rollsNeeded,
      recommendedRolls: result.recommendedRolls,
      patternType: patternMatch,
      rollType: selectedRollSpec.label,
      unitPrice: rollPrice,
    },
    { updateUrlQuery: true }
  );

  const handleAddCutout = () => {
    setCutouts(prev => [
      ...prev,
      {
        id: `cut_${Date.now()}`,
        name: 'Window Opening',
        widthFt: 3,
        heightFt: 4,
        count: 1,
      },
    ]);
  };

  const handleRemoveCutout = (id: string) => {
    setCutouts(prev => prev.filter(c => c.id !== id));
  };

  const handleAddAllToBOM = () => {
    onAddToBOM({
      name: `Designer Wallpaper (${selectedRollSpec.label})`,
      category: 'fabric',
      calculatorType: 'Wallpaper Calculator',
      primaryQuantity: result.recommendedRolls,
      primaryUnit: 'rolls',
      secondarySummary: `${result.netAreaSqFt.toFixed(0)} sq ft net area · ${result.totalStripsNeeded} vertical strips (${patternMatch} match @ ${patternRepeat}" repeat) with +1 dye-lot safety roll`,
      unitPrice: rollPrice,
      notes: `${selectedRollSpec.widthInches}" W × ${selectedRollSpec.lengthFt} ft L (${selectedRollSpec.nominalSqFt} sq ft per roll)`,
    });

    onAddToBOM({
      name: 'Heavy-Duty Wallpaper Paste (1-Gallon Pail)',
      category: 'fabric',
      calculatorType: 'Wallpaper Calculator',
      primaryQuantity: result.adhesivePastePails,
      primaryUnit: 'pails',
      secondarySummary: 'Pre-mixed clear non-staining wallcovering adhesive',
      unitPrice: 28,
      notes: 'Covers ~250–300 sq ft per gallon',
    });

    onAddToBOM({
      name: 'Acrylic Wallcovering Sizing & Primer',
      category: 'fabric',
      calculatorType: 'Wallpaper Calculator',
      primaryQuantity: result.primerGallons,
      primaryUnit: 'gallons',
      secondarySummary: 'Seals drywall surface and ensures clean strippable removal',
      unitPrice: 32,
      notes: 'Covers ~350–400 sq ft per gallon',
    });

    setAddedItemSuccess('Wallpaper & Installation Kit added to Project BOM');
    setTimeout(() => setAddedItemSuccess(null), 3000);
  };

  const presets = [
    {
      label: "Accent Wall 14' × 9'",
      sublabel: '126 sq ft · 3 Double Rolls',
      active: wallMode === 'single' && singleWidth === 14 && singleHeight === 9,
      onClick: () => {
        setWallMode('single');
        setSingleWidth(14);
        setSingleHeight(9);
      },
    },
    {
      label: "Dining Room 14' × 12'",
      sublabel: '4 Walls · 468 sq ft · 10 Rolls',
      active: wallMode === 'room' && roomLength === 14 && roomWidth === 12,
      onClick: () => {
        setWallMode('room');
        setRoomLength(14);
        setRoomWidth(12);
        setRoomHeight(9);
      },
    },
    {
      label: "Powder Room 6' × 5'",
      sublabel: 'Feature Space · 4 Rolls',
      active: wallMode === 'room' && roomLength === 6 && roomWidth === 5,
      onClick: () => {
        setWallMode('room');
        setRoomLength(6);
        setRoomWidth(5);
        setRoomHeight(8);
      },
    },
  ];

  return (
    <div className="space-y-6">
      <DynamicSEOPresets
        presetsTitle="Common Wall & Room Dimensions"
        presets={presets}
        canonicalPath="/wallpaper-calculator"
        currentQuery={dynamicSEO?.queryString}
        currentSummary={`${result.netAreaSqFt.toFixed(0)} sq ft Net = ${result.recommendedRolls} Rolls`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Cols: Wall Scope, Roll Specs & Cutouts */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              Wall Scope, Roll Specs &amp; Pattern Match
            </h2>
            <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setWallMode('single')}
                className={`px-3 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  wallMode === 'single'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Single Accent Wall
              </button>
              <button
                type="button"
                onClick={() => setWallMode('room')}
                className={`px-3 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  wallMode === 'room'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Full 4-Wall Room
              </button>
            </div>
          </div>

          {wallMode === 'single' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-medium text-slate-700">Wall Width (ft)</label>
                  <span className="font-mono tabular-nums font-semibold text-emerald-800">{singleWidth} ft</span>
                </div>
                <input
                  type="number"
                  min="2"
                  max="80"
                  step="0.5"
                  value={singleWidth}
                  onChange={e => setSingleWidth(Math.max(1, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
                <input
                  type="range"
                  min="4"
                  max="40"
                  step="0.5"
                  value={Math.min(40, singleWidth)}
                  onChange={e => setSingleWidth(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-medium text-slate-700">Wall Height (ft)</label>
                  <span className="font-mono tabular-nums font-semibold text-emerald-800">{singleHeight} ft</span>
                </div>
                <input
                  type="number"
                  min="5"
                  max="24"
                  step="0.5"
                  value={singleHeight}
                  onChange={e => setSingleHeight(Math.max(4, Number(e.target.value)))}
                  className={CALC_INPUT_CLASS}
                />
                <input
                  type="range"
                  min="7"
                  max="14"
                  step="0.5"
                  value={Math.min(14, singleHeight)}
                  onChange={e => setSingleHeight(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Room Length (ft)
                </label>
                <input
                  type="number"
                  min="2"
                  step="0.5"
                  value={roomLength}
                  onChange={e => setRoomLength(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Room Width (ft)
                </label>
                <input
                  type="number"
                  min="2"
                  step="0.5"
                  value={roomWidth}
                  onChange={e => setRoomWidth(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Ceiling Height (ft)
                </label>
                <input
                  type="number"
                  min="5"
                  step="0.5"
                  value={roomHeight}
                  onChange={e => setRoomHeight(Number(e.target.value))}
                  className={CALC_INPUT_CLASS}
                />
              </div>
            </div>
          )}

          {/* Roll Packaging & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Roll Packaging Format
              </label>
              <select
                value={rollType}
                onChange={e => setRollType(e.target.value as WallpaperRollType)}
                className={CALC_SELECT_CLASS}
              >
                {Object.entries(WALLPAPER_ROLL_SPECS).map(([k, s]) => (
                  <option key={k} value={k}>
                    {s.label} ({s.widthInches}" × {s.lengthFt}' · {s.nominalSqFt} sq ft)
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1.5">{selectedRollSpec.desc}</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Price per Roll ($)
              </label>
              <CurrencyInput value={rollPrice} onChange={setRollPrice} min={0} step={1} />
            </div>
          </div>

          {/* Pattern Match & Repeat */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <label className="block text-xs font-medium text-slate-700">
              Pattern Match Style
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              {[
                { id: 'random', label: 'Random Match', desc: 'No pattern repeat (textures & grasscloth)' },
                { id: 'straight', label: 'Straight Match', desc: 'Motifs align straight across strips' },
                { id: 'half_drop', label: 'Half-Drop Match', desc: 'Motif drops 1/2 repeat on next strip' },
              ].map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPatternMatch(m.id as PatternMatchType)}
                  className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                    patternMatch === m.id
                      ? 'border-emerald-700 bg-emerald-50/80 text-emerald-950'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className="font-bold block text-xs">{m.label}</span>
                  <span className="text-[11px] text-slate-500 block leading-snug mt-0.5">
                    {m.desc}
                  </span>
                </button>
              ))}
            </div>

            {patternMatch !== 'random' && (
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-medium text-slate-700">Vertical Pattern Repeat (inches)</label>
                  <span className="font-mono tabular-nums font-semibold text-emerald-800">{patternRepeat} in</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="36"
                  step="1"
                  value={patternRepeat}
                  onChange={e => setPatternRepeat(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>Small Motif (6")</span>
                  <span>Standard Drop (21")</span>
                  <span>Large Mural (36")</span>
                </div>
              </div>
            )}
          </div>

          {/* Openings & Cutouts */}
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">
                Openings &amp; Cutouts (Deductions)
              </span>
              <button
                type="button"
                onClick={handleAddCutout}
                className="text-xs text-emerald-800 hover:text-emerald-950 flex items-center gap-1 font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Opening</span>
              </button>
            </div>

            <div className="divide-y divide-slate-200/80 bg-slate-50/70 border border-slate-200 rounded-lg">
              {cutouts.map(c => (
                <div
                  key={c.id}
                  className="p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <input
                      type="text"
                      value={c.name}
                      onChange={e => {
                        const val = e.target.value;
                        setCutouts(prev => prev.map(x => (x.id === c.id ? { ...x, name: val } : x)));
                      }}
                      className="w-32 px-2 py-1 bg-white border border-slate-300 rounded text-xs font-medium focus:border-emerald-700 focus:outline-hidden"
                    />
                    <span className="font-mono tabular-nums text-[11px] text-slate-600">
                      {c.widthFt}' × {c.heightFt}' ({(c.widthFt * c.heightFt * c.count).toFixed(0)} sq ft)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <span className="text-[11px] text-slate-500">Qty:</span>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        value={c.count}
                        onChange={e => {
                          const val = Math.max(1, Number(e.target.value));
                          setCutouts(prev => prev.map(x => (x.id === c.id ? { ...x, count: val } : x)));
                        }}
                        className="w-12 px-1.5 py-1 bg-white border border-slate-300 rounded font-mono tabular-nums text-center text-xs focus:border-emerald-700 focus:outline-hidden"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveCutout(c.id)}
                      className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                      title="Remove opening"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Preview & Actions */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <ProjectPhotoPreview
              calculatorId="wallpaper_calc"
              title="Wall Coverage & Spec Summary"
              metricsOverlay={{
                primaryValue: `${result.recommendedRolls} Rolls`,
                primaryLabel: selectedRollSpec.label,
                secondaryValue: `${result.totalStripsNeeded} Strips`,
                secondaryLabel: `${result.cutDropLengthInches}" cut drop`,
              }}
            >
              <div className="bg-slate-50/70 border border-slate-200 rounded-lg divide-y divide-slate-200/80 text-xs">
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Net Surface Area:</span>
                  <strong className="font-mono tabular-nums text-slate-900">
                    {result.netAreaSqFt.toFixed(0)} sq ft ({result.cutoutAreaSqFt.toFixed(0)} deducted)
                  </strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Vertical Drops Needed:</span>
                  <strong className="font-mono tabular-nums text-emerald-800">
                    {result.totalStripsNeeded} strips @ {selectedRollSpec.widthInches}" W
                  </strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Drop Cut Length:</span>
                  <strong className="font-mono tabular-nums text-slate-900">
                    {result.cutDropLengthInches}" ({result.stripsPerRoll} drops / roll)
                  </strong>
                </div>
                <div className="flex justify-between p-3">
                  <span className="text-slate-600">Paste &amp; Primer Sizing:</span>
                  <strong className="font-mono tabular-nums text-slate-900">
                    {result.adhesivePastePails} gal paste · {result.primerGallons} gal primer
                  </strong>
                </div>
              </div>
            </ProjectPhotoPreview>
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent('open-material-comparison', {
                    detail: {
                      item: {
                        id: 'compare_wallpaper',
                        name: 'Wallpaper Wallcovering',
                        category: 'fabric',
                        calculatorType: 'Wallpaper Calculator',
                        primaryQuantity: result.recommendedRolls,
                        primaryUnit: 'rolls',
                        secondarySummary: `${result.netAreaSqFt.toFixed(0)} sq ft wall`,
                        unitPrice: rollPrice,
                        timestamp: Date.now(),
                      },
                    },
                  })
                );
              }}
              className={CALC_COMPARE_BTN_CLASS}
            >
              <Scale className="w-3.5 h-3.5 text-emerald-700" />
              <span>Compare Wallcovering Options</span>
            </button>

            <button
              type="button"
              onClick={handleAddAllToBOM}
              className={CALC_PRIMARY_BTN_CLASS}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add Wallpaper &amp; Kit to BOM</span>
            </button>

            {addedItemSuccess && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg text-xs flex items-center gap-2 font-medium">
                <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{addedItemSuccess}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Primary KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CalcKpiCard
          primary
          label="Recommended Rolls"
          value={`${result.recommendedRolls} rolls`}
          sublabel={`${result.rollsNeeded} exact + ${result.recommendedRolls - result.rollsNeeded} dye-lot safety`}
        />
        <CalcKpiCard
          label="Vertical Strips Needed"
          value={`${result.totalStripsNeeded} strips`}
          sublabel={<span className="font-mono">{result.cutDropLengthInches}" cut drop · {result.stripsPerRoll}/roll</span>}
        />
        <CalcKpiCard
          label="Paste & Sizing Primer"
          value={`${result.adhesivePastePails} + ${result.primerGallons} gal`}
          sublabel="Heavy-duty adhesive & primer"
        />
        <CalcKpiCard
          label="Estimated Material Cost"
          value={`$${(result.recommendedRolls * rollPrice).toFixed(2)}`}
          sublabel={`@ $${rollPrice}/roll (${selectedRollSpec.label})`}
        />
      </div>

      {/* 2D Wall Strip Elevation Visualizer */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Info className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>Vertical Wallpaper Strip Layout Elevation</span>
          </h3>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            {result.totalStripsNeeded} Strips · {patternMatch} match
          </span>
        </div>

        <div className="w-full bg-slate-950 rounded-xl p-4 flex items-center justify-center border border-slate-800 overflow-hidden">
          <svg viewBox="0 0 540 240" className="w-full max-w-2xl h-auto select-none">
            <rect x="20" y="20" width="500" height="190" fill="#1e293b" stroke="#334155" strokeWidth="2" rx="4" />

            {(() => {
              const stripCount = Math.min(18, result.totalStripsNeeded);
              const stripW = 500 / stripCount;
              return [...Array(stripCount)].map((_, i) => {
                const x = 20 + i * stripW;
                const isEven = i % 2 === 0;
                return (
                  <g key={i}>
                    <rect
                      x={x}
                      y="20"
                      width={stripW}
                      height="190"
                      fill={isEven ? '#334155' : '#1e293b'}
                      stroke="#475569"
                      strokeWidth="1"
                    />
                    <text
                      x={x + stripW / 2}
                      y="38"
                      fill="#e2e8f0"
                      fontSize="9"
                      fontFamily="monospace"
                      textAnchor="middle"
                      fontWeight="bold"
                    >
                      #{i + 1}
                    </text>
                    {patternMatch !== 'random' && (
                      <g stroke="#34d399" strokeWidth="1" strokeDasharray="3,3" opacity="0.65">
                        <line x1={x + 2} y1="75" x2={x + stripW - 2} y2="75" />
                        <line x1={x + 2} y1="130" x2={x + stripW - 2} y2="130" />
                        <line x1={x + 2} y1="185" x2={x + stripW - 2} y2="185" />
                      </g>
                    )}
                  </g>
                );
              });
            })()}

            <rect
              x="140"
              y="65"
              width="110"
              height="90"
              fill="#0f172a"
              stroke="#fb7185"
              strokeWidth="2"
              strokeDasharray="4,4"
              rx="2"
            />
            <text x="195" y="115" fill="#fda4af" fontSize="10" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
              Window Cutout
            </text>

            <rect x="20" y="210" width="500" height="8" fill="#475569" />
            <text x="270" y="230" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">
              Floor Baseboard Line · 2" Lower Trimming Allowance
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};
