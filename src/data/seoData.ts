export interface PageSEO {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  canonicalPath: string;
  category: 'fabric' | 'construction' | 'legal' | 'company';
  h1: string;
  lead: string;
  formula: {
    title: string;
    expression: string;
    explanation: string;
  };
  workedExample: {
    title: string;
    scenario: string;
    steps: string[];
    result: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  assumptions?: string[];
  limitations?: string[];
  sources?: {
    label: string;
    detail: string;
    url?: string;
  }[];
}

export const SEO_PAGES: Record<string, PageSEO> = {
  fabric_cut: {
    slug: 'fabric-yardage-calculator',
    title: 'Fabric Yardage Calculator — 2D Cut Layout & Piece Planner',
    metaDescription: 'Free fabric yardage calculator with 2D cutting layout visualizer. Estimate yardage from piece dimensions, usable bolt width (44"-60"), seams, and pattern repeats.',
    keywords: ['fabric yardage calculator', 'sewing yardage calculator', 'fabric cut layout planner', 'how much fabric do i need', 'fabric bolt width calculator'],
    canonicalPath: '/fabric-yardage-calculator',
    category: 'fabric',
    h1: 'Fabric Yardage Calculator & 2D Cutting Layout Planner',
    lead: 'Estimate linear fabric yardage from pattern piece dimensions, usable bolt width (inside selvedges), seam allowances, and rotation settings using a 2D shelf-packing layout diagram.',
    formula: {
      title: 'Fabric Yardage Formula (Shelf-Packing Estimate)',
      expression: 'Total Linear Yards = [∑ Row Lengths × (1 + Purchase Margin %)] ÷ 36',
      explanation: 'For repeated identical pieces: Pieces across usable width = floor(Usable Width ÷ Effective Cut Width). Rows = ceil(Quantity ÷ Pieces Across). The 2D visualizer nests mixed rectangular pieces row by row across usable fabric width.',
    },
    workedExample: {
      title: 'Worked Example: 6 Dining Seat Cushions on 54" Usable Fabric',
      scenario: 'You need 6 rectangular panels measuring 22" length × 20" width on 54" usable decorator fabric with 0.5" seam allowances on all sides.',
      steps: [
        'Calculate effective cut size with seams: 23" length × 21" width.',
        'Determine pieces fitting across usable width: floor(54" ÷ 21") = 2 pieces across.',
        'Calculate rows needed: ceil(6 pieces ÷ 2 per row) = 3 rows.',
        'Calculate raw bolt length: 3 rows × 23" = 69 inches.',
        'Add 10% cutting/shrinkage buffer: 69" × 1.10 = 75.9 inches.',
        'Convert to linear yards: 75.9" ÷ 36 = 2.11 yards (typically round up to 2.25 yd).',
      ],
      result: 'Estimated Fabric Order: 2.25 Linear Yards (~2.06 meters) of 54" usable width.',
    },
    assumptions: [
      'Entered bolt width is usable width inside printed selvedge edges (typically 1"–2" narrower than advertised width).',
      'Rectangular bounding boxes approximate each cut piece; curved garments or shaped arms pack differently.',
      '2D shelf-packing respects rotation toggles for directional prints, nap, or straight-of-grain requirements.',
      'Purchase margin covers squaring the cut end, pre-wash shrinkage, and minor trimming losses.',
    ],
    limitations: [
      'Not a guarantee of zero waste: actual yardage varies with motif centering, fabric flaws, bias cutting, and off-grain rolls.',
      'Manual cutting layouts using nested irregular pattern templates can sometimes save or add 0.25–0.5 yards.',
      'Pre-wash shrinkage rates vary widely by fiber content (natural linens and cottons may shrink 3%–8%).',
    ],
    sources: [
      { label: 'ASTM D3774', detail: 'Standard Test Method for Width of Textile Fabric (usable vs. full width tolerance).' },
      { label: 'Workroom Practice', detail: 'Standard seam allowances (0.5" upholstery/home decor; 0.25" quilting) and shrinkage buffers.' },
    ],
    faqs: [
      {
        question: 'How do I calculate how many yards of fabric I need?',
        answer: 'Measure each cut piece length and width including seam allowances. Divide usable fabric width inside selvedges (e.g., 42" on a 44" bolt or 52"–54" on a 54" bolt) by your cut width to find pieces across. Divide total pieces by pieces across to get rows, multiply by cut length (rounded to pattern repeat if needed), add margin, and divide by 36.',
      },
      {
        question: 'What is the standard width of fabric on a bolt?',
        answer: 'Quilting cottons typically measure 42"–44" usable width. Home decor and upholstery fabrics commonly run 52"–54" usable width. Heavy canvas is often 58"–60", while wide-back quilt fabrics measure roughly 106"–108". Always verify actual usable width with a tape measure.',
      },
      {
        question: 'How much extra fabric should I purchase for shrinkage or waste?',
        answer: 'For plain solid fabrics, 8% to 10% extra helps cover squaring ends and minor cuts. For directional prints, velvet nap, or plaid/floral matching, plan 15% to 20% extra (or more for large repeats).',
      },
      {
        question: 'How does vertical pattern repeat affect fabric yardage?',
        answer: 'Each cut length must generally be rounded up to the next multiple of the vertical repeat so motifs align horizontally across seams. For example, a 30" cut with an 18" repeat requires 36" (2 full repeats) per cut.',
      },
    ],
  },

  curtains_drapery: {
    slug: 'curtain-fabric-calculator',
    title: 'Curtain Fabric Calculator — Drapery Yardage, Fullness & Hems',
    metaDescription: 'Calculate curtain and drapery fabric yardage. Includes fullness factor presets (1.5x-2.5x), header allowances, double hems, puddling, and pattern repeat matching.',
    keywords: ['curtain fabric calculator', 'drapery yardage calculator', 'how much curtain fabric do i need', 'curtain fullness calculator', 'drapery hem allowance'],
    canonicalPath: '/curtain-fabric-calculator',
    category: 'fabric',
    h1: 'Curtain Fabric & Drapery Yardage Calculator',
    lead: 'Calculate total linear yards and widths of fabric required for single or paired curtain panels based on window rod width, finished drop, fullness multipliers, and pattern repeats.',
    formula: {
      title: 'Curtain Drapery Formula',
      expression: 'Total Yards = [(Finished Drop + Header + Double Hem + Puddle) rounded to Pattern Repeat × Total Widths] ÷ 36',
      explanation: 'Total Gathered Width = Rod Width × Fullness Factor (1.5x to 2.5x). Widths per panel = ceil((Gathered Width ÷ Panels) ÷ Fabric Width).',
    },
    workedExample: {
      title: 'Worked Example: Pair of 84" Living Room Curtains on 72" Rod',
      scenario: 'You want a pair of pinch pleat curtains for a 72" wide window rod, 84" finished drop, 2.0x fullness on 54" usable fabric, 6" header, 8" double bottom hem, and no puddle.',
      steps: [
        'Calculate total gathered width: 72" rod × 2.0 fullness = 144" total width (add side returns and center overlap if applicable).',
        'Split between 2 panels: 144" ÷ 2 = 72" per panel.',
        'Calculate fabric widths needed per panel: ceil(72" ÷ 54") = 2 widths per panel (4 total widths).',
        'Calculate cut drop per width: 84" drop + 6" header + 8" double hem + puddle (0") = 98" cut length (round up to next pattern repeat if patterned).',
        'Calculate total inches: 98" × 4 widths = 392 inches.',
        'Convert to yards: 392" ÷ 36 = 10.89 linear yards (order 11 yards).',
      ],
      result: 'Estimated Drapery Fabric: 11 Yards of 54" usable fabric (plus ~11 yards of lining if lined).',
    },
    assumptions: [
      'Fullness multiplier applies directly to the rod/track width; add extra flat width separately for side returns (3"–5" each) and center overlap (2"–4") on wraparound rods.',
      'Side hems (typically 1.5"–2" double per side) reduce usable flat width slightly across multi-width panels.',
      'Pattern repeats round each individual panel drop up to the next full repeat increment.',
    ],
    limitations: [
      'Does not automatically account for decorative borders, lead-weight banding, or railroaded wide-width sheers.',
      'Half-drop repeats or fabric defects require extra inspection allowance beyond raw repeat rounding.',
    ],
    sources: [
      { label: 'Drapery Workroom Standard', detail: 'Custom pinch-pleat, rod-pocket, and grommet fullness (1.5×–2.5×) and double-hem allowances.' },
    ],
    faqs: [
      {
        question: 'What fullness factor should I use for curtains?',
        answer: 'Typical fullness is 2.0x the rod width for everyday drapery and grommets. A 1.5x fullness gives a lighter, flatter look, while 2.5x creates deeper folds common in formal pinch-pleat panels.',
      },
      {
        question: 'How much hem allowance do custom curtains need?',
        answer: 'Workrooms commonly use an 8-inch double hem at the bottom (4" folded twice) for weight and hang. Top headings typically use 4" for rod pockets or 6" for buckram pinch pleats, though pleat style varies.',
      },
      {
        question: 'What is curtain puddling and how much fabric does it take?',
        answer: 'A "break" adds 0.5" to 1" so the hem kisses the floor. A slight puddle adds 2"–4", and dramatic pooling adds 6"–8" per cut drop.',
      },
    ],
  },

  quilt_backing: {
    slug: 'quilt-backing-binding-calculator',
    title: 'Quilt Backing & Binding Calculator — Yardage & Seam Layout',
    metaDescription: 'Free quilt backing and binding calculator. Estimate backing yardage for 42", 44", and 108" wide-back fabric, with seam orientation and binding strip counts.',
    keywords: ['quilt backing calculator', 'quilt binding calculator', 'how much quilt backing fabric', 'quilt yardage calculator', 'binding strips calculator'],
    canonicalPath: '/quilt-backing-binding-calculator',
    category: 'fabric',
    h1: 'Quilt Backing & Binding Calculator',
    lead: 'Estimate yardage for quilt backings with longarm overhang, compare horizontal vs. vertical seam layouts, and calculate straight-grain or bias binding strips.',
    formula: {
      title: 'Quilt Backing & Binding Formula',
      expression: 'Backing Yards = [Number of Panels × (Panel Cut Length)] ÷ 36',
      explanation: 'Panel count accounts for overhang on all four sides and 0.5" seam allowance between joined panels. Binding Strips = ceil([(2 × W + 2 × L) + join allowance] ÷ Usable Width). Total Binding Yards = (Strips × Strip Width) ÷ 36.',
    },
    workedExample: {
      title: 'Worked Example: Throw Quilt Top (60" × 80")',
      scenario: 'A 60" × 80" quilt top needing 4" longarm overhang on all sides using 44" cotton (vertical 2-panel layout) and 2.5" straight-grain binding strips.',
      steps: [
        'Total backing size needed: (60 + 8) × (80 + 8) = 68" wide × 88" long.',
        'Vertical 2-panel layout on 44" fabric: 2 panels × 88" = 176" = 4.89 yards (horizontal layout can reduce yardage to ~3.78 yds depending on usable width).',
        'Quilt perimeter: 2 × (60 + 80) = 280" + 12" joining/miter allowance = 292".',
        'Straight-grain binding strips: ceil(292" ÷ 44") = 7 strips × 2.5" = 17.5" ≈ 0.5 yard.',
      ],
      result: 'Estimated Fabric: 4.89 yd vertical backing (or ~3.78 yd horizontal) + 0.5 yd binding.',
    },
    assumptions: [
      'Usable fabric width after removing selvedges typically leaves 40"–42" on nominal 44" quilting cotton.',
      '4" overhang per side (+8" total W and L) matches typical longarm quilting machine clamping requirements.',
      'Binding calculation assumes straight-grain cross-width strips; bias binding requires extra diagonal yardage.',
    ],
    limitations: [
      'Directional backing prints may prevent rotating panels for the shorter horizontal-seam option.',
      'Shrinkage from pre-washing is not automatically included—add 5%–8% if pre-washing cotton backing.',
    ],
    sources: [
      { label: 'Longarm Quilting Standards', detail: 'Typical 4"–5" per side backing/batting overhang and 2.25"–2.5" double-fold binding strips.' },
    ],
    faqs: [
      {
        question: 'Why do quilters add 4 inches of overhang to backing?',
        answer: 'Longarm machine quilters typically require 4 inches (sometimes 5") of extra backing and batting on all four sides so frame clamps can grip without obstructing the quilting foot.',
      },
      {
        question: 'Should quilt backing seams be horizontal or vertical?',
        answer: 'Either orientation works structurally; horizontal seams often use less yardage on rectangular quilts, though directional prints may require vertical seams to keep the motif upright.',
      },
      {
        question: 'How many binding strips do I need for my quilt?',
        answer: 'Add 12"–15" for corners and diagonal join seams to the quilt perimeter (2W + 2L), then divide by the usable strip width (often 40"–42") and round up to a whole strip.',
      },
    ],
  },

  upholstery_cushions: {
    slug: 'upholstery-cushion-calculator',
    title: 'Upholstery Fabric Calculator — Box Cushions & Welting Cord',
    metaDescription: 'Calculate fabric yardage for box cushions, bench seats, and chair pads. Includes foam thickness, boxing strips, plate layouts, and welting/piping cord yards.',
    keywords: ['upholstery fabric calculator', 'cushion yardage calculator', 'box cushion fabric calculator', 'how much fabric for cushions', 'welting cord yardage'],
    canonicalPath: '/upholstery-cushion-calculator',
    category: 'fabric',
    h1: 'Upholstery & Box Cushion Fabric Calculator',
    lead: 'Plan fabric quantities for custom box cushions, sofa seats, and window benches with seam allowances, continuous boxing strips, and welting/piping cord requirements.',
    formula: {
      title: 'Box Cushion Fabric Formula',
      expression: 'Total Yards = [(Plate Rows × Plate Cut Length in) + (Boxing Rows × Boxing Cut Height in) + Bias Piping Strip Length in] ÷ 36 × (1 + Buffer %)',
      explanation: 'All terms inside the brackets MUST be in inches before dividing by 36. Convert linear welting cord length to bias fabric strip rows in inches (typically 1.5"-wide 45° bias strips yielding ~0.75 yd / 27" of fabric per ~21 yd of cord on a 54" bolt). Each cushion needs 2 plates (finished + 2× seam) plus boxing strips spanning the perimeter.',
    },
    workedExample: {
      title: 'Worked Example: 4 Outdoor Dining Cushions (24" × 24" × 4")',
      scenario: 'Making 4 box cushions measuring 24" W × 24" D × 4" H on 54" usable upholstery fabric with 0.5" seams, zipper plaques, and welted piping.',
      steps: [
        'Plate cut size with 0.5" seams: 25" × 25". Two plates fit across 54" usable width (2 × 25" = 50").',
        '8 total plates (4 cushions × 2) = 4 rows × 25" = 100 inches.',
        'Boxing perimeter per cushion: 2 × (24 + 24) = 96" + 4" join/zipper overlap = 100". Total boxing = 400".',
        'Boxing strips across 54" width: ceil(400" ÷ 54") = 8 strips × 5" cut height = 40 inches.',
        'Welting cord: 2 loops/cushion × 4 = 8 × 96" = 768" = 21.3 yd cord (~27 inches of 1.5" bias fabric length, NOT 21.3 in).',
        'Total bolt length: (100" + 40" + 27") = 167" ÷ 36 = 4.64 yd × 1.10 buffer = 5.10 yd.',
      ],
      result: 'Estimated Upholstery Order: 5.25 Yards of 54" usable fabric and ~22 yards of 5/32" piping cord.',
    },
    assumptions: [
      'Cushion plate layout assumes 2 plates per row only when 2 × (Width + 2×Seam) ≤ Usable Bolt Width.',
      'Boxing cut height equals foam thickness + 2× seam allowance; zipper plaques are included in boxing length.',
      'Welting/piping uses 1.5" bias strips (approx. 0.75 yd for ~21 yds of cord).',
    ],
    limitations: [
      'Large pattern repeats, matched stripes, or velvet nap layouts require manual cutting diagrams and extra yardage.',
      'Self-welt cut on the straight grain uses different linear length than true 45° bias welt.',
    ],
    sources: [
      { label: 'Upholstery Workroom Practice', detail: 'Standard 0.5" seam allowance, 5/32" welt cord, and boxing-strip perimeter estimation.' },
    ],
    faqs: [
      {
        question: 'What is the difference between knife-edge and box cushions?',
        answer: 'A knife-edge cushion joins front and back panels directly at the edge. A box cushion separates top and bottom plates with vertical boxing strips to hold thick foam cleanly.',
      },
      {
        question: 'What size piping cord is standard for furniture cushions?',
        answer: 'Standard indoor cushions commonly use 5/32" cord wrapped in 1.5" wide bias strips. Outdoor or marine cushions frequently use 6/32" or 1/4" cord.',
      },
    ],
  },

  mulch_soil: {
    slug: 'mulch-calculator',
    title: 'Mulch Calculator — How Many Bags or Yards of Mulch Do I Need?',
    metaDescription: 'Free mulch calculator. Calculate how many cubic yards or bags of mulch (2 & 3 cu ft) you need for rectangular, circular, or ring beds at 2", 3", or 4" depth.',
    keywords: ['mulch calculator', 'how many bags of mulch do i need', 'how many yards of mulch', 'mulch coverage calculator', 'cubic yards of mulch'],
    canonicalPath: '/mulch-calculator',
    category: 'construction',
    h1: 'Mulch Calculator: Bags, Cubic Yards & Weight Estimator',
    lead: 'Enter your garden bed dimensions and desired depth to instantly calculate required cubic yards, cubic meters, retail bag quantities (1, 1.5, 2, and 3 cu ft), and estimated tonnage.',
    formula: {
      title: 'Mulch Volume Formula',
      expression: 'Ordering yd³ = [Area (sq ft) × (Depth (in) ÷ 12) ÷ 27] × (1 + Settlement/Overage %)',
      explanation: 'One cubic yard equals 27 cubic feet. Per-bag theoretical coverage: 2 cu ft bag = 12 sq ft @ 2", 8 sq ft @ 3", 6 sq ft @ 4"; 3 cu ft bag = 18 sq ft @ 2", 12 sq ft @ 3", 9 sq ft @ 4".',
    },
    workedExample: {
      title: 'Worked Example: 20 ft × 15 ft Flowerbed at 3 Inches Deep',
      scenario: 'Mulching a 300 sq ft rectangular bed with shredded cedar mulch at 3" depth and a 5% settlement/overage allowance.',
      steps: [
        'Calculate bed area: 20 ft × 15 ft = 300 sq ft.',
        'Raw volume: 300 sq ft × (3 ÷ 12) = 75.0 cu ft (2.78 yd³ raw).',
        'Add 5% settlement/overage allowance: 75.0 × 1.05 = 78.75 cu ft.',
        'Convert to cubic yards: 78.75 ÷ 27 = 2.92 yd³ ordering volume (round to 3 yd³ bulk).',
        'Convert to 2 cu ft bags: ceil(78.75 ÷ 2) = 40 bags (or 27 bags of 3 cu ft).',
        'Estimate weight (@ 0.35 US tons/yd³ typical dry cedar): 2.92 × 0.35 = 1.02 US tons.',
      ],
      result: 'Ordering Estimate: 2.92 yd³ (3.0 yd³ bulk) or 40 bags (2 cu ft) · Raw: 2.78 yd³.',
    },
    assumptions: [
      'Settlement/overage allowance (default 5%) accounts for loose mulch settling after watering and uneven soil grades.',
      'Bag counts round up to whole bags based on nominal label volume (1, 1.5, 2, or 3 cu ft).',
      'Typical bulk density varies by species and moisture (~0.30–0.45 US tons/yd³ for dry bark/wood mulch).',
    ],
    limitations: [
      'Wet hardwood mulch delivered after rain can weigh significantly more per cubic yard.',
      'Steep slopes and irregular curved beds often require 10% overage instead of 5%.',
    ],
    sources: [
      { label: 'Mulch & Soil Council (MSC)', detail: 'Standard packaged mulch volume definitions and bulk equivalency ratios (13.5 × 2 cu ft bags/yd³).' },
      { label: 'Cooperative Extension Guidance', detail: 'Typical 2"–3" organic mulch depth guideline kept clear of tree trunks.' },
    ],
    faqs: [
      {
        question: 'How many bags of mulch are in a cubic yard?',
        answer: 'One cubic yard equals 27 cubic feet: 13.5 bags of 2 cu ft, 9 bags of 3 cu ft, 18 bags of 1.5 cu ft, or 27 bags of 1 cu ft.',
      },
      {
        question: 'How deep should mulch be applied?',
        answer: 'A settled depth of 2" to 3" is commonly recommended for landscape beds. Keep mulch pulled back 2"–3" from tree trunks and plant stems to prevent rot.',
      },
      {
        question: 'How much area does one cubic yard of mulch cover?',
        answer: 'Theoretical (0% overage) coverage per cubic yard is 324 sq ft at 1", 162 sq ft at 2", 108 sq ft at 3", and 81 sq ft at 4". With 5% settlement/overage, reduce by ~5% (e.g., ~103 sq ft at 3").',
      },
      {
        question: 'When does bulk mulch delivery make more sense than bagged mulch?',
        answer: 'Compare local delivery fees against per-bag retail pricing; bulk is typically more economical above 2–3 cubic yards (roughly 27–40 bags of 2 cu ft).',
      },
    ],
  },

  gravel_aggregate: {
    slug: 'gravel-calculator',
    title: 'Gravel Calculator — Tons, Cubic Yards & Truck Loads Estimator',
    metaDescription: 'Free gravel and crushed stone calculator. Estimate tons, cubic yards, and dump truck loads for driveways, pathways, pea gravel, and road base sub-layers.',
    keywords: ['gravel calculator', 'crushed stone calculator', 'how many tons of gravel', 'pea gravel calculator', 'gravel driveway calculator'],
    canonicalPath: '/gravel-calculator',
    category: 'construction',
    h1: 'Gravel, Sand & Aggregate Hub Calculator',
    lead: 'General bulk aggregate estimator with selectable stone, sand, and gravel densities, editable allowance %, US short tons, metric tonnes, and estimated dump truckloads.',
    formula: {
      title: 'Aggregate Volume & Tonnage Formula',
      expression: 'US Tons = [Area (sq ft) × (Depth (in) ÷ 12) ÷ 27 × (1 + Allowance %)] × Bulk Density (tons/yd³)',
      explanation: 'Converts raw placed volume to ordering volume, then multiplies by the selected material bulk density (US short tons per loose cubic yard, 1 ton = 2,000 lbs).',
    },
    workedExample: {
      title: 'Worked Example: 30 ft × 10 ft Driveway Extension @ 3" #57 Stone',
      scenario: '300 sq ft area at 3" depth with 12% allowance and #57 crushed limestone (~1.40 US tons/yd³).',
      steps: [
        'Raw volume: 300 sq ft × (3 ÷ 12) = 75.0 cu ft (2.78 yd³ raw).',
        'Add 12% allowance: 75.0 × 1.12 = 84.0 cu ft = 3.11 yd³.',
        'Weight (@ 1.40 tons/yd³): 3.11 × 1.40 = 4.35 US tons (~3.95 metric tonnes).',
        '50-lb bag equivalent: ceil((4.35 × 2,000) ÷ 50) = 174 bags.',
      ],
      result: 'Ordering Estimate: 3.11 yd³ / 4.35 US Tons (raw: 2.78 yd³ / 3.89 US Tons).',
    },
    assumptions: [
      'Weights use US short tons (2,000 lbs); metric tonnes equal short tons × 0.907185.',
      'Default densities represent typical dry-to-lightly-moist loose bulk material—edit density to match local quarry scale tickets.',
      'Truckload counts assume ~10 yd³ nominal tandem dump capacity (check supplier payload weight limits first).',
    ],
    limitations: [
      'Real aggregate tonnage varies with quarry geology (limestone vs. granite vs. basalt), moisture content, and gradation.',
      'For deep sub-bases, confirm final compacted lift requirements with your contractor or local code.',
    ],
    sources: [
      { label: 'ASTM C33 / Aggregate Gradation', detail: 'Standard aggregate size references and typical bulk unit weights from quarry specifications.' },
    ],
    faqs: [
      {
        question: 'How much does a cubic yard of gravel weigh?',
        answer: 'Most clean crushed stone and pea gravel weighs roughly 1.35 to 1.45 US tons (2,700–2,900 lbs) per cubic yard. Dense-graded road base with fines commonly weighs ~1.55–1.65 tons/yd³.',
      },
      {
        question: 'How many tons of gravel fit in a dump truck load?',
        answer: 'Typical capacities are ~5 tons (single axle), 10–14 tons (tandem), and 18–22 tons (tri-axle), subject to regional road-weight laws.',
      },
      {
        question: 'When should I use this hub vs. a dedicated stone calculator?',
        answer: 'Use this hub to compare multiple aggregate types side by side with custom density and truckload estimates. Use dedicated Pea Gravel, #57 Crushed Stone, DG, or River Rock calculators for pre-configured defaults.',
      },
    ],
  },

  concrete_calc: {
    slug: 'concrete-calculator',
    title: 'Concrete Calculator — Slabs, Footings & 40/60/80lb Bags',
    metaDescription: 'Free concrete calculator. Compare raw volume vs ordering volume (+spillage allowance), plus manufacturer-referenced 40/60/80 lb bag counts for slabs, piers, and steps.',
    keywords: ['concrete calculator', 'how many bags of concrete', 'concrete slab calculator', 'cubic yards of concrete', 'concrete footing calculator'],
    canonicalPath: '/concrete-calculator',
    category: 'construction',
    h1: 'Concrete Slab, Footing & Bag Calculator',
    lead: 'Calculate both raw concrete volume and ordering volume (with editable spillage/form allowance) for slabs, Sonotube columns, and stairs, alongside reference pre-mix bag counts and approximate 1:2:4 batch mix estimates.',
    formula: {
      title: 'Concrete Volume Formula (Raw vs. Ordering)',
      expression: 'Raw yd³ = [L × W × (Thickness in ÷ 12)] ÷ 27  |  Ordering yd³ = Raw yd³ × (1 + Allowance %)',
      explanation: 'Always distinguish net geometric volume (raw) from ordering volume (+5%–10% for uneven subgrade, form deflection, and pump/wheelbarrow waste). For cylindrical piers: π × r² × Depth.',
    },
    workedExample: {
      title: 'Worked Example: 20 ft × 20 ft Two-Car Slab (4" Thick)',
      scenario: 'Pouring a 400 sq ft slab at 4 inches thick with a 10% spillage and sub-grade allowance.',
      steps: [
        'Raw volume: 20 ft × 20 ft × (4 ÷ 12) = 133.33 cu ft = 4.94 yd³ raw.',
        'Ordering volume (+10%): 133.33 × 1.10 = 146.67 cu ft = 5.43 yd³ ordering.',
        '80-lb bags (ref. 0.60 cu ft/bag TDS yield): 146.67 ÷ 0.60 = 245 bags (vs. 222 bags raw).',
        '60-lb bags (ref. 0.45 cu ft/bag TDS yield): 146.67 ÷ 0.45 = 326 bags.',
      ],
      result: 'Raw: 4.94 yd³ (133.3 ft³) · Ordering (+10%): 5.43 yd³ (146.7 ft³) / 245× 80-lb bags.',
    },
    assumptions: [
      'Pre-mix bag yield constants (40 lb ≈ 0.30 ft³, 60 lb ≈ 0.45 ft³, 80 lb ≈ 0.60 ft³) reflect typical manufacturer technical data sheets (e.g., Quikrete Concrete Mix) and vary by brand and water addition.',
      'Default 10% allowance covers minor sub-base dips and spillage—use 5% on laser-screeded rigid forms or higher on hand-dug trenches.',
      '1:2:4 volumetric ratio estimates are rough planning proportions only (~5.5 × 94 lb cement bags/yd³).',
    ],
    limitations: [
      'Does not perform structural slab thickness, reinforcement, frost-footing, or PSI mix design; verify with local building codes or a structural engineer.',
      'Ready-mix suppliers often sell in 0.25 or 0.5 yd³ increments with minimum/short-load fees.',
    ],
    sources: [
      { label: 'Quikrete Concrete Mix TDS', detail: 'Published approximate wet yields: 40 lb (0.30 ft³), 60 lb (0.45 ft³), 80 lb (0.60 ft³).' },
      { label: 'ACI 318 / ACI 332', detail: 'Residential concrete slab and structural design reference standards.' },
    ],
    faqs: [
      {
        question: 'How many 80 lb bags of concrete make one cubic yard?',
        answer: 'Using a typical 0.60 cu ft yield per 80-lb bag, 27 ÷ 0.60 = 45 bags per cubic yard. Always verify the exact yield printed on your specific brand bag.',
      },
      {
        question: 'Why does my 20×20×4" slab show both 4.94 yd³ and 5.43 yd³?',
        answer: '4.94 yd³ is the net geometric (raw) volume before waste. 5.43 yd³ adds a 10% allowance for uneven subgrade, form spread, and spillage so you do not run short mid-pour.',
      },
      {
        question: 'How thick should a concrete patio or driveway slab be?',
        answer: 'Light residential patios are commonly 3.5"–4" thick, while passenger-vehicle driveways are typically 4"–5"+ with appropriate base compaction and reinforcement per local code.',
      },
    ],
  },

  paver_masonry: {
    slug: 'paver-calculator',
    title: 'Paver Calculator — Patio Pavers, Base & Bedding Sand',
    metaDescription: 'Free interlocking paver calculator. Estimate patio pavers with editable joint gap and cutting waste, gravel sub-base, bedding sand tons, and polymeric joint sand bags.',
    keywords: ['paver calculator', 'patio paver calculator', 'paver sand calculator', 'interlocking paver estimator', 'holland paver calculator'],
    canonicalPath: '/paver-calculator',
    category: 'construction',
    h1: 'Interlocking Paver Patio & Walkway Calculator',
    lead: 'Estimate interlocking pavers (with editable joint gap and pattern cutting waste), gravel sub-base, bedding sand, and polymeric jointing sand bags.',
    formula: {
      title: 'Interlocking Paver Count Formula',
      expression: 'Total Pavers = Ceil([Patio Area ÷ ((Paver L + Joint) × (Paver W + Joint) ÷ 144)] × (1 + Waste %))',
      explanation: 'Includes nominal joint gap width in effective paver area. Base gravel and bedding sand layers are estimated separately below the pavers.',
    },
    workedExample: {
      title: 'Worked Example: 20 ft × 15 ft Patio with 4" × 8" Pavers',
      scenario: '300 sq ft patio using nominal 4" × 8" pavers, 1/8" joint gap, and 10% cutting waste.',
      steps: [
        'Effective paver footprint: (4.125" × 8.125") ÷ 144 = 0.233 sq ft/paver.',
        'Raw paver count: 300 ÷ 0.233 = 1,289 pavers.',
        'With 10% cutting waste (1/8" joint): ceil(1,289 × 1.10) = 1,418 pavers. (Note: a 0" joint uses 300 × 144 ÷ 32 = 1,350 raw → 1,418 at 5% waste or 1,485 at 10% waste.)',
        '1" Bedding sand: 300 × (1 ÷ 12) ÷ 27 = 0.93 yd³ × 1.30 tons/yd³ = 1.20 US tons.',
        'Polymeric sand (@ ~60 sq ft per 50-lb bag reference): ceil(300 ÷ 60) = 5 bags.',
      ],
      result: 'Estimate: 1,418 Pavers (+10% waste, 1/8" joint), 1.20 Tons Bedding Sand, and ~5 Bags Polymeric Sand.',
    },
    assumptions: [
      'Paver dimensions vary between actual manufactured size and nominal module size—always check the manufacturer pallet coverage table.',
      'Polymeric sand yield (~60 sq ft per 50-lb bag) applies to typical 2-3/8" thick narrow-joint pavers; wide-joint or thicker stones consume significantly more.',
    ],
    limitations: [
      'Sailor/soldier borders, curved cuts, and diagonal/herringbone patterns typically increase cutting waste to 12%–20%.',
      'Always order from the same production dye lot/pallet batch for consistent color blending.',
    ],
    sources: [
      { label: 'CMHA / ICPI Interlocking Concrete Pavement', detail: 'Best-practice bedding sand, base compaction, and pattern waste guidelines.' },
    ],
    faqs: [
      {
        question: 'How much cutting waste should I factor for patio pavers?',
        answer: 'Allow ~8%–10% for simple rectangular running-bond layouts, and 12%–20% for herringbone, curves, diagonals, or contrasting border courses.',
      },
      {
        question: 'How deep should bedding sand be under interlocking pavers?',
        answer: 'Conventional sand-set interlocking paver systems generally specify ~1" (25 mm) uniform bedding sand, though permeable or concrete-overlaid systems use different bedding depths—follow manufacturer instructions.',
      },
    ],
  },

  sod_turf: {
    slug: 'sod-calculator',
    title: 'Sod Calculator — Lawn Square Footage, Rolls & Pallets',
    metaDescription: 'Free sod and turf grass calculator. Estimate lawn square footage, standard 2\'×5\' rolls, and supplier pallets (400–500 sq ft) with edge cutting waste allowances.',
    keywords: ['sod calculator', 'turf calculator', 'how many pallets of sod do i need', 'sod rolls calculator', 'lawn sod coverage'],
    canonicalPath: '/sod-calculator',
    category: 'construction',
    h1: 'Sod & Turf Lawn Quantity Calculator',
    lead: 'Estimate pallets and rolls of sod needed for new lawns and renovations, accounting for curved boundaries, perimeter cutting scrap, and supplier-specific pallet sizes.',
    formula: {
      title: 'Sod Pallet Formula',
      expression: 'Pallets Needed = [Lawn Area (sq ft) × (1 + Cutting Waste %)] ÷ Pallet Coverage (sq ft)',
      explanation: 'Standard rolls are commonly 2 ft × 5 ft (10 sq ft), though some farms cut 16"×24" pieces or big rolls. Pallet counts typically range from 400 to 500 sq ft depending on farm and turf weight.',
    },
    workedExample: {
      title: 'Worked Example: 50 ft × 30 ft Lawn (1,500 sq ft)',
      scenario: 'You are laying fresh sod on a 1,500 sq ft lawn using 450 sq ft pallets with 8% perimeter cutting waste.',
      steps: [
        'Total area with 8% waste: 1,500 sq ft × 1.08 = 1,620 sq ft (raw area: 1,500 sq ft).',
        'Individual 10 sq ft rolls: 1,620 ÷ 10 = 162 rolls.',
        'Pallets required (450 sq ft per pallet): 1,620 ÷ 450 = 3.60 pallets.',
        'Round up to whole pallets: Order 4 pallets (1,800 sq ft total), or verify if partial rolls are sold individually.',
      ],
      result: 'Estimate: 4 Whole Pallets (1,800 sq ft) or 162 individual 2\'×5\' rolls (1,620 sq ft w/ 8% waste).',
    },
    assumptions: [
      'Default roll size is 2 ft × 5 ft (10 sq ft); pallet coverage defaults to 450 sq ft (45 rolls) and is editable.',
      'Cutting waste defaults to 5%–10% depending on curves, walkways, and tree rings.',
    ],
    limitations: [
      'Pallet sizes vary by supplier and turf moisture (commonly 400, 450, or 500 sq ft). Confirm whether your farm sells partial pallets or single rolls.',
      'Measure and subtract driveways, patios, and planting beds before ordering.',
    ],
    sources: [
      { label: 'Turfgrass Producers International (TPI)', detail: 'Regional pallet coverage conventions and perishable installation timelines.' },
    ],
    faqs: [
      {
        question: 'How many square feet are on a pallet of sod?',
        answer: 'Pallet coverage is supplier-specific: 450 sq ft (45 rolls of 10 sq ft) is common in eastern/midwestern US markets, 500 sq ft in many southern/western regions, and 400 sq ft for heavier cool-season turf or saturated soil cuts.',
      },
      {
        question: 'How soon must sod be installed after delivery?',
        answer: 'Install sod promptly—typically within 24 to 48 hours of harvest/delivery. Tightly stacked rolls generate internal heat that can damage roots rapidly in warm weather.',
      },
    ],
  },

  retaining_wall: {
    slug: 'retaining-wall-calculator',
    title: 'Retaining Wall Calculator — Blocks, Capstones, Gravel & Geogrid',
    metaDescription: 'Free retaining wall material estimator for wall blocks, embedded base course, capstones, leveling gravel, drainage stone, and basic geogrid estimates.',
    keywords: ['retaining wall calculator', 'retaining wall block calculator', 'how many retaining wall blocks do i need', 'retaining wall drainage gravel calculator', 'retaining wall capstones'],
    canonicalPath: '/retaining-wall-calculator',
    category: 'construction',
    h1: 'Retaining Wall Material Estimator',
    lead: 'Estimate concrete wall blocks, embedded base courses, capstones, leveling-trench gravel, and drainage stone for preliminary planning of residential landscape walls.',
    formula: {
      title: 'Retaining Wall Block Estimate Formula',
      expression: 'Total Blocks = [Ceil((Wall Length × 12) ÷ Block Width) × (Exposed Courses + Embedded Courses)] × (1 + Waste %)',
      explanation: 'Exposed courses = Ceil((Exposed Height × 12) ÷ Block Height). Embedded course depth is a planning estimate only—verify actual embedment with manufacturer engineering tables and local building codes.',
    },
    workedExample: {
      title: 'Worked Example: 25 ft Long × 3.5 ft Exposed Garden Wall (12"×4"×8" blocks)',
      scenario: 'Preliminary material estimate for a 25 ft long retaining wall with 3.5 ft exposed height, 1 embedded base course, 12" capstones, and 8% cutting waste.',
      steps: [
        'Blocks per course: (25 ft × 12) ÷ 12" = 25 blocks per course.',
        'Exposed courses: ceil((3.5 ft × 12) ÷ 4") = 11 courses.',
        'Embedded base course (planning baseline): 1 course below grade (total = 12 courses).',
        'Raw block count: 25 blocks/course × 12 courses = 300 blocks.',
        'Add 8% waste: 300 × 1.08 = 324 blocks.',
        'Capstones (12" width, +5%): ~27 capstones + exterior masonry adhesive.',
        'Base trench gravel (6" × 20") & 12" #57 drainage chimney: ~1.2 tons base + ~3.5 tons drainage stone.',
      ],
      result: 'Preliminary Estimate: 324 Wall Blocks, 27 Capstones, ~1.2 Tons Base Gravel, ~3.5 Tons Drainage Stone.',
    },
    assumptions: [
      'Uses straight rectangular wall geometry with nominal block face width/height and a 1-course embedded baseline for low walls.',
      'Drainage chimney assumes clean washed stone (12" wide) behind the wall; base trench assumes 6" deep × 20" wide compacted aggregate.',
    ],
    limitations: [
      'This tool is a basic material quantity estimator—NOT structural design or engineering software.',
      'Actual embedment depth, wall setback, geogrid length/layer spacing, drainage pipe sizing, and footing design depend on wall height, soil shear strength, hydrostatic loads, slope/surcharge (driveways/structures), manufacturer specifications, and local permit codes.',
    ],
    sources: [
      { label: 'CMHA (formerly NCMA) Segmental Retaining Walls', detail: 'General residential SRW material layout concepts; structural designs require manufacturer tables or a licensed engineer.' },
    ],
    faqs: [
      {
        question: 'How deep should the buried base course be for a retaining wall?',
        answer: 'Buried embedment depends on wall height, soil bearing capacity, slope toe conditions, and manufacturer specifications. Low garden walls often bury roughly 1 course (or ~10% of wall height, min 6"), while taller or sloped walls require engineered embedment depths.',
      },
      {
        question: 'Why do retaining walls need a drainage aggregate zone?',
        answer: 'Clean, free-draining crushed stone behind the wall combined with a perforated drain pipe helps relieve hydrostatic water pressure—one of the primary causes of wall bulging or failure.',
      },
      {
        question: 'When is geogrid reinforcement or an engineer required?',
        answer: 'Many municipalities require stamped engineering plans and geogrid reinforcement for walls over 3–4 ft tall (measured from bottom of footing) or any wall supporting a driveway, steep slope, or building surcharge. Always verify local building codes.',
      },
    ],
  },

  wallpaper_calc: {
    slug: 'wallpaper-calculator',
    title: 'Wallpaper Calculator — Rolls, Pattern Repeat Drops & Paste',
    metaDescription: 'Free wallpaper calculator for accent walls and full rooms. Accounts for pattern repeat drops (straight & half-drop match), window deductions, and adhesive paste.',
    keywords: ['wallpaper calculator', 'how many rolls of wallpaper do i need', 'wallpaper pattern repeat calculator', 'accent wall wallpaper calculator', 'wallpaper double roll calculator'],
    canonicalPath: '/wallpaper-calculator',
    category: 'fabric',
    h1: 'Wallpaper & Wallcovering Quantity Calculator',
    lead: 'Estimate rolls of wallpaper needed for single accent walls or complete rooms, factoring in roll widths (20.5" or 54"), vertical pattern repeat waste, door/window openings, and adhesive estimates.',
    formula: {
      title: 'Wallpaper Roll Formula',
      expression: 'Rolls Needed = Ceil((Total Strips Needed ÷ Usable Strips Per Roll) × (1 + Safety Margin %))',
      explanation: 'Strips Needed = Ceil((Wall Width × 12) ÷ Roll Width). Strip Cut Drop = Wall Height + 4" trimming allowance rounded up to the nearest pattern repeat (or adjusted for half-drop match). Always order whole rolls.',
    },
    workedExample: {
      title: 'Worked Example: 14 ft Wide × 9 ft High Accent Wall (21" Straight Repeat)',
      scenario: 'Covering a 14 ft × 9 ft wall with wallpaper sold in US Double Rolls (20.5" wide × 33 ft long) with a 21" straight pattern repeat.',
      steps: [
        'Vertical strips needed: ceil((14 ft × 12) ÷ 20.5") = ceil(8.19) = 9 strips across.',
        'Strip cut length: 108" wall height + 4" trim = 112" raw drop.',
        'Round up to 21" repeat: ceil(112" ÷ 21") = 6 repeats × 21" = 126" cut drop per strip.',
        'Double roll length: 33 ft × 12 = 396" per bolt.',
        'Usable strips per double roll: floor(396" ÷ 126") = 3 strips/roll.',
        'Base rolls needed: 9 ÷ 3 = 3 double rolls; add +1 spare roll for dye-lot continuity and cutting errors.',
      ],
      result: 'Estimate: 4 Double Rolls (approx. 225 sq ft nominal), ~1 Gallon Paste & Primer (verify label coverage).',
    },
    assumptions: [
      'Includes a 4-inch total top/bottom trimming allowance per vertical drop.',
      'Straight match uses full repeats; half-drop/offset match adds extra vertical trimming waste.',
    ],
    limitations: [
      'Adhesive and primer coverage varies with wall porosity, backing type (non-woven vs. vinyl vs. grasscloth), and manufacturer label ratings.',
      'Out-of-plumb corners or sloped ceilings require longer drop measurements; always order all rolls from the same dye lot/run number.',
    ],
    sources: [
      { label: 'Wallcoverings Association (WA)', detail: 'Standard US single/double roll dimensions and pattern match estimating practices.' },
    ],
    faqs: [
      {
        question: 'What is the difference between a single roll and a double roll of wallpaper?',
        answer: 'In North America, wallpaper is often priced per single roll (commonly 20.5" × 16.5 ft ≈ 28 sq ft) but packaged as a continuous double-roll bolt (20.5" × 33 ft ≈ 56 sq ft) to reduce seam waste.',
      },
      {
        question: 'How does a half-drop pattern match affect waste?',
        answer: 'Every alternating strip shifts vertically by half a pattern repeat, increasing waste on each cut drop—typically requiring 15%–20% extra yardage over raw wall area.',
      },
      {
        question: 'Why order one extra roll?',
        answer: 'Wallpaper is printed in dye lots. Ordering one spare roll from the same batch covers cutting mistakes and future repairs without visible color or sheen shifts.',
      },
    ],
  },

  topsoil_calc: {
    slug: 'topsoil-calculator',
    title: 'Topsoil Calculator — Cubic Yards, Tons & 40-lb Bags',
    metaDescription: 'Free topsoil calculator. Estimate raw volume, settlement allowance, delivered bulk US short tons, and editable 40-lb bag counts for screened loam topsoil.',
    keywords: ['topsoil calculator', 'how much topsoil do i need', '40 lb bags of topsoil per yard', 'screened loam calculator'],
    canonicalPath: '/topsoil-calculator',
    category: 'construction',
    h1: 'Topsoil Volume, Tonnage & 40-lb Bag Calculator',
    lead: 'Estimate raw volume, loose ordering volume with settlement allowance, bulk delivered tonnage, and 40-lb retail bag counts for screened topsoil grading, lawn patching, and garden beds.',
    formula: {
      title: 'Topsoil Volume & Weight Formula',
      expression: 'Loose yd³ = [Area (sq ft) × (Depth (in) ÷ 12) ÷ 27] × (1 + Settlement %); Weight (tons) = Loose yd³ × Bulk Density',
      explanation: 'Separates raw geometric volume from the ordering volume after settlement/overage allowance. Screened loam defaults to 1.10 US tons (2,200 lbs) per loose cubic yard (~1.05–1.35 tons/yd³ depending on moisture, sand/clay ratio, and compaction). Retail 40-lb bags average ~0.75 cu ft each (editable).',
    },
    workedExample: {
      title: 'Worked Example: 20 ft × 15 ft Lawn Grade @ 4" Topsoil',
      scenario: 'Topdressing and grading a 300 sq ft yard area at 4 inches deep with a 5% settlement/overage allowance.',
      steps: [
        'Area & raw geometric volume: 300 sq ft × (4" ÷ 12) = 100.0 cu ft (3.70 yd³ raw).',
        'Apply 5% settlement allowance: 100.0 × 1.05 = 105.0 cu ft ordering volume.',
        'Convert to cubic yards: 105.0 ÷ 27 = 3.89 yd³ loose ordering volume.',
        'Estimated delivered weight (@ 1.10 tons/yd³): 3.89 yd³ × 1.10 = 4.28 US tons.',
        'Bag-equivalent count (@ editable 0.75 cu ft per 40-lb bag): ceil(105.0 ÷ 0.75) = 140 bags.',
      ],
      result: 'Estimate: 3.70 yd³ raw · 3.89 yd³ w/ +5% allowance (~4.28 US tons) or 140× 40-lb bags (at 0.75 cu ft/bag).',
    },
    assumptions: [
      'Default bulk density for loose, dry screened loam is 1.10 US short tons (2,200 lb) per cubic yard.',
      'Default 40-lb retail bag volume is 0.75 cu ft (36 bags per cubic yard); actual bag volume can be adjusted in the calculator.',
    ],
    limitations: [
      'Actual delivered weight shifts significantly (~1.05–1.35 tons/yd³) with rain moisture, clay vs. sand content, and scoop compaction.',
      'Bagged topsoil volumes vary by brand (0.50 to 0.75 cu ft per 40-lb bag depending on moisture/weight vs. volume packaging).',
    ],
    sources: [
      { label: 'Regional Landscape Supply Benchmarks', detail: 'Bulk density range for loose screened loam and common retail bag net volumes.' },
    ],
    faqs: [
      {
        question: 'How many 40 lb bags of topsoil equal 1 cubic yard?',
        answer: 'Assuming a typical 0.75 cu ft per 40-lb bag, 1 cubic yard (27 cu ft) equals 36 bags. Some heavier, wetter bags sold strictly by weight contain closer to 0.50–0.65 cu ft—verify the printed volume on your bag and adjust the bag-volume setting.',
      },
      {
        question: 'How much does a cubic yard of topsoil weigh?',
        answer: 'Our default is 1.10 US tons (2,200 lbs) per loose cubic yard for dry screened loam. Damp, clay-heavy, or compacted loam commonly weighs 1.20 to 1.35 US tons per cubic yard.',
      },
    ],
  },

  raised_bed_soil: {
    slug: 'raised-bed-soil-calculator',
    title: 'Raised Garden Bed Soil Calculator — 4×4, 4×8 Mix & Yardage',
    metaDescription: 'Estimate soil volume for 4x4 and 4x8 raised garden beds. Outputs raw & settled cubic yards, 2 cu ft bags, and customizable topsoil, compost, and aeration blend ratios.',
    keywords: ['raised bed soil calculator', '4x8 raised bed soil calculator', 'mels mix calculator', 'how much soil for raised garden bed'],
    canonicalPath: '/raised-bed-soil-calculator',
    category: 'construction',
    h1: 'Raised Garden Bed Soil & Mix Ratio Calculator',
    lead: 'Select 4×4 or 4×8 raised planter presets or custom dimensions to estimate cubic yards, bag counts, and a customizable topsoil, compost, and aeration blend.',
    formula: {
      title: 'Raised Bed Blend Formula',
      expression: 'Ordering Soil (cu ft) = Beds × Length (ft) × Width (ft) × (Depth (in) ÷ 12) × (1 + Settling %)',
      explanation: 'Separates raw bed volume from the 5% settling allowance. Default 50% topsoil / 30% compost / 20% aeration is one common starting suggestion—use the Custom mix option to tailor ratios for your crops and climate.',
    },
    workedExample: {
      title: 'Worked Example: Two 4 ft × 8 ft Beds at 12" Deep',
      scenario: 'Filling two 4×8 raised garden beds 12 inches deep with a 5% settling allowance using a suggested 50/30/20 blend.',
      steps: [
        'Raw geometric volume (2 beds): 2 × 4 ft × 8 ft × 1.0 ft = 64.0 cu ft (2.37 yd³ raw).',
        'With 5% settling allowance: 64.0 × 1.05 = 67.2 cu ft (2.49 yd³ ordering volume).',
        'Suggested 50/30/20 breakdown: 33.6 cu ft topsoil + 20.2 cu ft compost + 13.4 cu ft aeration.',
        'Equivalent 2 cu ft retail bags: ceil(67.2 ÷ 2) = 34 bags.',
      ],
      result: 'Estimate: 2.37 yd³ raw · 2.49 yd³ w/ +5% allowance (or 34 bags of 2 cu ft soil).',
    },
    assumptions: [
      'Uses interior bed dimensions (subtract lumber wall thickness if measuring outside-to-outside).',
      '50/30/20 (and 1/3–1/3–1/3) presets are optional starting ratios; custom percentages are supported directly in the calculator.',
    ],
    limitations: [
      'No single soil blend is ideal for every plant, bed depth, drainage rate, or climate (e.g., succulents, blueberries, and heavy clay sub-bases need tailored mixes).',
      'Compost-rich mixes settle noticeably over the first growing season and need periodic top-offs.',
    ],
    sources: [
      { label: 'University Extension Raised Bed Publications', detail: 'General guidance on soil-compost-aeration blending and settling allowances.' },
    ],
    faqs: [
      {
        question: 'How many cubic feet of soil does a 4×8 raised bed need?',
        answer: 'Raw volume for a 4×8 ft bed (interior dimensions) is 21.3 cu ft at 8", 26.7 cu ft at 10", and 32.0 cu ft (1.19 yd³) at 12" deep—add ~5% extra for initial settling.',
      },
      {
        question: 'Is 50/30/20 the best mix for every raised bed?',
        answer: 'It is a widely used general-purpose starting blend for vegetables in moderate climates, not a universal recipe. Hot/dry climates may benefit from higher organic water-retention, while wet climates or shallow beds may need extra coarse aeration.',
      },
    ],
  },

  potting_soil: {
    slug: 'potting-soil-calculator',
    title: 'Potting Mix & Planter Volume Calculator — Dry Quarts & Liquid Gallons',
    metaDescription: 'Estimate US dry quarts, US liquid gallons, liters, and bags of potting mix for tapered flower pots, fabric grow bags, and rectangular window boxes.',
    keywords: ['potting soil calculator', 'planter volume calculator', 'quarts of potting mix for pot', '5 gallon grow bag soil calculator'],
    canonicalPath: '/potting-soil-calculator',
    category: 'construction',
    h1: 'Potting Mix & Planter Volume Calculator',
    lead: 'Estimate potting mix for round tapered pots, cylindrical grow bags, and window boxes—clearly distinguishing US dry quarts (soil bags) from US liquid gallons (nursery containers).',
    formula: {
      title: 'Tapered Planter Frustum Formula',
      expression: 'Volume (cu in) = (π × H ÷ 3) × (r₁² + r₁·r₂ + r₂²) × Fill Factor',
      explanation: '1 US dry quart = 67.2006 cu in (used on retail potting mix bags). 1 US liquid gallon = 231 cu in (≈ 3.44 US dry quarts). Default 92% fill factor leaves watering headroom and is adjustable.',
    },
    workedExample: {
      title: 'Worked Example: Four 14" Tapered Patio Pots',
      scenario: 'Filling 4 pots with 14" top diameter, 10" bottom diameter, and 12" height using a 92% adjustable fill factor.',
      steps: [
        'Frustum volume per pot: (3.14159 × 12 ÷ 3) × (7² + 7×5 + 5²) = 1,369.7 cu in.',
        'Apply 92% fill factor: 1,260.2 cu in/pot × 4 pots = 5,040.6 cu in total.',
        'Convert to US dry quarts (÷ 67.2006): 75.0 US dry quarts.',
        'Convert to US liquid gallons (÷ 231): 21.8 US liquid gallons.',
      ],
      result: 'Estimate: 75.0 US Dry Quarts (21.8 US Liq. Gal / ~82.6 L), or 3 bags of 32-qt potting mix.',
    },
    assumptions: [
      'Retail potting mix bags in the US are labeled in US dry quarts (67.2006 cu in), distinct from US liquid quarts (57.75 cu in).',
      'Fill factor defaults to 92% to leave roughly 1 inch of watering lip below the rim, and can be edited to match container height.',
    ],
    limitations: [
      'Trade nursery pot sizes (e.g., "#1", "#5", "5-gallon") do not always equal their nominal US liquid gallon volume—measure actual interior dimensions for best accuracy.',
      'Compressed peat/coir mixes fluff up when hydrated and settle down over time.',
    ],
    sources: [
      { label: 'NIST Handbook 44 / Weights & Measures', detail: 'Standard definitions: US dry quart (67.2006 cu in) vs. US liquid gallon (231 cu in).' },
    ],
    faqs: [
      {
        question: 'What is the difference between US dry quarts and US liquid gallons for soil?',
        answer: 'One US dry quart equals 67.2006 cu in (larger than a 57.75 cu in liquid quart). One US liquid gallon (231 cu in) equals about 3.44 US dry quarts—never divide liquid gallons by 4 to estimate dry potting mix bags.',
      },
      {
        question: 'How much potting mix fits in a 5-gallon container?',
        answer: 'A true 5-US-liquid-gallon volume (1,155 cu in) equals about 17.2 US dry quarts (approx. 0.67 cu ft), though trade #5 nursery pots often hold closer to 3.5–4.5 actual gallons.',
      },
    ],
  },

  compost_calc: {
    slug: 'compost-calculator',
    title: 'Compost Calculator — Lawn Topdressing & Soil Amendment Yards',
    metaDescription: 'Free compost calculator for lawn topdressing and garden soil amendment. Shows both theoretical and ordering coverage, cubic yards, adjustable tonnage, and 2 cu ft bags.',
    keywords: ['compost calculator', 'how much compost for lawn topdressing', 'cubic yards of compost', 'organic compost calculator'],
    canonicalPath: '/compost-calculator',
    category: 'construction',
    h1: 'Compost Topdressing & Amendment Calculator',
    lead: 'Estimate raw and ordering cubic yards, adjustable bulk tonnage, and retail bags of screened organic compost for garden bed amendments and lawn topdressing.',
    formula: {
      title: 'Compost Volume & Coverage Formula',
      expression: 'Ordering yd³ = [Area (sq ft) × (Depth (in) ÷ 12) ÷ 27] × (1 + Allowance %)',
      explanation: 'At 0.5" depth, 1 cu yd covers 648 sq ft theoretically (raw volume) or ~617 sq ft after a 5% ordering allowance. Default density is 0.55 US tons (1,100 lbs) per cubic yard and is editable for moist/heavy blends.',
    },
    workedExample: {
      title: 'Worked Example: 20 ft × 15 ft Bed @ 2" Organic Compost',
      scenario: 'Topdressing a 300 sq ft perennial garden bed with 2 inches of aged compost (+5% allowance).',
      steps: [
        'Raw geometric volume: 300 sq ft × (2" ÷ 12) = 50.0 cu ft (1.85 yd³ raw).',
        'With 5% ordering allowance: 50.0 × 1.05 = 52.5 cu ft (1.94 yd³ ordering volume).',
        'Estimated weight (@ editable 0.55 tons/yd³): 1.94 × 0.55 = 1.07 US tons.',
        'Retail 2 cu ft bags: ceil(52.5 ÷ 2) = 27 bags.',
      ],
      result: 'Estimate: 1.85 yd³ raw · 1.94 yd³ w/ +5% (~1.07 US tons) or 27 bags (2 cu ft).',
    },
    assumptions: [
      'Separates theoretical coverage (648 sq ft/yd³ @ 0.5") from ordering coverage (~617 sq ft/yd³ w/ +5% allowance).',
      'Default density of 0.55 US tons/yd³ represents moderately dry screened yard-waste compost.',
    ],
    limitations: [
      'Bulk compost density ranges widely (0.45–0.85 US tons/yd³) depending on moisture, manure/biosolids content, and screening fineness.',
      'Heavy clay or wet manure compost weighs considerably more per yard when hauling by pickup/trailer.',
    ],
    sources: [
      { label: 'US Composting Council (USCC)', detail: 'General bulk density variability and topsoil/topdressing application guidelines.' },
    ],
    faqs: [
      {
        question: 'How many square feet does 1 cubic yard of compost cover at 1/2 inch?',
        answer: 'Theoretically, 1 cubic yard (27 cu ft) covers 648 sq ft at 0.5" depth. With a 5% ordering allowance for uneven turf and spreading loss, plan on ~617 sq ft per cubic yard.',
      },
      {
        question: 'How deep should I apply compost for lawn topdressing?',
        answer: 'After core aeration, apply roughly 0.25 to 0.5 inches of finely screened compost so grass blades stay exposed to sunlight.',
      },
    ],
  },

  fill_dirt: {
    slug: 'fill-dirt-calculator',
    title: 'Fill Dirt Calculator — Loose vs. Compacted Yards & Tons',
    metaDescription: 'Calculate delivered loose fill dirt cubic yards and tonnage using the shrinkage formula 1 / (1 - s) so finished compacted depth matches your target grade.',
    keywords: ['fill dirt calculator', 'how many yards of fill dirt', 'clean fill dirt tonnage', 'yard grading dirt calculator'],
    canonicalPath: '/fill-dirt-calculator',
    category: 'construction',
    h1: 'Clean Fill Dirt & Compaction Shrinkage Calculator',
    lead: 'Estimate delivered loose cubic yards and tonnage required to achieve a target finished compacted depth using the earthwork shrinkage conversion 1 ÷ (1 − s).',
    formula: {
      title: 'Fill Dirt Shrinkage & Loose Tonnage Formula',
      expression: 'Loose yd³ = Compacted Target yd³ ÷ (1 − s);  Tons = Loose yd³ × Loose Bulk Density (tons/yd³)',
      explanation: 'If loose fill shrinks by s = 15% when compacted, achieving 1.00 yd³ of compacted fill requires 1 ÷ (1 − 0.15) = 1.176 yd³ of loose delivered material (NOT 1.15 yd³). Tonnage multiplies delivered loose yd³ by loose bulk density—do NOT apply the compaction percentage independently to tonnage.',
    },
    workedExample: {
      title: 'Worked Example: 20 ft × 15 ft Depression @ 6" Finished Compacted Depth',
      scenario: 'Achieving 6" finished compacted depth over 300 sq ft assuming s = 15% earthwork shrinkage and 1.22 tons/yd³ loose bulk density.',
      steps: [
        'Finished compacted volume: 300 sq ft × (6" ÷ 12) = 150.0 cu ft (5.56 yd³ compacted).',
        'Convert to delivered loose volume (s = 0.15): 150.0 ÷ (1 − 0.15) = 176.47 cu ft.',
        'Delivered loose cubic yards: 176.47 ÷ 27 = 6.54 yd³ loose.',
        'Delivered weight (loose volume × loose density): 6.54 yd³ × 1.22 tons/yd³ = 7.97 US tons.',
      ],
      result: 'Estimate: 5.56 yd³ compacted target → Order 6.54 yd³ Loose (~7.97 US tons at 1.22 loose tons/yd³).',
    },
    assumptions: [
      'Input depth represents desired finished compacted thickness; shrinkage factor s (default 15%) converts finished volume to loose delivered volume via 1 / (1 − s).',
      'Default density (1.22 US tons/yd³) is a loose bulk density basis matching typical damp clay-loam subsoil.',
    ],
    limitations: [
      'Actual earthwork shrinkage depends heavily on soil classification (sand vs. clay vs. organic silt), optimum moisture, and compaction effort (commonly 10%–25%).',
      'Structural fills beneath buildings, slabs, or retaining walls require geotechnical soil testing and lift-by-lift compaction verification.',
    ],
    sources: [
      { label: 'FHWA / Caterpillar Performance Handbook', detail: 'Standard loose-to-compacted earthwork shrinkage relationship V_loose = V_compacted / (1 - s).' },
    ],
    faqs: [
      {
        question: 'Why divide by (1 − s) instead of multiplying by (1 + s)?',
        answer: 'Because compaction shrinkage reduces the delivered loose volume. If 1.15 yd³ of loose dirt shrinks by 15%, only 1.15 × 0.85 = 0.9775 yd³ remains—short of 1.00 yd³. Dividing by (1 − 0.15) = 0.85 gives 1.1765 yd³ loose, which compacts to 1.00 yd³.',
      },
      {
        question: 'Should compaction percentage be applied separately to tonnage?',
        answer: 'No. Mass is conserved during compaction. Multiply your delivered loose cubic yards by the supplier\'s loose bulk density (tons/yd³) once—or compacted volume by compacted in-place density.',
      },
    ],
  },

  lawn_leveling_sand: {
    slug: 'lawn-leveling-sand-calculator',
    title: 'Lawn Leveling Sand & Topdressing Calculator — Yards & Tons',
    metaDescription: 'Estimate washed masonry/concrete sand or topdressing blend at 0.25", 0.5", or 1" depth with editable density, ordering allowance, and bag weight.',
    keywords: ['lawn leveling sand calculator', 'sand topdressing calculator', 'how much sand to level lawn', 'masonry sand calculator'],
    canonicalPath: '/lawn-leveling-sand-calculator',
    category: 'construction',
    h1: 'Lawn Leveling Sand & Topdressing Calculator',
    lead: 'Estimate raw and ordering cubic yards, editable bulk tonnage, and bagged sand equivalents for smoothing bumpy lawns and turf low spots.',
    formula: {
      title: 'Lawn Topdressing Sand Formula',
      expression: 'Ordering yd³ = [Lawn Sq Ft × (Topdress Depth (in) ÷ 12) ÷ 27] × (1 + Allowance %)',
      explanation: 'Masonry/concrete sand defaults to 1.30 US tons/yd³ (loose, damp). The 5% default is an ordering/spreading allowance. At 0.5" depth, theoretical coverage is 648 sq ft/yd³ (~617 sq ft/yd³ w/ 5% allowance).',
    },
    workedExample: {
      title: 'Worked Example: 1,000 Sq Ft Lawn Topdressed @ 0.5" Sand',
      scenario: 'Leveling a 1,000 sq ft lawn with 0.5" washed coarse masonry/concrete sand and 5% ordering allowance.',
      steps: [
        'Raw geometric volume: 1,000 sq ft × (0.5 ÷ 12) = 41.67 cu ft (1.54 yd³ raw).',
        'Apply 5% ordering allowance: 41.67 × 1.05 = 43.75 cu ft (1.62 yd³ ordering).',
        'Estimated bulk weight (@ 1.30 tons/yd³): 1.62 × 1.30 = 2.11 US tons (~85 × 50-lb bags).',
      ],
      result: 'Estimate: 1.54 yd³ raw · 1.62 yd³ w/ +5% (~2.11 US tons washed sand).',
    },
    assumptions: [
      'Uses washed coarse concrete/masonry sand (1.30 US tons/yd³ default loose bulk density).',
      'Bag equivalents convert total weight into 50-lb bags; retail bags may be 40 lb, 50 lb, or 60 lb.',
    ],
    limitations: [
      'Avoid fine play sand on lawns—its uniform fine particles can bridge and slow drainage compared with washed concrete sand, masonry sand, or USGA-spec topdressing sand.',
      'Adding heavy sand over clay without blending or core aeration can create drainage layering.',
    ],
    sources: [
      { label: 'USGA Green Section & Extension Turf Guides', detail: 'Distinction between coarse washed concrete/topdressing sand, masonry sand, and play sand.' },
    ],
    faqs: [
      {
        question: 'What is the difference between concrete sand, masonry sand, and play sand?',
        answer: 'Concrete sand is coarser and angular with good drainage; masonry sand is slightly finer and smoother for brushing into turf; play sand is very finely graded and rounded, making it poorly suited for lawn leveling.',
      },
      {
        question: 'How deep can I topdress grass with sand at one time?',
        answer: 'Generally limit single passes to 0.25–0.5" so turf blades remain exposed to sunlight; fill deeper ruts gradually in stages.',
      },
    ],
  },

  pea_gravel: {
    slug: 'pea-gravel-calculator',
    title: 'Pea Gravel Calculator — Cubic Yards, Tons & 50-lb Bags',
    metaDescription: 'Free pea gravel calculator for garden pathways, dog runs, patios, and play areas. Estimate raw/ordered cubic yards, editable bulk density US tons, and 50-lb bags.',
    keywords: ['pea gravel calculator', 'how much pea gravel do i need', 'pea gravel weight per yard', 'pea gravel path calculator'],
    canonicalPath: '/pea-gravel-calculator',
    category: 'construction',
    h1: 'Pea Gravel Volume, Tonnage & Bag Calculator',
    lead: 'Estimate rounded 3/8" pea gravel volume, adjustable loose tonnage (default 1.35 tons/yd³), and 50-lb retail bags for walkways, dog runs, fire pits, and patios.',
    formula: {
      title: 'Pea Gravel Tonnage Formula',
      expression: 'Ordering yd³ = [Area × (Depth ÷ 12) ÷ 27] × (1 + Allowance %);  Tons = Ordering yd³ × Bulk Density',
      explanation: 'Rounded 3/8" washed pea gravel defaults to ~1.35 US tons (2,700 lbs) per loose cubic yard. Actual density shifts with stone grading, mineralogy, and wash moisture.',
    },
    workedExample: {
      title: 'Worked Example: 30 ft × 10 ft Pea Gravel Path @ 2.5" Depth',
      scenario: 'Installing a 300 sq ft walkway of 3/8" pea gravel at 2.5" depth with a 10% settlement/edge allowance.',
      steps: [
        'Raw geometric volume: 300 sq ft × (2.5 ÷ 12) = 62.5 cu ft (2.31 yd³ raw).',
        'Apply 10% allowance: 62.5 × 1.10 = 68.75 cu ft = 2.55 yd³ ordering.',
        'Weight (@ 1.35 tons/yd³): 2.55 × 1.35 = 3.44 US tons (~138 × 50-lb bags).',
      ],
      result: 'Estimate: 2.31 yd³ raw · 2.55 yd³ w/ +10% (~3.44 US tons) or 138 bags (50-lb).',
    },
    assumptions: [
      'Assumes washed 3/8" rounded pea gravel at 1.35 US tons/yd³ loose dry-to-damp bulk density.',
      'Editable density input allows matching local quarry granite, quartz, or river-run specs.',
    ],
    limitations: [
      'Rounded pebbles shift under foot and tire loads—edging restraint is typically needed, and depths above ~3" feel soft underfoot.',
      'Quarry tonnage tickets are weighed on certified scales; wet stockpiles add moisture weight.',
    ],
    sources: [
      { label: 'ASTM C33 / Regional Quarry Weight Sheets', detail: 'Typical loose bulk density ranges (1.25–1.45 tons/yd³) for 3/8" washed rounded aggregate.' },
    ],
    faqs: [
      {
        question: 'How deep should pea gravel be for a walkway or dog run?',
        answer: 'A typical pedestrian guideline is 2 to 3 inches over geotextile fabric with rigid edging; deeper layers tend to rut and feel unstable underfoot.',
      },
      {
        question: 'How much does 1 cubic yard of pea gravel weigh?',
        answer: 'Dry-to-damp washed 3/8" pea gravel averages ~1.35 US tons (2,700 lbs) per loose cubic yard, though local quarries vary from ~1.25 to 1.45 tons/yd³.',
      },
    ],
  },

  crushed_stone: {
    slug: 'crushed-stone-calculator',
    title: 'Crushed Stone & #57 Gravel Calculator — Driveway & French Drain Tons',
    metaDescription: 'Estimate clean #57 crushed stone and crusher-run road base tonnage with clear density and compaction distinctions for driveways, French drains, and shed pads.',
    keywords: ['crushed stone calculator', '57 stone calculator', 'crushed limestone calculator', 'french drain gravel calculator'],
    canonicalPath: '/crushed-stone-calculator',
    category: 'construction',
    h1: 'Crushed Stone & #57 Gravel Tonnage Calculator',
    lead: 'Estimate cubic yards, editable bulk tonnage, and truckloads while distinguishing clean #57 drainage stone (~1.40 tons/yd³) from crusher-run road base (~1.60 tons/yd³).',
    formula: {
      title: 'Crushed Stone Tonnage Formula',
      expression: 'Ordering yd³ = [Area × (Depth ÷ 12) ÷ 27] × (1 + Allowance %);  Tons = Ordering yd³ × Bulk Density',
      explanation: 'Clean #57 crushed stone (~3/4" angular, minimal fines) compacts very little once placed (~1.40 tons/yd³ loose). Crusher-run / #21A road base contains fine dust and compacts significantly more (~1.60 tons/yd³). Clarify whether your depth is finished compacted or loose placed.',
    },
    workedExample: {
      title: 'Worked Example: 30 ft × 10 ft Shed Pad @ 4" #57 Stone',
      scenario: 'Placing a 4-inch clean #57 crushed stone pad with a 12% leveling/overage allowance.',
      steps: [
        'Raw geometric volume: 30 × 10 = 300 sq ft × (4 ÷ 12) = 100.0 cu ft (3.70 yd³ raw).',
        'Apply 12% allowance: 100.0 × 1.12 = 112.0 cu ft = 4.15 yd³ ordering.',
        'Estimated weight (#57 @ 1.40 tons/yd³): 4.15 × 1.40 = 5.81 US tons.',
      ],
      result: 'Estimate: 3.70 yd³ raw · 4.15 yd³ w/ +12% (~5.81 US tons of #57 stone).',
    },
    assumptions: [
      'Clean #57 stone defaults to 1.40 US tons/yd³ loose; crusher-run road base with fines defaults to 1.60 US tons/yd³.',
      'Density can be edited directly to match granite, limestone, trap rock, or recycled concrete weights.',
    ],
    limitations: [
      'Clean #57 stone is open-graded for drainage and locks less tightly under heavy turning tires than dense-graded crusher-run base.',
      'Poor subgrade soils (soft clay/peat) may require geotextile stabilization fabric and deeper base lifts.',
    ],
    sources: [
      { label: 'ASTM C33 / AASHTO M 43 Size #57', detail: 'Gradation distinction between clean open-graded #57 stone and dense-graded aggregate base.' },
    ],
    faqs: [
      {
        question: 'What is the difference between #57 stone and crusher-run road base?',
        answer: 'Clean #57 stone is washed ~3/4" angular rock with virtually no fines—great for French drains and open-graded bases. Crusher run mixes angular stone with rock dust so it locks into a dense compacted structural base.',
      },
      {
        question: 'Does depth mean loose placed depth or finished compacted depth?',
        answer: 'For finished compacted depth, include an extra compaction allowance (typically 10%–18% for dense-graded crusher run, smaller for clean #57 stone) or verify with your aggregate supplier.',
      },
    ],
  },

  decomposed_granite: {
    slug: 'decomposed-granite-calculator',
    title: 'Decomposed Granite (DG) Calculator — Patio & Pathway Tonnage',
    metaDescription: 'Free decomposed granite (DG) calculator with editable compaction allowance and loose bulk density basis for patios, pathways, and bocce courts.',
    keywords: ['decomposed granite calculator', 'dg gravel calculator', 'decomposed granite compaction calculator', 'dg patio tons'],
    canonicalPath: '/decomposed-granite-calculator',
    category: 'construction',
    h1: 'Decomposed Granite (DG) Compaction & Tonnage Calculator',
    lead: 'Estimate bulk cubic yards and US short tons of natural or stabilized decomposed granite using an editable compaction allowance and clearly stated loose bulk density.',
    formula: {
      title: 'Compacted DG Estimate Formula',
      expression: 'Loose yd³ = [Area × (Finished Depth ÷ 12) ÷ 27] × (1 + Allowance %);  Tons = Loose yd³ × Loose Density',
      explanation: 'Default 18% allowance and 1.50 US tons/yd³ loose bulk density are editable starting estimates. Actual compaction varies significantly with moisture conditioning, fines grading, lift thickness, and compactor weight.',
    },
    workedExample: {
      title: 'Worked Example: 30 ft × 10 ft DG Garden Path @ 3" Target Depth',
      scenario: 'Installing a 300 sq ft compacted decomposed granite walkway at 3" finished thickness with an editable 18% allowance.',
      steps: [
        'Finished target volume: 300 sq ft × (3" ÷ 12) = 75.0 cu ft (2.78 yd³ target).',
        'Apply 18% pre-tamp loose allowance: 75.0 × 1.18 = 88.5 cu ft = 3.28 yd³ loose.',
        'Estimated weight (@ 1.50 loose tons/yd³): 3.28 × 1.50 = 4.92 US tons.',
      ],
      result: 'Estimate: 2.78 yd³ target · 3.28 yd³ loose w/ +18% (~4.92 US tons).',
    },
    assumptions: [
      '1.50 US tons/yd³ represents typical loose quarry bulk density prior to plate compaction.',
      'The 18% default allowance is editable—adjust between ~12% and 25% based on local supplier gradation.',
    ],
    limitations: [
      'Dry uncompacted DG versus moist stabilized DG can differ significantly in delivered weight and compaction ratio.',
      'Sloped walkways (>5% grade) and heavy rain zones often erode unstabilized DG unless edging, drainage, or a stabilizer binder is added.',
    ],
    sources: [
      { label: 'Regional Quarry & Stabilized DG Specifications', detail: 'Typical loose bulk densities (1.35–1.60 tons/yd³) and compaction guidance for 3/8"-minus granite fines.' },
    ],
    faqs: [
      {
        question: 'How much extra decomposed granite should I allow for compaction?',
        answer: 'Many contractors start around 15%–20% extra loose volume for finished compacted thickness, though exact compaction depends on particle grading, water content, and compaction equipment.',
      },
      {
        question: 'Should I use stabilized or unstabilized DG?',
        answer: 'Stabilized DG (with organic or polymer binder) resists rain washout and tracking on patios and slopes better than raw unstabilized fines.',
      },
    ],
  },

  river_rock: {
    slug: 'river-rock-calculator',
    title: 'River Rock & Landscaping Stone Calculator — Dry Creek Bed Tons',
    metaDescription: 'Estimate tons and cubic yards of 1"-3" decorative river rock and landscaping cobbles for dry creek beds, garden borders, and drainage swales.',
    keywords: ['river rock calculator', 'landscaping rock calculator', 'dry creek bed rock calculator', 'tons of river rock'],
    canonicalPath: '/river-rock-calculator',
    category: 'construction',
    h1: 'River Rock & Decorative Landscaping Stone Calculator',
    lead: 'Estimate bulk cubic yards and adjustable US tons (default 1.45 tons/yd³) of 1"–3" rounded river rock for dry creek beds, foundation borders, and erosion swales.',
    formula: {
      title: 'River Rock Tonnage Formula',
      expression: 'Ordering yd³ = [Area × (Depth ÷ 12) ÷ 27] × (1 + Allowance %);  Tons = Ordering yd³ × Bulk Density',
      explanation: 'Decorative 1"–3" rounded river cobble averages ~1.45 US tons/yd³ (typical range ~1.35–1.55 tons/yd³ depending on stone size and geology). A depth of ~1.5× stone size is a common landscaping guideline, not a universal requirement.',
    },
    workedExample: {
      title: 'Worked Example: 30 ft × 10 ft Dry Creek Border @ 3" River Rock',
      scenario: 'Covering a 300 sq ft border with 1"–3" river rock at 3" guideline depth and 8% allowance.',
      steps: [
        'Raw volume: 300 × (3 ÷ 12) = 75.0 cu ft (2.78 yd³ raw).',
        'Apply 8% allowance: 75.0 × 1.08 = 81.0 cu ft = 3.00 yd³ ordering.',
        'Estimated weight (@ 1.45 tons/yd³): 3.00 × 1.45 = 4.35 US tons.',
      ],
      result: 'Estimate: 2.78 yd³ raw · 3.00 yd³ w/ +8% (~4.35 US tons of 1"–3" river rock).',
    },
    assumptions: [
      'Default density (1.45 US tons/yd³) represents dry-to-damp 1"–3" rounded quartz/granite river rock.',
      'Editable density lets you adjust for porous volcanic rock (lighter) or dense basalt cobbles (heavier).',
    ],
    limitations: [
      'Larger cobbles leave larger void spaces and cover less area neatly unless placed at greater depths.',
      'Dry creek beds carrying concentrated roof or hill runoff may need engineered riprap sizing and underlayment fabric.',
    ],
    sources: [
      { label: 'Regional Aggregate Supplier Density Charts', detail: 'Typical bulk density ranges for 1"–3" washed river cobbles (~2,700–3,100 lb/yd³).' },
    ],
    faqs: [
      {
        question: 'How deep should river rock be installed?',
        answer: 'A common landscaping guideline is at least 1.5× the largest stone diameter (e.g., ~3" for 1"–2" pebbles) over geotextile fabric to conceal underlayment, though decorative or high-flow channels may vary.',
      },
      {
        question: 'How much area does 1 ton of river rock cover?',
        answer: 'At 1.45 tons/yd³ (≈0.69 yd³ per ton), 1 ton covers roughly 112 sq ft raw at 2" or ~75 sq ft raw at 3" deep (slightly less after ordering allowance).',
      },
    ],
  },

  paver_base: {
    slug: 'paver-base-calculator',
    title: 'Paver Base & Bedding Sand Calculator — Gravel Sub-Base & Sand',
    metaDescription: 'Estimate compacted gravel sub-base (4"-6" crusher run) and bedding sand tonnage plus polymeric joint sand bags for interlocking paver patios.',
    keywords: ['paver base calculator', 'paver sand calculator', 'gravel base under pavers', 'patio sub base calculator'],
    canonicalPath: '/paver-base-calculator',
    category: 'construction',
    h1: 'Paver Base Gravel & Bedding Sand Calculator',
    lead: 'Estimate both compacted crushed-stone sub-base (default 15% allowance, 1.60 tons/yd³) and screeded bedding sand alongside interlocking paver and joint sand estimates.',
    formula: {
      title: 'Dual-Layer Paver Base & Sand Formula',
      expression: 'Base Tons = [Area × (Base Depth ÷ 12) ÷ 27 × (1 + Base %)] × Base Density;  Sand Tons = [Area × (Sand Depth ÷ 12) ÷ 27] × Sand Density',
      explanation: 'Conventional sand-set interlocking paver systems commonly use 4"–6" compacted crusher-run base (#21A, ~1.60 tons/yd³) and ~1" screeded coarse bedding sand (~1.30 tons/yd³). Permeable, mortar-set, or concrete-slab overlays require different bedding layers.',
    },
    workedExample: {
      title: 'Worked Example: 20 ft × 15 ft Paver Patio Base',
      scenario: 'Installing a 300 sq ft conventional sand-set patio over a 6" compacted crusher-run base (+15%) and 1" bedding sand.',
      steps: [
        '6" Base raw: 300 × 0.5 ÷ 27 = 5.56 yd³; w/ +15% = 6.39 yd³ × 1.60 = 10.22 US tons crusher run.',
        '1" Bedding sand raw: 300 × (1/12) ÷ 27 = 0.93 yd³ × 1.30 = 1.20 US tons coarse sand.',
        'Polymeric joint sand (@ ~60 sq ft per 50-lb bag for narrow joints): ~5 bags (50-lb).',
      ],
      result: 'Estimate: 10.22 Tons Gravel Base, 1.20 Tons Bedding Sand, ~5 Bags Polymeric Sand.',
    },
    assumptions: [
      'Default 15% base allowance and 1.60 tons/yd³ reflect typical dense-graded crushed limestone road base.',
      'Default 1" bedding sand applies to conventional sand-set interlocking concrete pavers (ASTM C936/CMHA style).',
    ],
    limitations: [
      'A 1" bedding sand layer is NOT universally correct for all systems: permeable pavers use open-graded #8/#9 chip stone bedding, and synthetic base panels require vendor-specific instructions.',
      'Clay subgrades, freeze-thaw climates, and vehicular driveways may require 8"–12"+ engineered base thickness.',
    ],
    sources: [
      { label: 'CMHA / ICPI Technical Specs (Tech Spec 2)', detail: 'Conventional sand-set base thickness, 1-inch bedding sand tolerance, and jointing sand guidelines.' },
    ],
    faqs: [
      {
        question: 'Is a 1-inch bedding sand layer required for every paver installation?',
        answer: 'No. Conventional sand-set interlocking concrete pavers commonly use a uniform ~1" screeded bedding layer, whereas permeable interlocking pavers use open-graded #8 stone chip bedding, and mortar-set stone over concrete uses a wet mortar bed.',
      },
      {
        question: 'How deep should the compacted gravel base be?',
        answer: 'Common starting depths are 4"–6" compacted for pedestrian patios and 6"–12" for driveways depending on subgrade soil strength and frost conditions.',
      },
    ],
  },

  playground_mulch: {
    slug: 'playground-mulch-calculator',
    title: 'Playground Mulch & Rubber Chips Calculator — Loose-Fill Volume',
    metaDescription: 'Estimate cubic yards and bags of engineered wood fiber (EWF) or rubber mulch. Verify critical fall-height depths against manufacturer test data and CPSC guidance.',
    keywords: ['playground mulch calculator', 'rubber mulch calculator', 'wood chips fall height depth', 'cpsc playground surfacing'],
    canonicalPath: '/playground-mulch-calculator',
    category: 'construction',
    h1: 'Playground Engineered Wood Fiber & Rubber Mulch Calculator',
    lead: 'Estimate loose-fill cubic yards and bags of Engineered Wood Fiber (EWF) or recycled rubber mulch. Example depths are for volume planning only—select and maintain installed depth to match tested critical fall-height ratings.',
    formula: {
      title: 'Playground Surfacing Volume Formula',
      expression: 'Ordering yd³ = [Play Zone Area (sq ft) × (Selected Depth (in) ÷ 12) ÷ 27] × (1 + Allowance %)',
      explanation: 'Example depths (6", 9", 12") help estimate material volume. ASTM F1292 is an impact attenuation test method—NOT a universal depth chart. Installed surfacing must meet the tested critical fall-height performance for your equipment height and be maintained against displacement.',
    },
    workedExample: {
      title: 'Worked Example: 20 ft × 15 ft Play Zone @ 9" Example Depth',
      scenario: 'Estimating material volume for a 300 sq ft play zone using a 9-inch example loose-fill depth (+5% settlement allowance). Verify your selected material\'s certified fall-height rating before installation.',
      steps: [
        'Area: 20 ft × 15 ft = 300 sq ft.',
        'Raw geometric volume: 300 × (9" ÷ 12) = 225.0 cu ft (8.33 yd³ raw).',
        'Apply 5% allowance: 225.0 × 1.05 = 236.25 cu ft = 8.75 yd³ ordering.',
      ],
      result: 'Volume Estimate: 8.33 yd³ raw · 8.75 yd³ w/ +5% (~3.9 tons EWF at typical dry density).',
    },
    assumptions: [
      'Depth presets (6", 9", 12") are volume-planning examples only and do NOT certify safety compliance.',
      'Actual required depth depends on equipment fall height, surfacing product type, drainage, and ongoing compaction/raking.',
    ],
    limitations: [
      'Generic depth values are NOT a universal safety guarantee. Loose-fill wood chips and rubber mulch compress, scatter, and settle—especially under swings and slide exits—and require periodic replenishment and inspection.',
      'Always verify third-party ASTM F1292 impact test documentation from the surfacing manufacturer and consult the CPSC Public Playground Safety Handbook for current fall-zone guidelines.',
    ],
    sources: [
      { label: 'CPSC Public Playground Safety Handbook', detail: 'Federal guidance on loose-fill surfacing, use zones, drainage, and ongoing depth maintenance.' },
      { label: 'ASTM F1292 (Impact Attenuation Test Method)', detail: 'Standard test method for measuring critical fall-height impact attenuation of playground surfacing systems.' },
    ],
    faqs: [
      {
        question: 'Does ASTM F1292 guarantee a fixed mulch depth is safe?',
        answer: 'No. ASTM F1292 is a laboratory/field impact attenuation test method that measures a specific surfacing material\'s critical fall-height rating. Always rely on the supplier\'s tested certification for your equipment height and maintain the installed depth per the CPSC Handbook.',
      },
      {
        question: 'Can I use regular landscape bark mulch on a playground?',
        answer: 'No. Standard decorative bark mulch is not impact-tested for critical fall height and can decompose quickly or contain splinters. Use certified Engineered Wood Fiber (EWF) or impact-rated rubber surfacing with proper drainage.',
      },
    ],
  },

  pine_straw: {
    slug: 'pine-straw-calculator',
    title: 'Pine Straw Bale Calculator — Standard & Longleaf Jumbo Bales',
    metaDescription: 'Free pine straw calculator. Convert garden bed square footage into standard square bales (~38 sq ft) or longleaf jumbo bales (~65 sq ft) with editable coverage.',
    keywords: ['pine straw calculator', 'how many bales of pine straw do i need', 'longleaf pine straw coverage', 'pine needle mulch calculator'],
    canonicalPath: '/pine-straw-calculator',
    category: 'construction',
    h1: 'Pine Straw & Longleaf Needle Bale Calculator',
    lead: 'Estimate bale counts for Southern pine straw ground cover using bed area, 2"–4" settled thickness, and editable coverage rates for standard square or longleaf jumbo bales.',
    formula: {
      title: 'Pine Straw Bale Formula',
      expression: 'Bales Needed = Ceil([Bed Sq Ft ÷ Depth-Adjusted Coverage] × (1 + Edge Tuck Margin %))',
      explanation: 'At ~3" fresh depth, standard square bales average ~35–40 sq ft (default 38 sq ft) and longleaf jumbo rolls/bales average ~60–70 sq ft (default 65 sq ft). Both are editable to match local supplier bale size.',
    },
    workedExample: {
      title: 'Worked Example: 30 ft × 12 ft Shrub Bed @ 3" Standard Bales',
      scenario: 'Mulching a 360 sq ft garden bed with 3" pine needles using standard square bales (38 sq ft/bale) and 10% edge tuck.',
      steps: [
        'Bed area: 30 ft × 12 ft = 360 sq ft.',
        'Raw bales @ 38 sq ft/bale: 360 ÷ 38 = 9.47 bales.',
        'Add 10% tucking allowance along bed edges: 9.47 × 1.10 = 10.42 → 11 bales.',
      ],
      result: 'Estimate: 11 Standard Pine Straw Bales (or ~7 Longleaf Jumbo Bales).',
    },
    assumptions: [
      'Default bale yields (38 sq ft standard, 65 sq ft longleaf jumbo at 3" depth) can be edited in the calculator.',
      'Edge-tucking allowance defaults to 10% for bordered lawn edges.',
    ],
    limitations: [
      'Bale dimensions and needle compression vary widely between hand-baled, machine-baled, and rolled pine straw suppliers.',
      'Freshly fluffed pine straw settles noticeably after rain.',
    ],
    sources: [
      { label: 'Regional Forestry & Landscape Supply Averages', detail: 'Typical coverage ranges for slash vs. longleaf pine straw bales.' },
    ],
    faqs: [
      {
        question: 'How many square feet does one bale of pine straw cover?',
        answer: 'Coverage varies by supplier bale size and compaction—typically 35–40 sq ft per standard square bale or 60–70 sq ft per longleaf jumbo bale at ~3" fresh depth (more for thin annual refresh layers).',
      },
      {
        question: 'Why add extra bales for edge tucking?',
        answer: 'Tucking needles into a shallow border trench keeps wind from scattering loose straw onto lawns and usually uses ~5%–10% extra material.',
      },
    ],
  },

  grass_seed: {
    slug: 'grass-seed-calculator',
    title: 'Grass Seed Coverage Calculator — New Lawn vs. Overseeding Rates',
    metaDescription: 'Estimate pounds of grass seed and retail bag counts for new lawns vs overseeding across Tall Fescue, Bluegrass, Ryegrass, and Bermuda. Always confirm bag label rates.',
    keywords: ['grass seed calculator', 'how much grass seed do i need', 'overseeding grass seed rate', 'fescue seeding calculator'],
    canonicalPath: '/grass-seed-calculator',
    category: 'construction',
    h1: 'Grass Seed Coverage & Bag Calculator',
    lead: 'Estimate pounds of grass seed and retail bag sizes for bare-soil new lawns versus overseeding existing turf, using species presets you can compare against your seed bag label.',
    formula: {
      title: 'Grass Seed Weight Formula',
      expression: 'Seed Lbs = [(Lawn Sq Ft × (1 + Overlap %)) ÷ 1,000] × Species Rate (lbs per 1,000 sq ft)',
      explanation: 'Example Tall Fescue uses 8 lbs/1,000 sq ft for new lawns vs. 4 lbs/1,000 sq ft for overseeding. Actual rates vary by cultivar, pure live seed (PLS) percentage, coating weight, and brand label.',
    },
    workedExample: {
      title: 'Worked Example: 5,000 Sq Ft Overseed with Tall Fescue',
      scenario: 'Overseeding a 5,000 sq ft lawn (100 ft × 50 ft) with Tall Fescue at an example label rate of 4 lbs/1,000 sq ft (+5% overlap margin).',
      steps: [
        'Lawn area: 100 ft × 50 ft = 5,000 sq ft (raw seed: 20.0 lbs).',
        'Apply 5% overlap margin: 5,250 effective sq ft.',
        'Estimated seed: (5,250 ÷ 1,000) × 4 lbs = 21.0 lbs.',
        'Optional starter fertilizer (if recommended by soil test): follow product bag rate.',
      ],
      result: 'Estimate: 21.0 lbs Tall Fescue Seed (e.g., 1× 25-lb bag). Confirm final rate on your seed label.',
    },
    assumptions: [
      'Species rates are representative extension averages; coated seed products contain extra coating weight and often list higher lbs/1,000 sq ft on the label.',
      'Starter fertilizer shown is optional and depends on soil test results and local phosphorus restrictions.',
    ],
    limitations: [
      'Seeding rates vary by cultivar blend, germination %, planting season, and seedbed preparation.',
      'Verify local fertilizer regulations (many states restrict phosphorus starter fertilizer unless soil-tested deficient).',
    ],
    sources: [
      { label: 'Land-Grant University Turfgrass Extension Guides', detail: 'Typical bare-soil vs. overseeding rate ranges by cool- and warm-season turfgrass.' },
    ],
    faqs: [
      {
        question: 'Should I use the calculator rate or the rate printed on my seed bag?',
        answer: 'Always follow the seeding rate printed on your seed bag label—especially for coated/pelleted seed, where up to 50% of bag weight may be water-absorbing coating rather than pure seed.',
      },
      {
        question: 'Is starter fertilizer always necessary when seeding?',
        answer: 'No. Starter fertilizer is optional and best guided by a soil test. Some regions restrict phosphorus applications on established lawns except during new establishment.',
      },
    ],
  },

  fence_post: {
    slug: 'fence-post-calculator',
    title: 'Fence Post & Concrete Bag Calculator — Posts, Rails, Pickets & Bags',
    metaDescription: 'Free fence calculator. Estimate fence posts, rails, pickets, drainage gravel, and 50/60/80-lb concrete bags using selectable actual post sizes and bag yields.',
    keywords: ['fence post calculator', 'how much concrete for fence posts', 'fence picket calculator', 'fence material calculator'],
    canonicalPath: '/fence-post-calculator',
    category: 'construction',
    h1: 'Fence Post, Lumber & Concrete Bag Calculator',
    lead: 'Estimate fence posts, 2×4 horizontal rails, pickets, drainage gravel, and 50/60/80-lb concrete bags with selectable actual post dimensions (4×4 vs. 6×6) and bag yields.',
    formula: {
      title: 'Fence Posts & Post-Hole Concrete Formula',
      expression: 'Posts = Ceil(Linear Ft ÷ Spacing) + 1 + Corner/End/Gate Posts;  Concrete/Hole = π·r²·Depth − Post Actual Volume',
      explanation: 'Uses actual lumber dimensions (nominal 4×4 = 3.5"×3.5", nominal 6×6 = 5.5"×5.5"). A 10"×30" hole around an actual 3.5"×3.5" post holds ~1.15 cu ft net concrete (~3.1 bags of 50-lb mix at 0.375 cu ft/bag, or ~2 bags of 80-lb mix at 0.60 cu ft/bag).',
    },
    workedExample: {
      title: 'Worked Example: 120 Linear Ft Privacy Fence (8\' Spacing)',
      scenario: 'Estimating a 120 ft, 6 ft high wood privacy fence with 8\' bays, 3 rails/bay, 10"×30" holes around actual 3.5"×3.5" (4×4) posts, and 2 extra gate posts.',
      steps: [
        'Fence bays: 120 ÷ 8 = 15 sections (16 line posts + 2 extra gate/corner posts = 18 total posts).',
        'Horizontal rails (3 per bay): 15 × 3 = 45 rails (8 ft long).',
        '5.5" pickets (+5% waste): ~275 pickets (varies with gap spacing).',
        'Net concrete per hole: (π × 5² × 30 − 3.5² × 30) ÷ 1,728 = 1.15 cu ft.',
        'Total concrete (+8% buffer): 1.15 × 18 × 1.08 = 22.37 cu ft → 60× 50-lb (0.375 cu ft) or 38× 80-lb (0.60 cu ft) bags.',
      ],
      result: 'Estimate: 18 Posts, 45 Rails, ~275 Pickets, and 60× 50-lb (or 38× 80-lb) Concrete Bags.',
    },
    assumptions: [
      'Uses actual post cross-section (3.5"×3.5" for 4×4, 5.5"×5.5" for 6×6) rather than nominal lumber labels.',
      'Concrete bag yields follow typical manufacturer TDS values (50-lb = 0.375, 60-lb = 0.45, 80-lb = 0.60 cu ft) and can be adjusted.',
    ],
    limitations: [
      'Corner, end, and heavy gate posts often require larger-diameter or deeper footings, plus local wind-load and frost-line code compliance.',
      'Verify exact post-hole depth requirements with your local building department and call utility locate services (811 in the US) before digging.',
    ],
    sources: [
      { label: 'Pre-Mixed Concrete TDS & IBC Frost-Line Practices', detail: 'Standard bag yields and post-embedment geometry guidelines.' },
    ],
    faqs: [
      {
        question: 'How many bags of concrete do I need per 4×4 fence post?',
        answer: 'For a 10" wide × 30" deep hole around an actual 3.5"×3.5" post (~1.15 cu ft net), plan ~3 bags of 50-lb fast-set concrete (0.375 cu ft yield) or 2 bags of 80-lb mix (0.60 cu ft yield), plus extra for wider/deeper gate posts.',
      },
      {
        question: 'Do corner, end, and gate posts need extra sizing?',
        answer: 'Yes. Gate and corner posts carry concentrated lateral tension and wind loads—commonly upgraded to 6×6 posts set in wider 12"+ diameter holes extending below local frost depth.',
      },
    ],
  },

  cmu_block: {
    slug: 'masonry/block',
    title: 'CMU Cinder Block & Mortar Calculator — 8×8×16 Blocks & Bags',
    metaDescription: 'Free CMU concrete block calculator. Estimate 8x8x16 cinder blocks (1.125 blocks/sq ft net of openings), cutting waste, and 80-lb mortar bags.',
    keywords: ['cmu block calculator', 'cinder block calculator', 'concrete block calculator', 'how many cinder blocks do i need', 'block mortar calculator'],
    canonicalPath: '/masonry/block',
    category: 'construction',
    h1: 'CMU Concrete Block & Mortar Calculator',
    lead: 'Estimate standard nominal 8"×8"×16" concrete masonry units (CMU), half-blocks/waste allowance, and 80-lb mortar bags net of door and window openings.',
    formula: {
      title: 'CMU Block & Mortar Formula',
      expression: 'Blocks = Ceil([(Wall Area − Openings) × 1.125] × (1 + Waste %));  Mortar Bags (80 lb) = Ceil(Blocks ÷ 12.5)',
      explanation: 'Nominal 8"×8"×16" CMU blocks measure 7-5/8" × 7-5/8" × 15-5/8" so they lay up with a 3/8" mortar joint to occupy 128 sq in (1.125 blocks per sq ft). One 80-lb pre-blended mortar bag lays roughly 12 to 13 standard CMU blocks (~8 bags per 100 blocks).',
    },
    workedExample: {
      title: 'Worked Example: 40 ft × 8 ft Block Wall w/ One 3\'×7\' Door Opening',
      scenario: 'Building a 320 sq ft gross wall with one 21 sq ft door opening using nominal 8"×8"×16" blocks and 7% cutting waste.',
      steps: [
        'Net wall area: (40 ft × 8 ft) − (3 ft × 7 ft) = 320 − 21 = 299 sq ft.',
        'Raw CMU block count: 299 sq ft × 1.125 blocks/sq ft = 336.4 blocks.',
        'Add 7% cutting/corner waste: 336.4 × 1.07 = 360 blocks (rounded up).',
        'Pre-blended 80-lb mortar bags (~12.5 blocks/bag): ceil(360 ÷ 12.5) = 29 bags (Type S or M as specified).',
      ],
      result: 'Estimate: 360 Nominal 8×8×16 CMU Blocks & 29 Bags (80-lb) Mortar.',
    },
    assumptions: [
      'Uses standard nominal 8"×8"×16" CMU modularity (1.125 blocks/sq ft) with a 3/8" mortar joint.',
      'Mortar yield assumes face-shell bedding (~12–13 standard blocks per 80-lb Type S/N/M bag).',
    ],
    limitations: [
      'Full mortar bedding, bond-beam lintels, vertical core grout, and reinforcing rebar are NOT included in the basic block/bag count.',
      'Structural load-bearing or retaining CMU walls require engineered footing, rebar spacing, and mortar type specifications (ASTM C270) per local code.',
    ],
    sources: [
      { label: 'CMHA (formerly NCMA) & ASTM C90 / C270', detail: 'Standard modular 8×8×16 CMU unit dimensions and typical face-shell mortar coverage rates.' },
    ],
    faqs: [
      {
        question: 'How many 8×8×16 blocks are needed per square foot?',
        answer: 'Standard nominal 8"×8"×16" blocks require 1.125 blocks per square foot (112.5 blocks per 100 sq ft) when laid with a 3/8" mortar joint—add 5%–10% extra for cuts, corners, and breakage.',
      },
      {
        question: 'How many blocks does one 80-lb bag of mortar lay?',
        answer: 'With standard face-shell bedding and 3/8" joints, one 80-lb pre-blended mortar bag typically lays 12 to 13 standard 8×8×16 CMU blocks (roughly 8 bags per 100 blocks, plus waste).',
      },
    ],
  },

  unit_converter: {
    slug: 'fabric/unit-converter',
    title: 'Construction & Textile Unit Converter — Yards, Meters, Tons & Gallons',
    metaDescription: 'Convert cubic yards, cubic feet, cubic meters, US short tons, metric tonnes, US liquid vs. dry volumes, Imperial gallons, and fabric linear yards/meters.',
    keywords: ['material unit converter', 'cubic yard to cubic meter', 'fabric yard to meter converter', 'us short ton to metric tonne', 'dry quart to liquid gallon'],
    canonicalPath: '/fabric/unit-converter',
    category: 'fabric',
    h1: 'Construction & Textile Engineering Unit Converter',
    lead: 'Convert bulk volume, mass, linear textile lengths, and liquid/dry capacities using exact NIST/SI conversion factors—keeping US short tons, metric tonnes, US liquid gallons, Imperial gallons, and US dry quarts strictly distinct.',
    formula: {
      title: 'Standard Engineering Conversion Factors',
      expression: '1 yd³ = 27 ft³ = 46,656 in³ = 0.764555 m³  |  1 yd = 36 in = 0.9144 m  |  1 US short ton = 2,000 lb = 0.907185 t',
      explanation: 'Always match the measurement system: US liquid gallon (231 in³) ≠ Imperial gallon (277.42 in³), US dry quart (67.2006 in³) ≠ US liquid quart (57.75 in³), and US short ton (2,000 lb) ≠ metric tonne (2,204.62 lb).',
    },
    workedExample: {
      title: 'Worked Example: Bulk & Textile Conversions',
      scenario: 'Converting a landscape order of 5 cubic yards (7.0 US short tons) and a textile cut of 4.5 linear yards to metric equivalents.',
      steps: [
        'Volume: 5.0 yd³ × 0.764555 = 3.82 m³ (or 5 × 27 = 135 ft³).',
        'Mass: 7.0 US short tons × 0.907185 = 6.35 metric tonnes (14,000 lb).',
        'Fabric length: 4.5 yd × 0.9144 = 4.11 m (162 in).',
        'Potting soil check: 1 US liquid gal (231 in³) ÷ 67.2006 in³/dry qt = 3.44 US dry quarts.',
      ],
      result: 'Converted: 3.82 m³ volume · 6.35 metric tonnes · 4.11 m fabric length.',
    },
    assumptions: [
      'Uses exact international yard (0.9144 m), avoirdupois pound (0.45359237 kg), and NIST liquid/dry capacity definitions.',
      'Volume-to-weight conversions always require a material-specific bulk density (tons/yd³ or tonnes/m³).',
    ],
    limitations: [
      'Do not convert between volume (yd³, gal, dry qt) and weight (lb, short ton, tonne) without knowing the specific material\'s density and moisture content.',
      'Watch regional labeling differences between US liquid gallons, UK/Imperial gallons, and US dry quarts on imported containers and retail bags.',
    ],
    sources: [
      { label: 'NIST Handbook 44 & Special Publication 811', detail: 'Authoritative SI, US customary, liquid vs. dry, and Imperial conversion factors.' },
    ],
    faqs: [
      {
        question: 'How does a US short ton differ from a metric tonne?',
        answer: 'One US short ton equals 2,000 lbs (907.185 kg). One metric tonne equals 1,000 kg (2,204.62 lbs)—roughly 10.2% heavier than a US short ton.',
      },
      {
        question: 'Are US liquid gallons and Imperial gallons the same?',
        answer: 'No. One US liquid gallon is 231 cu in (3.785 L), whereas one Imperial (UK) gallon is 277.42 cu in (4.546 L)—about 20% larger.',
      },
      {
        question: 'Why does a US dry quart differ from a US liquid quart?',
        answer: 'A US dry quart equals 67.2006 cu in (1.101 L) and is used for bagged soil/mulch, while a US liquid quart equals 57.75 cu in (0.946 L).',
      },
    ],
  },
};
