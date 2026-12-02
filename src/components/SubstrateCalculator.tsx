import React, { useState } from 'react';
import {
  calculateSubstrate,
  SUBSTRATE_SPECS,
  SubstrateType,
  UnitSystem
} from '../utils/calculators';

interface Props {
  onNavigate: (page: string) => void;
}

export function SubstrateCalculator({ onNavigate }: Props) {
  const [unit, setUnit] = useState<UnitSystem>('us');
  const [substrateType, setSubstrateType] = useState<SubstrateType>('gravel');
  const [length, setLength] = useState<number>(36);
  const [width, setWidth] = useState<number>(18);
  const [depth, setDepth] = useState<number>(2);

  const handleUnitSwitch = (newUnit: UnitSystem) => {
    if (newUnit === unit) return;
    const factor = newUnit === 'metric' ? 2.54 : 1 / 2.54;
    const r = (n: number) => Math.round(n * factor * 10) / 10;
    setLength(r(length));
    setWidth(r(width));
    setDepth(r(depth));
    setUnit(newUnit);
  };

  const result = calculateSubstrate({
    unit,
    length,
    width,
    depth,
    substrateType
  });

  const spec = SUBSTRATE_SPECS[substrateType];
  const dimLabel = unit === 'us' ? 'inches' : 'cm';

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-3">
        Aquarium Substrate Calculator (Gravel, Sand &amp; Soil)
      </h1>
      <p className="text-lg text-gray-600 mb-6 max-w-3xl">
        How many pounds or bags of gravel or sand you need depends strictly on your tank's bottom footprint (length × width) and your desired bed depth—never on how tall the tank is.
      </p>

      {/* AD SPOT: substrate-top */}
      <div
        className="border border-dashed border-gray-300 bg-gray-50 text-gray-500 text-center py-4 px-4 my-6 text-xs rounded"
        aria-label="Advertisement placeholder"
      >
        AD SPOT — Top calculator banner (728×90 / responsive)
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 my-6 items-start">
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
                US (inches &amp; lbs)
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
                Metric (cm &amp; kg)
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="sub-type" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Substrate material
            </label>
            <select
              id="sub-type"
              value={substrateType}
              onChange={(e) => setSubstrateType(e.target.value as SubstrateType)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 focus:outline-2 focus:outline-teal-700"
            >
              {Object.values(SUBSTRATE_SPECS).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label} (~{s.lbsPerCubicFoot} lbs/cu ft)
                </option>
              ))}
            </select>
            <span className="block text-xs text-gray-500 mt-1">
              {spec.description}
            </span>
          </div>

          <div className="mb-4">
            <label htmlFor="sub-length" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Tank bottom length ({dimLabel})
            </label>
            <input
              id="sub-length"
              type="number"
              min="1"
              step="0.5"
              value={length}
              onChange={(e) => setLength(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="sub-width" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Tank bottom width ({dimLabel})
            </label>
            <input
              id="sub-width"
              type="number"
              min="1"
              step="0.5"
              value={width}
              onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
          </div>

          <div className="mb-2">
            <label htmlFor="sub-depth" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Target bed depth ({dimLabel})
            </label>
            <input
              id="sub-depth"
              type="number"
              min="0.25"
              step="0.25"
              value={depth}
              onChange={(e) => setDepth(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
            <span className="block text-xs text-gray-500 mt-1">
              {unit === 'us'
                ? '1 to 1.5 inches is ideal for fish-only tanks; 2 to 2.5 inches gives live plant roots room to anchor.'
                : '2.5 to 4 cm is ideal for fish-only tanks; 5 to 6.5 cm gives live plant roots room to anchor.'}
            </span>
          </div>
        </form>

        <section
          className="lg:col-span-6 border border-teal-300 rounded-md p-6 bg-teal-50/70"
          aria-live="polite"
        >
          <span className="block text-xs font-semibold text-teal-900 uppercase tracking-wider">
            Total Dry Substrate Weight Needed
          </span>
          <div className="text-3xl sm:text-4xl font-bold text-teal-800 tabular-nums my-2">
            {unit === 'us'
              ? `${result.weightLbs} lbs (${result.weightKg} kg)`
              : `${result.weightKg} kg (${result.weightLbs} lbs)`}
          </div>
          <p className="text-sm text-gray-700 mb-4">
            If you plan to slope your substrate from 1.5" in front to 3" in back, enter the average depth (2.25") above.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-teal-200 tabular-nums">
            <div>
              <span className="block text-xs text-gray-600">Standard 20-lb bags to buy</span>
              <span className="text-lg font-bold text-gray-900">
                {result.bags20Lb} × 20-lb bag{result.bags20Lb > 1 ? 's' : ''}
              </span>
            </div>
            <div>
              <span className="block text-xs text-gray-600">Small 5-lb bags (or 9L soil bags)</span>
              <span className="text-lg font-bold text-gray-900">
                {result.bags5Lb} × 5-lb ({result.bags9LitreSoil} × 9L)
              </span>
            </div>
            <div>
              <span className="block text-xs text-gray-600">Dry substrate volume</span>
              <span className="text-base font-semibold text-gray-800">
                {result.dryVolumeLitres} litres ({result.cubicInches.toLocaleString()} cu in)
              </span>
            </div>
            <div>
              <span className="block text-xs text-gray-600">Material density used</span>
              <span className="text-base font-semibold text-gray-800">
                ~{spec.lbsPerCubicFoot} lbs / cu ft
              </span>
            </div>
          </div>
        </section>
      </div>

      <section className="bg-gray-50 border border-gray-200 rounded-md p-5 my-6">
        <h2 className="text-xl font-bold text-gray-900 mt-0 mb-2">
          How the math works in plain words
        </h2>
        <p className="text-sm text-gray-700 mb-3">
          Formula: <strong>{result.formulaPlainWords}</strong>. One cubic foot is <strong>12 × 12 × 12 = 1,728 cubic inches</strong>. Why not use "1.5 pounds per gallon"? Because a tall 37-gallon show tank (30×12" floor) and a low 20-gallon long (30×12" floor) need the exact same amount of gravel!
        </p>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-gray-800 tabular-nums">
          {result.stepByStepMath.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </section>

      <div className="bg-amber-50 border border-amber-200 text-amber-950 rounded-md p-4 my-6 text-sm">
        <strong>Honest caveat on bulk density (Unverified product figures):</strong>{' '}
        Dry substrate density varies by brand, grain size, and moisture in the bag. Porous baked clay planted soils (like Fluval Stratum or ADA Amazonia) are much lighter than river gravel and are often sold by volume (8L or 9L bags) rather than weight. Check the manufacturer's coverage table before ordering. Also remember: rinse stone gravel and silica sand in a bucket until clear, but <strong>never rinse baked clay aquasoil</strong>.
      </div>

      {/* AD SPOT: substrate-mid */}
      <div
        className="border border-dashed border-gray-300 bg-gray-50 text-gray-500 text-center py-4 px-4 my-6 text-xs rounded"
        aria-label="Advertisement placeholder"
      >
        AD SPOT — In-content banner
      </div>

      <section className="my-6">
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          What to buy for your substrate bed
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
            <strong>Inert natural aquarium sand &amp; gravel (CaribSea Super Naturals):</strong> Free of artificial dyes or sharp slag; safe for bottom dwellers like corydoras and loaches.{' '}
            <a
              href="https://www.amazon.com/s?k=caribsea+super+naturals+aquarium+substrate&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check CaribSea Super Naturals on Amazon
            </a>
          </li>
          <li>
            <strong>Planted tank root fertilizer tabs:</strong> Inert gravel and sand hold zero nutrients when brand-new. Tuck a root tab 1.5 inches deep beneath heavy root feeders like Amazon swords, cryptocorynes, and vallisneria.{' '}
            <a
              href="https://www.amazon.com/s?k=seachem+flourish+tabs+aquarium&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check planted aquarium root tabs on Amazon
            </a>
          </li>
          <li>
            <strong>Wide-tube gravel vacuum siphon:</strong> Lets you tumble gravel to lift trapped fish waste without sucking the stones up the hose.{' '}
            <a
              href="https://www.amazon.com/s?k=python+pro+clean+gravel+washer+siphon&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check gravel vacuum siphons on Amazon
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
