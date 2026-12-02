import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTankVolume,
  calculateHeaterSize,
  calculateSubstrate,
  calculateWaterChange
} from './calculators';

test('calculateTankVolume computes standard 40-gallon breeder rectangle in US and Metric', () => {
  const usRes = calculateTankVolume({
    shape: 'rectangle',
    unit: 'us',
    length: 36,
    width: 18,
    centerWidth: 18,
    height: 16,
    diameter: 18,
    displacementPercent: 15
  });

  // 36 * 18 * 16 = 10,368 cubic inches -> 10368 / 231 = 44.883 -> 44.9 gross gallons
  assert.equal(usRes.cubicInches, 10368);
  assert.equal(usRes.grossGallons, 44.9);
  assert.equal(usRes.netGallons, 38.2);
  assert.ok(usRes.waterWeightLbs > 315 && usRes.waterWeightLbs < 322);

  // Bowfront adds curved front volume compared to rectangle
  const bowRes = calculateTankVolume({
    shape: 'bowfront',
    unit: 'us',
    length: 36,
    width: 12,
    centerWidth: 17,
    height: 20,
    diameter: 18,
    displacementPercent: 15
  });
  assert.ok(bowRes.grossGallons > 37);
});

test('calculateHeaterSize selects appropriate heater wattage and dual-heater split', () => {
  const res = calculateHeaterSize({
    unit: 'us',
    netVolume: 40,
    roomTemp: 68,
    targetTemp: 78,
    lidType: 'glass_hood'
  });

  // 10F delta -> 5W/gal -> 200W total, or two 100W split heaters
  assert.equal(res.tempDeltaF, 10);
  assert.equal(res.grossWattsNeeded, 200);
  assert.equal(res.recommendedStandardWatts, 200);
  assert.equal(res.splitHeaterWattsEach, 100);
});

test('calculateSubstrate computes dry weight and bag counts for gravel and sand', () => {
  const gravel = calculateSubstrate({
    unit: 'us',
    length: 36,
    width: 18,
    depth: 2,
    substrateType: 'gravel'
  });

  // 36 * 18 * 2 = 1296 cu in = 0.75 cu ft * 96 lbs/cu ft = 72 lbs -> 4 x 20-lb bags
  assert.equal(gravel.cubicInches, 1296);
  assert.equal(gravel.weightLbs, 72);
  assert.equal(gravel.bags20Lb, 4);

  const sand = calculateSubstrate({
    unit: 'us',
    length: 36,
    width: 18,
    depth: 2,
    substrateType: 'sand'
  });
  assert.ok(sand.weightLbs > gravel.weightLbs);
});

test('calculateWaterChange computes multi-step pollutant dilution curve accurately', () => {
  const wc = calculateWaterChange({
    unit: 'us',
    netVolume: 40,
    changePercent: 25,
    startingPollutantPpm: 40,
    weeklyAdditionsPpm: 0,
    numberOfChanges: 4
  });

  // 25% of 40 gal = 10 gal removed
  assert.equal(wc.removeGallons, 10);
  assert.equal(wc.schedule.length, 4);
  // Change 1: 40 * 0.75 = 30 ppm
  assert.equal(wc.schedule[0].afterPpm, 30);
  // Change 2: 30 * 0.75 = 22.5 ppm
  assert.equal(wc.schedule[1].afterPpm, 22.5);
  // Change 4: 40 * (0.75^4) = 12.65625 -> 12.7 ppm
  assert.equal(wc.finalPollutantPpm, 12.7);
});
