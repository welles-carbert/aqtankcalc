/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TankVolumeCalculator } from './components/TankVolumeCalculator';
import { HeaterSizeCalculator } from './components/HeaterSizeCalculator';
import { SubstrateCalculator } from './components/SubstrateCalculator';
import { WaterChangeCalculator } from './components/WaterChangeCalculator';
import { TrustPages } from './components/TrustPages';

type PageId =
  | 'home'
  | 'tank-volume'
  | 'heater-size'
  | 'substrate'
  | 'water-change'
  | 'about'
  | 'contact'
  | 'affiliate-disclosure'
  | 'privacy';

const STANDARD_TANK_TABLE = [
  { name: '10 Gallon Standard', dims: '20" × 10" × 12"', gross: '10.4 US gal (39 L)', net: '8.8 US gal (33 L)', weight: '~74 lbs (33 kg)' },
  { name: '20 Gallon High', dims: '24" × 12" × 16"', gross: '20.0 US gal (76 L)', net: '17.0 US gal (64 L)', weight: '~142 lbs (64 kg)' },
  { name: '20 Gallon Long', dims: '30" × 12" × 12"', gross: '18.7 US gal (71 L)', net: '15.9 US gal (60 L)', weight: '~133 lbs (60 kg)' },
  { name: '29 Gallon Standard', dims: '30" × 12" × 18"', gross: '28.1 US gal (106 L)', net: '23.8 US gal (90 L)', weight: '~199 lbs (90 kg)' },
  { name: '40 Gallon Breeder', dims: '36" × 18" × 16"', gross: '44.9 US gal (170 L)', net: '38.2 US gal (145 L)', weight: '~319 lbs (145 kg)' },
  { name: '55 Gallon Standard', dims: '48" × 13" × 21"', gross: '56.7 US gal (215 L)', net: '48.2 US gal (182 L)', weight: '~402 lbs (182 kg)' },
  { name: '75 Gallon Standard', dims: '48" × 18" × 21"', gross: '78.5 US gal (297 L)', net: '66.8 US gal (253 L)', weight: '~557 lbs (253 kg)' }
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [sharedGallons, setSharedGallons] = useState<number>(40);

  const navigate = (page: string, netGallons?: number) => {
    if (typeof netGallons === 'number' && netGallons > 0) {
      setSharedGallons(netGallons);
    }
    setActivePage(page as PageId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-white text-gray-900"
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
      }}
    >
      {/* Top Bar Contract: Brand title + strictly 5 navigation links */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-5 py-4 flex flex-wrap items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-lg font-bold tracking-tight text-gray-900 hover:text-teal-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Practical Tank Math
          </button>

          <nav
            className="flex flex-wrap items-center gap-5 text-sm font-medium"
            aria-label="Main navigation"
          >
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-current={activePage === 'home' ? 'page' : undefined}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'home'
                  ? 'border-teal-700 text-teal-800 font-semibold'
                  : 'border-transparent text-gray-600 hover:text-teal-700'
              }`}
            >
              All calculators
            </button>
            <button
              type="button"
              onClick={() => navigate('tank-volume')}
              aria-current={activePage === 'tank-volume' ? 'page' : undefined}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'tank-volume'
                  ? 'border-teal-700 text-teal-800 font-semibold'
                  : 'border-transparent text-gray-600 hover:text-teal-700'
              }`}
            >
              Tank volume
            </button>
            <button
              type="button"
              onClick={() => navigate('heater-size')}
              aria-current={activePage === 'heater-size' ? 'page' : undefined}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'heater-size'
                  ? 'border-teal-700 text-teal-800 font-semibold'
                  : 'border-transparent text-gray-600 hover:text-teal-700'
              }`}
            >
              Heater size
            </button>
            <button
              type="button"
              onClick={() => navigate('substrate')}
              aria-current={activePage === 'substrate' ? 'page' : undefined}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'substrate'
                  ? 'border-teal-700 text-teal-800 font-semibold'
                  : 'border-transparent text-gray-600 hover:text-teal-700'
              }`}
            >
              Substrate
            </button>
            <button
              type="button"
              onClick={() => navigate('water-change')}
              aria-current={activePage === 'water-change' ? 'page' : undefined}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'water-change'
                  ? 'border-teal-700 text-teal-800 font-semibold'
                  : 'border-transparent text-gray-600 hover:text-teal-700'
              }`}
            >
              Water change
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-5 py-8">
        {activePage === 'home' && (
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-3">
              Home Aquarium Calculators That Show Their Math
            </h1>
            <p className="text-lg text-gray-600 mb-6 max-w-3xl">
              Whether you are standing in the fish store aisle wondering how many 20-pound bags of sand cover a 40-gallon breeder, or sizing a heater for a cool basement room, pick a calculator below to get a number you can trust—with every step of the math explained in plain words.
            </p>

            {/* AD SPOT: home-top-leaderboard */}
            <div
              className="border border-dashed border-gray-300 bg-gray-50 text-gray-500 text-center py-4 px-4 my-6 text-xs rounded"
              aria-label="Advertisement placeholder"
            >
              AD SPOT — Top leaderboard banner (728×90 / responsive)
            </div>

            {/* 4 Calculator Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
              <article className="border border-gray-300 rounded-md p-6 bg-white flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    1. Tank Volume &amp; Water Weight
                  </h2>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    Rectangle, cube, bow-front, and cylinder tanks in US gallons and litres. Shows brim-full capacity alongside realistic working water volume once gravel, rocks, and equipment go in—plus how much that water weighs on your stand.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('tank-volume')}
                  className="self-start px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded transition-colors cursor-pointer"
                >
                  Open tank volume calculator
                </button>
              </article>

              <article className="border border-gray-300 rounded-md p-6 bg-white flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    2. Heater Size (Wattage)
                  </h2>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    Work out the right heater wattage from your tank&apos;s real water volume and how many degrees warmer than the room your tank needs to stay on the coldest winter night—including when to split the job across two smaller heaters.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('heater-size')}
                  className="self-start px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded transition-colors cursor-pointer"
                >
                  Open heater size calculator
                </button>
              </article>

              <article className="border border-gray-300 rounded-md p-6 bg-white flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    3. Substrate (Gravel, Sand &amp; Soil Bags)
                  </h2>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    Find out how many dry pounds, kilograms, and 20-lb or 5-lb bags of pea gravel, silica sand, planted clay aquasoil, or crushed coral you need for your tank&apos;s bottom footprint and chosen depth.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('substrate')}
                  className="self-start px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded transition-colors cursor-pointer"
                >
                  Open substrate calculator
                </button>
              </article>

              <article className="border border-gray-300 rounded-md p-6 bg-white flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    4. Water Change &amp; Pollutant Dilution
                  </h2>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    See how many gallons (and how many 5-gallon buckets) to siphon out for a chosen percentage, and trace how a few weekly water changes step down nitrates or leftover medication over time.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('water-change')}
                  className="self-start px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded transition-colors cursor-pointer"
                >
                  Open water change calculator
                </button>
              </article>
            </div>

            {/* Honest Rule of Thumb Callout */}
            <div className="bg-amber-50 border border-amber-200 text-amber-950 rounded-md p-5 my-7 text-sm leading-relaxed">
              <strong>A shop owner&apos;s note on &ldquo;rules of thumb&rdquo; (and why we skip the 1-inch-per-gallon myth):</strong>{' '}
              You will not find a &ldquo;one inch of fish per gallon&rdquo; calculator here. That rule is a myth. Ten 1-inch neon tetras and one 10-inch oscar both measure ten inches, yet the oscar produces roughly a hundred times the waste and needs at least a 4-foot, 75-gallon tank just to turn around comfortably. Good tank math sticks to physical measurements you can verify with a tape measure, a thermometer, and a liquid test kit.
            </div>

            {/* Reference Table */}
            <section className="my-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Quick Reference: Common US Tank Sizes &amp; Real Working Volume
              </h2>
              <p className="text-sm text-gray-600 mb-4 max-w-3xl">
                Notice how a tank&apos;s store label (&ldquo;40 Breeder&rdquo;, &ldquo;20 Long&rdquo;, &ldquo;29 Gallon&rdquo;) rarely matches its exact outside glass volume—and once you add two inches of gravel, hardscape, and leave an inch of air below the top rim, your real water volume is roughly 15% lower.
              </p>
              <div className="overflow-x-auto border border-gray-200 rounded-md">
                <table className="w-full text-sm tabular-nums border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-gray-700">
                      <th className="py-2.5 px-3.5 text-left font-semibold">Tank Name</th>
                      <th className="py-2.5 px-3.5 text-left font-semibold">Outside Dimensions (L × W × H)</th>
                      <th className="py-2.5 px-3.5 text-left font-semibold">Gross Box Volume</th>
                      <th className="py-2.5 px-3.5 text-left font-semibold">Real Working Water (~85%)</th>
                      <th className="py-2.5 px-3.5 text-left font-semibold">Water Weight Alone</th>
                    </tr>
                  </thead>
                  <tbody>
                    {STANDARD_TANK_TABLE.map((row) => (
                      <tr key={row.name} className="border-b border-gray-100 hover:bg-gray-50/60">
                        <td className="py-2.5 px-3.5 font-medium text-gray-900">{row.name}</td>
                        <td className="py-2.5 px-3.5 text-gray-700">{row.dims}</td>
                        <td className="py-2.5 px-3.5 text-gray-700">{row.gross}</td>
                        <td className="py-2.5 px-3.5 font-semibold text-teal-800">{row.net}</td>
                        <td className="py-2.5 px-3.5 text-gray-700">{row.weight}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* AD SPOT: home-bottom */}
            <div
              className="border border-dashed border-gray-300 bg-gray-50 text-gray-500 text-center py-4 px-4 my-6 text-xs rounded"
              aria-label="Advertisement placeholder"
            >
              AD SPOT — Bottom responsive banner
            </div>
          </div>
        )}

        {activePage === 'tank-volume' && (
          <TankVolumeCalculator onNavigate={navigate} />
        )}
        {activePage === 'heater-size' && (
          <HeaterSizeCalculator onNavigate={navigate} initialGallons={sharedGallons} />
        )}
        {activePage === 'substrate' && (
          <SubstrateCalculator onNavigate={navigate} />
        )}
        {activePage === 'water-change' && (
          <WaterChangeCalculator onNavigate={navigate} initialGallons={sharedGallons} />
        )}
        {(activePage === 'about' ||
          activePage === 'contact' ||
          activePage === 'affiliate-disclosure' ||
          activePage === 'privacy') && (
          <TrustPages page={activePage} onNavigate={navigate} />
        )}
      </main>

      {/* Footer with all four required trust pages */}
      <footer className="border-t border-gray-200 bg-gray-50 py-8 px-5 mt-12 text-sm text-gray-600">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            Practical Tank Math — Honest arithmetic for home fish keepers.
          </div>
          <nav
            className="flex flex-wrap items-center gap-5"
            aria-label="Trust and policy pages"
          >
            <button
              type="button"
              onClick={() => navigate('about')}
              className="text-teal-700 hover:text-teal-900 underline cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="text-teal-700 hover:text-teal-900 underline cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => navigate('affiliate-disclosure')}
              className="text-teal-700 hover:text-teal-900 underline cursor-pointer"
            >
              Affiliate disclosure
            </button>
            <button
              type="button"
              onClick={() => navigate('privacy')}
              className="text-teal-700 hover:text-teal-900 underline cursor-pointer"
            >
              Privacy policy
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
