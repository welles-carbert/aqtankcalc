export type UnitSystem = 'us' | 'metric';
export type TankShape = 'rectangle' | 'cube' | 'bowfront' | 'cylinder';
export type SubstrateType = 'gravel' | 'sand' | 'aquasoil' | 'crushed_coral';

export interface TankVolumeInput {
  shape: TankShape;
  unit: UnitSystem;
  length: number; // inches (US) or cm (metric)
  width: number; // inches or cm (side wall width for bowfront)
  centerWidth: number; // inches or cm (fullest center width for bowfront)
  height: number; // inches or cm
  diameter: number; // inches or cm (for cylinder)
  displacementPercent: number; // typically 15% for substrate, rock, wood, equipment
}

export interface TankVolumeResult {
  cubicInches: number;
  cubicCm: number;
  grossGallons: number;
  grossLitres: number;
  netGallons: number;
  netLitres: number;
  waterWeightLbs: number;
  waterWeightKg: number;
  surfaceAreaSqIn: number;
  surfaceAreaSqCm: number;
  formulaPlainWords: string;
  stepByStepMath: string[];
}

export interface HeaterSizeInput {
  unit: UnitSystem;
  netVolume: number; // gallons (US) or litres (metric)
  roomTemp: number; // °F (US) or °C (metric)
  targetTemp: number; // °F (US) or °C (metric)
  lidType: 'glass_hood' | 'open_top';
}

export interface HeaterSizeResult {
  tempDeltaF: number;
  tempDeltaC: number;
  grossWattsNeeded: number;
  recommendedStandardWatts: number;
  splitHeaterWattsEach: number;
  wattsPerGallonUsed: number;
  volumeGallons: number;
  volumeLitres: number;
  formulaPlainWords: string;
  stepByStepMath: string[];
  guidanceNote: string;
}

export interface SubstrateInput {
  unit: UnitSystem;
  length: number; // inches (US) or cm (metric)
  width: number; // inches (US) or cm (metric)
  depth: number; // inches (US) or cm (metric)
  substrateType: SubstrateType;
}

export interface SubstrateSpec {
  id: SubstrateType;
  label: string;
  lbsPerCubicFoot: number; // dry bulk density (unverified manufacturer average, noted clearly)
  lbsPerGallonVolume: number;
  description: string;
}

export const SUBSTRATE_SPECS: Record<SubstrateType, SubstrateSpec> = {
  gravel: {
    id: 'gravel',
    label: 'Standard Pea Gravel (2–4 mm)',
    lbsPerCubicFoot: 96,
    lbsPerGallonVolume: 12.8,
    description: 'Typical inert aquarium quartz or river gravel. Easy to vacuum with a standard siphon.'
  },
  sand: {
    id: 'sand',
    label: 'Fine Aquarium Sand (Silica / Pool Filter)',
    lbsPerCubicFoot: 105,
    lbsPerGallonVolume: 14.0,
    description: 'Packs tighter than gravel with less empty pore space. Gentle on corydoras barbels.'
  },
  aquasoil: {
    id: 'aquasoil',
    label: 'Baked Planted Tank Aquasoil',
    lbsPerCubicFoot: 72,
    lbsPerGallonVolume: 9.6,
    description: 'Porous baked clay granules. Lighter per bag than stone gravel or silica sand.'
  },
  crushed_coral: {
    id: 'crushed_coral',
    label: 'Crushed Coral / Aragonite',
    lbsPerCubicFoot: 92,
    lbsPerGallonVolume: 12.3,
    description: 'Buffers pH and KH upward for African cichlids, livebearers, or saltwater tanks.'
  }
};

export interface SubstrateResult {
  cubicInches: number;
  cubicCm: number;
  dryVolumeLitres: number;
  weightLbs: number;
  weightKg: number;
  bags20Lb: number;
  bags5Lb: number;
  bags9LitreSoil: number;
  formulaPlainWords: string;
  stepByStepMath: string[];
}

export interface WaterChangeInput {
  unit: UnitSystem;
  netVolume: number; // gallons (US) or litres (metric)
  changePercent: number; // e.g., 25
  startingPollutantPpm: number; // e.g., 40 ppm nitrate
  weeklyAdditionsPpm: number; // e.g., 0 (back-to-back changes) or 10 ppm built up per week
  numberOfChanges: number; // 1 to 8
}

export interface WaterChangeStep {
  changeNumber: number;
  beforePpm: number;
  afterPpm: number;
  removedGallons: number;
  removedLitres: number;
}

export interface WaterChangeResult {
  removeGallons: number;
  removeLitres: number;
  fiveGallonBuckets: number;
  tenLitreBuckets: number;
  finalPollutantPpm: number;
  totalReductionPercent: number;
  schedule: WaterChangeStep[];
  formulaPlainWords: string;
  stepByStepMath: string[];
}

const INCH_TO_CM = 2.54;
const CUBIC_INCHES_PER_GALLON = 231;
const LITRES_PER_GALLON = 3.785411784;
const LBS_PER_GALLON_WATER = 8.34;
const KG_PER_LB = 0.45359237;
const STANDARD_HEATER_SIZES = [25, 50, 75, 100, 150, 200, 250, 300, 400, 500, 600];

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function calculateTankVolume(input: TankVolumeInput): TankVolumeResult {
  const disp = Math.min(Math.max(input.displacementPercent, 0), 60);
  const toInches = (v: number) => (input.unit === 'us' ? Math.max(0, v) : Math.max(0, v) / INCH_TO_CM);
  const toCm = (v: number) => (input.unit === 'metric' ? Math.max(0, v) : Math.max(0, v) * INCH_TO_CM);

  const lengthIn = toInches(input.length);
  const widthIn = toInches(input.width);
  const centerWidthIn = toInches(input.centerWidth);
  const heightIn = toInches(input.height);
  const diameterIn = toInches(input.diameter);

  const lengthCm = toCm(input.length);
  const widthCm = toCm(input.width);
  const centerWidthCm = toCm(input.centerWidth);
  const heightCm = toCm(input.height);
  const diameterCm = toCm(input.diameter);

  let cubicInches = 0;
  let surfaceAreaSqIn = 0;
  let formulaPlainWords = '';
  const stepByStepMath: string[] = [];

  if (input.shape === 'rectangle') {
    surfaceAreaSqIn = lengthIn * widthIn;
    cubicInches = surfaceAreaSqIn * heightIn;
    formulaPlainWords = 'Length × Width × Height = Total Cubic Volume';
    if (input.unit === 'us') {
      stepByStepMath.push(
        `Multiply inside dimensions: ${round1(lengthIn)} in × ${round1(widthIn)} in × ${round1(heightIn)} in = ${Math.round(cubicInches).toLocaleString()} cubic inches.`
      );
    } else {
      const cubicCmRaw = lengthCm * widthCm * heightCm;
      stepByStepMath.push(
        `Multiply inside dimensions: ${round1(lengthCm)} cm × ${round1(widthCm)} cm × ${round1(heightCm)} cm = ${Math.round(cubicCmRaw).toLocaleString()} cubic cm.`
      );
    }
  } else if (input.shape === 'cube') {
    surfaceAreaSqIn = lengthIn * lengthIn;
    cubicInches = surfaceAreaSqIn * lengthIn;
    formulaPlainWords = 'Side × Side × Side = Total Cubic Volume';
    if (input.unit === 'us') {
      stepByStepMath.push(
        `Multiply cube sides: ${round1(lengthIn)} in × ${round1(lengthIn)} in × ${round1(lengthIn)} in = ${Math.round(cubicInches).toLocaleString()} cubic inches.`
      );
    } else {
      const cubicCmRaw = lengthCm * lengthCm * lengthCm;
      stepByStepMath.push(
        `Multiply cube sides: ${round1(lengthCm)} cm × ${round1(lengthCm)} cm × ${round1(lengthCm)} cm = ${Math.round(cubicCmRaw).toLocaleString()} cubic cm.`
      );
    }
  } else if (input.shape === 'bowfront') {
    // Bow-front footprint = rectangular box + half-ellipse bow projection
    const bowDepthIn = Math.max(0, centerWidthIn - widthIn);
    const rectAreaIn = lengthIn * widthIn;
    const bowAreaIn = (Math.PI * (lengthIn / 2) * bowDepthIn) / 2;
    surfaceAreaSqIn = rectAreaIn + bowAreaIn;
    cubicInches = surfaceAreaSqIn * heightIn;
    formulaPlainWords =
      '(Main Rectangle Footprint + Curved Front Half-Ellipse Area) × Height';
    if (input.unit === 'us') {
      stepByStepMath.push(
        `Main box footprint: ${round1(lengthIn)} in × ${round1(widthIn)} in = ${round1(rectAreaIn)} sq in.`,
        `Curved front swell adds ${round1(bowDepthIn)} in at the center: π × (${round1(lengthIn)} ÷ 2) × ${round1(bowDepthIn)} ÷ 2 = ${round1(bowAreaIn)} sq in.`,
        `Total footprint (${round1(surfaceAreaSqIn)} sq in) × ${round1(heightIn)} in height = ${Math.round(cubicInches).toLocaleString()} cubic inches.`
      );
    } else {
      const bowDepthCm = Math.max(0, centerWidthCm - widthCm);
      const rectAreaCm = lengthCm * widthCm;
      const bowAreaCm = (Math.PI * (lengthCm / 2) * bowDepthCm) / 2;
      const totalAreaCm = rectAreaCm + bowAreaCm;
      stepByStepMath.push(
        `Main box footprint: ${round1(lengthCm)} cm × ${round1(widthCm)} cm = ${round1(rectAreaCm)} sq cm.`,
        `Curved front swell adds ${round1(bowDepthCm)} cm at the center: π × (${round1(lengthCm)} ÷ 2) × ${round1(bowDepthCm)} ÷ 2 = ${round1(bowAreaCm)} sq cm.`,
        `Total footprint (${round1(totalAreaCm)} sq cm) × ${round1(heightCm)} cm height = ${Math.round(totalAreaCm * heightCm).toLocaleString()} cubic cm.`
      );
    }
  } else {
    // Cylinder
    const radiusIn = diameterIn / 2;
    surfaceAreaSqIn = Math.PI * radiusIn * radiusIn;
    cubicInches = surfaceAreaSqIn * heightIn;
    formulaPlainWords = 'π × (Diameter ÷ 2)² × Height = Total Cylinder Volume';
    if (input.unit === 'us') {
      stepByStepMath.push(
        `Radius is half the diameter: ${round1(diameterIn)} in ÷ 2 = ${round2(radiusIn)} in.`,
        `Circle footprint: 3.1416 × ${round2(radiusIn)}² = ${round1(surfaceAreaSqIn)} sq in.`,
        `Multiply by ${round1(heightIn)} in height = ${Math.round(cubicInches).toLocaleString()} cubic inches.`
      );
    } else {
      const radiusCm = diameterCm / 2;
      const areaCm = Math.PI * radiusCm * radiusCm;
      stepByStepMath.push(
        `Radius is half the diameter: ${round1(diameterCm)} cm ÷ 2 = ${round2(radiusCm)} cm.`,
        `Circle footprint: 3.1416 × ${round2(radiusCm)}² = ${round1(areaCm)} sq cm.`,
        `Multiply by ${round1(heightCm)} cm height = ${Math.round(areaCm * heightCm).toLocaleString()} cubic cm.`
      );
    }
  }

  const cubicCm = cubicInches * Math.pow(INCH_TO_CM, 3);
  const surfaceAreaSqCm = surfaceAreaSqIn * Math.pow(INCH_TO_CM, 2);
  const grossGallons = cubicInches / CUBIC_INCHES_PER_GALLON;
  const grossLitres = grossGallons * LITRES_PER_GALLON;

  const netMultiplier = 1 - disp / 100;
  const netGallons = grossGallons * netMultiplier;
  const netLitres = grossLitres * netMultiplier;
  const waterWeightLbs = netGallons * LBS_PER_GALLON_WATER;
  const waterWeightKg = netLitres * 1.0;

  if (input.unit === 'us') {
    stepByStepMath.push(
      `Divide cubic inches by 231 (cubic inches in 1 US gallon): ${Math.round(cubicInches).toLocaleString()} ÷ 231 = ${round1(grossGallons)} US gallons (${round1(grossLitres)} L) brim-full.`,
      `Subtract ${disp}% for glass thickness, substrate, hardscape, and keeping the waterline below the rim: ${round1(grossGallons)} × ${(netMultiplier).toFixed(2)} = ${round1(netGallons)} real working gallons.`,
      `Water alone weighs 8.34 lbs per gallon: ${round1(netGallons)} × 8.34 = ${Math.round(waterWeightLbs)} lbs (${Math.round(waterWeightKg)} kg) before adding the glass tank and gravel.`
    );
  } else {
    stepByStepMath.push(
      `Divide cubic cm by 1,000 (cubic cm in 1 litre): ${Math.round(cubicCm).toLocaleString()} ÷ 1,000 = ${round1(grossLitres)} litres (${round1(grossGallons)} US gal) brim-full.`,
      `Subtract ${disp}% for glass thickness, substrate, hardscape, and headspace: ${round1(grossLitres)} × ${(netMultiplier).toFixed(2)} = ${round1(netLitres)} real working litres.`,
      `Freshwater weighs 1 kg per litre: ${round1(netLitres)} L ≈ ${Math.round(waterWeightKg)} kg (${Math.round(waterWeightLbs)} lbs) of water weight.`
    );
  }

  return {
    cubicInches: Math.round(cubicInches),
    cubicCm: Math.round(cubicCm),
    grossGallons: round1(grossGallons),
    grossLitres: round1(grossLitres),
    netGallons: round1(netGallons),
    netLitres: round1(netLitres),
    waterWeightLbs: Math.round(waterWeightLbs),
    waterWeightKg: Math.round(waterWeightKg),
    surfaceAreaSqIn: round1(surfaceAreaSqIn),
    surfaceAreaSqCm: round1(surfaceAreaSqCm),
    formulaPlainWords,
    stepByStepMath
  };
}

export function calculateHeaterSize(input: HeaterSizeInput): HeaterSizeResult {
  const volumeGallons =
    input.unit === 'us'
      ? Math.max(1, input.netVolume)
      : Math.max(1, input.netVolume) / LITRES_PER_GALLON;
  const volumeLitres = volumeGallons * LITRES_PER_GALLON;

  const tempDeltaF =
    input.unit === 'us'
      ? Math.max(0, input.targetTemp - input.roomTemp)
      : Math.max(0, input.targetTemp - input.roomTemp) * 1.8;
  const tempDeltaC = tempDeltaF / 1.8;

  // Baseline shop rule:
  // Up to 9°F (5°C) lift: ~3.5 W per gallon
  // ~10–15°F (5.5–8.5°C) lift: ~5 W per gallon
  // >15°F (>8.5°C) lift: ~6.5 W per gallon
  let wattsPerGallon = 3.5;
  if (tempDeltaF > 15) {
    wattsPerGallon = 6.5;
  } else if (tempDeltaF >= 9) {
    wattsPerGallon = 5.0;
  } else if (tempDeltaF <= 0) {
    wattsPerGallon = 2.5;
  }

  if (input.lidType === 'open_top') {
    wattsPerGallon += 1.0; // Open-top tanks lose heat much faster via evaporation
  }

  const grossWattsNeeded = Math.round(volumeGallons * wattsPerGallon);

  // Pick nearest standard heater size >= grossWattsNeeded
  let recommendedStandardWatts =
    STANDARD_HEATER_SIZES.find((w) => w >= grossWattsNeeded) ??
    Math.ceil(grossWattsNeeded / 100) * 100;

  // For Split Heaters (recommended for tanks >= 40 gal or >= 150W)
  const halfWatts = grossWattsNeeded / 2;
  const splitHeaterWattsEach =
    STANDARD_HEATER_SIZES.find((w) => w >= halfWatts) ?? 150;

  const formulaPlainWords =
    'Tank Volume (US Gallons) × Watts-per-Gallon Factor (based on room-to-tank temperature lift and lid type)';

  const stepByStepMath: string[] = [
    `Temperature lift needed: ${round1(tempDeltaF)}°F (${round1(tempDeltaC)}°C) warmer than the coldest the room gets.`,
    `For a ${round1(tempDeltaF)}°F lift with ${input.lidType === 'open_top' ? 'an open top (extra evaporative heat loss)' : 'a fitted hood or glass lid'}, we budget ${wattsPerGallon.toFixed(1)} watts per US gallon.`,
    `Multiply ${round1(volumeGallons)} gallons (${round1(volumeLitres)} L) × ${wattsPerGallon.toFixed(1)} W/gal = ${grossWattsNeeded} watts raw heating demand.`,
    `Round up to the next standard box size: a single ${recommendedStandardWatts}W heater, or two ${splitHeaterWattsEach}W heaters placed at opposite ends.`
  ];

  const guidanceNote =
    volumeGallons >= 40 || recommendedStandardWatts >= 200
      ? `On a ${round1(volumeGallons)}-gallon tank, most experienced keepers run two ${splitHeaterWattsEach}W heaters instead of one big ${recommendedStandardWatts}W rod. If one thermostat ever sticks ON, a single smaller heater takes much longer to overheat the tank.`
      : `A single quality ${recommendedStandardWatts}W submersible heater positioned near your filter outflow will keep ${round1(volumeGallons)} gallons steady without short-cycling.`;

  return {
    tempDeltaF: round1(tempDeltaF),
    tempDeltaC: round1(tempDeltaC),
    grossWattsNeeded,
    recommendedStandardWatts,
    splitHeaterWattsEach,
    wattsPerGallonUsed: wattsPerGallon,
    volumeGallons: round1(volumeGallons),
    volumeLitres: round1(volumeLitres),
    formulaPlainWords,
    stepByStepMath,
    guidanceNote
  };
}

export function calculateSubstrate(input: SubstrateInput): SubstrateResult {
  const spec = SUBSTRATE_SPECS[input.substrateType] || SUBSTRATE_SPECS.gravel;

  const lengthIn =
    input.unit === 'us' ? Math.max(0, input.length) : Math.max(0, input.length) / INCH_TO_CM;
  const widthIn =
    input.unit === 'us' ? Math.max(0, input.width) : Math.max(0, input.width) / INCH_TO_CM;
  const depthIn =
    input.unit === 'us' ? Math.max(0, input.depth) : Math.max(0, input.depth) / INCH_TO_CM;

  const cubicInches = lengthIn * widthIn * depthIn;
  const cubicFeet = cubicInches / 1728;
  const cubicCm = cubicInches * Math.pow(INCH_TO_CM, 3);
  const dryVolumeLitres = cubicCm / 1000;

  const weightLbs = cubicFeet * spec.lbsPerCubicFoot;
  const weightKg = weightLbs * KG_PER_LB;

  const bags20Lb = Math.max(1, Math.ceil(weightLbs / 20));
  const bags5Lb = Math.max(1, Math.ceil(weightLbs / 5));
  const bags9LitreSoil = Math.max(1, Math.ceil(dryVolumeLitres / 9));

  const formulaPlainWords =
    '(Tank Length × Tank Width × Target Bed Depth ÷ 1,728) × Substrate Bulk Density (lbs per cubic foot)';

  const stepByStepMath: string[] = [
    `Calculate the substrate bed volume: ${round1(lengthIn)} in × ${round1(widthIn)} in × ${round1(depthIn)} in deep = ${Math.round(cubicInches).toLocaleString()} cubic inches (${round1(dryVolumeLitres)} L of dry volume).`,
    `Convert to cubic feet: ${Math.round(cubicInches).toLocaleString()} ÷ 1,728 = ${round2(cubicFeet)} cu ft.`,
    `${spec.label} weighs roughly ${spec.lbsPerCubicFoot} lbs per dry cubic foot: ${round2(cubicFeet)} × ${spec.lbsPerCubicFoot} = ${round1(weightLbs)} lbs (${round1(weightKg)} kg).`,
    `Shopping count: ${bags20Lb} × 20-lb bag${bags20Lb > 1 ? 's' : ''} (or ${bags5Lb} × 5-lb bag${bags5Lb > 1 ? 's' : ''}; for planted aquasoil sold by volume, ${bags9LitreSoil} × 9-litre bag${bags9LitreSoil > 1 ? 's' : ''}).`
  ];

  return {
    cubicInches: Math.round(cubicInches),
    cubicCm: Math.round(cubicCm),
    dryVolumeLitres: round1(dryVolumeLitres),
    weightLbs: round1(weightLbs),
    weightKg: round1(weightKg),
    bags20Lb,
    bags5Lb,
    bags9LitreSoil,
    formulaPlainWords,
    stepByStepMath
  };
}

export function calculateWaterChange(input: WaterChangeInput): WaterChangeResult {
  const pct = Math.min(Math.max(input.changePercent, 5), 90);
  const netGallons =
    input.unit === 'us'
      ? Math.max(1, input.netVolume)
      : Math.max(1, input.netVolume) / LITRES_PER_GALLON;
  const netLitres = netGallons * LITRES_PER_GALLON;

  const removeGallons = netGallons * (pct / 100);
  const removeLitres = netLitres * (pct / 100);

  const fiveGallonBuckets = round1(removeGallons / 4.25); // A 5-gal bucket safely carries ~4.25 gal without sloshing
  const tenLitreBuckets = round1(removeLitres / 9);

  const stepsCount = Math.min(Math.max(Math.round(input.numberOfChanges), 1), 10);
  const startPpm = Math.max(0, input.startingPollutantPpm);
  const weeklyBuildPpm = Math.max(0, input.weeklyAdditionsPpm);
  const retainRatio = 1 - pct / 100;

  const schedule: WaterChangeStep[] = [];
  let currentPpm = startPpm;

  for (let i = 1; i <= stepsCount; i++) {
    const beforePpm = i === 1 ? currentPpm : currentPpm + weeklyBuildPpm;
    const afterPpm = beforePpm * retainRatio;
    schedule.push({
      changeNumber: i,
      beforePpm: round1(beforePpm),
      afterPpm: round1(afterPpm),
      removedGallons: round1(removeGallons),
      removedLitres: round1(removeLitres)
    });
    currentPpm = afterPpm;
  }

  const finalPollutantPpm = schedule[schedule.length - 1]?.afterPpm ?? startPpm;
  const totalReductionPercent =
    startPpm > 0 ? round1(((startPpm - finalPollutantPpm) / startPpm) * 100) : pct;

  const formulaPlainWords =
    'Water Removed = Net Tank Volume × Change %  |  Remaining Pollutant = Starting Level × (1 − Change %) after each change';

  const stepByStepMath: string[] = [
    `A ${pct}% change on ${round1(netGallons)} working gallons (${round1(netLitres)} L) removes ${round1(removeGallons)} gallons (${round1(removeLitres)} L).`,
    `Because a standard 5-gallon hardware-store bucket is comfortably carried at ~4.25 gallons full, that is about ${fiveGallonBuckets} buckets out and ${fiveGallonBuckets} buckets back in.`,
    `Each ${pct}% change leaves ${100 - pct}% of dissolved nitrate or medication behind. After change #1, ${startPpm} ppm drops to ${schedule[0]?.afterPpm ?? 0} ppm.`,
    weeklyBuildPpm > 0
      ? `Assuming fish add ${weeklyBuildPpm} ppm between weekly changes, after ${stepsCount} changes your level settles at ${finalPollutantPpm} ppm.`
      : `With ${stepsCount} back-to-back ${pct}% changes (and 0 ppm in your tap water), ${startPpm} ppm drops to ${finalPollutantPpm} ppm (${totalReductionPercent}% total reduction). Notice why four 25% changes do not equal 100%: each change also removes some of the fresh water you added last time.`
  ];

  return {
    removeGallons: round1(removeGallons),
    removeLitres: round1(removeLitres),
    fiveGallonBuckets,
    tenLitreBuckets,
    finalPollutantPpm,
    totalReductionPercent,
    schedule,
    formulaPlainWords,
    stepByStepMath
  };
}
