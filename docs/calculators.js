/* Practical Tank Math — Plain browser JavaScript for all 4 calculators
   Works directly on GitHub Pages without any build step or framework. */

(function () {
  var INCH_TO_CM = 2.54;
  var CUBIC_IN_PER_GAL = 231;
  var LITRES_PER_GAL = 3.785411784;
  var LBS_PER_GAL_WATER = 8.34;
  var KG_PER_LB = 0.45359237;
  var HEATER_SIZES = [25, 50, 75, 100, 150, 200, 250, 300, 400, 500, 600];

  var SUBSTRATES = {
    gravel: { label: 'Standard Pea Gravel (2–4 mm)', lbsPerCuFt: 96 },
    sand: { label: 'Fine Aquarium Sand (Silica / Pool Filter)', lbsPerCuFt: 105 },
    aquasoil: { label: 'Baked Planted Tank Aquasoil', lbsPerCuFt: 72 },
    crushed_coral: { label: 'Crushed Coral / Aragonite', lbsPerCuFt: 92 }
  };

  function r1(n) { return Math.round(n * 10) / 10; }
  function r2(n) { return Math.round(n * 100) / 100; }
  // Read a number from an input. Falls back only when the box is empty or not a number, so a real 0 stays 0.
  function num(el, fallback) { var v = parseFloat(el.value); return isNaN(v) ? fallback : v; }

  // 1. TANK VOLUME CALCULATOR
  window.initTankVolumeCalc = function () {
    var form = document.getElementById('tank-volume-form');
    if (!form) return;

    var unit = 'us';
    var btnUs = document.getElementById('unit-us');
    var btnMetric = document.getElementById('unit-metric');
    var shapeEl = document.getElementById('tv-shape');
    var lenEl = document.getElementById('tv-length');
    var widEl = document.getElementById('tv-width');
    var cwidEl = document.getElementById('tv-center-width');
    var hgtEl = document.getElementById('tv-height');
    var diaEl = document.getElementById('tv-diameter');
    var dispEl = document.getElementById('tv-disp');

    function syncVisibility() {
      var s = shapeEl.value;
      document.getElementById('group-length').style.display = s === 'cylinder' ? 'none' : 'block';
      document.getElementById('group-width').style.display = (s === 'cube' || s === 'cylinder') ? 'none' : 'block';
      document.getElementById('group-center-width').style.display = s === 'bowfront' ? 'block' : 'none';
      document.getElementById('group-height').style.display = s === 'cube' ? 'none' : 'block';
      document.getElementById('group-diameter').style.display = s === 'cylinder' ? 'block' : 'none';
      var uLabel = unit === 'us' ? 'inches' : 'cm';
      var spans = document.querySelectorAll('.dim-unit');
      for (var i = 0; i < spans.length; i++) spans[i].textContent = uLabel;
    }

    function compute() {
      syncVisibility();
      var s = shapeEl.value;
      var toIn = function (v) { return unit === 'us' ? Math.max(0, v) : Math.max(0, v) / INCH_TO_CM; };
      var l = toIn(parseFloat(lenEl.value) || 0);
      var w = toIn(parseFloat(widEl.value) || 0);
      var cw = toIn(parseFloat(cwidEl.value) || 0);
      var h = toIn(parseFloat(hgtEl.value) || 0);
      var d = toIn(parseFloat(diaEl.value) || 0);
      var disp = Math.min(Math.max(num(dispEl, 15), 0), 60);

      var cuIn = 0;
      var steps = [];
      if (s === 'rectangle') {
        cuIn = l * w * h;
        steps.push('Inside box volume: ' + r1(l) + ' in × ' + r1(w) + ' in × ' + r1(h) + ' in = ' + Math.round(cuIn).toLocaleString() + ' cubic inches.');
      } else if (s === 'cube') {
        cuIn = l * l * l;
        steps.push('Cube volume: ' + r1(l) + ' in × ' + r1(l) + ' in × ' + r1(l) + ' in = ' + Math.round(cuIn).toLocaleString() + ' cubic inches.');
      } else if (s === 'bowfront') {
        var bowDepth = Math.max(0, cw - w);
        var rectArea = l * w;
        var bowArea = (Math.PI * (l / 2) * bowDepth) / 2;
        cuIn = (rectArea + bowArea) * h;
        steps.push('Main rectangular footprint (' + r1(rectArea) + ' sq in) + curved front half-ellipse (' + r1(bowArea) + ' sq in) × ' + r1(h) + ' in tall = ' + Math.round(cuIn).toLocaleString() + ' cubic inches.');
      } else {
        var rad = d / 2;
        cuIn = Math.PI * rad * rad * h;
        steps.push('Cylinder footprint (3.1416 × ' + r2(rad) + '² sq in) × ' + r1(h) + ' in tall = ' + Math.round(cuIn).toLocaleString() + ' cubic inches.');
      }

      var grossGal = cuIn / CUBIC_IN_PER_GAL;
      var grossL = grossGal * LITRES_PER_GAL;
      var netGal = grossGal * (1 - disp / 100);
      var netL = grossL * (1 - disp / 100);
      var weightLbs = Math.round(netGal * LBS_PER_GAL_WATER);
      var weightKg = Math.round(netL);

      steps.push('Divide cubic inches by 231 (cubic inches per US gallon): ' + Math.round(cuIn).toLocaleString() + ' ÷ 231 = ' + r1(grossGal) + ' US gallons (' + r1(grossL) + ' L) brim-full.');
      steps.push('Subtract ' + disp + '% for gravel, rock, filter intake, and headspace below the rim: ' + r1(netGal) + ' working gallons (' + r1(netL) + ' L).');
      steps.push('Multiply working gallons by 8.34 lbs/gal: ' + weightLbs + ' lbs (' + weightKg + ' kg) of water weight alone.');

      document.getElementById('res-net-main').textContent = unit === 'us'
        ? r1(netGal) + ' US gallons (' + r1(netL) + ' L)'
        : r1(netL) + ' litres (' + r1(netGal) + ' US gal)';
      document.getElementById('res-gross').textContent = r1(grossGal) + ' gal / ' + r1(grossL) + ' L';
      document.getElementById('res-weight').textContent = weightLbs + ' lbs / ' + weightKg + ' kg';

      var listEl = document.getElementById('res-steps');
      listEl.innerHTML = '';
      steps.forEach(function (st) {
        var li = document.createElement('li');
        li.textContent = st;
        listEl.appendChild(li);
      });
    }

    function setUnit(newUnit) {
      if (newUnit === unit) return;
      var factor = newUnit === 'metric' ? INCH_TO_CM : (1 / INCH_TO_CM);
      [lenEl, widEl, cwidEl, hgtEl, diaEl].forEach(function (el) {
        el.value = r1((parseFloat(el.value) || 0) * factor);
      });
      unit = newUnit;
      btnUs.className = unit === 'us' ? 'active' : '';
      btnMetric.className = unit === 'metric' ? 'active' : '';
      compute();
    }

    btnUs.addEventListener('click', function () { setUnit('us'); });
    btnMetric.addEventListener('click', function () { setUnit('metric'); });
    form.addEventListener('input', compute);
    compute();
  };

  // 2. HEATER SIZE CALCULATOR
  window.initHeaterSizeCalc = function () {
    var form = document.getElementById('heater-size-form');
    if (!form) return;
    var unit = 'us';
    var btnUs = document.getElementById('unit-us');
    var btnMetric = document.getElementById('unit-metric');
    var volEl = document.getElementById('hs-volume');
    var roomEl = document.getElementById('hs-room');
    var targetEl = document.getElementById('hs-target');
    var lidEl = document.getElementById('hs-lid');

    function compute() {
      var rawVol = Math.max(0, num(volEl, 0));
      var listEl = document.getElementById('res-steps');
      if (rawVol <= 0) {
        document.getElementById('res-heater-main').textContent = 'Enter your tank volume';
        document.getElementById('res-heater-delta').textContent = '–';
        document.getElementById('res-heater-raw').textContent = '–';
        listEl.innerHTML = '';
        return;
      }
      var gal = unit === 'us' ? rawVol : rawVol / LITRES_PER_GAL;
      var litres = gal * LITRES_PER_GAL;
      var room = num(roomEl, unit === 'us' ? 68 : 20);
      var target = num(targetEl, unit === 'us' ? 78 : 25.5);
      var deltaF = unit === 'us' ? Math.max(0, target - room) : Math.max(0, target - room) * 1.8;
      var deltaC = deltaF / 1.8;

      var wpg = 3.5;
      if (deltaF > 15) wpg = 6.5;
      else if (deltaF >= 9) wpg = 5.0;
      else if (deltaF <= 0) wpg = 2.5;
      if (lidEl.value === 'open_top') wpg += 1.0;

      var rawWatts = Math.round(gal * wpg);
      var BIGGEST = HEATER_SIZES[HEATER_SIZES.length - 1];
      function nextSize(w) {
        for (var i = 0; i < HEATER_SIZES.length; i++) { if (HEATER_SIZES[i] >= w) return HEATER_SIZES[i]; }
        return null;
      }
      var recSingle = nextSize(rawWatts);
      var splitEach = nextSize(rawWatts / 2);
      var mainText, sizeStep;
      if (splitEach === null) {
        // Too much for two of the biggest common heaters: split across several 300W units.
        var count = Math.ceil(rawWatts / 300);
        mainText = count + ' × 300W heaters';
        sizeStep = 'That is more than two ' + BIGGEST + 'W heaters can cover, so split it across ' + count + ' × 300W heaters spread around the tank (' + (count * 300) + 'W total).';
      } else if (recSingle === null) {
        mainText = '2 × ' + splitEach + 'W';
        sizeStep = 'No common single heater is that big, so use two ' + splitEach + 'W heaters.';
      } else {
        mainText = recSingle + 'W single (or 2 × ' + splitEach + 'W)';
        sizeStep = 'Next standard heater size up: ' + recSingle + 'W (or two ' + splitEach + 'W heaters so neither one can boil the tank alone if a relay sticks).';
      }

      document.getElementById('res-heater-main').textContent = mainText;
      document.getElementById('res-heater-delta').textContent = '+' + r1(deltaF) + '°F (+' + r1(deltaC) + '°C)';
      document.getElementById('res-heater-raw').textContent = rawWatts + 'W (' + wpg.toFixed(1) + ' W/gal)';

      var steps = [
        'Temperature lift: tank needs to stay ' + r1(deltaF) + '°F (' + r1(deltaC) + '°C) warmer than the room.',
        'At that difference with ' + (lidEl.value === 'open_top' ? 'an open top' : 'a glass lid/hood') + ', budget ' + wpg.toFixed(1) + ' watts per US gallon.',
        r1(gal) + ' US gallons (' + r1(litres) + ' L) × ' + wpg.toFixed(1) + ' W/gal = ' + rawWatts + ' watts raw heat demand.',
        sizeStep
      ];
      listEl.innerHTML = '';
      steps.forEach(function (st) {
        var li = document.createElement('li');
        li.textContent = st;
        listEl.appendChild(li);
      });
    }

    function setUnit(newUnit) {
      if (newUnit === unit) return;
      if (newUnit === 'metric') {
        volEl.value = r1((parseFloat(volEl.value) || 40) * LITRES_PER_GAL);
        roomEl.value = r1(((parseFloat(roomEl.value) || 68) - 32) / 1.8);
        targetEl.value = r1(((parseFloat(targetEl.value) || 78) - 32) / 1.8);
      } else {
        volEl.value = r1((parseFloat(volEl.value) || 150) / LITRES_PER_GAL);
        roomEl.value = r1((parseFloat(roomEl.value) || 20) * 1.8 + 32);
        targetEl.value = r1((parseFloat(targetEl.value) || 25.5) * 1.8 + 32);
      }
      unit = newUnit;
      btnUs.className = unit === 'us' ? 'active' : '';
      btnMetric.className = unit === 'metric' ? 'active' : '';
      document.getElementById('vol-unit-label').textContent = unit === 'us' ? 'US gallons' : 'litres';
      var tSpans = document.querySelectorAll('.temp-unit-label');
      for (var i = 0; i < tSpans.length; i++) tSpans[i].textContent = unit === 'us' ? '°F' : '°C';
      compute();
    }

    btnUs.addEventListener('click', function () { setUnit('us'); });
    btnMetric.addEventListener('click', function () { setUnit('metric'); });
    form.addEventListener('input', compute);
    compute();
  };

  // 3. SUBSTRATE CALCULATOR
  window.initSubstrateCalc = function () {
    var form = document.getElementById('substrate-form');
    if (!form) return;
    var unit = 'us';
    var btnUs = document.getElementById('unit-us');
    var btnMetric = document.getElementById('unit-metric');
    var lenEl = document.getElementById('sub-length');
    var widEl = document.getElementById('sub-width');
    var depEl = document.getElementById('sub-depth');
    var typeEl = document.getElementById('sub-type');

    function compute() {
      var toIn = function (v) { return unit === 'us' ? Math.max(0, v) : Math.max(0, v) / INCH_TO_CM; };
      var l = toIn(parseFloat(lenEl.value) || 0);
      var w = toIn(parseFloat(widEl.value) || 0);
      var d = toIn(parseFloat(depEl.value) || 0);
      var spec = SUBSTRATES[typeEl.value] || SUBSTRATES.gravel;

      var cuIn = l * w * d;
      var cuFt = cuIn / 1728;
      var dryL = (cuIn * Math.pow(INCH_TO_CM, 3)) / 1000;
      var lbs = cuFt * spec.lbsPerCuFt;
      var kg = lbs * KG_PER_LB;
      var bags20 = Math.max(1, Math.ceil(lbs / 20));
      var bags5 = Math.max(1, Math.ceil(lbs / 5));

      document.getElementById('res-sub-main').textContent = unit === 'us'
        ? r1(lbs) + ' lbs (' + r1(kg) + ' kg)'
        : r1(kg) + ' kg (' + r1(lbs) + ' lbs)';
      document.getElementById('res-sub-bags').textContent = bags20 + ' × 20-lb bags (or ' + bags5 + ' × 5-lb)';
      document.getElementById('res-sub-vol').textContent = r1(dryL) + ' L dry volume';

      var steps = [
        'Bed volume: ' + r1(l) + ' in × ' + r1(w) + ' in × ' + r1(d) + ' in deep = ' + Math.round(cuIn).toLocaleString() + ' cubic inches (' + r2(cuFt) + ' cubic feet).',
        spec.label + ' weighs roughly ' + spec.lbsPerCuFt + ' lbs per dry cubic foot.',
        r2(cuFt) + ' cu ft × ' + spec.lbsPerCuFt + ' lbs/cu ft = ' + r1(lbs) + ' lbs (' + r1(kg) + ' kg).',
        'Round up for bag count: ' + bags20 + ' × 20-lb bag(s), or ' + bags5 + ' × 5-lb bag(s).'
      ];
      var listEl = document.getElementById('res-steps');
      listEl.innerHTML = '';
      steps.forEach(function (st) {
        var li = document.createElement('li');
        li.textContent = st;
        listEl.appendChild(li);
      });
    }

    function setUnit(newUnit) {
      if (newUnit === unit) return;
      var factor = newUnit === 'metric' ? INCH_TO_CM : (1 / INCH_TO_CM);
      [lenEl, widEl, depEl].forEach(function (el) {
        el.value = r1((parseFloat(el.value) || 0) * factor);
      });
      unit = newUnit;
      btnUs.className = unit === 'us' ? 'active' : '';
      btnMetric.className = unit === 'metric' ? 'active' : '';
      var spans = document.querySelectorAll('.dim-unit');
      for (var i = 0; i < spans.length; i++) spans[i].textContent = unit === 'us' ? 'inches' : 'cm';
      compute();
    }

    btnUs.addEventListener('click', function () { setUnit('us'); });
    btnMetric.addEventListener('click', function () { setUnit('metric'); });
    form.addEventListener('input', compute);
    compute();
  };

  // 4. WATER CHANGE CALCULATOR
  window.initWaterChangeCalc = function () {
    var form = document.getElementById('water-change-form');
    if (!form) return;
    var unit = 'us';
    var btnUs = document.getElementById('unit-us');
    var btnMetric = document.getElementById('unit-metric');
    var volEl = document.getElementById('wc-volume');
    var pctEl = document.getElementById('wc-percent');
    var ppmEl = document.getElementById('wc-ppm');
    var countEl = document.getElementById('wc-count');

    function compute() {
      var rawVol = Math.max(0, num(volEl, 40));
      var gal = unit === 'us' ? rawVol : rawVol / LITRES_PER_GAL;
      var litres = gal * LITRES_PER_GAL;
      var pct = Math.min(Math.max(num(pctEl, 25), 5), 90);
      var startPpm = Math.max(0, num(ppmEl, 40));
      var count = Math.min(Math.max(Math.round(num(countEl, 4)), 1), 10);

      var remGal = gal * (pct / 100);
      var remL = litres * (pct / 100);
      var buckets5Gal = r1(remGal / 4.25);

      document.getElementById('res-wc-main').textContent = unit === 'us'
        ? r1(remGal) + ' US gallons (' + r1(remL) + ' L)'
        : r1(remL) + ' litres (' + r1(remGal) + ' US gal)';
      document.getElementById('res-wc-buckets').textContent = '~' + buckets5Gal + ' standard 5-gal buckets';

      var tbody = document.getElementById('wc-schedule-body');
      tbody.innerHTML = '';
      var cur = startPpm;
      var retain = 1 - pct / 100;
      for (var i = 1; i <= count; i++) {
        var after = cur * retain;
        var tr = document.createElement('tr');
        tr.innerHTML = '<td>Change #' + i + '</td><td>' + r1(cur) + ' ppm</td><td><strong>' + r1(after) + ' ppm</strong></td>';
        tbody.appendChild(tr);
        cur = after;
      }
      document.getElementById('res-wc-final').textContent = r1(cur) + ' ppm after ' + count + ' changes';
    }

    function setUnit(newUnit) {
      if (newUnit === unit) return;
      volEl.value = newUnit === 'metric'
        ? r1((parseFloat(volEl.value) || 40) * LITRES_PER_GAL)
        : r1((parseFloat(volEl.value) || 150) / LITRES_PER_GAL);
      unit = newUnit;
      btnUs.className = unit === 'us' ? 'active' : '';
      btnMetric.className = unit === 'metric' ? 'active' : '';
      document.getElementById('vol-unit-label').textContent = unit === 'us' ? 'US gallons' : 'litres';
      compute();
    }

    btnUs.addEventListener('click', function () { setUnit('us'); });
    btnMetric.addEventListener('click', function () { setUnit('metric'); });
    form.addEventListener('input', compute);
    compute();
  };
})();
