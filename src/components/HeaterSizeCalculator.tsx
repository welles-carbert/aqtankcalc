import React, { useState } from 'react';
import { calculateHeaterSize, UnitSystem } from '../utils/calculators';

interface Props {
  onNavigate: (page: string) => void;
  initialGallons?: number;
}

export function HeaterSizeCalculator({ onNavigate, initialGallons = 40 }: Props) {
  const [unit, setUnit] = useState<UnitSystem>('us');
  const [netVolume, setNetVolume] = useState<number>(initialGallons);
  const [roomTemp, setRoomTemp] = useState<number>(68);
  const [targetTemp, setTargetTemp] = useState<number>(78);
  const [lidType, setLidType] = useState<'glass_hood' | 'open_top'>('glass_hood');

  const handleUnitSwitch = (newUnit: UnitSystem) => {
    if (newUnit === unit) return;
    if (newUnit === 'metric') {
      setNetVolume(Math.round(netVolume * 3.7854 * 10) / 10);
      setRoomTemp(Math.round(((roomTemp - 32) / 1.8) * 10) / 10);
      setTargetTemp(Math.round(((targetTemp - 32) / 1.8) * 10) / 10);
    } else {
      setNetVolume(Math.round((netVolume / 3.7854) * 10) / 10);
      setRoomTemp(Math.round((roomTemp * 1.8 + 32) * 10) / 10);
      setTargetTemp(Math.round((targetTemp * 1.8 + 32) * 10) / 10);
    }
    setUnit(newUnit);
  };

  const result = calculateHeaterSize({
    unit,
    netVolume,
    roomTemp,
    targetTemp,
    lidType
  });

  const tempSymbol = unit === 'us' ? '°F' : '°C';
  const volLabel = unit === 'us' ? 'US gallons' : 'litres';

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-3">
        Aquarium Heater Size Calculator
      </h1>
      <p className="text-lg text-gray-600 mb-6 max-w-3xl">
        A heater is sized for two things: how much water is in the tank, and how many degrees warmer than the room that water needs to stay on the coldest winter night.
      </p>

      {/* AD SPOT: heater-size-top */}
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
                US (gallons &amp; °F)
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
                Metric (litres &amp; °C)
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="hs-volume" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Tank water volume ({volLabel})
            </label>
            <input
              id="hs-volume"
              type="number"
              min="1"
              step="1"
              value={netVolume}
              onChange={(e) => setNetVolume(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="hs-room" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Coldest room temperature ({tempSymbol})
            </label>
            <input
              id="hs-room"
              type="number"
              step="1"
              value={roomTemp}
              onChange={(e) => setRoomTemp(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
            <span className="block text-xs text-gray-500 mt-1">
              Use the lowest overnight temperature the room drops to in winter.
            </span>
          </div>

          <div className="mb-4">
            <label htmlFor="hs-target" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Target aquarium water temperature ({tempSymbol})
            </label>
            <input
              id="hs-target"
              type="number"
              step="1"
              value={targetTemp}
              onChange={(e) => setTargetTemp(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
            <span className="block text-xs text-gray-500 mt-1">
              Community tropical tanks usually run 76–78°F (24.5–25.5°C); bettas and discus prefer 79–82°F (26–28°C).
            </span>
          </div>

          <div className="mb-2">
            <label htmlFor="hs-lid" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Tank lid / cover style
            </label>
            <select
              id="hs-lid"
              value={lidType}
              onChange={(e) => setLidType(e.target.value as 'glass_hood' | 'open_top')}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 focus:outline-2 focus:outline-teal-700"
            >
              <option value="glass_hood">Fitted glass canopy or full hood (traps warmth)</option>
              <option value="open_top">Open top / rimless / mesh screen (loses heat faster)</option>
            </select>
          </div>
        </form>

        <section
          className="lg:col-span-6 border border-teal-300 rounded-md p-6 bg-teal-50/70"
          aria-live="polite"
        >
          <span className="block text-xs font-semibold text-teal-900 uppercase tracking-wider">
            Recommended Heater Wattage
          </span>
          <div className="text-3xl sm:text-4xl font-bold text-teal-800 tabular-nums my-2">
            {result.recommendedStandardWatts}W single{' '}
            <span className="text-xl font-semibold text-teal-700">
              (or 2 × {result.splitHeaterWattsEach}W)
            </span>
          </div>
          <p className="text-sm text-gray-700 mb-4">
            {result.guidanceNote}
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-teal-200 tabular-nums">
            <div>
              <span className="block text-xs text-gray-600">Temperature lift above room</span>
              <span className="text-lg font-bold text-gray-900">
                +{result.tempDeltaF}°F (+{result.tempDeltaC}°C)
              </span>
            </div>
            <div>
              <span className="block text-xs text-gray-600">Calculated raw demand</span>
              <span className="text-lg font-bold text-gray-900">
                {result.grossWattsNeeded}W ({result.wattsPerGallonUsed.toFixed(1)} W/gal)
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
          Formula: <strong>{result.formulaPlainWords}</strong>. The classic shop rule of thumb is <strong>3.5 watts per gallon</strong> for a mild lift (up to 8°F above room temp), <strong>5 watts per gallon</strong> for a standard 9–15°F lift, and <strong>6.5 watts per gallon</strong> if your tank sits in a cold basement more than 15°F cooler than the water.
        </p>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-gray-800 tabular-nums">
          {result.stepByStepMath.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </section>

      <div className="bg-amber-50 border border-amber-200 text-amber-950 rounded-md p-4 my-6 text-sm">
        <strong>Honest note on rules of thumb &amp; manufacturer ratings (Unverified product figures):</strong>{' '}
        Watts-per-gallon is a reliable starting estimate, but actual heat retention depends on glass vs. acrylic thickness, room drafts, and heater construction. Always check the manufacturer's gallon chart on the box before buying. Also, never trust the temperature dial printed on the top of a heater blindly—use a separate $3 thermometer at the far end of the tank to dial it in.
      </div>

      {/* AD SPOT: heater-size-mid */}
      <div
        className="border border-dashed border-gray-300 bg-gray-50 text-gray-500 text-center py-4 px-4 my-6 text-xs rounded"
        aria-label="Advertisement placeholder"
      >
        AD SPOT — In-content banner
      </div>

      <section className="my-6">
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          What to buy for safe, steady tank heating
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
            <strong>Submersible adjustable glass heater (Eheim Jager / Fluval M):</strong> Heavy-duty laboratory glass heaters with a calibration ring so you can align the dial to your true thermometer reading.{' '}
            <a
              href="https://www.amazon.com/s?k=eheim+jager+aquarium+heater&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check Eheim Jager aquarium heaters on Amazon
            </a>
          </li>
          <li>
            <strong>External plug-in temperature controller (Inkbird ITC-306A):</strong> The cheapest catastrophic-failure insurance in the hobby. Your heater plugs into the wall controller, which cuts power automatically if a heater thermostat ever fails stuck ON.{' '}
            <a
              href="https://www.amazon.com/s?k=inkbird+itc-306a+aquarium+temperature+controller&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check Inkbird aquarium temperature controllers on Amazon
            </a>
          </li>
          <li>
            <strong>Floating or suction-cup glass thermometer:</strong> Simple alcohol capillary thermometer with no batteries or corrosion to drift over time.{' '}
            <a
              href="https://www.amazon.com/s?k=aquarium+glass+thermometer&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check glass aquarium thermometers on Amazon
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
