import React, { useState } from 'react';
import {
  calculateTankVolume,
  TankShape,
  UnitSystem
} from '../utils/calculators';

interface Preset {
  label: string;
  shape: TankShape;
  lengthIn: number;
  widthIn: number;
  heightIn: number;
}

const TANK_PRESETS: Preset[] = [
  { label: '10 Gal Standard (20×10×12")', shape: 'rectangle', lengthIn: 20, widthIn: 10, heightIn: 12 },
  { label: '20 Gal Long (30×12×12")', shape: 'rectangle', lengthIn: 30, widthIn: 12, heightIn: 12 },
  { label: '29 Gal Standard (30×12×18")', shape: 'rectangle', lengthIn: 30, widthIn: 12, heightIn: 18 },
  { label: '40 Gal Breeder (36×18×16")', shape: 'rectangle', lengthIn: 36, widthIn: 18, heightIn: 16 },
  { label: '55 Gal Standard (48×13×21")', shape: 'rectangle', lengthIn: 48, widthIn: 13, heightIn: 21 },
  { label: '75 Gal Standard (48×18×21")', shape: 'rectangle', lengthIn: 48, widthIn: 18, heightIn: 21 }
];

interface Props {
  onNavigate: (page: string, netGallons?: number) => void;
}

export function TankVolumeCalculator({ onNavigate }: Props) {
  const [unit, setUnit] = useState<UnitSystem>('us');
  const [shape, setShape] = useState<TankShape>('rectangle');
  const [length, setLength] = useState<number>(36);
  const [width, setWidth] = useState<number>(18);
  const [centerWidth, setCenterWidth] = useState<number>(21);
  const [height, setHeight] = useState<number>(16);
  const [diameter, setDiameter] = useState<number>(20);
  const [displacementPercent, setDisplacementPercent] = useState<number>(15);

  const handleUnitSwitch = (newUnit: UnitSystem) => {
    if (newUnit === unit) return;
    const factor = newUnit === 'metric' ? 2.54 : 1 / 2.54;
    const r = (n: number) => Math.round(n * factor * 10) / 10;
    setLength(r(length));
    setWidth(r(width));
    setCenterWidth(r(centerWidth));
    setHeight(r(height));
    setDiameter(r(diameter));
    setUnit(newUnit);
  };

  const applyPreset = (p: Preset) => {
    const factor = unit === 'metric' ? 2.54 : 1;
    const r = (n: number) => Math.round(n * factor * 10) / 10;
    setShape(p.shape);
    setLength(r(p.lengthIn));
    setWidth(r(p.widthIn));
    setHeight(r(p.heightIn));
  };

  const result = calculateTankVolume({
    shape,
    unit,
    length,
    width,
    centerWidth,
    height,
    diameter,
    displacementPercent
  });

  const dimLabel = unit === 'us' ? 'inches' : 'cm';

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-3">
        Aquarium Tank Volume Calculator
      </h1>
      <p className="text-lg text-gray-600 mb-6 max-w-3xl">
        Measure your tank from glass to glass to find both its brim-full box capacity and its real working water volume once gravel, rocks, driftwood, and filter equipment go in.
      </p>

      {/* AD SPOT: tank-volume-top */}
      <div
        className="border border-dashed border-gray-300 bg-gray-50 text-gray-500 text-center py-4 px-4 my-6 text-xs rounded"
        aria-label="Advertisement placeholder"
      >
        AD SPOT — Top calculator banner (728×90 / responsive)
      </div>

      {/* Quick Presets */}
      <div className="mb-5">
        <span className="block text-xs font-semibold text-gray-500 mb-2">
          Quick fill common US tank sizes:
        </span>
        <div className="flex flex-wrap gap-2">
          {TANK_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(p)}
              className="px-2.5 py-1.5 text-xs font-medium bg-gray-50 hover:bg-teal-50 text-gray-700 hover:text-teal-800 border border-gray-300 hover:border-teal-600 rounded transition-colors cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 my-6 items-start">
        {/* Left column: Form inputs */}
        <form
          className="lg:col-span-6 border border-gray-300 rounded-md p-6 bg-white"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="mb-5">
            <span className="block text-xs font-semibold text-gray-600 mb-1.5">
              Measurement units
            </span>
            <div className="inline-flex border border-gray-300 rounded overflow-hidden" role="group" aria-label="Measurement units">
              <button
                type="button"
                onClick={() => handleUnitSwitch('us')}
                aria-pressed={unit === 'us'}
                className={`px-3.5 py-2 text-sm font-semibold cursor-pointer transition-colors ${
                  unit === 'us'
                    ? 'bg-teal-700 text-white'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                US (inches &amp; gallons)
              </button>
              <button
                type="button"
                onClick={() => handleUnitSwitch('metric')}
                aria-pressed={unit === 'metric'}
                className={`px-3.5 py-2 text-sm font-semibold cursor-pointer transition-colors ${
                  unit === 'metric'
                    ? 'bg-teal-700 text-white'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                Metric (cm &amp; litres)
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="tv-shape" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Tank shape
            </label>
            <select
              id="tv-shape"
              value={shape}
              onChange={(e) => setShape(e.target.value as TankShape)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 focus:outline-2 focus:outline-teal-700"
            >
              <option value="rectangle">Rectangle (standard box)</option>
              <option value="cube">Cube (all three sides equal)</option>
              <option value="bowfront">Bow front (flat back, curved front glass)</option>
              <option value="cylinder">Cylinder / column</option>
            </select>
          </div>

          {shape !== 'cylinder' && (
            <div className="mb-4">
              <label htmlFor="tv-length" className="block text-sm font-semibold text-gray-800 mb-1.5">
                {shape === 'cube' ? `Cube side length (${dimLabel})` : `Tank length (${dimLabel})`}
              </label>
              <input
                id="tv-length"
                type="number"
                min="1"
                step="0.5"
                value={length}
                onChange={(e) => setLength(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
              />
            </div>
          )}

          {(shape === 'rectangle' || shape === 'bowfront') && (
            <div className="mb-4">
              <label htmlFor="tv-width" className="block text-sm font-semibold text-gray-800 mb-1.5">
                {shape === 'bowfront'
                  ? `Side wall width (${dimLabel})`
                  : `Front-to-back width (${dimLabel})`}
              </label>
              <input
                id="tv-width"
                type="number"
                min="1"
                step="0.5"
                value={width}
                onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
              />
            </div>
          )}

          {shape === 'bowfront' && (
            <div className="mb-4">
              <label htmlFor="tv-center-width" className="block text-sm font-semibold text-gray-800 mb-1.5">
                Center bow width at widest point ({dimLabel})
              </label>
              <input
                id="tv-center-width"
                type="number"
                min="1"
                step="0.5"
                value={centerWidth}
                onChange={(e) => setCenterWidth(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
              />
              <span className="block text-xs text-gray-500 mt-1">
                Measure from the back glass straight out to the middle of the curved front pane.
              </span>
            </div>
          )}

          {shape === 'cylinder' && (
            <div className="mb-4">
              <label htmlFor="tv-diameter" className="block text-sm font-semibold text-gray-800 mb-1.5">
                Circle diameter across top ({dimLabel})
              </label>
              <input
                id="tv-diameter"
                type="number"
                min="1"
                step="0.5"
                value={diameter}
                onChange={(e) => setDiameter(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
              />
            </div>
          )}

          {shape !== 'cube' && (
            <div className="mb-4">
              <label htmlFor="tv-height" className="block text-sm font-semibold text-gray-800 mb-1.5">
                Tank height ({dimLabel})
              </label>
              <input
                id="tv-height"
                type="number"
                min="1"
                step="0.5"
                value={height}
                onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
              />
            </div>
          )}

          <div className="mb-2">
            <label htmlFor="tv-disp" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Gravel, rock &amp; headspace displacement ({displacementPercent}%)
            </label>
            <input
              id="tv-disp"
              type="number"
              min="0"
              max="50"
              step="1"
              value={displacementPercent}
              onChange={(e) => setDisplacementPercent(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
            <span className="block text-xs text-gray-500 mt-1">
              Real water volume is always lower than outside glass math: glass thickness, a 2-inch substrate bed, rocks, and keeping the waterline 1 inch below the top rim typically displace ~15%.
            </span>
          </div>
        </form>

        {/* Right column: Results panel */}
        <section
          className="lg:col-span-6 border border-teal-300 rounded-md p-6 bg-teal-50/70"
          aria-live="polite"
        >
          <span className="block text-xs font-semibold text-teal-900 uppercase tracking-wider">
            Estimated Real Working Water Volume
          </span>
          <div className="text-3xl sm:text-4xl font-bold text-teal-800 tabular-nums my-2">
            {unit === 'us'
              ? `${result.netGallons} US gallons (${result.netLitres} L)`
              : `${result.netLitres} litres (${result.netGallons} US gal)`}
          </div>
          <p className="text-sm text-gray-700 mb-4">
            Use this net working figure when dosing dechlorinator, fish medications, or plant fertilizers so you do not overdose for water that isn't actually there.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-teal-200 tabular-nums">
            <div>
              <span className="block text-xs text-gray-600">Brim-full box capacity (gross)</span>
              <span className="text-lg font-bold text-gray-900">
                {result.grossGallons} gal / {result.grossLitres} L
              </span>
            </div>
            <div>
              <span className="block text-xs text-gray-600">Water weight alone (no glass/gravel)</span>
              <span className="text-lg font-bold text-gray-900">
                {result.waterWeightLbs} lbs / {result.waterWeightKg} kg
              </span>
            </div>
            <div>
              <span className="block text-xs text-gray-600">Surface area for gas exchange</span>
              <span className="text-base font-semibold text-gray-800">
                {unit === 'us'
                  ? `${result.surfaceAreaSqIn} sq in`
                  : `${result.surfaceAreaSqCm} sq cm`}
              </span>
            </div>
            <div>
              <span className="block text-xs text-gray-600">Displacement subtracted</span>
              <span className="text-base font-semibold text-gray-800">
                {displacementPercent}% ({Math.round((result.grossGallons - result.netGallons) * 10) / 10} gal)
              </span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-teal-200 flex flex-wrap gap-3 text-sm">
            <button
              type="button"
              onClick={() => onNavigate('heater-size', result.netGallons)}
              className="text-teal-800 font-semibold underline hover:text-teal-950 cursor-pointer"
            >
              Size a heater for {result.netGallons} gal →
            </button>
            <span aria-hidden="true" className="text-teal-400">·</span>
            <button
              type="button"
              onClick={() => onNavigate('water-change', result.netGallons)}
              className="text-teal-800 font-semibold underline hover:text-teal-950 cursor-pointer"
            >
              Plan a 25% water change →
            </button>
          </div>
        </section>
      </div>

      {/* Plain-words math section */}
      <section className="bg-gray-50 border border-gray-200 rounded-md p-5 my-6">
        <h2 className="text-xl font-bold text-gray-900 mt-0 mb-2">
          How the math works in plain words
        </h2>
        <p className="text-sm text-gray-700 mb-3">
          Formula: <strong>{result.formulaPlainWords}</strong>. One US gallon is defined as exactly <strong>231 cubic inches</strong> (one litre is <strong>1,000 cubic centimeters</strong>), and one gallon of fresh water weighs <strong>8.34 lbs</strong>.
        </p>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-gray-800 tabular-nums">
          {result.stepByStepMath.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </section>

      {/* Honest rule-of-thumb callout */}
      <div className="bg-amber-50 border border-amber-200 text-amber-950 rounded-md p-4 my-6 text-sm">
        <strong>Why we do not estimate fish counts from your gallon total (the "1 inch per gallon" myth):</strong>{' '}
        You will often hear the old rule of thumb "one inch of fish per gallon of water." Please do not rely on it. Ten 1-inch neon tetras and one 10-inch oscar both add up to 10 inches, yet the oscar has roughly 100 times the body mass and waste output of a neon tetra and needs a 75-gallon tank just to turn around. Stocking depends on adult fish mass, swimming footprint (length × width), and how fast your nitrate test kit climbs each week—not a simple inch-per-gallon multiplier.
      </div>

      {/* AD SPOT: tank-volume-mid */}
      <div
        className="border border-dashed border-gray-300 bg-gray-50 text-gray-500 text-center py-4 px-4 my-6 text-xs rounded"
        aria-label="Advertisement placeholder"
      >
        AD SPOT — In-content banner
      </div>

      {/* What to buy list with mandatory disclosure box above first affiliate link */}
      <section className="my-6">
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          What to buy when setting up this tank
        </h2>
        <div className="bg-gray-50 border border-gray-300 rounded-md p-3.5 text-xs text-gray-600 mb-4">
          <strong>Affiliate disclosure:</strong> Some links below are Amazon Associates links (Pet Products category). If you buy through them, this site may earn a small commission at no extra cost to you. Read our full{' '}
          <button
            type="button"
            onClick={() => onNavigate('affiliate-disclosure')}
            className="text-teal-700 underline font-medium cursor-pointer"
          >
            affiliate disclosure
          </button>
          .
        </div>
        <ul className="list-disc pl-5 space-y-2.5 text-sm text-gray-800">
          <li>
            <strong>Concentrated tap water dechlorinator:</strong> Essential before tap water touches filter media; treats chlorine and chloramine immediately.{' '}
            <a
              href="https://www.amazon.com/s?k=seachem+prime+water+conditioner&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check Seachem Prime water conditioner on Amazon
            </a>
          </li>
          <li>
            <strong>Liquid freshwater master test kit:</strong> Paper dip strips guess wildly and usually skip ammonia. A liquid reagent drop kit gives reliable ammonia, nitrite, and nitrate readings for 800+ tests.{' '}
            <a
              href="https://www.amazon.com/s?k=api+freshwater+master+test+kit&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check API Freshwater Master Test Kit on Amazon
            </a>
          </li>
          <li>
            <strong>Neoprene leveling mat (for rimless cube or rectangular tanks):</strong> Never set a flat-bottom rimless glass tank straight onto bare wood without a foam leveling mat underneath.{' '}
            <a
              href="https://www.amazon.com/s?k=aquarium+neoprene+leveling+mat&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check aquarium leveling mats on Amazon
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
