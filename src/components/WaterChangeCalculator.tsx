import React, { useState } from 'react';
import { calculateWaterChange, UnitSystem } from '../utils/calculators';

interface Props {
  onNavigate: (page: string) => void;
  initialGallons?: number;
}

export function WaterChangeCalculator({ onNavigate, initialGallons = 40 }: Props) {
  const [unit, setUnit] = useState<UnitSystem>('us');
  const [netVolume, setNetVolume] = useState<number>(initialGallons);
  const [changePercent, setChangePercent] = useState<number>(25);
  const [startingPollutantPpm, setStartingPollutantPpm] = useState<number>(40);
  const [weeklyAdditionsPpm, setWeeklyAdditionsPpm] = useState<number>(0);
  const [numberOfChanges, setNumberOfChanges] = useState<number>(4);

  const handleUnitSwitch = (newUnit: UnitSystem) => {
    if (newUnit === unit) return;
    if (newUnit === 'metric') {
      setNetVolume(Math.round(netVolume * 3.7854 * 10) / 10);
    } else {
      setNetVolume(Math.round((netVolume / 3.7854) * 10) / 10);
    }
    setUnit(newUnit);
  };

  const result = calculateWaterChange({
    unit,
    netVolume,
    changePercent,
    startingPollutantPpm,
    weeklyAdditionsPpm,
    numberOfChanges
  });

  const volLabel = unit === 'us' ? 'US gallons' : 'litres';

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-3">
        Aquarium Water Change &amp; Dilution Calculator
      </h1>
      <p className="text-lg text-gray-600 mb-6 max-w-3xl">
        Work out exactly how much water (and how many buckets) to remove for a chosen percentage, and see how a series of changes lowers dissolved nitrates or medication over time.
      </p>

      {/* AD SPOT: water-change-top */}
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
                US (gallons)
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
                Metric (litres)
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="wc-volume" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Net working water volume ({volLabel})
            </label>
            <input
              id="wc-volume"
              type="number"
              min="1"
              step="1"
              value={netVolume}
              onChange={(e) => setNetVolume(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="wc-percent" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Water change size (%)
            </label>
            <input
              id="wc-percent"
              type="number"
              min="5"
              max="90"
              step="5"
              value={changePercent}
              onChange={(e) => setChangePercent(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
            <span className="block text-xs text-gray-500 mt-1">
              20% to 30% once a week keeps temperature, pH, and GH/KH stable without shocking fish.
            </span>
          </div>

          <div className="mb-4">
            <label htmlFor="wc-ppm" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Starting nitrate / pollutant concentration (ppm)
            </label>
            <input
              id="wc-ppm"
              type="number"
              min="0"
              step="1"
              value={startingPollutantPpm}
              onChange={(e) => setStartingPollutantPpm(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="wc-weekly-build" className="block text-sm font-semibold text-gray-800 mb-1.5">
              New nitrate added between changes (ppm)
            </label>
            <input
              id="wc-weekly-build"
              type="number"
              min="0"
              step="1"
              value={weeklyAdditionsPpm}
              onChange={(e) => setWeeklyAdditionsPpm(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
            <span className="block text-xs text-gray-500 mt-1">
              Leave at 0 for back-to-back water changes, or enter e.g. 10 ppm to model weekly fish waste buildup.
            </span>
          </div>

          <div className="mb-2">
            <label htmlFor="wc-count" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Number of changes to project
            </label>
            <input
              id="wc-count"
              type="number"
              min="1"
              max="10"
              step="1"
              value={numberOfChanges}
              onChange={(e) => setNumberOfChanges(parseInt(e.target.value, 10) || 1)}
              className="w-full px-3 py-2 text-base border border-gray-300 rounded bg-white text-gray-900 tabular-nums focus:outline-2 focus:outline-teal-700"
            />
          </div>
        </form>

        <section
          className="lg:col-span-6 border border-teal-300 rounded-md p-6 bg-teal-50/70"
          aria-live="polite"
        >
          <span className="block text-xs font-semibold text-teal-900 uppercase tracking-wider">
            Water to Remove &amp; Replace Per Change
          </span>
          <div className="text-3xl sm:text-4xl font-bold text-teal-800 tabular-nums my-2">
            {unit === 'us'
              ? `${result.removeGallons} US gallons (${result.removeLitres} L)`
              : `${result.removeLitres} litres (${result.removeGallons} US gal)`}
          </div>
          <p className="text-sm text-gray-700 mb-4">
            Match your fresh tap water temperature within 2°F (1°C) of the tank and treat with dechlorinator.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-teal-200 tabular-nums mb-4">
            <div>
              <span className="block text-xs text-gray-600">5-gal bucket trips (~4.25 gal full)</span>
              <span className="text-lg font-bold text-gray-900">
                ~{result.fiveGallonBuckets} buckets
              </span>
            </div>
            <div>
              <span className="block text-xs text-gray-600">Level after {result.schedule.length} changes</span>
              <span className="text-lg font-bold text-gray-900">
                {result.finalPollutantPpm} ppm
              </span>
            </div>
          </div>

          <div className="bg-white border border-teal-200 rounded p-3.5">
            <span className="block text-xs font-semibold text-gray-700 mb-2">
              Pollutant Dilution Schedule (starting at {startingPollutantPpm} ppm)
            </span>
            <table className="w-full text-xs tabular-nums border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-gray-600">
                  <th className="py-1.5 text-left">Change</th>
                  <th className="py-1.5 text-left">Before</th>
                  <th className="py-1.5 text-left">After ({changePercent}% out)</th>
                </tr>
              </thead>
              <tbody>
                {result.schedule.map((row) => (
                  <tr key={row.changeNumber} className="border-b border-gray-100">
                    <td className="py-1.5 font-medium">Change #{row.changeNumber}</td>
                    <td className="py-1.5 text-gray-600">{row.beforePpm} ppm</td>
                    <td className="py-1.5 font-bold text-teal-800">{row.afterPpm} ppm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="bg-gray-50 border border-gray-200 rounded-md p-5 my-6">
        <h2 className="text-xl font-bold text-gray-900 mt-0 mb-2">
          How the math works in plain words
        </h2>
        <p className="text-sm text-gray-700 mb-3">
          Formula: <strong>{result.formulaPlainWords}</strong>. Because dissolved nitrate mixes evenly throughout the tank, removing {changePercent}% of the water removes {changePercent}% of the pollutant and leaves {100 - changePercent}% behind.
        </p>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-gray-800 tabular-nums">
          {result.stepByStepMath.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </section>

      <div className="bg-amber-50 border border-amber-200 text-amber-950 rounded-md p-4 my-6 text-sm">
        <strong>Check your tap water baseline first:</strong>{' '}
        This dilution math assumes your replacement tap water starts at 0 ppm nitrate. Some city and rural well water supplies contain 5 to 20 ppm nitrate straight from the tap. Test a cup of tap water once so you don't chase a number lower than your faucet provides.
      </div>

      {/* AD SPOT: water-change-mid */}
      <div
        className="border border-dashed border-gray-300 bg-gray-50 text-gray-500 text-center py-4 px-4 my-6 text-xs rounded"
        aria-label="Advertisement placeholder"
      >
        AD SPOT — In-content banner
      </div>

      <section className="my-6">
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          What to buy for easier water changes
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
            <strong>Sink-faucet water changer system (Python No Spill Clean and Fill):</strong> Drains old tank water straight down the sink drain and refills from the faucet without carrying heavy 5-gallon buckets across the living room.{' '}
            <a
              href="https://www.amazon.com/s?k=python+no+spill+clean+and+fill+aquarium&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check Python No Spill Water Changers on Amazon
            </a>
          </li>
          <li>
            <strong>Standard gravel siphon vacuum:</strong> For tanks 5 to 29 gallons where one or two buckets does the job quickly.{' '}
            <a
              href="https://www.amazon.com/s?k=aquarium+gravel+vacuum+siphon&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check aquarium gravel siphons on Amazon
            </a>
          </li>
          <li>
            <strong>Liquid nitrate test kit (or Freshwater Master Test Kit):</strong> Lets you measure when your tank actually needs a water change rather than guessing.{' '}
            <a
              href="https://www.amazon.com/s?k=api+freshwater+master+test+kit&tag=practicaltank-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-teal-700 font-medium underline"
            >
              Check API Freshwater Master Test Kit on Amazon
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
