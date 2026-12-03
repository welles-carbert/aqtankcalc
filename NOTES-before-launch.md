# Practical Tank Math: notes before launch

This file sits outside `docs/`, so GitHub Pages does not publish it.

- **What it is:** four aquarium calculators (tank volume, heater size, substrate, water change) that show their math.
- **Template:** tool hub.
- **Who searches for it:** fishkeepers setting up or upgrading a tank ("how many gallons is my tank", "what size heater for 40 gallon", "how much gravel do I need").
- **Live address for now:** https://welles-carbert.github.io/aqtankcalc/
- **Name:** "Practical Tank Math" is the AI Studio draft name. Final name comes with the domain.

## Placeholders to fill (search the code for these)

| What | Search for |
|---|---|
| Contact email (a free Gmail made for this site) | `{{CONTACT_EMAIL}}` (contact.html) |
| Amazon Associates tracking tag, once approved | `{{AMAZON_TAG}}` (12 links on the 4 calculator pages) |
| Affiliate links | `AFFILIATE LINK` |
| Ad spots (2 per calculator page, 2 on home, none on trust pages) | `AD SPOT` |
| Domain: replace the live address above in `docs/sitemap.xml` and `docs/robots.txt`, then add a CNAME file | `welles-carbert.github.io/aqtankcalc` |

## SEO pass (at the domain step, not before)

- Add a canonical tag and JSON-LD to every page.
- Point sitemap and robots at the real domain.

## Unverified items (check before launch)

1. Heater rule of thumb: 2.5 to 6.5 W per gallon by temperature lift, +1 W/gal for an open top. Planning estimate, not from a cited source.
2. Substrate dry weights: gravel 96, sand 105, aquasoil 72, crushed coral 92 lbs per cubic foot. Rough figures, not from a cited source.
3. Net water volume defaults to 85% of the glass box (15% for substrate and decor). Rule of thumb.
4. "5-gallon bucket" trips assume 4.25 gallons per bucket.
5. Affiliate disclosure says the site is an Amazon Associates participant. Only true once you are approved. Until then the links carry no tag and earn nothing.
6. Product picks (Eheim Jager, Fluval, Inkbird, CaribSea, Python, Seachem Prime) are named by the AI draft. No prices are shown.
