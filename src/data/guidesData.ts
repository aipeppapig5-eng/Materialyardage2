export interface GuideArticle {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: 'construction' | 'fabric';
  categoryLabel: string;
  readTime: string;
  calculatorId: string;
  calculatorName: string;
  summary: string;
  keyTakeaways: string[];
  content: {
    heading: string;
    text: string[];
    table?: {
      headers: string[];
      rows: string[][];
    };
    callout?: {
      title: string;
      body: string;
    };
  }[];
  faq: {
    question: string;
    answer: string;
  }[];
}

export const GUIDES_DATA: Record<string, GuideArticle> = {
  'how-to-calculate-cubic-yards': {
    id: 'how-to-calculate-cubic-yards',
    slug: 'how-to-calculate-cubic-yards',
    title: 'How to Calculate Cubic Yards for Mulch, Soil, Sand & Gravel',
    metaTitle: 'How to Calculate Cubic Yards Formula & Calculator Guide',
    metaDescription: 'Learn the exact formula to calculate cubic yards for landscaping, concrete, and soil. Includes step-by-step examples, depth conversion tables, and tips.',
    category: 'construction',
    categoryLabel: 'Landscaping & Aggregates',
    readTime: '6 min read',
    calculatorId: 'mulch_soil',
    calculatorName: 'Mulch & Soil Mix Calculator',
    summary: 'A cubic yard (yd³) is the standard commercial unit of volume in North America for ordering bulk mulch, topsoil, sand, gravel, and concrete. One cubic yard equals 27 cubic feet.',
    keyTakeaways: [
      '1 Cubic Yard = 27 Cubic Feet = 36" × 36" × 36" (approx. 0.765 m³).',
      'Formula: Length (ft) × Width (ft) × [Depth (in) ÷ 12] ÷ 27 = Cubic Yards.',
      'Always round up by 5%–10% to account for ground compaction, slope variances, and wheelbarrow spillage.',
      'One cubic yard will cover 324 sq ft at 1 inch depth, 162 sq ft at 2 inches, and 108 sq ft at 3 inches.',
    ],
    content: [
      {
        heading: '1. The Standard Cubic Yard Formula',
        text: [
          'Whether you are laying cedar mulch in flower beds or pouring a patio slab, bulk suppliers sell materials by the cubic yard. To calculate volume accurately:',
          'Step 1: Measure length and width of the area in feet to get total square footage (sq ft = length × width).',
          'Step 2: Convert desired depth from inches into feet by dividing by 12 (e.g., 3 inches = 3 ÷ 12 = 0.25 ft).',
          'Step 3: Multiply square feet by depth in feet to get cubic feet.',
          'Step 4: Divide cubic feet by 27 because there are 27 cubic feet in one cubic yard.',
        ],
        callout: {
          title: 'Master Rule of Thumb Formula',
          body: 'Cubic Yards = (Square Footage × Depth in Inches) ÷ 324',
        },
      },
      {
        heading: '2. Depth Coverage Quick Reference Table',
        text: [
          'Use this standard commercial coverage table to quickly determine how many square feet one cubic yard will cover at varying depths:',
        ],
        table: {
          headers: ['Target Depth (Inches)', 'Coverage per 1 cu yd (sq ft)', 'Coverage per 2 cu yd (sq ft)', 'Coverage per 5 cu yd (sq ft)'],
          rows: [
            ['1 Inch', '324 sq ft', '648 sq ft', '1,620 sq ft'],
            ['2 Inches', '162 sq ft', '324 sq ft', '810 sq ft'],
            ['3 Inches (Standard Mulch)', '108 sq ft', '216 sq ft', '540 sq ft'],
            ['4 Inches (Standard Slabs/Gravel)', '81 sq ft', '162 sq ft', '405 sq ft'],
            ['6 Inches (Heavy Driveways)', '54 sq ft', '108 sq ft', '270 sq ft'],
          ],
        },
      },
      {
        heading: '3. Bagged Material vs. Bulk Delivery',
        text: [
          'Retail garden centers sell mulch and soil in bags of 1.5, 2.0, or 3.0 cubic feet. Here is how bags convert to 1 cubic yard (27 cu ft):',
          '• 2.0 cu ft bags: 27 ÷ 2.0 = 13.5 bags (buy 14 bags per cubic yard).',
          '• 3.0 cu ft bags: 27 ÷ 3.0 = 9 bags (buy 9 bags per cubic yard).',
          'When needing more than 2 cubic yards, bulk truck delivery is usually 30% to 50% cheaper than purchasing individual bags.',
        ],
      },
    ],
    faq: [
      {
        question: 'How do I calculate cubic yards for irregular or round flower beds?',
        answer: 'For circular beds: measure radius in feet. Area = 3.1416 × (radius × radius). Multiply by depth in feet and divide by 27. For irregular curves: break the area into smaller rectangles and triangles, sum their areas, and apply the formula.',
      },
      {
        question: 'How many tons is 1 cubic yard of gravel or dirt?',
        answer: 'Weight depends on moisture and density. 1 cubic yard of dry topsoil weighs ~1.1 tons (2,200 lbs). 1 cubic yard of crushed gravel stone weighs ~1.4 to 1.5 tons (2,800 to 3,000 lbs).',
      },
    ],
  },
  'concrete-bag-calculator-guide': {
    id: 'concrete-bag-calculator-guide',
    slug: 'concrete-bag-calculator-guide',
    title: 'How Many Bags of Concrete Do I Need? 40lb, 60lb & 80lb Yield Chart',
    metaTitle: 'How Many Bags of Concrete Do I Need? Yield Chart & Formula',
    metaDescription: 'Find out exactly how many 40lb, 60lb, or 80lb bags of concrete you need for slabs, footings, and fence posts. Complete bag yield formulas and rules of thumb.',
    category: 'construction',
    categoryLabel: 'Concrete & Masonry',
    readTime: '5 min read',
    calculatorId: 'concrete_calc',
    calculatorName: 'Concrete Slabs & Footings Calculator',
    summary: 'Concrete pre-mix bags are measured by weight, but concrete is poured by volume. Knowing the exact cubic foot yield of 40lb, 60lb, and 80lb bags prevents mid-pour shortages.',
    keyTakeaways: [
      'An 80 lb bag yields 0.60 cu ft (45 bags per cubic yard).',
      'A 60 lb bag yields 0.45 cu ft (60 bags per cubic yard).',
      'A 40 lb bag yields 0.30 cu ft (90 bags per cubic yard).',
      'For a standard 10x10 ft patio at 4" depth, you need 1.23 cu yds or 56 eighty-pound bags.',
    ],
    content: [
      {
        heading: '1. Standard Concrete Bag Yield Specifications',
        text: [
          'Pre-blended dry concrete bags (like Quikrete or Sakrete) combine Portland cement, sand, and coarse aggregates. When water is added, the volume expands into wet concrete.',
          'Always use 80-pound bags for larger projects because they cost significantly less per cubic foot. Use 60-pound bags if loading and lifting bags alone.',
        ],
        table: {
          headers: ['Bag Weight', 'Dry Weight', 'Wet Volume Yield (cu ft)', 'Bags Needed for 1 Cubic Yard (27 cu ft)'],
          rows: [
            ['80 lb Bag', '36.3 kg', '0.60 cu ft', '45 bags'],
            ['60 lb Bag', '27.2 kg', '0.45 cu ft', '60 bags'],
            ['50 lb Fast-Setting', '22.7 kg', '0.37 cu ft', '73 bags'],
            ['40 lb Bag', '18.1 kg', '0.30 cu ft', '90 bags'],
          ],
        },
      },
      {
        heading: '2. Slab Concrete Bag Calculator Matrix',
        text: [
          'Here is the exact bag count needed for common DIY patio, shed base, and walkway dimensions at the standard residential depth of 4 inches (0.333 ft):',
        ],
        table: {
          headers: ['Slab Dimensions (4" Thick)', 'Total Cubic Feet', 'Cubic Yards', '80 lb Bags Needed (+10% buffer)'],
          rows: [
            ['4 ft × 4 ft (Small Pad)', '5.33 cu ft', '0.20 cu yd', '10 bags'],
            ['6 ft × 6 ft (Tool Shed)', '12.00 cu ft', '0.44 cu yd', '22 bags'],
            ['8 ft × 8 ft (Hot Tub Base)', '21.33 cu ft', '0.79 cu yd', '39 bags'],
            ['10 ft × 10 ft (Patio)', '33.33 cu ft', '1.23 cu yd', '61 bags'],
            ['12 ft × 12 ft (Large Patio)', '48.00 cu ft', '1.78 cu yd', '88 bags'],
          ],
        },
      },
    ],
    faq: [
      {
        question: 'When is it cheaper to order ready-mix concrete delivery truck over bags?',
        answer: 'Generally, once your project exceeds 1.5 to 2.0 cubic yards (approx. 70 to 90 eighty-pound bags), ready-mix delivery from a transit mixer truck becomes faster, stronger, and more cost-effective.',
      },
      {
        question: 'How much water do I add per 80 lb bag of concrete?',
        answer: 'Most standard 80lb bags require 3.0 to 4.5 quarts (0.75 to 1.1 gallons) of clean water. Adding too much water weakens concrete compressive strength (PSI).',
      },
    ],
  },
  'mulch-depth-and-coverage-guide': {
    id: 'mulch-depth-and-coverage-guide',
    slug: 'mulch-depth-and-coverage-guide',
    title: 'Complete Mulch Depth, Square Footage & Weed Barrier Guide',
    metaTitle: 'How Deep Should Mulch Be? Depth & Coverage Guide',
    metaDescription: 'Find out the optimal mulch depth for flower beds, vegetable gardens, trees, and walkways. Prevent root suffocation and weed growth with proper layering.',
    category: 'construction',
    categoryLabel: 'Landscaping & Beds',
    readTime: '5 min read',
    calculatorId: 'mulch_soil',
    calculatorName: 'Mulch & Soil Mix Calculator',
    summary: 'Applying mulch at the correct depth protects plant root systems from drought and extreme temperatures while suppressing weeds. Too little mulch lets weeds through; too much suffocates roots.',
    keyTakeaways: [
      'Standard flower beds require 2 to 3 inches of organic bark or hardwood mulch.',
      'Existing beds with old mulch only need a 1-inch annual refresh layer.',
      'Never pile mulch against tree trunks ("mulch volcanoes"); maintain a 3-inch gap around tree bark.',
      'Playgrounds and heavy-traffic pathways require 4 to 6 inches of engineered wood fiber.',
    ],
    content: [
      {
        heading: '1. Recommended Depth by Landscape Application',
        text: [
          'Different garden zones and plant varieties require distinct mulch depths for optimal soil aeration and moisture retention:',
        ],
        table: {
          headers: ['Application', 'Recommended Depth', 'Mulch Type', 'Replacement Frequency'],
          rows: [
            ['Flower & Perennial Beds', '2 to 3 inches', 'Shredded Hardwood, Pine Bark', 'Every 12–18 months'],
            ['Vegetable Gardens', '1.5 to 2 inches', 'Clean Straw, Shredded Leaves', 'Seasonal'],
            ['Tree Rings', '3 inches', 'Woodchips, Coarse Bark', 'Every 18–24 months'],
            ['Garden Walkways', '3 to 4 inches', 'Cedar Chips, Nuggets', 'Every 24 months'],
            ['Playgrounds', '6 to 9 inches', 'Certified Engineered Wood Fiber', 'Top off annually'],
          ],
        },
      },
      {
        heading: '2. Avoiding Mulch Volcanoes and Disease',
        text: [
          'The number one mistake made by homeowners and amateur landscapers is piling mulch up against tree trunks. This holds moisture against the trunk, causing fungal rot, bark decay, and inviting boring pests.',
          'Always form a "donut" shape around trees: 3 inches of mulch over root zones, tapering down to bare ground 3 to 6 inches away from the trunk base.',
        ],
      },
    ],
    faq: [
      {
        question: 'Should I lay landscape fabric before spreading mulch?',
        answer: 'Landscape fabric is recommended under rock, gravel, and playground mulch. However, in organic mulch beds, landscape fabric prevents the mulch from decomposing naturally into the topsoil and weeds will eventually sprout on top of the fabric.',
      },
    ],
  },
  'gravel-tonnage-and-density-guide': {
    id: 'gravel-tonnage-and-density-guide',
    slug: 'gravel-tonnage-and-density-guide',
    title: 'Gravel & Crushed Stone Tonnage: Density Chart for Driveways & Drainage',
    metaTitle: 'Gravel Tonnage Calculator & Density Conversion Chart',
    metaDescription: 'How to convert cubic yards of gravel into tons. Comprehensive density reference for crushed stone #57, pea gravel, crusher run, and river rock.',
    category: 'construction',
    categoryLabel: 'Aggregates & Hardscaping',
    readTime: '6 min read',
    calculatorId: 'gravel_aggregate',
    calculatorName: 'Gravel & Aggregates Calculator',
    summary: 'Commercial quarries sell aggregates by the ton, but project contractors measure trenches and driveways in cubic yards. Density conversion is vital to avoid truck overloads.',
    keyTakeaways: [
      'Standard crushed stone (#57 limestone) weighs ~1.40 tons per cubic yard.',
      'Dense crusher run / road base with stone dust weighs up to 1.60 tons per cubic yard.',
      'Pea gravel weighs approximately 1.35 to 1.40 tons per cubic yard.',
      'A standard tandem dump truck carries 12 to 14 tons of gravel per load.',
    ],
    content: [
      {
        heading: '1. Aggregate Density Reference Table',
        text: [
          'Aggregates have distinct bulk weights depending on particle gradation, compaction, and moisture content:',
        ],
        table: {
          headers: ['Aggregate Grade', 'Common Uses', 'Tons / Cubic Yard', 'Cubic Yards per Ton'],
          rows: [
            ['Crusher Run / Road Base', 'Driveway foundations, paver subbase', '1.50 – 1.60 tons', '0.65 yd³'],
            ['#57 Crushed Stone (3/4")', 'French drains, concrete, driveways', '1.35 – 1.45 tons', '0.72 yd³'],
            ['Pea Gravel (3/8" round)', 'Walkways, patios, dog runs', '1.30 – 1.40 tons', '0.74 yd³'],
            ['River Rock / Cobble', 'Decorative swales, landscape beds', '1.30 – 1.45 tons', '0.73 yd³'],
            ['Decomposed Granite (DG)', 'Patios, pathways, xeriscaping', '1.45 – 1.55 tons', '0.67 yd³'],
          ],
        },
      },
    ],
    faq: [
      {
        question: 'How thick should gravel be for a residential driveway?',
        answer: 'A long-lasting gravel driveway should have a total depth of 6 to 8 inches: a 4–6 inch base of compacted #3 or #4 heavy stone, topped with 2–3 inches of compacted crusher run or #57 gravel.',
      },
    ],
  },
  'fabric-bolt-widths-and-yardage-guide': {
    id: 'fabric-bolt-widths-and-yardage-guide',
    slug: 'fabric-bolt-widths-and-yardage-guide',
    title: 'Standard Fabric Bolt Widths Explained (44", 54", 60" & 108" Wide)',
    metaTitle: 'Standard Fabric Bolt Widths & Usable Width Guide',
    metaDescription: 'Complete reference for standard fabric bolt widths. Understand selvedge allowances, usable cutting widths, and how to convert yardage between different roll sizes.',
    category: 'fabric',
    categoryLabel: 'Sewing & Crafting',
    readTime: '5 min read',
    calculatorId: 'fabric_cut',
    calculatorName: '2D Fabric Cut Planner',
    summary: 'Fabric is wound onto flat cardboard bolts or rolled on heavy cardboard tubes. Understanding nominal width versus usable cutting width prevents pattern shortfall.',
    keyTakeaways: [
      'Quilting cotton is universally 44" to 45" wide (usable cutting width: 42"–43").',
      'Home decor and upholstery textiles are standardized at 54" wide.',
      'Apparel fabrics, athletic knits, and suitings are standard 58" to 60" wide.',
      'Always trim off the outer 0.5" to 1.0" woven selvedges (selvage) before cutting.',
    ],
    content: [
      {
        heading: '1. Standard Bolt Width Classifications',
        text: [
          'Fabric yardage is sold by linear length along the bolt roll, meaning a wider roll provides more square inches of usable material per linear yard purchased:',
        ],
        table: {
          headers: ['Fabric Classification', 'Nominal Width', 'Usable Cut Width', 'Sq Inches per Linear Yard'],
          rows: [
            ['Quilting Cotton & Calico', '44" – 45"', '42" – 43"', '1,584 sq in'],
            ['Home Decor & Upholstery', '54"', '52" – 53"', '1,944 sq in (22% more)'],
            ['Apparel, Knits & Suiting', '58" – 60"', '56" – 58"', '2,160 sq in (36% more)'],
            ['Extra-Wide Quilt Backing', '108"', '104" – 106"', '3,888 sq in (145% more)'],
          ],
        },
      },
    ],
    faq: [
      {
        question: 'What is the selvedge (selvage) and why cannot it be used in finished seams?',
        answer: 'The selvedge is the tightly woven border on both edges of the fabric roll. It has denser weave tension and manufacturer printing. If sewn into a garment or cushion, it shrinks differently during washing and causes seam puckering.',
      },
    ],
  },
  'curtain-fullness-and-measurement-guide': {
    id: 'curtain-fullness-and-measurement-guide',
    slug: 'curtain-fullness-and-measurement-guide',
    title: 'Curtain Fullness, Hem Rules & Drop Measurement Master Guide',
    metaTitle: 'How to Calculate Curtain Fullness Ratios & Fabric Yardage',
    metaDescription: 'Complete drapery calculation guide: 1.5x, 2.0x, and 2.5x fullness multipliers, double bottom hems, header allowances, and puddling standards.',
    category: 'fabric',
    categoryLabel: 'Drapery & Decor',
    readTime: '6 min read',
    calculatorId: 'curtains_drapery',
    calculatorName: 'Curtains & Drapery Calculator',
    summary: 'Flat fabric hung across a window looks thin and uninviting. Fullness refers to gathering or pleating extra width to give curtains luxurious ripples and professional drape.',
    keyTakeaways: [
      '1.5x Fullness: Tailored, modern minimal look or sheer inner curtains.',
      '2.0x Fullness: Standard decorator standard for eyelet/grommet and pencil pleat panels.',
      '2.5x Fullness: Luxury custom pinch pleats and heavy thermal blackout drapes.',
      'Always add 8 inches for double bottom hems (folds 4" then 4") to weight the curtain.',
    ],
    content: [
      {
        heading: '1. Understanding Curtain Fullness Ratios',
        text: [
          'Fullness represents the ratio of total ungathered fabric panel width to the finished rod or track length.',
          'Formula: Total Flat Fabric Width = Rod Width × Fullness Multiplier.',
          'For example: A 72-inch wide curtain rod with standard 2.0x fullness requires 144 inches of flat fabric (approx. three 54-inch panels joined together).',
        ],
      },
      {
        heading: '2. Header & Hem Allowance Cheat Sheet',
        text: [
          'Never order fabric based only on finished window height. You must include vertical fabric allowances for seams:',
          '• Top Heading Allowance: Add 4" for simple rod pockets; add 6" for custom buckram pinch pleat headings.',
          '• Bottom Double Hem Allowance: Add 8" (essential 4" double fold to give draperies clean vertical hang).',
          '• Floor Brush vs Puddling: Add 0" for 0.5" floor clearance, add 2" for soft brush, add 4"–6" for traditional luxury puddle.',
        ],
      },
    ],
    faq: [
      {
        question: 'How do I handle pattern repeat matching across multiple curtain panels?',
        answer: 'When joining multiple widths of patterned fabric, each cut length must be rounded up to the next full vertical repeat measurement so horizontal motifs align seamlessly across window panels.',
      },
    ],
  },
  'paver-patio-base-and-sand-depth-guide': {
    id: 'paver-patio-base-and-sand-depth-guide',
    slug: 'paver-patio-base-and-sand-depth-guide',
    title: 'Paver Patio Base Depth: Compacted Gravel, Bedding Sand & Polymeric Joints',
    metaTitle: 'How Deep to Dig for Paver Patio Base & Sand Layers',
    metaDescription: 'Step-by-step paver patio excavation depth guide. Calculate compacted gravel subbase, screeded bedding sand, and polymeric joint sand bags.',
    category: 'construction',
    categoryLabel: 'Hardscaping & Masonry',
    readTime: '5 min read',
    calculatorId: 'paver_masonry',
    calculatorName: 'Paver Patios & CMU Walls Calculator',
    summary: 'Over 90% of paver patio failures (sunken pavers, rutting, shifting) stem from inadequate gravel subbase depth and improper sand screeding.',
    keyTakeaways: [
      'Excavation depth = Paver thickness (typically 2-3/8") + 1" Bedding Sand + 4"–6" Gravel Base.',
      'Residential pedestrian patios require 4 to 6 inches of compacted crushed stone road base.',
      'Vehicular driveways require 8 to 12 inches of compacted road base.',
      'Bedding sand must be coarse concrete sand (ASTM C-33), never limestone screenings or play sand.',
    ],
    content: [
      {
        heading: '1. The Anatomical Cross-Section of a Durable Paver Patio',
        text: [
          'Layer 1 (Bottom): Compacted subgrade native soil covered with non-woven geotextile fabric to prevent subsoil migration.',
          'Layer 2 (Foundation): 4 to 6 inches of crushed stone road base (crusher run / dense grade aggregate) compacted in 2-inch lifts.',
          'Layer 3 (Bedding): Exactly 1.0 inch of screeded coarse bedding sand (ASTM C33). Do not compact until pavers are set.',
          'Layer 4 (Surface): Interlocking concrete pavers (standard 60mm / 2-3/8" thickness).',
          'Layer 5 (Locking): Polymeric sand swept into joints and activated with water mist.',
        ],
      },
    ],
    faq: [
      {
        question: 'Why can I not use stone dust or masonry sand for the paver bedding layer?',
        answer: 'Stone dust and fine sand hold trapped moisture that undergoes freeze-thaw cycles in winter, leading to paver heave. Coarse concrete sand allows proper drainage and interlocks paver bottom ribs.',
      },
    ],
  },
  'upholstery-fabric-yardage-guide': {
    id: 'upholstery-fabric-yardage-guide',
    slug: 'upholstery-fabric-yardage-guide',
    title: 'How Much Fabric for Reupholstering Chairs, Cushions & Sofas',
    metaTitle: 'Upholstery Yardage Chart for Chairs, Sofas & Cushions',
    metaDescription: 'Complete furniture reupholstery yardage guide. Estimated fabric requirements for dining chairs, wingbacks, club chairs, 2-seat loveseats, and 3-seat sofas.',
    category: 'fabric',
    categoryLabel: 'Furniture & Decor',
    readTime: '6 min read',
    calculatorId: 'upholstery_cushions',
    calculatorName: 'Upholstery & Cushions Calculator',
    summary: 'Reupholstering furniture restores vintage pieces and customized interior palettes. Estimate accurate fabric requirements based on furniture frame type, cushion counts, and pattern repeats.',
    keyTakeaways: [
      'Dining chair slip seat (cushion only): 0.75 yards per 2 chairs on 54" fabric.',
      'Wingback or Club chair: 6 to 8 yards of solid 54" upholstery fabric.',
      'Standard 3-cushion sofa: 14 to 18 yards of solid 54" upholstery fabric.',
      'Add 15%–25% extra yardage if using patterned fabric with large vertical repeats.',
    ],
    content: [
      {
        heading: '1. Standard Furniture Reupholstery Yardage Chart (54" Fabric)',
        text: [
          'Yardage values below assume standard 54" decorator fabric without pattern match loss:',
        ],
        table: {
          headers: ['Furniture Type', 'Cushion Details', 'Solid Fabric Needed (54")', 'With 6"-12" Pattern Repeat'],
          rows: [
            ['Dining Chair (Drop-in Seat)', 'Seat pad only', '0.75 yds (for 2 chairs)', '1.0 yd'],
            ['Dining Chair (Padded Back)', 'Padded seat & back', '1.5 – 2.0 yds', '2.5 yds'],
            ['Armchair / Accent Chair', 'Attached seat', '4.5 – 5.5 yds', '6.0 – 7.0 yds'],
            ['Classic Wingback Chair', 'Loose seat cushion', '6.5 – 8.0 yds', '9.0 – 10.0 yds'],
            ['2-Cushion Loveseat (60")', '2 seat + 2 back cushions', '10.0 – 13.0 yds', '13.0 – 16.0 yds'],
            ['3-Cushion Sofa (84")', '3 seat + 3 back cushions', '14.0 – 18.0 yds', '18.0 – 22.0 yds'],
          ],
        },
      },
    ],
    faq: [
      {
        question: 'How do I calculate welting / piping cord fabric yardage?',
        answer: 'Welting is cut on a 45-degree true bias (approx. 1.5" to 2" wide strips). Generally, 1 linear yard of 54" fabric yields approximately 20 to 24 yards of continuous bias welting strips.',
      },
    ],
  },

  'bags-of-concrete-in-a-yard': {
    id: 'bags-of-concrete-in-a-yard',
    slug: 'bags-of-concrete-in-a-yard',
    title: 'How Many Bags of Concrete in a Cubic Yard? (80-lb, 60-lb & 40-lb Yield Chart)',
    metaTitle: 'How Many Bags of Concrete in a Cubic Yard? (80lb, 60lb, 40lb Chart)',
    metaDescription: 'Exact mathematical breakdown: 45 bags of 80-lb, 60 bags of 60-lb, or 90 bags of 40-lb concrete per cubic yard. Includes water ratios, cost comparison vs ready-mix, and slab formulas.',
    category: 'construction',
    categoryLabel: 'Concrete & Masonry',
    readTime: '5 min read',
    calculatorId: 'concrete_calc',
    calculatorName: 'Concrete Slabs & Footings Calculator',
    summary: 'One cubic yard of concrete equals 27 cubic feet. Because pre-mixed concrete bags are packaged by dry weight, their volume yield determines exactly how many bags are required to fill one cubic yard.',
    keyTakeaways: [
      '80-lb Bag: Yields 0.60 cu ft → Exactly 45 bags make 1 cubic yard (plus 10% safety buffer = 50 bags).',
      '60-lb Bag: Yields 0.45 cu ft → Exactly 60 bags make 1 cubic yard (plus 10% safety buffer = 66 bags).',
      '40-lb Bag: Yields 0.30 cu ft → Exactly 90 bags make 1 cubic yard (plus 10% safety buffer = 99 bags).',
      '50-lb Fast-Setting (Fence Post): Yields 0.375 cu ft → 72 bags make 1 cubic yard.',
      'Cost Tipping Point: Mixing bags is economical under 2 cubic yards. For 3+ cubic yards, ordering a Ready-Mix concrete truck is faster and more cost-effective.',
    ],
    content: [
      {
        heading: '1. Concrete Bag Yield & Coverage Chart per Cubic Yard',
        text: [
          'Pre-blended dry ready-mix concrete contains Portland cement, coarse gravel, clean sand, and plasticizers. When water is added, the mix compacts into solid concrete with the following yields:',
        ],
        table: {
          headers: ['Bag Weight', 'Volume Yield per Bag', 'Bags per 1 Cu Yd (Exact)', 'Bags with 10% Waste', 'Approx. Water Needed'],
          rows: [
            ['80 lb (36.3 kg)', '0.60 cu ft (0.017 m³)', '45 bags', '50 bags', '3.0 quarts per bag'],
            ['60 lb (27.2 kg)', '0.45 cu ft (0.013 m³)', '60 bags', '66 bags', '2.5 quarts per bag'],
            ['50 lb Fast-Set', '0.375 cu ft (0.011 m³)', '72 bags', '80 bags', '2.0 quarts per bag'],
            ['40 lb (18.1 kg)', '0.30 cu ft (0.0085 m³)', '90 bags', '99 bags', '1.5 quarts per bag'],
          ],
        },
      },
      {
        heading: '2. Bag Mixing vs. Ready-Mix Concrete Truck: When to Order Bulk',
        text: [
          'A standard 80-lb bag costs between $5.50 and $7.00. 45 bags will cost approximately $250 to $315 per cubic yard.',
          'Ready-mix concrete delivery generally costs $135 to $175 per cubic yard, but ready-mix suppliers charge short-load fees ($100–$200) for deliveries under 4 to 5 cubic yards.',
          'Rule of Thumb: For jobs under 1.5 cubic yards (such as small walkways, fence posts, or A/C pads), bags are cheaper. For large slabs, patios, or driveways over 3 cubic yards, order ready-mix transit mixer trucks.',
        ],
      },
    ],
    faq: [
      {
        question: 'How many 80lb bags of concrete do I need for a 10x10 slab 4 inches deep?',
        answer: 'A 10 ft × 10 ft slab at 4 inches depth is 1.23 cubic yards (33.3 cu ft). At 0.60 cu ft per 80-lb bag, you need 56 bags (plus 10% safety margin = 62 bags).',
      },
      {
        question: 'How much does a cubic yard of mixed concrete weigh?',
        answer: 'Normal-weight cured concrete weighs approximately 4,000 to 4,050 pounds per cubic yard (about 2 US tons, or 1.83 metric tonnes).',
      },
    ],
  },

  'crushed-stone-aggregate-size-chart': {
    id: 'crushed-stone-aggregate-size-chart',
    slug: 'crushed-stone-aggregate-size-chart',
    title: 'Crushed Stone & Gravel Size Chart: #57 Stone vs Road Base vs Pea Gravel',
    metaTitle: 'Crushed Stone Sizes & Density Chart (#57 Stone vs Base vs Pea Gravel)',
    metaDescription: 'Complete crushed stone aggregate size guide: compare #57 gravel, CR6 crusher run, #4 stone, and pea gravel. Densities in tons per cubic yard and compaction factors.',
    category: 'construction',
    categoryLabel: 'Aggregates & Hardscaping',
    readTime: '6 min read',
    calculatorId: 'gravel_aggregate',
    calculatorName: 'Gravel & Aggregates Calculator',
    summary: 'Crushed stone and gravel grades are classified by standard sieve sizing and whether fine stone dust is included for compaction. Selecting the wrong size can cause patio settling, poor drainage, or muddy ruts.',
    keyTakeaways: [
      '#57 Stone (1/2" to 1"): The most versatile clean angular aggregate. Excellent for French drains, retaining wall drainage chimneys, and driveway top dressing.',
      'Road Base / Crusher Run (CR6 / 21A): Contains 3/4" fractured stone down to fine rock dust. Compacts into a concrete-like pavement base for driveways and paver patios.',
      'Pea Gravel (3/8"): Smooth, rounded river gravel. Comfortable underfoot for walkways, dog runs, and decorative fire pits (not suitable for car driveways).',
      'Average Density: Clean aggregates weigh ~1.35 to 1.45 tons per cu yd; dense road base with stone dust weighs 1.55 to 1.65 tons per cu yd.',
      'Compaction Allowance: Always add 15%–20% extra volume when ordering road base because tamping packs stone dust into void spaces.',
    ],
    content: [
      {
        heading: '1. Standard Crushed Stone Gradation & Density Specifications',
        text: [
          'Below are standard DOT (Department of Transportation) aggregate sizes used across residential and commercial construction:',
        ],
        table: {
          headers: ['Stone Grade', 'Nominal Size Range', 'Angular or Rounded', 'Bulk Density (Tons/yd³)', 'Primary Job-Site Application'],
          rows: [
            ['#4 Stone', '1.5" to 2.5"', 'Angular, clean', '1.30 tons', 'Heavy construction entrances, erosion control, deep septic beds'],
            ['#57 Stone', '1/2" to 1.0"', 'Angular, clean', '1.40 tons', 'Driveway topcoats, retaining wall drainage, concrete aggregate'],
            ['#8 Stone', '3/8" to 1/2"', 'Angular, clean', '1.35 tons', 'Decorative landscaping chips, permeable paver bedding'],
            ['Road Base (Crusher Run)', '3/4" down to fine dust', 'Angular with dust', '1.60 tons', 'Interlocking paver patio base, asphalt sub-base, heavy driveways'],
            ['Pea Gravel', '3/8" rounded', 'Smooth, rounded', '1.35 tons', 'Walkways, playgrounds, fire pit seating patios, pipe bedding'],
            ['Decomposed Granite', '1/4" down to fines', 'Crushed decomposed rock', '1.55 tons', 'European pathway walks, tree surrounds, rustic trails'],
          ],
        },
      },
    ],
    faq: [
      {
        question: 'What is the best gravel size for a residential driveway?',
        answer: 'For a new driveway, a 4" to 6" base of Crusher Run (dense grade with dust) compacted thoroughly, topped with a 2" layer of #57 angular crushed stone (1/2" to 1") provides optimal traction, drainage, and load support.',
      },
      {
        question: 'Why does crusher run weigh more than clean #57 stone?',
        answer: 'Clean #57 stone has void spaces between angular rocks. Crusher run contains fine rock dust that fills all void spaces, making it denser and heavier (approx. 1.60 tons/yd³ vs 1.40 tons/yd³).',
      },
    ],
  },

  'raised-bed-soil-mix-guide': {
    id: 'raised-bed-soil-mix-guide',
    slug: 'raised-bed-soil-mix-guide',
    title: "Raised Garden Bed Soil Mix Guide: Mel's Mix vs. Topsoil-Compost Ratios (4×4 & 4×8 Beds)",
    metaTitle: "Raised Bed Soil Mix Guide: Mel's Mix vs Topsoil Ratios & Cubic Yards",
    metaDescription: 'Learn the best soil ratios for raised vegetable beds, exact cubic yard and 2 cu ft bag counts for 4×4 and 4×8 beds, and how settling affects your order.',
    category: 'construction',
    categoryLabel: 'Soil & Garden Beds',
    readTime: '7 min read',
    calculatorId: 'raised_bed_soil',
    calculatorName: 'Raised Bed Soil Calculator',
    summary: 'Filling a raised garden bed with pure bagged topsoil or pure compost creates drainage problems and rapid compaction. Blending screened loam, aged organic compost, and coarse aeration media gives vegetable roots loose structure and steady moisture retention.',
    keyTakeaways: [
      'Classic 4×8 Bed at 12" Deep: Needs 32 cubic feet (1.19 cubic yards, or 16 two-cu-ft bags).',
      'Classic 4×4 Bed at 12" Deep: Needs 16 cubic feet (0.59 cubic yards, or 8 two-cu-ft bags).',
      'Balanced Garden Blend (50/30/20): 50% screened topsoil, 30% screened compost, 20% coarse perlite or vermiculite.',
      "Square-Foot Mel's Mix (1/3 Split): Equal thirds (33.3%) blended compost, peat moss or coco coir, and coarse vermiculite.",
      'Settling Rule: Organic compost settles 10% to 15% after the first three heavy rainfalls or deep waterings.',
    ],
    content: [
      {
        heading: '1. Standard Raised Bed Volume Reference Table',
        text: [
          'Before buying bulk yardage or palletized soil bags, calculate internal bed dimensions (length × width × fill height). Most growers stop 1 to 2 inches below the timber rim to leave room for summer straw mulch and prevent runoff during watering.',
        ],
        table: {
          headers: ['Bed Size', 'Fill Depth', 'Exact Volume (cu ft)', 'Bulk Order (cu yd)', '2 cu ft Bags Needed'],
          rows: [
            ['4 ft × 4 ft', '10 inches', '13.3 cu ft', '0.49 yd³', '7 bags'],
            ['4 ft × 4 ft', '12 inches', '16.0 cu ft', '0.59 yd³', '8 bags'],
            ['4 ft × 8 ft', '10 inches', '26.7 cu ft', '0.99 yd³', '14 bags'],
            ['4 ft × 8 ft', '12 inches', '32.0 cu ft', '1.19 yd³', '16 bags'],
            ['4 ft × 8 ft', '18 inches', '48.0 cu ft', '1.78 yd³', '24 bags'],
            ['3 ft × 6 ft', '12 inches', '18.0 cu ft', '0.67 yd³', '9 bags'],
          ],
        },
        callout: {
          title: 'Quick 4×8 Bed Formula (12" Deep)',
          body: '4 ft × 8 ft × 1 ft = 32 cu ft → 32 ÷ 27 = 1.19 cu yd (Add 10% settling = 1.30 cu yd)',
        },
      },
      {
        heading: '2. Comparing Topsoil-Compost Blends vs. Soil-Less Mixes',
        text: [
          'For 12-inch to 24-inch deep beds sitting directly over native lawn soil, a 50% screened topsoil / 30% compost / 20% coarse drainage blend is far cheaper than soil-less mixes and prevents excessive shrinkage.',
          'For shallow 6-inch beds placed over concrete patios, decks, or weed-barrier fabric, a lighter soil-less blend (compost, coco coir/peat, and coarse vermiculite) avoids mineral clay crusting and keeps rooftop or deck loads manageable.',
          'Avoid filling tall 24-inch metal beds all the way to the bottom with expensive potting soil: use 6 to 8 inches of clean fallen logs, untreated branches, and coarse mulch in the bottom third (Hugelkultur method) and reserve rich soil blend for the top 14 to 16 inches.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I fill a raised garden bed with 100% topsoil?',
        answer: 'No. Pure topsoil compacts densely inside enclosed frames once watered, starving root systems of oxygen. Blending at least 30% aged compost and 10%–20% coarse aeration keeps the bed friable for years.',
      },
      {
        question: 'How many bags of soil do I need for two 4×8 raised beds at 12 inches deep?',
        answer: 'Each 4×8×1 ft bed holds 32 cubic feet. Two beds require 64 cubic feet total—which equals 32 bags of 2 cu ft soil or 2.37 cubic yards of bulk garden mix.',
      },
    ],
  },

  'retaining-wall-drainage-and-base-guide': {
    id: 'retaining-wall-drainage-and-base-guide',
    slug: 'retaining-wall-drainage-and-base-guide',
    title: 'Retaining Wall Base Trench & Drainage Backfill Guide: Burying the First Course & #57 Stone',
    metaTitle: 'Retaining Wall Block, Base Gravel & Drainage Backfill Guide',
    metaDescription: 'Calculate retaining wall blocks, capstones, compacted road base trench gravel, and 12-inch #57 washed drainage stone backfill to prevent hydrostatic wall failure.',
    category: 'construction',
    categoryLabel: 'Masonry & Hardscaping',
    readTime: '7 min read',
    calculatorId: 'retaining_wall',
    calculatorName: 'Retaining Wall & Backfill Calculator',
    summary: 'Most residential retaining walls fail not because the concrete blocks break, but because trapped groundwater builds hydrostatic pressure behind the wall or frost heaves an uncompacted trench. Proper base burial and clean angular backfill stone eliminate both failure modes.',
    keyTakeaways: [
      'Buried Starter Course: Always embed at least 10% of the exposed wall height—minimum 1 full course (4" to 6")—below finished grade.',
      'Leveling Trench Pad: Excavate 6 inches deeper than the buried block and compact 6 inches of dense Crusher Run / Road Base.',
      '12-Inch Drainage Chimney: Fill a minimum 12-inch wide vertical zone directly behind all courses with clean washed #57 angular stone (never pea gravel or dirt).',
      'Geotextile Separation: Line the soil-to-gravel interface with non-woven filter fabric so clay silt cannot wash into and clog your drainage stone.',
    ],
    content: [
      {
        heading: '1. Calculating Total Wall Blocks Including the Buried Course',
        text: [
          'Homeowners frequently measure only the visible wall height above the lawn and come up one full course short on delivery day. Always add one buried base course (typically 4 to 8 inches depending on block spec) before dividing by block height.',
          'Example: For a 30-foot-long wall standing 32 inches above grade using standard 16" wide × 6" tall blocks, add 6 inches buried depth (38 inches total height ≈ 6.3 courses → round to 7 courses × 23 blocks per row = 161 wall blocks plus 23 capstones).',
        ],
        table: {
          headers: ['Wall Layer Component', 'Recommended Material', 'Standard Width / Depth', 'Bulk Weight Reference'],
          rows: [
            ['Compacted Base Trench', 'Crusher Run / Road Base (21A)', '24" wide × 6" compacted', '~1.60 tons / cu yd'],
            ['Leveling Bed (Optional)', 'Clean Coarse Bedding Sand', '24" wide × 1" thick', '~1.35 tons / cu yd'],
            ['Drainage Backfill Chimney', 'Washed #57 Angular Limestone', '12" wide behind full wall height', '~1.40 tons / cu yd'],
            ['Top Cap Sealant', '12" Cap Soil Cover', 'Top 4" to 6" above filter fabric', '~1.15 tons / cu yd'],
          ],
        },
      },
      {
        heading: '2. Why Clean #57 Stone Is Mandatory Behind Retaining Walls',
        text: [
          'Backfilling directly behind concrete block walls with excavated clay or topsoil holds rainwater against the block faces. Saturated clay expands in freeze-thaw cycles and exerts hundreds of pounds of lateral force per linear foot.',
          'Washed #57 crushed stone (1/2" to 1" angular rock with zero fines) provides 40% open void space, dropping rainwater immediately down to a perforated 4-inch drain tile installed at the base of the trench.',
        ],
        callout: {
          title: 'Backfill Volume Rule (12" Chimney)',
          body: 'Wall Length (ft) × Total Height (ft) × 1 ft Wide ÷ 27 = Cubic Yards of #57 Drainage Stone',
        },
      },
    ],
    faq: [
      {
        question: 'How tall can I build a gravity retaining wall without an engineer?',
        answer: 'Most residential municipal codes allow unreinforced segmented gravity walls up to 3 or 4 feet total height (including the buried course). Taller walls or walls supporting driveways require geogrid reinforcement layers and stamped structural engineering.',
      },
      {
        question: 'Can I use pea gravel behind a retaining wall?',
        answer: 'Avoid pea gravel. Because pea gravel is round, it acts like ball bearings under lateral earth pressure and settles unpredictably. Angular #57 crushed stone interlocks tightly while still draining rapidly.',
      },
    ],
  },

  'fence-post-concrete-and-frost-depth-guide': {
    id: 'fence-post-concrete-and-frost-depth-guide',
    slug: 'fence-post-concrete-and-frost-depth-guide',
    title: 'Fence Post Concrete & Frost Line Depth Guide: 4×4 & 6×6 Post Hole Volume Math',
    metaTitle: 'Fence Post Concrete Calculator Guide: Bags per Post & Frost Depth',
    metaDescription: 'Calculate exact 50-lb, 60-lb, and 80-lb concrete bags per fence post hole using cylinder displacement math, frost-line depths, and gravel drainage bases.',
    category: 'construction',
    categoryLabel: 'Fencing & Concrete',
    readTime: '6 min read',
    calculatorId: 'fence_post',
    calculatorName: 'Fence Post & Concrete Calculator',
    summary: 'Setting a 6-foot privacy fence requires accurate hole sizing so wind load and winter frost heave never lean your fence line. Subtracting the displaced wood post volume from the cylindrical hole prevents buying 20% to 30% too much concrete.',
    keyTakeaways: [
      '1/3 Burial Rule: Bury at least one-third of the total post length (24" to 30" deep for a 6-ft fence; 36" to 42" in northern frost zones).',
      'Hole Diameter Rule: Dig hole diameter equal to 3× the post width (10" to 12" diameter for a 4×4 post; 12" to 14" for a 6×6 gate post).',
      'Drainage Cushion: Place 4 to 6 inches of clean #57 crushed gravel at the bottom of the hole before setting the post to prevent end-grain rot.',
      'Typical Yield: A 10" wide × 24" deep hole with a 4×4 post needs ~1.6 bags of 50-lb fast-set concrete or ~1.2 bags of 80-lb concrete.',
    ],
    content: [
      {
        heading: '1. Concrete Bags Required per Fence Post Hole',
        text: [
          'To calculate concrete accurately, compute the cylinder volume (π × radius² × concrete depth) and subtract the submerged wood post volume (3.5" × 3.5" × concrete depth for a nominal 4×4 post). Leave the top 2 inches of soil space if grass will grow right up to the post, or crown concrete slightly above grade to shed rain away from wood.',
        ],
        table: {
          headers: ['Hole Size (Dia × Concrete Depth)', '4×4 Post Net Vol.', '50-lb Fast-Set Bags', '60-lb Standard Bags', '80-lb Standard Bags'],
          rows: [
            ['8" × 24" deep', '0.53 cu ft', '1.4 bags (plan 2)', '1.2 bags', '0.9 bags'],
            ['10" × 24" deep', '0.92 cu ft', '2.5 bags', '2.1 bags', '1.6 bags'],
            ['10" × 30" deep', '1.15 cu ft', '3.1 bags', '2.6 bags', '1.9 bags'],
            ['12" × 36" deep (Frost)', '2.10 cu ft', '5.6 bags', '4.7 bags', '3.5 bags'],
          ],
        },
      },
      {
        heading: '2. Dry-Pour Fast-Setting vs. Wet-Mixed Concrete',
        text: [
          'Fast-setting 50-lb fence post mixes can be dry-poured around a braced post and saturated with water per bag instructions—ideal for standard line posts in sandy or loamy soils.',
          'For heavy double-driveway gate posts (6×6 posts), corner tension posts, or extremely dry clay ground, pre-mixing 80-lb structural concrete in a wheelbarrow ensures 4,000 PSI cure strength with zero dry pockets.',
        ],
        callout: {
          title: 'Standard 6-Foot Privacy Fence Spacing (8 ft On-Center)',
          body: 'Posts Needed = (Total Linear Feet ÷ 8) + 1 End Post + Extra Gate/Corner Posts',
        },
      },
    ],
    faq: [
      {
        question: 'How deep should I dig fence post holes in cold climates?',
        answer: 'In freezing climates, dig below your local frost line—typically 36 to 48 inches deep—so freezing ground moisture cannot grip and jack the concrete plug upward during winter thaws.',
      },
      {
        question: 'Should concrete go all the way to the bottom of a wood post?',
        answer: 'Putting 4 to 6 inches of clean crushed gravel at the bottom allows water traveling down the post grain to drain into the soil rather than sitting inside a sealed concrete cup.',
      },
    ],
  },

  'french-drain-gravel-and-pipe-guide': {
    id: 'french-drain-gravel-and-pipe-guide',
    slug: 'french-drain-gravel-and-pipe-guide',
    title: 'French Drain Gravel & Trench Volume Guide: Why Washed #57 Stone Prevents Clogging',
    metaTitle: 'French Drain Gravel Calculator Guide: Trench Sizing & Pipe Slope',
    metaDescription: 'Calculate cubic yards and tons of washed #57 drainage gravel for perimeter and yard French drains after deducting 4-inch perforated pipe displacement.',
    category: 'construction',
    categoryLabel: 'Drainage & Aggregates',
    readTime: '6 min read',
    calculatorId: 'crushed_stone',
    calculatorName: 'Crushed Stone & Drainage Gravel Calculator',
    summary: 'A French drain moves standing yard water or foundation runoff through an open-void gravel envelope into a sloped perforated pipe. Ordering unwashed gravel containing stone dust will turn the trench into concrete within two seasons.',
    keyTakeaways: [
      'Use Washed Angular Stone Only: Always specify washed #57 limestone or granite (3/4" clean stone). Never use crusher run, road base, or pea gravel.',
      'Standard Yard Trench: 12 inches wide × 18 inches deep with a 4-inch perforated pipe needs ~0.049 cu yd per linear foot (~4.9 cu yd per 100 ft).',
      'Minimum Gravity Slope: Slope the trench bottom at least 1% (1/8 inch drop per linear foot, or 1 inch every 8 feet) toward daylight.',
      'Wrap the Trench, Not Just the Pipe: Line the trench walls with non-woven needle-punched geotextile fabric and fold it cleanly over the gravel top like a burrito.',
    ],
    content: [
      {
        heading: '1. Gravel Volume per 50 and 100 Linear Feet of Trench',
        text: [
          'A 4-inch corrugated or SDR-35 perforated pipe displaces roughly 0.087 cubic feet of gravel per linear foot. Accounting for pipe displacement keeps you from ordering extra surplus rock on long 150-foot perimeter runs.',
        ],
        table: {
          headers: ['Trench Dimensions (W × D)', 'Pipe Diameter', 'Net Gravel / 50 ft Run', 'Net Gravel / 100 ft Run', 'Weight (#57 @ 1.4 t/yd³)'],
          rows: [
            ['10" wide × 12" deep', '4" pipe', '1.38 cu yd', '2.75 cu yd', '3.85 US tons / 100 ft'],
            ['12" wide × 18" deep', '4" pipe', '2.62 cu yd', '5.23 cu yd', '7.32 US tons / 100 ft'],
            ['12" wide × 24" deep', '4" pipe', '3.54 cu yd', '7.09 cu yd', '9.93 US tons / 100 ft'],
            ['18" wide × 24" deep (Heavy)', '4" or 6" pipe', '5.39 cu yd', '10.78 cu yd', '15.09 US tons / 100 ft'],
          ],
        },
        callout: {
          title: 'Quick Trench Gravel Formula',
          body: '[(Trench W ft × Gravel Depth ft) − 0.087 sq ft Pipe] × Run Length ft ÷ 27 = Cubic Yards',
        },
      },
      {
        heading: '2. Burrito-Wrap Filter Fabric Installation Sequence',
        text: [
          'Lay non-woven 4 oz geotextile drainage fabric directly inside the bare soil trench before pouring any stone. Add a 2-inch clean #57 bedding layer, seat the 4-inch pipe with holes facing downward (4 o’clock and 8 o’clock positions), fill to 2 inches below grade with #57 stone, fold the fabric flaps over the top, and finish with 2 inches of sod or decorative river rock.',
        ],
      },
    ],
    faq: [
      {
        question: 'Should holes in a French drain pipe face up or down?',
        answer: 'Install rigid perforated pipe with the two rows of holes facing downward (at the 4 and 8 o’clock positions). Groundwater rises from the bottom of the gravel bed into the pipe and flows away cleanly before reaching full trench height.',
      },
      {
        question: 'How much stone does a 100-foot French drain need?',
        answer: 'A typical 12-inch wide by 18-inch deep yard trench (filled to 16 inches of stone around a 4-inch pipe) requires right around 4.6 to 5.2 cubic yards—or roughly 6.5 to 7.3 US tons of washed #57 stone.',
      },
    ],
  },

  'sod-installation-and-lawn-prep-guide': {
    id: 'sod-installation-and-lawn-prep-guide',
    slug: 'sod-installation-and-lawn-prep-guide',
    title: 'Sod Roll & Pallet Measurement Guide: Measuring Irregular Lawns & Soil Prep Depth',
    metaTitle: 'Sod Calculator Guide: Pallets, 2×5 Rolls & Lawn Soil Prep',
    metaDescription: 'Learn how many sq ft are on a sod pallet (450 vs 500 sq ft), how to measure curved lawns with 5–10% cutting waste, and how much topsoil to till underneath.',
    category: 'construction',
    categoryLabel: 'Lawn & Turfgrass',
    readTime: '6 min read',
    calculatorId: 'sod_turf',
    calculatorName: 'Sod & Turf Pallet Calculator',
    summary: 'Freshly harvested sod perishes rapidly if left stacked on a pallet in warm weather, so ordering the exact pallet and roll count—and having your 2-inch topsoil base graded beforehand—ensures fast rooting and zero dry seams.',
    keyTakeaways: [
      'Standard Sod Roll: Most commercial turf farms cut 2 ft × 5 ft rolls (10 sq ft each) or 16" × 24" slabs (2.67 sq ft each).',
      'Standard Pallet Size: Cool-season fescue/bluegrass pallets typically hold 450 or 500 sq ft; warm-season Bermuda/St. Augustine pallets often hold 450 sq ft.',
      'Waste Allowance: Order +5% extra for rectangular yards and +10% extra for curved garden borders or tree-ring cutouts.',
      'Weight Warning: A full 450 sq ft pallet of damp sod weighs 1,800 to 2,500 pounds—too heavy for a half-ton pickup truck.',
    ],
    content: [
      {
        heading: '1. Sod Pallet & Roll Coverage Chart',
        text: [
          'Always call your local turf farm to verify exact pallet square footage before ordering, because regional pallet sizes vary between 400, 450, 500, and 600 sq ft.',
        ],
        table: {
          headers: ['Lawn Area (sq ft)', 'With 8% Cutting Waste', '2×5 ft Rolls (10 sq ft)', '450 sq ft Pallets', '500 sq ft Pallets'],
          rows: [
            ['1,000 sq ft', '1,080 sq ft', '108 rolls', '2.4 pallets (2 + 18 rolls)', '2.2 pallets (2 + 8 rolls)'],
            ['2,500 sq ft', '2,700 sq ft', '270 rolls', '6 pallets', '5.4 pallets'],
            ['5,000 sq ft', '5,400 sq ft', '540 rolls', '12 pallets', '10.8 pallets (11 pallets)'],
            ['10,000 sq ft', '10,800 sq ft', '1,080 rolls', '24 pallets', '21.6 pallets (22 pallets)'],
          ],
        },
      },
      {
        heading: '2. Sub-Base Soil Prep & Watering Timeline',
        text: [
          'Before delivery arrives, rototill hard clay 3 to 4 inches deep, spread 1 to 2 inches of screened topsoil/compost blend, and grade the soil 1 inch below walkways and driveways so finished sod (approx. 3/4" soil pad thickness) sits flush with concrete edges.',
          'Lay sod in a staggered brick pattern (staggering end seams), tightly butted without overlapping edges, then roll with a water-filled lawn roller and water immediately so soil underneath is moist 3 inches deep.',
        ],
        callout: {
          title: 'Pre-Sod Topsoil Prep Formula (2" Depth)',
          body: 'Lawn Sq Ft × (2 ÷ 12) ÷ 27 = Cubic Yards of Screened Topsoil Needed Underneath',
        },
      },
    ],
    faq: [
      {
        question: 'How long can sod sit on a pallet before laying it?',
        answer: 'Install sod within 24 hours of harvest in spring/fall, and within 8 to 12 hours in summer heat. Stacked turf traps heat inside the pallet center and begins yellowing or molding rapidly.',
      },
      {
        question: 'Can I pick up one pallet of sod in a Ford F-150 or half-ton pickup?',
        answer: 'Usually not safely. A damp 450 to 500 sq ft pallet weighs 1,800 to 2,500+ lbs, exceeding the payload rating of most standard half-ton trucks. Schedule farm delivery or take two trips.',
      },
    ],
  },

  'topsoil-vs-compost-vs-fill-dirt-guide': {
    id: 'topsoil-vs-compost-vs-fill-dirt-guide',
    slug: 'topsoil-vs-compost-vs-fill-dirt-guide',
    title: 'Topsoil vs. Compost vs. Fill Dirt: How to Choose & Calculate Bulk Yardage',
    metaTitle: 'Topsoil vs Compost vs Fill Dirt Guide: Weight, Depth & Ordering Tips',
    metaDescription: 'Understand the exact difference between screened topsoil, organic compost, and clean fill dirt, including bulk density per cubic yard and grading compaction allowances.',
    category: 'construction',
    categoryLabel: 'Soil & Grading',
    readTime: '6 min read',
    calculatorId: 'topsoil_calc',
    calculatorName: 'Topsoil & Dirt Calculator',
    summary: 'Ordering fill dirt when you meant topsoil—or dumping 4 inches of pure compost under new grass—are two of the costliest mistakes in yard renovation. Knowing each soil layer’s mineral profile, weight, and compaction factor keeps your yard healthy and level.',
    keyTakeaways: [
      'Fill Dirt (~1.25–1.35 tons/yd³): Clean subsoil with zero organic matter. Used strictly beneath 4"+ of topsoil to fill deep holes, trenches, and raise yard grades.',
      'Screened Topsoil (~1.10–1.20 tons/yd³): Mineral loam + sand/silt sifted to remove rocks. Best for 2"–6" lawn beds, seeding, and sod preparation.',
      'Aged Compost (~0.55–0.75 tons/yd³): Nutrient-rich decomposed humus. Apply 1/4" to 1/2" as lawn topdressing or mix 25%–35% into topsoil.',
      'Compaction Difference: Heavy fill dirt compacts 15% to 20% when tamped in lifts; screened topsoil settles roughly 10%.',
    ],
    content: [
      {
        heading: '1. Side-by-Side Soil Weight, Depth & Use Comparison',
        text: [
          'Always verify whether your landscape supply yard sells by the cubic yard (volume) or by the US ton (weight), because compost weighs almost half as much per yard as dense clay fill dirt.',
        ],
        table: {
          headers: ['Soil Type', 'Density (Tons/yd³)', 'Compaction Allowance', '40-lb Bags per Cu Yd', 'Correct Application'],
          rows: [
            ['Clean Fill Dirt', '1.30 tons/yd³', '+15% to 20%', '65 bags (usually bulk only)', 'Filling holes >6" deep, raising foundations, grading low spots'],
            ['Screened Topsoil', '1.15 tons/yd³', '+10%', '54 to 58 bags', 'Lawn seeding, pre-sod base (2"–4"), general planting beds'],
            ['50/50 Topsoil-Compost', '0.95 tons/yd³', '+10% to 12%', '45 bags', 'New flower borders, vegetable beds, ornamental shrubs'],
            ['Screened Compost', '0.65 tons/yd³', '+15%', '27 one-cu-ft bags', '1/4"–1/2" turf topdressing, amending heavy clay or sandy soil'],
          ],
        },
      },
      {
        heading: '2. Why You Should Never Bury Organic Compost Deep Under Patios or Foundations',
        text: [
          'Organic matter decomposes over years and shrinks in volume. Placing topsoil or compost underneath concrete slabs, retaining walls, or deep yard fills creates future sinkholes as organic fibers rot.',
          'Always place clean inorganic fill dirt in compacted 4-inch lifts for structural grading, then finish the top 3 to 4 inches with screened topsoil for grass growth.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much area does 1 cubic yard of topsoil cover?',
        answer: 'One cubic yard covers 324 sq ft at 1 inch deep, 162 sq ft at 2 inches deep, 108 sq ft at 3 inches deep, and 81 sq ft at 4 inches deep.',
      },
      {
        question: 'How many 40-lb bags of topsoil equal 1 cubic yard?',
        answer: 'A typical 40-lb retail topsoil bag holds ~0.50 to 0.75 cubic feet depending on moisture content, meaning it takes roughly 36 to 54 bags to equal 1 cubic yard (27 cu ft).',
      },
    ],
  },

  'grass-seed-new-lawn-vs-overseeding-guide': {
    id: 'grass-seed-new-lawn-vs-overseeding-guide',
    slug: 'grass-seed-new-lawn-vs-overseeding-guide',
    title: 'New Lawn Seeding vs. Overseeding Guide: Pound Rates by Grass Species',
    metaTitle: 'Grass Seed Coverage Guide: New Lawn vs Overseeding Lbs per 1,000 Sq Ft',
    metaDescription: 'Exact grass seed application rates in pounds per 1,000 sq ft for Tall Fescue, Kentucky Bluegrass, Perennial Ryegrass, and Bermuda across new lawns and overseeding.',
    category: 'construction',
    categoryLabel: 'Lawn & Turfgrass',
    readTime: '5 min read',
    calculatorId: 'grass_seed',
    calculatorName: 'Grass Seed Coverage Calculator',
    summary: 'Seed size varies dramatically across turf varieties—a pound of fine Kentucky Bluegrass contains over 2 million seeds, while a pound of Tall Fescue holds only ~225,000 seeds. Using one generic rate either starves thin fescue lawns or suffocates bluegrass.',
    keyTakeaways: [
      'Bare Soil New Lawn vs. Overseeding: Overseeding existing turf requires exactly 50% of the bare-ground seeding rate.',
      'Tall Fescue Needs Heavy Seed: 6 to 8 lbs per 1,000 sq ft for new lawns (3 to 4 lbs for fall overseeding).',
      'Kentucky Bluegrass Is Tiny: Only 2 to 3 lbs per 1,000 sq ft for new lawns (1 to 1.5 lbs for overseeding).',
      'Half-Rate Criss-Cross Pass: Set your spreader to half the target setting and walk North-South, then East-West for even coverage with zero stripes.',
    ],
    content: [
      {
        heading: '1. Official Seed Coverage Rates per 1,000 Square Feet',
        text: [
          'Check your seed bag label first for coated vs. uncoated seed: lime or fertilizer coatings can account for 30% to 50% of bag weight, requiring slightly higher application rates.',
        ],
        table: {
          headers: ['Grass Variety', 'Climate Zone', 'New Bare Lawn (lbs / 1,000 sq ft)', 'Overseeding (lbs / 1,000 sq ft)', 'Typical Germination'],
          rows: [
            ['Tall Fescue (Turf-Type)', 'Cool / Transition', '6 – 8 lbs', '3 – 4 lbs', '7 – 14 days'],
            ['Kentucky Bluegrass', 'Cool Northern', '2 – 3 lbs', '1 – 1.5 lbs', '14 – 28 days'],
            ['Perennial Ryegrass', 'Cool / Coastal', '7 – 9 lbs', '3.5 – 4.5 lbs', '5 – 10 days'],
            ['Fine Fescue (Shade)', 'Cool / Shaded', '4 – 5 lbs', '2 – 2.5 lbs', '7 – 14 days'],
            ['Bermuda (Hulled)', 'Warm Southern', '2 – 3 lbs', '1 – 1.5 lbs', '10 – 14 days'],
            ['Zoysia', 'Warm / Transition', '2 – 3 lbs', '1 – 1.5 lbs', '14 – 21 days'],
          ],
        },
        callout: {
          title: 'Simple Total Seed Weight Formula',
          body: '(Lawn Area Sq Ft ÷ 1,000) × Species Rate (lbs/1,000) = Total Pounds of Grass Seed',
        },
      },
      {
        heading: '2. Why Seed-to-Soil Contact Matters More Than Extra Seed',
        text: [
          'Over-applying seed above recommended maximums causes seedlings to compete for water and sunlight, encouraging damping-off fungal disease. Instead, core-aerate compacted lawns before fall overseeding, lightly rake seed into the top 1/4 inch of soil, and keep the top 1/2 inch damp with light twice-daily misting until germination.',
        ],
      },
    ],
    faq: [
      {
        question: 'How many pounds of Tall Fescue seed do I need for 5,000 sq ft?',
        answer: 'For bare soil seeding at 7 lbs per 1,000 sq ft, 5,000 sq ft requires 35 lbs of Tall Fescue seed. For fall overseeding into existing grass at 3.5 lbs per 1,000 sq ft, you need 17.5 lbs (a 20-lb bag).',
      },
      {
        question: 'When is the best time to overseed cool-season lawns?',
        answer: 'Late summer to early fall (late August through September in northern states) when soil temperatures sit between 55°F and 70°F and weed competition slows down.',
      },
    ],
  },

  'pine-straw-vs-hardwood-mulch-guide': {
    id: 'pine-straw-vs-hardwood-mulch-guide',
    slug: 'pine-straw-vs-hardwood-mulch-guide',
    title: 'Pine Straw Bales vs. Bulk Hardwood Mulch: Slope Hold, Coverage & Cost Guide',
    metaTitle: 'Pine Straw Bale Calculator Guide: Coverage per Bale vs Mulch',
    metaDescription: 'Compare standard square pine straw bales (~38 sq ft) and jumbo longleaf bales (~65 sq ft) against shredded hardwood mulch for steep slopes and acid-loving plants.',
    category: 'construction',
    categoryLabel: 'Mulch & Ground Cover',
    readTime: '5 min read',
    calculatorId: 'pine_straw',
    calculatorName: 'Pine Straw Bale Calculator',
    summary: 'Pine needles interlock naturally like thatch, staying firmly anchored on steep residential slopes where bark mulch floats away in heavy rainstorms. Calculating bales accurately depends on whether you buy standard square bales or longleaf jumbo rolls.',
    keyTakeaways: [
      'Standard Slash Pine Bale (12"×14"×26"): Covers 35 to 40 sq ft at a fluffed 2.5" to 3" installed depth.',
      'Longleaf Jumbo Bale / Roll: Covers 60 to 70 sq ft at 3" depth with longer, redder needles that last 12+ months.',
      'Slope Advantage: Pine straw resists washout on 20°+ embankments without edging.',
      'Acid-Loving Landscapes: Ideal around azaleas, camellias, hydrangeas, blueberries, and pine trees.',
    ],
    content: [
      {
        heading: '1. Pine Straw Bale Coverage Reference Table',
        text: [
          'Always shake and fluff compressed bales thoroughly by hand before spreading—dropping tight bricks of needles cuts coverage almost in half and suffocates shallow feeder roots.',
        ],
        table: {
          headers: ['Bed Square Footage', 'Standard Bales (38 sq ft/bale)', 'Longleaf Jumbo (65 sq ft/bale)', 'Bulk Mulch Equivalent (3" deep)'],
          rows: [
            ['250 sq ft', '7 bales', '4 bales', '2.3 cubic yards'],
            ['500 sq ft', '14 bales', '8 bales', '4.6 cubic yards'],
            ['1,000 sq ft', '27 bales', '16 bales', '9.3 cubic yards'],
            ['2,500 sq ft', '66 bales', '39 bales', '23.1 cubic yards'],
          ],
        },
        callout: {
          title: 'Pine Straw Bale Formula',
          body: 'Total Bed Sq Ft ÷ Bale Yield (38 sq ft Standard or 65 sq ft Longleaf) × 1.05 Overlap Buffer',
        },
      },
      {
        heading: '2. Tucking Edges for a Clean Landscape Border',
        text: [
          'Use a flat garden spade or edging tool to cut a 3-inch-deep V-trench along turf borders and walkways. Tuck the outer perimeter of pine needles straight down into the trench so wind and lawnmowers cannot lift loose edges.',
        ],
      },
    ],
    faq: [
      {
        question: 'Does pine straw make garden soil too acidic?',
        answer: 'Fresh green pine needles are mildly acidic, but fallen brown pine straw is nearly neutral once weathered and changes soil pH only minimally at the surface—making it safe for almost all perennials and shrubs.',
      },
      {
        question: 'How many bales of pine straw equal 1 cubic yard of mulch?',
        answer: 'One cubic yard of mulch covers ~108 sq ft at 3 inches deep, which equals roughly 3 standard pine straw bales (114 sq ft) or just under 2 longleaf jumbo bales.',
      },
    ],
  },

  'quilt-backing-seam-and-binding-guide': {
    id: 'quilt-backing-seam-and-binding-guide',
    slug: 'quilt-backing-seam-and-binding-guide',
    title: 'Quilt Backing & Binding Seam Guide: 44" Pieced vs. 108" Wide-Back Yardage Math',
    metaTitle: 'Quilt Backing & Binding Yardage Guide (44" Pieced vs 108" Wide)',
    metaDescription: 'Exact formulas for horizontal vs vertical quilt backing seams on 44-inch cotton bolts, 108-inch wide-back savings, plus continuous perimeter binding strip math.',
    category: 'fabric',
    categoryLabel: 'Quilting & Textiles',
    readTime: '6 min read',
    calculatorId: 'quilt_backing',
    calculatorName: 'Quilt Backing & Binding Calculator',
    summary: 'Longarm quilters require 4 inches of extra batting and backing fabric on all four sides (adding 8 inches total to both width and length) for clamping onto frame leaders. Deciding between horizontal piecing, vertical piecing, or seamless 108-inch wide backing can save several yards per quilt.',
    keyTakeaways: [
      'Longarm Overhang Rule: Add 8" to 10" to both finished quilt width and finished quilt length (4"–5" overhang per edge).',
      '44" Bolt Usable Width: Trim selvedges down to ~40" to 42" usable width before joining backing widths with a 1/2" seam.',
      'Vertical vs. Horizontal Seam: Switching seam orientation often saves an entire quilt-length of fabric on Twin and Queen sizes.',
      '2.5" Double-Fold Binding: Total Quilt Perimeter + 16" corner/join buffer ÷ 40" usable strip length = Number of 2.5" strips.',
    ],
    content: [
      {
        heading: '1. Standard Quilt Sizes, Overhangs & Backing Yardage Comparison',
        text: [
          'The chart below assumes a 4-inch overhang on every side (+8 inches total W & L) and 42-inch usable cotton width after removing factory selvedges:',
        ],
        table: {
          headers: ['Quilt Size', 'Finished Top (W × L)', 'Backing Cut Size (+8")', '44" Pieced (2-Panel)', '108" Wide-Back Yardage'],
          rows: [
            ['Throw / Lap', '50" × 65"', '58" × 73"', '3.5 yds (Horizontal)', '1.75 yds'],
            ['Twin', '68" × 86"', '76" × 94"', '5.0 yds (Vertical)', '2.25 yds'],
            ['Queen', '90" × 100"', '98" × 108"', '8.5 yds (3-Panel)', '3.0 yds'],
            ['King', '104" × 104"', '112" × 112"', '9.5 yds (3-Panel)', '3.25 yds (side pieced)'],
          ],
        },
        callout: {
          title: 'Quick Binding Yardage Formula (2.5" Strips)',
          body: '[(2 × Width + 2 × Length + 16") ÷ 40" Usable Width] rounded up × 2.5" ÷ 36 = Yards',
        },
      },
      {
        heading: '2. Horizontal vs. Vertical Backing Seams & Directional Prints',
        text: [
          'For Twin and Full quilts around 70–78 inches wide, rotating two fabric widths horizontally often fits cleanly across the width using ~30% less fabric than two full-length vertical cuts—unless you are using a directional print that would end up sideways.',
          'Press backing seams open using a 1/2-inch seam allowance (rather than 1/4") so the backing lies flatter on a longarm frame and resists pulling open under tension.',
        ],
      },
    ],
    faq: [
      {
        question: 'How wide should quilt binding strips be cut?',
        answer: 'Most quilters cut 2.5-inch straight-grain strips folded in half lengthwise (wrong sides together) for a crisp 3/8-inch finished double-fold binding. Use 2.25-inch strips for tighter low-loft batting.',
      },
      {
        question: 'Why does a Queen quilt take 8+ yards of 44" fabric for backing?',
        answer: 'Because 98" × 108" exceeds two widths of 42" usable cotton (84"), forcing a third panel—or requiring two 108-inch vertical strips (6+ yards) plus extra cut length. Using 108-inch wide backing cuts Queen yardage down to just 3 yards seamless.',
      },
    ],
  },

  'wallpaper-pattern-repeat-and-drop-guide': {
    id: 'wallpaper-pattern-repeat-and-drop-guide',
    slug: 'wallpaper-pattern-repeat-and-drop-guide',
    title: 'Wallpaper Pattern Repeat & Drop Match Guide: Straight vs. Half-Drop Roll Counts',
    metaTitle: 'Wallpaper Roll Calculator Guide: Pattern Repeat & Half-Drop Math',
    metaDescription: 'Learn how straight match vs half-drop wallpaper pattern repeats increase roll requirements, how to deduct doors safely, and standard US single vs double roll yields.',
    category: 'fabric',
    categoryLabel: 'Wallcoverings & Decor',
    readTime: '6 min read',
    calculatorId: 'wallpaper_calc',
    calculatorName: 'Wallpaper & Pattern Repeat Calculator',
    summary: 'Generic square-foot wallpaper calculators almost always leave DIY installers one roll short at the last corner because they ignore vertical pattern repeat waste. Understanding straight match vs. half-drop repeats lets you order once from the exact same dye lot.',
    keyTakeaways: [
      'Always Order Double Rolls: Wallpaper is priced per "single roll" (~28 sq ft) but almost always packaged and sold in "double rolls" (27" × 27 ft ≈ 56–60 sq ft gross; ~45–50 sq ft usable).',
      'Straight Match Waste: Round each ceiling-height strip up to the next full multiple of the pattern repeat + 4" trim margin.',
      'Half-Drop Match Warning: Half-drop designs shift down half a pattern repeat on every alternating strip, creating up to 25%–35% more trim waste.',
      'Dye Lot Rule: Always buy 1 extra double roll from the same Run/Batch number—reordering weeks later almost always results in visible color shifts.',
    ],
    content: [
      {
        heading: '1. Standard Wallpaper Roll Dimensions & Effective Coverage',
        text: [
          'US imperial rolls and European/metric rolls use different standard widths. Check your roll label before measuring vertical strips across the wall:',
        ],
        table: {
          headers: ['Roll Standard', 'Roll Width × Length', 'Gross Area', 'Usable Area (No Repeat)', 'Usable Area (24" Repeat)'],
          rows: [
            ['US Single Roll (Pricing Unit)', '20.5" × 16.5 ft', '28.2 sq ft', '~24 sq ft', '~16 – 19 sq ft'],
            ['US Double Roll (Standard Pack)', '20.5" × 33 ft', '56.4 sq ft', '~48 sq ft', '~33 – 38 sq ft'],
            ['27" Commercial Double Roll', '27" × 27 ft', '60.8 sq ft', '~52 sq ft', '~36 – 42 sq ft'],
            ['Euro Metric Roll', '20.8" (53cm) × 32.8 ft (10m)', '57.0 sq ft', '~48 sq ft', '~34 – 38 sq ft'],
          ],
        },
        callout: {
          title: 'Drop-Count Strip Formula (Most Accurate)',
          body: 'Total Strips Needed = Wall Perimeter (in) ÷ Roll Width (in) | Effective Strip Cut = Ceiling Height + Pattern Repeat + 4"',
        },
      },
      {
        heading: '2. Should You Deduct Windows and Doors?',
        text: [
          'Never subtract small windows or narrow doorways using flat square footage: full pattern strips must still run down beside and above openings, and the cutouts rarely fit another wall cleanly with a matching pattern.',
          'Only deduct half a roll per large picture window or full double sliding patio door—and always keep remaining sealed double rolls from the same batch until installation finishes.',
        ],
      },
    ],
    faq: [
      {
        question: 'What is the difference between a straight match and a half-drop match?',
        answer: 'In a straight match, the pattern aligns horizontally at the exact same height on every adjacent strip. In a half-drop match, every second strip shifts vertically by half the pattern repeat—creating a diagonal flow across the room while requiring you to alternate cuts from two rolls or waste up to one repeat per strip.',
      },
      {
        question: 'How many double rolls do I need for a 12×12 room with 8-foot ceilings?',
        answer: 'A 12×12 room has 48 linear feet of wall perimeter (~28 strips of 20.5" paper). On 8-ft ceilings with no repeat, a 33-ft double roll yields 3 to 4 strips, meaning 7 to 8 double rolls (or 9–10 double rolls with a large 24" repeat).',
      },
    ],
  },
};

// GSC Crawled Guide Aliases
GUIDES_DATA['mulch-depth-guide'] = GUIDES_DATA['mulch-depth-and-coverage-guide'];
GUIDES_DATA['paver-calculator-guide'] = GUIDES_DATA['paver-patio-base-and-sand-depth-guide'];
