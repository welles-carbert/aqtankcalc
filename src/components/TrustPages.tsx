import React from 'react';

interface TrustPageProps {
  page: 'about' | 'contact' | 'affiliate-disclosure' | 'privacy';
  onNavigate: (page: string) => void;
}

export function TrustPages({ page, onNavigate }: TrustPageProps) {
  if (page === 'about') {
    return (
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-3">
          About Practical Tank Math
        </h1>
        <p className="text-lg text-gray-600 mb-5">
          Practical Tank Math is a handbook of free, straightforward arithmetic tools for home freshwater and marine aquarium keepers.
        </p>
        <p className="text-base text-gray-800 mb-4">
          If you have ever stood behind the counter at an independent fish store on a Saturday afternoon, you hear the same four questions over and over:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-base text-gray-800 mb-5">
          <li>
            &ldquo;My tank measures 36 by 18 by 16 inches—how many gallons of actual water is that once gravel and rock go in?&rdquo;
          </li>
          <li>
            &ldquo;My living room drops to 66°F overnight in winter. What wattage heater do I need, and should I split it into two smaller heaters?&rdquo;
          </li>
          <li>
            &ldquo;How many 20-pound bags of sand or pea gravel do I need for a 2-inch bed?&rdquo;
          </li>
          <li>
            &ldquo;My nitrate test reads 40 ppm—how many 25% water changes will bring it down below 15 ppm?&rdquo;
          </li>
        </ul>
        <p className="text-base text-gray-800 mb-6">
          Many aquarium websites hide their math behind mystery widgets or repeat myths like the old &ldquo;one inch of fish per gallon&rdquo; rule. Every calculator on this site shows its formula in plain words, switches cleanly between US and metric units, and tells you honestly where a rule of thumb is only an estimate.
        </p>

        <h2 className="text-xl font-bold text-gray-900 mb-3">
          Unverified Items &amp; Manufacturer Caveats
        </h2>
        <p className="text-sm text-gray-700 mb-3">
          We separate physical constants (231 cubic inches per US gallon; 8.34 lbs per gallon of fresh water) from product rules of thumb that vary by brand:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-gray-800 mb-6">
          <li>
            <strong>Heater watts per gallon:</strong> Our 3.5 to 6.5 W/gallon scale is an industry planning rule based on how many degrees warmer than the room your tank must stay. Actual performance varies by manufacturer, glass vs. acrylic thickness, and lid style—always verify against the manufacturer&apos;s chart on the heater box.
          </li>
          <li>
            <strong>Substrate bulk density:</strong> Dry weight per cubic foot varies by grain size and mineral type (~96 lbs/cu ft for pea gravel, ~105 lbs/cu ft for silica sand, ~72 lbs/cu ft for porous baked clay aquasoil). Check the manufacturer&apos;s coverage chart before buying.
          </li>
          <li>
            <strong>Amazon Associates Pet Products rate:</strong> Commission rates change periodically; check Amazon Associates Central for the current Pet Products fee schedule.
          </li>
        </ul>

        <div className="bg-gray-50 border border-gray-300 rounded-md p-4 text-sm text-gray-700">
          <strong>GitHub Pages Static Build (`docs/` folder):</strong> Every page on this site is also generated as pure, framework-free static HTML, CSS, and vanilla JavaScript in the repository&apos;s <code>/docs/</code> folder (<code>docs/index.html</code>, <code>docs/style.css</code>, <code>docs/calculators.js</code>, <code>docs/tank-volume.html</code>, <code>docs/heater-size.html</code>, <code>docs/substrate.html</code>, <code>docs/water-change.html</code>, and all four trust pages) ready to deploy directly on GitHub Pages.
        </div>
      </div>
    );
  }

  if (page === 'contact') {
    return (
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-3">
          Contact Us
        </h1>
        <p className="text-lg text-gray-600 mb-5">
          Spotted an error in a formula, or want to suggest a standard tank size preset? We welcome corrections from fellow fish keepers.
        </p>
        <div className="border border-gray-300 rounded-md p-6 bg-white mb-6">
          <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">
            How to reach the editor
          </h2>
          <p className="text-base text-gray-800 mb-4">
            Because Practical Tank Math runs as a static site without user accounts or tracking forms, the simplest way to reach us is by email:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-800 mb-4">
            <li>
              <strong>Email:</strong>{' '}
              <a
                href="mailto:editor@practicaltankmath.example.com"
                className="text-teal-700 underline font-medium"
              >
                editor@practicaltankmath.example.com
              </a>
            </li>
            <li>
              <strong>What to include:</strong> Tell us which calculator you were using, the dimensions or temperatures you entered, and whether you were using US or Metric units.
            </li>
          </ul>
          <p className="text-sm text-gray-600 mb-0">
            Note: We cannot diagnose acute fish emergencies by email. If your fish are gasping at the surface or clamping their fins right now, test ammonia and nitrite immediately with a liquid test kit and perform a 30–50% temperature-matched, dechlorinated water change.
          </p>
        </div>
      </div>
    );
  }

  if (page === 'affiliate-disclosure') {
    return (
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-3">
          Affiliate Disclosure
        </h1>
        <p className="text-lg text-gray-600 mb-5">
          Plain-English explanation of how Practical Tank Math pays for hosting and maintenance.
        </p>
        <p className="text-base text-gray-800 mb-4">
          Practical Tank Math is free to use. We never lock calculator results behind an email wall or subscription. To keep the site running, each calculator page includes clearly marked display ad spots and ends with a short &ldquo;What to buy&rdquo; checklist containing affiliate links.
        </p>
        <div className="bg-gray-50 border border-gray-300 rounded-md p-4 text-sm text-gray-800 mb-5">
          <strong>Amazon Associates Disclosure:</strong> Practical Tank Math is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. As an Amazon Associate, we earn from qualifying purchases.
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          Our editorial rules
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-gray-800">
          <li>
            No brand or manufacturer can pay to alter the gallon, wattage, pound, or dilution numbers produced by our calculators.
          </li>
          <li>
            Every affiliate link section displays a clear disclosure box directly above the first affiliate link on the page.
          </li>
          <li>
            Buying through an affiliate link never adds a penny to the price you pay.
          </li>
        </ul>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-3">
        Privacy Policy
      </h1>
      <p className="text-lg text-gray-600 mb-5">
        All calculator arithmetic runs directly inside your web browser. We do not collect personal profiles or require logins.
      </p>
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        1. Calculator inputs stay in your browser
      </h2>
      <p className="text-sm text-gray-800 mb-5">
        The tank dimensions, room temperatures, substrate depths, and nitrate readings you type into our calculators are calculated locally on your device using browser JavaScript. They are never transmitted to an external application database.
      </p>
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        2. Static hosting logs
      </h2>
      <p className="text-sm text-gray-800 mb-5">
        When hosted on GitHub Pages or a standard static content delivery network, the web host automatically records basic request metadata (such as IP address and browser user-agent) in short-term security and traffic logs.
      </p>
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        3. Display advertising &amp; affiliate referral cookies
      </h2>
      <p className="text-sm text-gray-800 mb-5">
        When display advertisements are active in the marked ad spots, third-party ad networks may use cookies to serve relevant ads. When you click an Amazon Associates link in a &ldquo;What to buy&rdquo; list, Amazon sets a standard referral cookie so any qualifying purchase is credited. You can clear or block cookies at any time in your browser settings. See our{' '}
        <button
          type="button"
          onClick={() => onNavigate('affiliate-disclosure')}
          className="text-teal-700 underline font-medium cursor-pointer"
        >
          affiliate disclosure
        </button>{' '}
        for more details.
      </p>
    </div>
  );
}
