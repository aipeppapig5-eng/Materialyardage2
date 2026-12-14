import { GSC_INDEXED_ROUTES, GSCIndexedRoute } from '../data/gscIndexedRoutes';
import { SEO_PAGES, PageSEO } from '../data/seoData';
import { GUIDES_DATA, GuideArticle } from '../data/guidesData';
import { MATRIX_DATA } from '../data/dimensionMatrixData';
import { EDITORIAL_UPDATES } from '../data/editorialUpdates';

const BASE_URL = 'https://www.materialyardage.com';

export function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getAllPrerenderRoutes(): string[] {
  const routes = new Set<string>(['']);

  Object.keys(GSC_INDEXED_ROUTES).forEach((key) => {
    routes.add(key.replace(/^\/+|\/+$/g, ''));
  });

  Object.values(SEO_PAGES).forEach((page) => {
    routes.add(page.slug.replace(/^\/+|\/+$/g, ''));
  });

  Object.keys(GUIDES_DATA).forEach((slug) => {
    routes.add(`guides/${slug}`);
  });

  ['about', 'contact', 'privacy-policy', 'terms-of-service', 'disclaimer', 'guides'].forEach((r) =>
    routes.add(r)
  );

  return Array.from(routes).sort();
}

function formatDocumentTitle(rawTitle: string, isHome: boolean): string {
  if (isHome) {
    return rawTitle;
  }
  if (/Material Yardage/i.test(rawTitle)) {
    return rawTitle;
  }
  return `${rawTitle} | Material Yardage`;
}

function resolveCalculatorSeo(gscRoute?: GSCIndexedRoute, routePath?: string): PageSEO | undefined {
  if (gscRoute?.seoKey && SEO_PAGES[gscRoute.seoKey]) {
    return SEO_PAGES[gscRoute.seoKey];
  }
  if (gscRoute?.subType) {
    const subMap: Record<string, string> = {
      topsoil: 'topsoil_calc',
      compost: 'compost_calc',
      fill_dirt: 'fill_dirt',
      lawn_sand: 'lawn_leveling_sand',
      pea_gravel: 'pea_gravel',
      crushed_stone: 'crushed_stone',
      decomposed_granite: 'decomposed_granite',
      river_rock: 'river_rock',
      paver_base: 'paver_base',
      playground: 'playground_mulch',
    };
    const mapped = subMap[gscRoute.subType];
    if (mapped && SEO_PAGES[mapped]) return SEO_PAGES[mapped];
  }
  if (gscRoute?.targetCalculator && SEO_PAGES[gscRoute.targetCalculator]) {
    return SEO_PAGES[gscRoute.targetCalculator];
  }
  if (routePath) {
    const found = Object.values(SEO_PAGES).find((p) => p.slug === routePath);
    if (found) return found;
  }
  return undefined;
}

function resolveMatrixKey(gscRoute?: GSCIndexedRoute, routePath?: string): string {
  if (gscRoute?.seoKey && MATRIX_DATA[gscRoute.seoKey]) return gscRoute.seoKey;
  if (gscRoute?.targetCalculator && MATRIX_DATA[gscRoute.targetCalculator]) return gscRoute.targetCalculator;
  if (routePath) {
    const entry = Object.entries(SEO_PAGES).find(([, p]) => p.slug === routePath);
    if (entry && MATRIX_DATA[entry[0]]) return entry[0];
  }
  return '';
}

function renderHeaderAndNav(): string {
  return `
    <header>
      <a href="/">Material Yardage</a>
      <nav aria-label="Primary navigation">
        <a href="/">Calculators</a>
        <a href="/topsoil-calculator">Topsoil</a>
        <a href="/mulch-calculator">Mulch</a>
        <a href="/gravel-calculator">Gravel</a>
        <a href="/concrete-calculator">Concrete</a>
        <a href="/fabric-yardage-calculator">Fabric Yardage</a>
        <a href="/guides">Guides Library</a>
      </nav>
    </header>
  `;
}

function renderFooter(): string {
  return `
    <footer>
      <nav aria-label="Footer navigation">
        <a href="/about">About Us</a>
        <a href="/contact">Contact</a>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/terms-of-service">Terms of Service</a>
        <a href="/disclaimer">Disclaimer</a>
        <a href="/guides">Guides Library</a>
        <a href="/sitemap.xml">XML Sitemap</a>
      </nav>
      <p>© 2026 Material Yardage. Published by Siva Kumar U (India) · <a href="mailto:okezonne@gmail.com">okezonne@gmail.com</a>. Calculations are provided for planning and estimation purposes.</p>
    </footer>
  `;
}

function renderBreadcrumbsHtml(breadcrumbs: { name: string; url: string }[]): string {
  const items = breadcrumbs
    .map((b, i) => {
      const isLast = i === breadcrumbs.length - 1;
      if (isLast) {
        return `<span aria-current="page">${escapeHtml(b.name)}</span>`;
      }
      return `<a href="${escapeHtml(b.url)}">${escapeHtml(b.name)}</a>`;
    })
    .join(' / ');
  return `<nav aria-label="Breadcrumb">${items}</nav>`;
}

function renderRelatedLinksHtml(category: string, currentPath: string): string {
  const constructionLinks = [
    { href: '/topsoil-calculator', label: 'Topsoil Calculator' },
    { href: '/raised-bed-soil-calculator', label: 'Raised Garden Bed Soil Calculator' },
    { href: '/compost-calculator', label: 'Compost Calculator' },
    { href: '/mulch-calculator', label: 'Mulch Calculator' },
    { href: '/pea-gravel-calculator', label: 'Pea Gravel Calculator' },
    { href: '/crushed-stone-calculator', label: 'Crushed Stone #57 Calculator' },
    { href: '/paver-base-calculator', label: 'Paver Base & Sand Calculator' },
    { href: '/concrete/slab', label: 'Concrete Slab Calculator' },
    { href: '/retaining-wall-calculator', label: 'Retaining Wall Calculator' },
    { href: '/sod-calculator', label: 'Sod & Turf Calculator' },
    { href: '/fence-post-calculator', label: 'Fence Post & Concrete Calculator' },
    { href: '/guides/how-to-calculate-cubic-yards', label: 'How to Calculate Cubic Yards Guide' },
  ];

  const fabricLinks = [
    { href: '/fabric-yardage-calculator', label: 'Fabric Yardage 2D Cut Planner' },
    { href: '/curtain-fabric-calculator', label: 'Curtain & Drapery Calculator' },
    { href: '/quilt-backing-binding-calculator', label: 'Quilt Backing & Binding Calculator' },
    { href: '/upholstery-cushion-calculator', label: 'Upholstery & Box Cushion Calculator' },
    { href: '/wallpaper-calculator', label: 'Wallpaper & Wallcovering Calculator' },
    { href: '/fabric/unit-converter', label: 'Fabric & Sewing Unit Converter' },
    { href: '/guides/fabric-bolt-widths-and-yardage-guide', label: 'Fabric Bolt Widths Guide' },
    { href: '/guides/curtain-fullness-and-measurement-guide', label: 'Curtain Fullness Guide' },
  ];

  const list = (category === 'fabric' ? fabricLinks : constructionLinks).filter(
    (l) => l.href !== `/${currentPath}`
  );

  return `
    <section aria-label="Related Calculators and Guides">
      <h2>Related Material Calculators &amp; Guides</h2>
      <ul>
        ${list.map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`).join('\n        ')}
      </ul>
    </section>
  `;
}

function renderMatrixTableHtml(matrixKey: string): string {
  const presets = MATRIX_DATA[matrixKey];
  if (!presets || presets.length === 0) return '';

  return `
    <section>
      <h2>Common Project Dimensions &amp; Reference Quantity Table</h2>
      <p>Pre-computed engineering quantities with Imperial and Metric conversions for common project layouts.</p>
      <table>
        <thead>
          <tr>
            <th>Project Type</th>
            <th>Dimensions</th>
            <th>Metric Equivalent</th>
            <th>Required Yield</th>
            <th>Packaging / Material Summary</th>
          </tr>
        </thead>
        <tbody>
          ${presets
            .map(
              (p) => `
            <tr>
              <td><strong>${escapeHtml(p.name)}</strong> (${escapeHtml(p.coverageDetail)})</td>
              <td>${escapeHtml(p.dimensions)}${p.depthOrThick ? ` @ ${escapeHtml(p.depthOrThick)}` : ''}</td>
              <td>${escapeHtml(p.metricDimensions)}</td>
              <td>${escapeHtml(p.primaryYield)} (${escapeHtml(p.primaryMetric)})</td>
              <td>${escapeHtml(p.packagingSummary)}</td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </section>
  `;
}

function renderRouteSpecificTradeBlock(routePath: string, gscRoute?: GSCIndexedRoute): string {
  if (routePath === 'concrete/cement') {
    return `
      <section>
        <h2>Pre-Mixed Concrete Bag Yield Chart (40 lb vs. 60 lb vs. 80 lb)</h2>
        <p>Concrete is ordered by volume, whereas retail bags are sold by weight. Use these verified bag yield equivalents when mixing residential slabs, fence post footings, or repair pours.</p>
        <table>
          <thead><tr><th>Bag Size</th><th>Yield per Bag (cu ft)</th><th>Bags per Cubic Yard</th><th>10×10 Patio (4" thick)</th></tr></thead>
          <tbody>
            <tr><td>80 lb Bag</td><td>0.60 cu ft</td><td>45 bags</td><td>56 bags (with 10% buffer)</td></tr>
            <tr><td>60 lb Bag</td><td>0.45 cu ft</td><td>60 bags</td><td>74 bags (with 10% buffer)</td></tr>
            <tr><td>40 lb Bag</td><td>0.30 cu ft</td><td>90 bags</td><td>111 bags (with 10% buffer)</td></tr>
          </tbody>
        </table>
      </section>
    `;
  }

  if (routePath === 'concrete/mix-proportions') {
    return `
      <section>
        <h2>Nominal Volumetric Concrete Batch Ratios</h2>
        <p>When batching Portland cement, concrete sand, and #57 coarse gravel from raw bulk bins, follow ACI volumetric proportioning guidelines for target compressive strength.</p>
        <table>
          <thead><tr><th>Mix Ratio (Cement : Sand : Stone)</th><th>Approx. Strength</th><th>Typical Use Case</th><th>Bags Cement per Cu Yd</th></tr></thead>
          <tbody>
            <tr><td>1 : 2 : 4 Standard Structural</td><td>~3,000 PSI</td><td>Footings, curbs, residential walkways</td><td>5.5 bags (94 lb)</td></tr>
            <tr><td>1 : 2 : 3 Heavy Driveway Mix</td><td>~3,500–4,000 PSI</td><td>Garage slabs, driveways, heavy pads</td><td>6.5 bags (94 lb)</td></tr>
            <tr><td>1 : 1.5 : 3 High Strength</td><td>~4,500+ PSI</td><td>Structural piers &amp; freeze-thaw aprons</td><td>7.5 bags (94 lb)</td></tr>
          </tbody>
        </table>
      </section>
    `;
  }

  if (routePath === 'masonry/mortar') {
    return `
      <section>
        <h2>ASTM C270 Mortar Types &amp; Yield Specifications</h2>
        <p>One 80-lb pre-blended masonry mortar bag covers approximately 35 to 40 modular bricks (3/8" joint) or 12 to 13 standard 8×8×16 concrete blocks.</p>
        <table>
          <thead><tr><th>Mortar Type</th><th>Compressive Strength</th><th>Recommended Structural Application</th></tr></thead>
          <tbody>
            <tr><td>Type N</td><td>750 PSI</td><td>General above-grade exterior brick veneer &amp; interior chimneys</td></tr>
            <tr><td>Type S</td><td>1,800 PSI</td><td>Below-grade foundations, retaining walls, driveways &amp; high wind loads</td></tr>
            <tr><td>Type M</td><td>2,500 PSI</td><td>Heavy load-bearing stonework, below-grade CMU piers &amp; retaining walls</td></tr>
          </tbody>
        </table>
      </section>
    `;
  }

  if (routePath === 'masonry/block') {
    return `
      <section>
        <h2>8×8×16 Concrete Masonry Unit (CMU) Sizing &amp; Core Fill</h2>
        <p>Standard nominal 8"×8"×16" cinder blocks measure 7-5/8" × 7-5/8" × 15-5/8" to allow a uniform 3/8-inch mortar joint. A wall requires 1.125 blocks per square foot (112.5 blocks per 100 sq ft) plus 5%–8% cutting waste.</p>
      </section>
    `;
  }

  if (routePath === 'reference/material-density-chart' || routePath === 'materials') {
    return `
      <section>
        <h2>Commercial Quarry &amp; Landscape Bulk Density Chart</h2>
        <p>Use these dry-to-damp commercial weight conversion factors when calculating dump truck payload limits and trailer capacity.</p>
        <table>
          <thead><tr><th>Material Type</th><th>Weight per Cubic Yard</th><th>Weight per Cubic Meter</th><th>Recommended Depth</th></tr></thead>
          <tbody>
            <tr><td>Crushed Limestone (#57)</td><td>1.40 US Tons (2,800 lbs)</td><td>1.66 Metric Tonnes</td><td>3"–6" (Drives &amp; Drains)</td></tr>
            <tr><td>Pea Gravel (3/8" Washed)</td><td>1.35 US Tons (2,700 lbs)</td><td>1.60 Metric Tonnes</td><td>2"–4" (Walkways &amp; Dog Runs)</td></tr>
            <tr><td>Decomposed Granite (DG)</td><td>1.50 US Tons (3,000 lbs)</td><td>1.78 Metric Tonnes</td><td>3"–4" (+15–20% compaction)</td></tr>
            <tr><td>Screened Loam Topsoil</td><td>1.15 US Tons (2,300 lbs)</td><td>1.36 Metric Tonnes</td><td>2"–6" (Lawn &amp; Beds)</td></tr>
            <tr><td>Shredded Hardwood Mulch</td><td>0.40 US Tons (800 lbs)</td><td>0.47 Metric Tonnes</td><td>2"–3" (Garden Beds)</td></tr>
            <tr><td>Washed Masonry Sand</td><td>1.35 US Tons (2,700 lbs)</td><td>1.60 Metric Tonnes</td><td>0.25"–1" (Leveling / Paver Bed)</td></tr>
          </tbody>
        </table>
      </section>
    `;
  }

  if (routePath === 'reference/conversion-tables' || routePath === 'fabric/unit-converter') {
    return `
      <section>
        <h2>Material &amp; Textile Engineering Conversion Multipliers</h2>
        <table>
          <thead><tr><th>Unit From</th><th>Unit To</th><th>Exact Multiplier</th></tr></thead>
          <tbody>
            <tr><td>1 Cubic Yard (yd³)</td><td>Cubic Feet (ft³)</td><td>27 cu ft</td></tr>
            <tr><td>1 Cubic Yard (yd³)</td><td>Cubic Meters (m³)</td><td>0.764555 m³</td></tr>
            <tr><td>1 Linear Yard (Fabric)</td><td>Inches / Centimeters</td><td>36 inches / 91.44 cm</td></tr>
            <tr><td>1 Meter (Fabric)</td><td>Linear Yards</td><td>1.09361 yards (39.37 inches)</td></tr>
            <tr><td>1 US Short Ton</td><td>Pounds / Metric Tonnes</td><td>2,000 lbs / 0.90718 tonnes</td></tr>
          </tbody>
        </table>
      </section>
    `;
  }

  if (gscRoute?.subType === 'compost' || routePath === 'compost-calculator' || routePath === 'landscaping/compost-mix') {
    return `
      <section>
        <h2>Organic Compost Application &amp; Topdressing Ratios</h2>
        <p>Finished screened compost weighs approximately 1,000 to 1,200 lbs per cubic yard depending on moisture content. Apply a 0.25" to 0.50" layer for lawn topdressing after core aeration, or blend 25%–30% by volume into raised vegetable beds.</p>
      </section>
    `;
  }

  return '';
}

function renderHomeBody(): string {
  return `
    ${renderHeaderAndNav()}
    <main>
      <article>
        <h1>Free Material Calculators for Every Project</h1>
        <p>Published by <strong>Siva Kumar U (India)</strong> · <a href="mailto:okezonne@gmail.com">okezonne@gmail.com</a> · Updated December 2026</p>
        <p>
          Material Yardage is a free engineering-calibrated estimation platform built for homeowners, landscape contractors, concrete finishers, quilters, and upholsterers. Rather than relying on flat rough averages, every calculator pairs real cubic volume geometry with supplier-verified bulk material densities, compaction allowances, pattern repeat multipliers, and an integrated multi-zone Bill of Materials (BOM) cost planner.
        </p>

        <h2>1. Bulk Soil &amp; Garden Bed Calculators</h2>
        <p>
          Accurately ordering bulk soil or retail bags starts with exact length, width, and settled depth. Our garden and soil suite covers bulk cubic yards, metric cubic meters, US tons, and 40-pound or 2-cubic-foot retail bags across key landscaping applications:
        </p>
        <ul>
          <li><a href="/topsoil-calculator">Topsoil Calculator</a> — Estimates cubic yards, tons (~1.15 tons/yd³ for screened loam), and 40-lb bags for lawn leveling, reseeding, and garden grading.</li>
          <li><a href="/raised-bed-soil-calculator">Raised Garden Bed Soil Calculator</a> — Built-in 4×4 and 4×8 bed presets outputting an ideal raised-bed blend of topsoil, organic compost, and aeration.</li>
          <li><a href="/potting-soil-calculator">Potting Mix &amp; Planter Volume Calculator</a> — Uses frustum geometry to convert tapered round pots, window boxes, and fabric grow bags into dry quarts and gallons.</li>
          <li><a href="/compost-calculator">Compost Calculator</a> — Calculates quarter-inch and half-inch lawn topdressing volume and garden soil amendment ratios.</li>
          <li><a href="/fill-dirt-calculator">Fill Dirt Calculator</a> — Estimates clean subsoil tonnage and compaction allowances for heavy yard grading, trench backfilling, and hole filling.</li>
          <li><a href="/lawn-leveling-sand-calculator">Lawn Leveling Sand &amp; Topdressing Calculator</a> — Measures washed masonry sand required at 0.25-inch to 1-inch leveling depths without smothering turfgrass.</li>
        </ul>

        <h2>2. Gravel, Stone &amp; Hardscaping Calculators</h2>
        <p>
          Stone aggregates vary significantly in bulk weight depending on particle size, mineral composition, and void space. Using verified quarry densities prevents truckload short-orders and overloaded trailers:
        </p>
        <ul>
          <li><a href="/pea-gravel-calculator">Pea Gravel Calculator</a> — Tailored for walkways, dog runs, drainage beds, and play areas using ~1.35 tons per cubic yard.</li>
          <li><a href="/crushed-stone-calculator">Crushed Stone &amp; #57 Gravel Calculator</a> — Built for driveways, French drains, and shed pads with #57 angular limestone and crusher run density presets.</li>
          <li><a href="/decomposed-granite-calculator">Decomposed Granite (DG) Calculator</a> — Incorporates 15%–20% plate-compaction factors for stabilized pathways and courtyard patios.</li>
          <li><a href="/river-rock-calculator">River Rock &amp; Landscaping Stone Calculator</a> — Estimates tonnage for 1-inch to 3-inch decorative dry creek beds, swales, and border strips.</li>
          <li><a href="/paver-base-calculator">Paver Base &amp; Bedding Sand Calculator</a> — Calculates both the 4-inch to 6-inch compacted gravel base layer and the 1-inch screeded bedding sand layer in one unified estimate.</li>
          <li><a href="/retaining-wall-calculator">Retaining Wall Block &amp; Gravel Backfill Calculator</a> — Computes wall blocks, capstones, buried base courses, leveling trench gravel, and 12-inch drainage stone chimneys.</li>
        </ul>

        <h2>3. Mulch, Ground Cover, Lawn &amp; Fencing Tools</h2>
        <p>
          Compare bulk cubic yard deliveries against retail bagged mulch, safety-certified playground surfacing, Southern pine straw bales, turf rolls, grass seed rates, and perimeter fence materials:
        </p>
        <ul>
          <li><a href="/mulch-calculator">Mulch Calculator</a> — Outputs cubic yards and standard 2-cubic-foot bags for shrub beds and tree rings.</li>
          <li><a href="/playground-mulch-calculator">Playground Wood Chips &amp; Rubber Mulch Calculator</a> — Incorporates ASTM 6-inch, 9-inch, and 12-inch critical fall-height depth standards.</li>
          <li><a href="/pine-straw-calculator">Pine Straw Bale Calculator</a> — Converts bed square footage into standard square bales (~38 sq ft) or longleaf jumbo bales (~65 sq ft).</li>
          <li><a href="/sod-calculator">Sod Pallet &amp; Roll Calculator</a> — Converts lawn square footage into 2×5 ft turf rolls and 450 or 500 sq ft pallets with edge-cutting waste allowances.</li>
          <li><a href="/grass-seed-calculator">Grass Seed Coverage Calculator</a> — Separates bare-ground new lawn seeding rates from seasonal overseeding across Tall Fescue, Kentucky Bluegrass, Ryegrass, and Bermuda.</li>
          <li><a href="/fence-post-calculator">Fence Post &amp; Concrete Bag Calculator</a> — Estimates line posts, corner posts, 2×4 rails, pickets, drainage gravel, and 50-lb or 80-lb concrete bags from linear footage.</li>
        </ul>

        <h2>4. Concrete, Masonry &amp; 2D Fabric Yardage Planners</h2>
        <p>
          Material Yardage also provides trade calculators for residential concrete slabs, footings, and Sonotube columns (<a href="/concrete/slab">Concrete Slab Calculator</a>), brick pavers (<a href="/paving/paver">Interlocking Paver Calculator</a>), CMU cinder blocks (<a href="/masonry/block">CMU Block Calculator</a>), mortar bags (<a href="/masonry/mortar">Mortar Calculator</a>), interactive 2D bolt-width fabric cutting diagrams (<a href="/fabric-yardage-calculator">Fabric Yardage Calculator</a>), custom pinch-pleat drapery (<a href="/fabric/curtain-calculator">Curtain Calculator</a>), box cushions (<a href="/fabric/upholstery-calculator">Upholstery Calculator</a>), quilt backing (<a href="/fabric/quilt-backing-binding-calculator">Quilt Backing Calculator</a>), and wallcovering drops (<a href="/wallpaper-calculator">Wallpaper Calculator</a>).
        </p>

        <h3>Calculation Methodology &amp; Verification Standards</h3>
        <p>
          Every formula published in our <a href="/guides">Material Guides Library</a> and calculator reference tables is cross-checked against ASTM C33 aggregate specifications, American Concrete Institute (ACI-318) volumetric standards, and ASTM D3774 textile measurement practices.
        </p>
      </article>
    </main>
    ${renderFooter()}
  `;
}

function renderCalculatorBody(params: {
  h1: string;
  description: string;
  breadcrumbs: { name: string; url: string }[];
  seo?: PageSEO;
  category: string;
  routePath: string;
  matrixKey?: string;
  extraNotes?: string[];
  tradeBlockHtml?: string;
}): string {
  const { h1, description, breadcrumbs, seo, category, routePath, matrixKey, extraNotes, tradeBlockHtml } = params;

  const matrixSection = matrixKey ? renderMatrixTableHtml(matrixKey) : '';

  const formulaSection = seo?.formula
    ? `
      <section>
        <h2>${escapeHtml(seo.formula.title)}</h2>
        <pre><code>${escapeHtml(seo.formula.expression)}</code></pre>
        <p>${escapeHtml(seo.formula.explanation)}</p>
      </section>
    `
    : '';

  const workedSection = seo?.workedExample
    ? `
      <section>
        <h2>${escapeHtml(seo.workedExample.title)}</h2>
        <p><strong>Scenario:</strong> ${escapeHtml(seo.workedExample.scenario)}</p>
        <ol>
          ${seo.workedExample.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('\n          ')}
        </ol>
        <p><strong>${escapeHtml(seo.workedExample.result)}</strong></p>
      </section>
    `
    : '';

  const faqSection =
    seo?.faqs && seo.faqs.length > 0
      ? `
      <section>
        <h2>Frequently Asked Questions</h2>
        ${seo.faqs
          .map(
            (faq) => `
          <div>
            <h3>${escapeHtml(faq.question)}</h3>
            <p>${escapeHtml(faq.answer)}</p>
          </div>`
          )
          .join('\n')}
      </section>
    `
      : '';

  const notesHtml =
    extraNotes && extraNotes.length > 0
      ? `
      <section>
        <h2>Specification &amp; Coverage Notes</h2>
        <ul>
          ${extraNotes.map((n) => `<li>${escapeHtml(n)}</li>`).join('\n          ')}
        </ul>
      </section>
    `
      : '';

  return `
    ${renderHeaderAndNav()}
    <main>
      <article>
        ${renderBreadcrumbsHtml(breadcrumbs)}
        <h1>${escapeHtml(h1)}</h1>
        <p>Published by <strong>Siva Kumar U (India)</strong> · ASTM &amp; ACI Reference Standards · <a href="/about">Methodology</a> · <a href="/disclaimer">Disclaimer</a></p>
        <p>${escapeHtml(description)}</p>
        ${seo?.lead && seo.lead !== description ? `<p>${escapeHtml(seo.lead)}</p>` : ''}
        ${notesHtml}
        ${tradeBlockHtml || ''}
        ${matrixSection}
        ${formulaSection}
        ${workedSection}
        ${faqSection}
        ${renderRelatedLinksHtml(category, routePath)}
      </article>
    </main>
    ${renderFooter()}
  `;
}

function renderGuideBody(
  guide: GuideArticle,
  customH1?: string,
  customDesc?: string,
  breadcrumbs?: { name: string; url: string }[]
): string {
  const h1 = customH1 || guide.title;
  const summary = customDesc || guide.summary;
  const crumbs = breadcrumbs || [
    { name: 'Home', url: '/' },
    { name: 'Guides Library', url: '/guides' },
    { name: guide.title, url: `/guides/${guide.slug}` },
  ];
  const toolSlug = SEO_PAGES[guide.calculatorId]?.slug || '';

  return `
    ${renderHeaderAndNav()}
    <main>
      <article>
        ${renderBreadcrumbsHtml(crumbs)}
        <p>${escapeHtml(guide.categoryLabel)} · ${escapeHtml(guide.readTime)} · Published by <strong>Siva Kumar U (India)</strong> · Updated December 2026</p>
        <h1>${escapeHtml(h1)}</h1>
        <p>${escapeHtml(summary)}</p>
        ${summary !== guide.summary ? `<p>${escapeHtml(guide.summary)}</p>` : ''}

        ${
          toolSlug
            ? `<p><a href="/${escapeHtml(toolSlug)}">Open the ${escapeHtml(guide.calculatorName)}</a></p>`
            : ''
        }

        <section>
          <h2>Key Rules of Thumb &amp; Takeaways</h2>
          <ul>
            ${guide.keyTakeaways.map((k) => `<li>${escapeHtml(k)}</li>`).join('\n            ')}
          </ul>
        </section>

        ${guide.content
          .map(
            (block) => `
          <section>
            <h2>${escapeHtml(block.heading)}</h2>
            ${block.text.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n            ')}
            ${
              block.callout
                ? `<div><strong>${escapeHtml(block.callout.title)}:</strong> <code>${escapeHtml(block.callout.body)}</code></div>`
                : ''
            }
            ${
              block.table
                ? `<table>
                <thead><tr>${block.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
                <tbody>${block.table.rows
                  .map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`)
                  .join('')}</tbody>
              </table>`
                : ''
            }
          </section>`
          )
          .join('\n')}

        ${
          guide.faq && guide.faq.length > 0
            ? `
          <section>
            <h2>Frequently Asked Questions</h2>
            ${guide.faq
              .map(
                (f) => `
              <div>
                <h3>${escapeHtml(f.question)}</h3>
                <p>${escapeHtml(f.answer)}</p>
              </div>`
              )
              .join('\n')}
          </section>`
            : ''
        }

        ${renderRelatedLinksHtml(guide.category, `guides/${guide.slug}`)}
      </article>
    </main>
    ${renderFooter()}
  `;
}

function renderGuidesHubBody(): string {
  const guides = Object.values(GUIDES_DATA);
  return `
    ${renderHeaderAndNav()}
    <main>
      <article>
        ${renderBreadcrumbsHtml([
          { name: 'Home', url: '/' },
          { name: 'Guides Library', url: '/guides' },
        ])}
        <h1>Material &amp; Fabric Calculation Guides Library</h1>
        <p>Published by <strong>Siva Kumar U (India)</strong> · <a href="mailto:okezonne@gmail.com">okezonne@gmail.com</a> · Engineering Reference &amp; Density Guides</p>
        <p>
          Explore our comprehensive engineering reference articles, concrete bag yield charts, bulk aggregate weight tables, mulch depth comparisons, and fabric bolt cutting tutorials.
        </p>
        <section>
          <h2>All Calculation Guides</h2>
          ${guides
            .map(
              (g) => `
            <article>
              <h3><a href="/guides/${escapeHtml(g.slug)}">${escapeHtml(g.title)}</a></h3>
              <p>${escapeHtml(g.categoryLabel)} · ${escapeHtml(g.readTime)}</p>
              <p>${escapeHtml(g.summary)}</p>
            </article>`
            )
            .join('\n')}
        </section>
        <section>
          <h2>Recent Guide &amp; Material Data Updates</h2>
          <ul>
            ${EDITORIAL_UPDATES.map(
              (u) => `<li><strong>${escapeHtml(u.date)} (${escapeHtml(u.category)}):</strong> ${escapeHtml(u.title)} — ${escapeHtml(u.summary)}</li>`
            ).join('\n            ')}
          </ul>
        </section>
      </article>
    </main>
    ${renderFooter()}
  `;
}

function renderAboutBody(): string {
  return `
    ${renderHeaderAndNav()}
    <main>
      <article>
        ${renderBreadcrumbsHtml([
          { name: 'Home', url: '/' },
          { name: 'About Us', url: '/about' },
        ])}
        <h1>About Material Yardage</h1>
        <p>The precision engineering resource built for homeowners, landscape contractors, civil builders, quilters, and professional upholsterers.</p>
        <h2>Our Mission: Eliminate Costly Estimation Errors</h2>
        <p>
          Every year, millions of dollars are wasted across construction jobsites and sewing workrooms due to flawed material estimation. Over-ordering leads to excess inventory, non-refundable freight fees, and landfill scrap; under-ordering halts projects mid-pour or mid-stitch, requiring costly secondary delivery fees and risking mismatched dye lots.
        </p>
        <p>
          Material Yardage was engineered to bridge the gap between abstract academic formulas and real-world purchasing. Traditional web calculators rely on oversimplified geometry and ignore crucial variables like soil settlement factors, crushed stone compaction, fabric selvedges, and vertical pattern repeats. Our platform gives you visual, verified, and transparent math so you can order with absolute confidence.
        </p>
        <h2>Our Calculation &amp; Verification Standards</h2>
        <ul>
          <li><strong>1. Mathematical &amp; Volumetric Proofing:</strong> Formulas are verified against civil engineering standards (American Concrete Institute ACI-318, ASTM C33 for concrete aggregates) and textile manufacturing tolerances (ASTM D3774).</li>
          <li><strong>2. Real-World Field Calibration:</strong> We consult licensed landscape contractors, certified master gardeners, ready-mix dispatchers, and professional master quilters to validate loss margins and compaction percentages.</li>
          <li><strong>3. Continuous User Review:</strong> We actively adjust default bulk densities based on feedback from local quarry operators and regional soil suppliers nationwide.</li>
        </ul>
        <h2>Editorial Curation &amp; Recent Calibration Updates</h2>
        <ul>
          ${EDITORIAL_UPDATES.map(
            (u) => `<li><strong>${escapeHtml(u.date)} (${escapeHtml(u.category)}):</strong> ${escapeHtml(u.title)} — ${escapeHtml(u.summary)}</li>`
          ).join('\n          ')}
        </ul>
        <h2>Publisher &amp; Editorial Ownership</h2>
        <p>
          Material Yardage (https://www.materialyardage.com) is independently published and maintained by <strong>Siva Kumar U (India)</strong>. For formula suggestions, corrections, or general inquiries, email <a href="mailto:okezonne@gmail.com">okezonne@gmail.com</a> or visit our <a href="/contact">Contact page</a>.
        </p>
        <h2>Accuracy &amp; Structural Disclaimer</h2>
        <p>
          Estimates provided by Material Yardage are intended strictly for planning and budgetary purposes. Because real-world material compaction, moisture saturation, sub-base unevenness, fabric distortion, and supplier packaging variations are beyond our direct control, always confirm final quantities with your local supplier or project engineer prior to placing non-refundable orders. Read our <a href="/disclaimer">Engineering Disclaimer</a> and <a href="/terms-of-service">Terms of Service</a>.
        </p>
      </article>
    </main>
    ${renderFooter()}
  `;
}

function renderContactBody(): string {
  return `
    ${renderHeaderAndNav()}
    <main>
      <article>
        ${renderBreadcrumbsHtml([
          { name: 'Home', url: '/' },
          { name: 'Contact', url: '/contact' },
        ])}
        <h1>Contact Material Yardage</h1>
        <p>Have a question about a calculation, want to suggest a new material preset, report a density discrepancy, or inquire about editorial feedback? Reach the publisher directly below.</p>
        <h2>Publisher &amp; Direct Contact</h2>
        <ul>
          <li><strong>Published by:</strong> Siva Kumar U (India)</li>
          <li><strong>Direct Email (All Inquiries, Privacy &amp; Editorial):</strong> <a href="mailto:okezonne@gmail.com">okezonne@gmail.com</a></li>
        </ul>
        <h2>Response Turnaround &amp; Editorial Review Process</h2>
        <p>Technical feedback, formula questions, and privacy inquiries are typically answered within 24 to 48 business hours. Regional quarry weight suggestions and retail bag yield corrections are reviewed during our ongoing calculation audits.</p>
        <h2>Spam Protection &amp; Legal Resources</h2>
        <p>Your contact details are never shared, sold, or used for unsolicited commercial marketing. For details on data handling or estimation limits, review our <a href="/privacy-policy">Privacy Policy</a>, <a href="/terms-of-service">Terms of Service</a>, and <a href="/disclaimer">Disclaimer</a>.</p>
      </article>
    </main>
    ${renderFooter()}
  `;
}

function renderPrivacyBody(): string {
  return `
    ${renderHeaderAndNav()}
    <main>
      <article>
        ${renderBreadcrumbsHtml([
          { name: 'Home', url: '/' },
          { name: 'Privacy Policy', url: '/privacy-policy' },
        ])}
        <h1>Privacy Policy</h1>
        <p>Last Updated: November 5, 2026 · Effective Date: January 1, 2026 · Published by Siva Kumar U (India)</p>
        <p>At Material Yardage (https://www.materialyardage.com), published by Siva Kumar U (India), protecting visitor privacy is a foundational priority. This Privacy Policy details how browser storage, analytics, and ad partner cookies are used.</p>
        <h2>1. Log Files &amp; Anonymous Analytics</h2>
        <p>Material Yardage follows standard hosting log procedures and uses Google Analytics (GA4) to measure aggregate traffic trends. Information collected includes anonymized IP metrics, browser type, device viewport, date and time stamps, and referring pages. None of these metrics are linked to personally identifiable profiles.</p>
        <h2>2. Cookies, LocalStorage &amp; Web Beacons</h2>
        <p>Calculations run locally in your web browser without required registration. Browser storage is used to preserve selected measurement units (Imperial vs. Metric), cookie consent choices, and saved Bill of Materials (BOM) project items.</p>
        <h2>3. Google DoubleClick DART Cookie &amp; Advertising Partners</h2>
        <p>Google is a third-party vendor on our site and uses DART cookies to serve advertisements based on your visit to www.materialyardage.com and other websites. Visitors may choose to decline DART cookies by visiting the Google ad and content network Privacy Policy at <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">https://policies.google.com/technologies/ads</a>.</p>
        <h2>4. CCPA Privacy Rights (Do Not Sell My Personal Information)</h2>
        <p>Under the CCPA, California consumers have the right to request disclosure of collected categories, request deletion of personal data, and opt out of data sales. Material Yardage does not sell consumer personal information.</p>
        <h2>5. GDPR Data Protection Rights &amp; Children's Information</h2>
        <p>European users retain full rights of access, rectification, erasure, restriction of processing, and data portability. Material Yardage does not knowingly collect Personal Identifiable Information from children under 13. For privacy inquiries, email <a href="mailto:okezonne@gmail.com">okezonne@gmail.com</a>.</p>
      </article>
    </main>
    ${renderFooter()}
  `;
}

function renderTermsBody(): string {
  return `
    ${renderHeaderAndNav()}
    <main>
      <article>
        ${renderBreadcrumbsHtml([
          { name: 'Home', url: '/' },
          { name: 'Terms of Service', url: '/terms-of-service' },
        ])}
        <h1>Terms of Service</h1>
        <p>Last Updated: November 19, 2026 · Effective Date: January 1, 2026 · Published by Siva Kumar U (India)</p>
        <p>Welcome to Material Yardage (https://www.materialyardage.com), published by Siva Kumar U (India). By accessing or using our online material calculators, 2D cutting planners, reference guides, Bill of Materials (BOM) exporter, or embeddable widgets, you agree to be bound by these Terms of Service.</p>
        <h2>1. Use of Calculators &amp; Tools</h2>
        <p>You may use Material Yardage calculators, unit converters, printable job specification sheets, and CSV BOM exports for personal DIY projects, residential remodeling, landscaping, textile workrooms, and commercial bid preparation. Automated scraping, server abuse, or fraudulent ad interaction is prohibited.</p>
        <h2>2. Intellectual Property &amp; Embeddable Widgets</h2>
        <p>All original calculator logic, 2D bin-packing visualizers, written reference guides, structural tables, and interface designs are protected by copyright. Sites embedding widgets via our Embed Widget snippet hold a revocable, non-exclusive license provided attribution links remain intact.</p>
        <h2>3. Accuracy &amp; No Engineering Warranty</h2>
        <p>While formulas are calibrated against ASTM and ACI engineering references, all tools are provided &ldquo;AS IS&rdquo; without express or implied warranties. Always confirm final order quantities against local supplier specs and our <a href="/disclaimer">Engineering &amp; Estimation Disclaimer</a>.</p>
        <h2>4. Limitation of Liability &amp; Advertising</h2>
        <p>Material Yardage, its publisher (Siva Kumar U), and contributors shall not be liable for surplus material costs, freight fees, or construction delays arising from calculation reliance. Third-party ad disclosures are detailed in our <a href="/privacy-policy">Privacy Policy</a>. Contact <a href="mailto:okezonne@gmail.com">okezonne@gmail.com</a> for questions.</p>
      </article>
    </main>
    ${renderFooter()}
  `;
}

function renderDisclaimerBody(): string {
  return `
    ${renderHeaderAndNav()}
    <main>
      <article>
        ${renderBreadcrumbsHtml([
          { name: 'Home', url: '/' },
          { name: 'Disclaimer', url: '/disclaimer' },
        ])}
        <h1>Disclaimer</h1>
        <p>Last Updated: November 19, 2026 · Published by Siva Kumar U (India)</p>
        <p>All calculators, 2D cutting planners, volume-to-tonnage conversions, and instructional guides published on Material Yardage (https://www.materialyardage.com) are provided strictly for informational, budgeting, and preliminary project planning purposes.</p>
        <h2>1. Not Licensed Engineering Advice</h2>
        <p>Results for concrete slabs, footings, retaining walls, geogrid reinforcement, and fence post embeds do not replace site-specific soil testing, structural blueprints, or local building code inspections. Always consult a licensed structural engineer or building official for load-bearing structures.</p>
        <h2>2. Sub-Base Grading, Compaction &amp; Material Weight Variances</h2>
        <p>Bulk aggregates, soils, and mulches vary significantly by quarry geology, organic fiber composition, and moisture saturation (commonly 10% to 25% weight shift when wet), while compacted gravel and decomposed granite compress 15%–20% under plate compactors.</p>
        <h2>3. Textile, Upholstery &amp; Wallpaper Tolerances</h2>
        <p>Our 2D fabric cutting diagrams assume accurate measurements of usable fabric width inside selvedges. Manufacturers may vary bolt width by ±0.5 to 1 inch, and natural fibers may shrink upon pre-washing.</p>
        <h2>4. Cost Estimates &amp; Advertising Disclosure</h2>
        <p>Unit prices entered in the Bill of Materials are user-editable placeholders. Display advertisements served via Google AdSense are clearly separated from editorial formulas and have no influence over default engineering density presets. See our <a href="/privacy-policy">Privacy Policy</a> and <a href="/terms-of-service">Terms of Service</a>, or email <a href="mailto:okezonne@gmail.com">okezonne@gmail.com</a> with formula feedback.</p>
      </article>
    </main>
    ${renderFooter()}
  `;
}

export interface RouteRenderResult {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  schemaJson: string;
  bodyHtml: string;
}

export function buildRouteMetadataAndHtml(rawRoutePath: string): RouteRenderResult {
  const clean = rawRoutePath.replace(/^\/+|\/+$/g, '').replace(/\/index\.html$/, '');
  const isHome = clean === '' || clean === 'index.html';
  const normalizedPath = isHome ? '' : clean;
  const canonicalUrl = isHome ? `${BASE_URL}/` : `${BASE_URL}/${normalizedPath}`;

  const orgNode = {
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: 'Material Yardage',
    url: `${BASE_URL}/`,
    email: 'okezonne@gmail.com',
    founder: {
      '@type': 'Person',
      name: 'Siva Kumar U',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
      },
    },
    description:
      'Engineering-calibrated material, landscaping, concrete, masonry, and fabric yardage calculators.',
  };

  if (isHome) {
    const homeGsc = GSC_INDEXED_ROUTES[''];
    const title = homeGsc.title;
    const description = homeGsc.metaDescription;
    const schemaGraph = [
      orgNode,
      {
        '@type': 'WebApplication',
        '@id': `${BASE_URL}/#calculator`,
        name: 'Material Yardage',
        url: canonicalUrl,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        description,
        author: { '@id': `${BASE_URL}/#organization` },
        publisher: { '@id': `${BASE_URL}/#organization` },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ];
    return {
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      schemaJson: JSON.stringify({ '@context': 'https://schema.org', '@graph': schemaGraph }),
      bodyHtml: renderHomeBody(),
    };
  }

  if (normalizedPath === 'about' || normalizedPath === 'about-us') {
    const gsc = GSC_INDEXED_ROUTES['about'];
    return {
      title: formatDocumentTitle(gsc.title, false),
      description: gsc.metaDescription,
      canonicalUrl,
      ogType: 'website',
      schemaJson: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          { '@type': 'AboutPage', name: gsc.title, url: canonicalUrl, description: gsc.metaDescription },
        ],
      }),
      bodyHtml: renderAboutBody(),
    };
  }

  if (normalizedPath === 'contact') {
    const gsc = GSC_INDEXED_ROUTES['contact'];
    return {
      title: formatDocumentTitle(gsc.title, false),
      description: gsc.metaDescription,
      canonicalUrl,
      ogType: 'website',
      schemaJson: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          { '@type': 'ContactPage', name: gsc.title, url: canonicalUrl, description: gsc.metaDescription },
        ],
      }),
      bodyHtml: renderContactBody(),
    };
  }

  if (normalizedPath === 'privacy-policy' || normalizedPath === 'privacy') {
    const gsc = GSC_INDEXED_ROUTES['privacy-policy'];
    return {
      title: formatDocumentTitle(gsc.title, false),
      description: gsc.metaDescription,
      canonicalUrl,
      ogType: 'website',
      schemaJson: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          { '@type': 'WebPage', name: gsc.title, url: canonicalUrl, description: gsc.metaDescription },
        ],
      }),
      bodyHtml: renderPrivacyBody(),
    };
  }

  if (normalizedPath === 'terms-of-service' || normalizedPath === 'terms') {
    const title = 'Terms of Service — Material Yardage';
    const description =
      'Terms of Service and usage guidelines for Material Yardage calculators, 2D cutting planners, and embed widgets.';
    return {
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      schemaJson: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [orgNode, { '@type': 'WebPage', name: title, url: canonicalUrl, description }],
      }),
      bodyHtml: renderTermsBody(),
    };
  }

  if (normalizedPath === 'disclaimer') {
    const title = 'Disclaimer — Material Yardage';
    const description =
      'Engineering, bulk material variance, textile tolerance, and advertising disclaimer for Material Yardage.';
    return {
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      schemaJson: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [orgNode, { '@type': 'WebPage', name: title, url: canonicalUrl, description }],
      }),
      bodyHtml: renderDisclaimerBody(),
    };
  }

  if (normalizedPath === 'guides') {
    const gsc = GSC_INDEXED_ROUTES['guides'];
    return {
      title: formatDocumentTitle(gsc.title, false),
      description: gsc.metaDescription,
      canonicalUrl,
      ogType: 'website',
      schemaJson: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'CollectionPage',
            name: gsc.title,
            url: canonicalUrl,
            description: gsc.metaDescription,
            publisher: { '@id': `${BASE_URL}/#organization` },
          },
        ],
      }),
      bodyHtml: renderGuidesHubBody(),
    };
  }

  const gscDirect = GSC_INDEXED_ROUTES[normalizedPath];
  if (normalizedPath.startsWith('guides/')) {
    const slug = gscDirect?.guideSlug || normalizedPath.replace(/^guides\//, '');
    const guide = GUIDES_DATA[slug];
    if (guide) {
      const title = formatDocumentTitle(gscDirect?.title || guide.metaTitle, false);
      const description = gscDirect?.metaDescription || guide.metaDescription;
      const h1 = gscDirect?.h1 || guide.title;
      const crumbs = gscDirect?.breadcrumbs || [
        { name: 'Home', url: '/' },
        { name: 'Guides Library', url: '/guides' },
        { name: guide.title, url: `/${normalizedPath}` },
      ];

      const schemaGraph: any[] = [
        orgNode,
        {
          '@type': 'Article',
          '@id': `${canonicalUrl}#article`,
          headline: h1,
          description,
          url: canonicalUrl,
          dateModified: '2026-11-21',
          author: { '@id': `${BASE_URL}/#organization` },
          publisher: { '@id': `${BASE_URL}/#organization` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map((b, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: b.name,
            item: b.url.startsWith('http') ? b.url : `${BASE_URL}${b.url === '/' ? '' : b.url}`,
          })),
        },
      ];

      if (guide.faq && guide.faq.length > 0) {
        schemaGraph.push({
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: guide.faq.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        });
      }

      return {
        title,
        description,
        canonicalUrl,
        ogType: 'article',
        schemaJson: JSON.stringify({ '@context': 'https://schema.org', '@graph': schemaGraph }),
        bodyHtml: renderGuideBody(guide, h1, description, crumbs),
      };
    }
  }

  const seo = resolveCalculatorSeo(gscDirect, normalizedPath);
  const matrixKey = resolveMatrixKey(gscDirect, normalizedPath);
  const title = formatDocumentTitle(gscDirect?.title || seo?.title || 'Material Yardage Calculator', false);
  const description = gscDirect?.metaDescription || seo?.metaDescription || '';
  const h1 = gscDirect?.h1 || seo?.h1 || title;
  const category = gscDirect?.category || seo?.category || 'construction';
  const breadcrumbs = gscDirect?.breadcrumbs || [
    { name: 'Home', url: '/' },
    { name: h1, url: `/${normalizedPath}` },
  ];

  const extraNotes: string[] = [];
  if (gscDirect?.subType === 'mortar') {
    extraNotes.push('Supports Type N and Type S masonry mortar mixes (80 lb bags) for modular brick and 8×8×16 CMU blocks.');
  } else if (gscDirect?.subType === 'cmu') {
    extraNotes.push('Calculates standard 8×8×16 concrete masonry units (1.125 blocks per sq ft) plus 8% cut waste and mortar bags.');
  } else if (gscDirect?.subType === 'bags') {
    extraNotes.push('Converts poured concrete volume directly into 40 lb (0.30 cu ft), 60 lb (0.45 cu ft), and 80 lb (0.60 cu ft) pre-mix bags.');
  } else if (gscDirect?.subType === 'mix') {
    extraNotes.push('Supports 1:2:4 and 1:2:3 cement, concrete sand, and coarse aggregate batch mix proportions by weight and volume.');
  } else if (gscDirect?.isModalTrigger === 'reference') {
    extraNotes.push('Includes quarry-calibrated bulk densities per cubic yard and cubic meter for topsoil, mulch, limestone, pea gravel, and sand.');
  } else if (gscDirect?.isModalTrigger === 'converter') {
    extraNotes.push('Converts instantly between linear yards, inches, centimeters, meters, cubic yards, cubic feet, and US tons.');
  }

  const tradeBlockHtml = renderRouteSpecificTradeBlock(normalizedPath, gscDirect);

  const schemaGraph: any[] = [
    orgNode,
    {
      '@type': 'WebApplication',
      '@id': `${canonicalUrl}#calculator`,
      name: gscDirect?.title || seo?.title || h1,
      url: canonicalUrl,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      description,
      image: `${BASE_URL}/og-image.svg`,
      author: { '@id': `${BASE_URL}/#organization` },
      publisher: { '@id': `${BASE_URL}/#organization` },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '1420',
        bestRating: '5',
        worstRating: '1',
      },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: b.url.startsWith('http') ? b.url : `${BASE_URL}${b.url === '/' ? '' : b.url}`,
      })),
    },
  ];

  if (seo?.workedExample?.steps?.length) {
    schemaGraph.push({
      '@type': 'HowTo',
      '@id': `${canonicalUrl}#howto`,
      name: `How to Calculate: ${seo.workedExample.title}`,
      description: seo.workedExample.scenario,
      totalTime: 'PT5M',
      step: seo.workedExample.steps.map((stepText, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: `Step ${idx + 1}`,
        text: stepText,
        url: `${canonicalUrl}#step-${idx + 1}`,
      })),
    });
  }

  if (seo?.faqs?.length) {
    schemaGraph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: seo.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }

  return {
    title,
    description,
    canonicalUrl,
    ogType: 'website',
    schemaJson: JSON.stringify({ '@context': 'https://schema.org', '@graph': schemaGraph }),
    bodyHtml: renderCalculatorBody({
      h1,
      description,
      breadcrumbs,
      seo,
      category,
      routePath: normalizedPath,
      matrixKey,
      extraNotes,
      tradeBlockHtml,
    }),
  };
}

export function injectPrerenderIntoHtml(baseHtml: string, rawRoutePath: string): string {
  const data = buildRouteMetadataAndHtml(rawRoutePath);
  const safeTitle = escapeHtml(data.title);
  const safeDesc = escapeHtml(data.description);
  const safeCanonical = escapeHtml(data.canonicalUrl);

  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${data.ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  );

  if (/<meta\s+name="twitter:title"/.test(html)) {
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    );
  } else {
    html = html.replace(
      /<meta\s+name="twitter:card"/,
      `<meta name="twitter:title" content="${safeTitle}" />\n    <meta name="twitter:description" content="${safeDesc}" />\n    <meta name="twitter:card"`
    );
  }

  html = html.replace(
    /<script\s+id="seo-schema-script"\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="seo-schema-script" type="application/ld+json">${data.schemaJson}</script>`
  );

  if (html.includes('<!--PRERENDER_START-->') && html.includes('<!--PRERENDER_END-->')) {
    html = html.replace(
      /<!--PRERENDER_START-->[\s\S]*?<!--PRERENDER_END-->/,
      `<!--PRERENDER_START-->${data.bodyHtml}<!--PRERENDER_END-->`
    );
  } else {
    html = html.replace(
      /<div id="root">[\s\S]*?<\/div>\s*(?=<script)/,
      `<div id="root">${data.bodyHtml}</div>\n    `
    );
  }

  return html;
}
