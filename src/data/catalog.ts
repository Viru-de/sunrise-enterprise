import type { BannerObjectPosition } from '../components/PageBanner';

export type Tool3DModelId =
  | 'micrometer'
  | 'caliper'
  | 'dial-indicator'
  | 'end-mill'
  | 'thread-gauge';

export interface ProductItem {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  detailedOverview: string;
  image: string;
  gallery: string[];
  verifiedTypes: string[];
  applications: string[];
  featured?: boolean;
  model3dId?: Tool3DModelId;
  cataloguePdf?: string;
}

export interface ProductCategory {
  slug: string;
  legacySlug?: string;
  name: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  detailedDescription: string;
  heroImage: string;
  bannerImage: string;
  bannerPosition?: BannerObjectPosition;
  cataloguePdf?: string;
  subItems: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: 'precision-measuring-instruments',
    name: 'Precision Measuring Instruments',
    shortTitle: 'Precision Metrology',
    seoTitle: 'Precision Measuring Instruments Supplier in Bengaluru | Sunrise Enterprises',
    seoDescription:
      'Buy micrometers, vernier calipers, bore gauges, height gauges, dial indicators, and force gauges in Bengaluru from Sunrise Enterprises.',
    summary:
      'Micrometers, vernier & digital calipers, bore gauges, height gauges, dial indicators, slip gauges, and surface tables for dimensional quality inspection.',
    detailedDescription:
      'These instruments are used across industries and technical institutions to inspect quality and dimensional accuracy with repeatable precision, selected according to the nature of inspection and tolerance requirements.',
    heroImage: '/assets/sunrise/new-scaled.webp',
    bannerImage: '/assets/sunrise/new-scaled.webp',
    bannerPosition: 'right center',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/YAMAYO-MEASURING-INSTRUMENTS.pdf',
    subItems: [
      'Micrometers',
      'Depth Measuring Instruments',
      'Hardness Testers',
      'Height Gauges',
      'Calipers',
      'Inside Dia Measuring Instruments',
      'Surface Table',
      'Slip Gauges',
      'Lever Dial / Dial Gauges',
      'Force Gauges',
    ],
  },
  {
    slug: 'carbide-cutting-tools',
    name: 'Carbide Cutting Tools',
    shortTitle: 'Carbide Cutting',
    seoTitle: 'Carbide Cutting Tools Supplier Bangalore | Solid Carbide Endmills & Inserts',
    seoDescription:
      'Solid carbide endmills, carbide drills, reamers, carbide inserts & insert holders in Bengaluru. Custom-made carbide tooling available.',
    summary:
      'Solid carbide endmills (2FL/4FL/SQ/BN), carbide drills, reamers, rougher endmills, and indexable carbide inserts for high-speed machining.',
    detailedDescription:
      'Carbide cutting tools serve demanding modern CNC machining applications where conventional HSS tools cannot meet speed or material hardness requirements. Their fine granular structure supports high cutting speeds on hardened alloys and custom-made tooling requirements.',
    heroImage: '/assets/sunrise/new3-scaled.webp',
    bannerImage: '/assets/sunrise/new3-scaled.webp',
    bannerPosition: 'right center',
    subItems: [
      'Solid Carbide Reamers',
      'Solid Carbide Endmills (2FL / 4FL / SQ / BN)',
      'Solid Carbide Drills',
      'Carbide Inserts & Insert Holders',
      'Carbide Tipped Drills',
      'Solid Carbide Rougher Endmills',
    ],
  },
  {
    slug: 'engineering-gauges',
    name: 'Engineering Gauges',
    shortTitle: 'Engineering Gauges',
    seoTitle: 'Engineering Gauges Supplier in Bangalore | Kristeel Scales & Gauges',
    seoDescription:
      'Steel scales, protractors, combination squares, feeler gauges, radius gauges, welding gauges, and CNC tool setting gauges in Bengaluru.',
    summary:
      'Handy, economical workshop and inspection gauges including steel scales, bevel protractors, feeler gauges, pitch gauges, weld gauges, and CNC setting gauges.',
    detailedDescription:
      'A practical, durable range of engineering gauges suited for moderate to high-accuracy shop-floor and laboratory inspection across manufacturing industries, training centres, and polytechnic institutes.',
    heroImage: '/assets/sunrise/1501.webp',
    bannerImage: '/assets/banners/banner_engineering_gauges.webp',
    bannerPosition: 'right center',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/KRISTEEL-ENGINEERING-GAUGES-1.pdf',
    subItems: [
      'Steel Scales & Folding Rules',
      'Steel Protractors & Universal Bevel Protractor',
      'Combination Try & Metric Squares (2PC / 4PC)',
      'Screw Pitch, Acme & Radius Gauges',
      'Feeler Gauges & Feeler Gauge Holders',
      'Welding Gauges, Hi-Lo & Pipe Pit Gauges',
      'Engineer’s Squares & Spirit Levels',
      'CNC Tool Setting & Digital Height Gauges',
    ],
  },
  {
    slug: 'inspection-thread-plain-gauges',
    name: 'Inspection Thread & Plain Gauges',
    shortTitle: 'Thread & Plain Gauges',
    seoTitle: 'Thread Plug & Plain Ring Gauges Supplier Bangalore | Sunrise Enterprises',
    seoDescription:
      'Go / No-Go thread plug gauges, thread ring gauges, plain plug gauges, snap gauges, and air gauge units in Bengaluru.',
    summary:
      'Go & No-Go thread plug and ring gauges, plain plug/ring gauges, adjustable & fixed snap gauges, measuring pins, and air gauge units.',
    detailedDescription:
      'Designed for inspection departments to verify shaft and bore threads and plain diameters against Go and No-Go tolerance limits. Manufactured across standard and customer-specified tolerances.',
    heroImage: '/assets/sunrise/thread-plug-ring-gauges_10770193_250x250.webp',
    bannerImage: '/assets/banners/banner_thread_gauges.webp',
    bannerPosition: 'right center',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/UNITY-AIM-THREAD-INSPECTION-ENGINEERING-TOOLS.pdf',
    subItems: [
      'Thread Plug Gauge',
      'Thread Ring Gauge',
      'Plain Plug Gauge',
      'Plain Ring Gauge',
      'Measuring Pins',
      'Adjustable Snap Gauge',
      'Fixed Snap Gauge',
      'Comparator Stand',
      'Dial Snap Gauge',
      '3 Wire / 2 Wire Thread Measuring Unit',
      'Air Gauge Unit',
    ],
  },
  {
    slug: 'hss-cutting-tools',
    name: 'HSS Cutting Tools',
    shortTitle: 'HSS Cutting',
    seoTitle: 'HSS Cutting Tools Supplier Bangalore | Drills, Taps, Reamers & Endmills',
    seoDescription:
      'High Speed Steel twist drills, ground thread taps, reamers, slitting saws, milling cutters, and HSS tool bits in Bengaluru.',
    summary:
      'High-hardness (above HRC 60) HSS twist drills, ground thread taps & dies, reamers, slitting saws, milling cutters, and lathe tool bits.',
    detailedDescription:
      'High-Speed Steel (HSS) cutting tools retain hardness and abrasion resistance at elevated cutting temperatures, serving general engineering, lathe machining, and semi-finished to finished component production.',
    heroImage: '/assets/sunrise/new5-scaled.webp',
    bannerImage: '/assets/sunrise/new5-scaled.webp',
    bannerPosition: 'right center',
    subItems: [
      'Centre Drills',
      'Ground Thread Taps & Dies',
      'Reamers',
      'HSS Slitting Saw',
      'Endmills',
      'Tungsten Carbide Rotary Burr',
      'Twist Drills',
      'Milling Cutters',
      'HSS & Bimetallic Hacksaw',
      'HSS Tool Bits',
    ],
  },
  {
    slug: 'deburring-tools',
    name: 'Deburring Tools',
    shortTitle: 'Deburring Tools',
    seoTitle: 'Deburring Tools Supplier Bengaluru | CP Grat-Ex Burr Removal Kits',
    seoDescription:
      'CP Grat-Ex hand deburring tools, sheet/rib deburrers, countersink tools, replaceable blades, and key-way slot deburrer sets in Bengaluru.',
    summary:
      'Fast, economical hand burr removal tools including handle deburrers, sheet & rib deburrers, countersinks, replaceable blades, and key-way slot kits.',
    detailedDescription:
      'Machined edges frequently leave residual burrs that manual filing removes slowly and unevenly. Hand deburring tools deliver fast, uniform edge finishing across metals, plastics, and sheet-metal edges.',
    heroImage: '/assets/sunrise/51-scaled.webp',
    bannerImage: '/assets/sunrise/51-scaled.webp',
    bannerPosition: 'right center',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/CP-DEBURRING-TOOLS.pdf',
    subItems: [
      'Deburring Tools with Handles',
      'Sheet / Rib Deburrer Set',
      'Countersink Tools',
      'Deburring Tool Kits',
      'Rigid Deburring Tool',
      'V-Shaped Sheet / Rib Deburrer',
      'Deburring Blades',
      'Key-Way-Slot Deburrer Set',
      'Scraper Handles & Holders',
    ],
  },
  {
    slug: 'torque-tool-accessories',
    legacySlug: 'torque-tool-accessories',
    name: 'Torque Tools & Accessories',
    shortTitle: 'Torque Tools',
    seoTitle: 'Torque Wrench & Torque Tools Supplier Bangalore | Sunrise Enterprises',
    seoDescription:
      'Click-type torque wrenches, digital torque wrenches, torque screwdrivers, torque multipliers, and impact sockets in Bengaluru.',
    summary:
      'Click-type, dial-indicating, and digital torque wrenches, interchangeable head wrenches, torque screwdrivers, multipliers, and impact sockets.',
    detailedDescription:
      'Engineered to apply exact fastener torque and prevent under- or over-tightening on critical mechanical and automotive assemblies, supporting proper bolt tension and structural loading.',
    heroImage: '/assets/sunrise/new2-scaled.webp',
    bannerImage: '/assets/sunrise/new2-scaled.webp',
    bannerPosition: 'right center',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ECLATORQ-DIGITAL-TORQUE-WRENCH.pdf',
    subItems: [
      'Click Type Torque Wrench',
      'Interchangeable Head Torque Wrench',
      'Digital Torque Screw Driver',
      'Dial Type Torque Wrench',
      'Click / Slip Type Torque Screw Driver',
      'Torque Multiplier',
      'Digital Torque Wrench',
      'Chrome Vanadium and Impact Sockets',
    ],
  },
  {
    slug: 'magnetic-non-magnetic-tools',
    name: 'Magnetic & Non-Magnetic Tools',
    shortTitle: 'Tool Room & Magnetic',
    seoTitle: 'Magnetic V-Blocks, Lifters & Surface Plates Bangalore | Ultra Tools',
    seoDescription:
      'Hardened magnetic V-blocks, granite surface plates, permanent magnetic lifters, sine vices, sine bars, and dial stands in Bengaluru.',
    summary:
      'Tool room and metrology clamping equipment including magnetic V-blocks, black granite surface plates, sine vices, sine bars, and magnetic lifters.',
    detailedDescription:
      'Versatile ground and lapped tool room instruments designed for quality laboratories and machining setups requiring secure workpiece clamping, magnetic holding, or precision angular setup.',
    heroImage: '/assets/sunrise/50-scaled.webp',
    bannerImage: '/assets/sunrise/50-scaled.webp',
    bannerPosition: 'right center',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ULTRA-MAGNETIC-NON-MAGNETIC-TOOL-ROOM-PRODUCTS.pdf',
    subItems: [
      'Hardened & Ground Magnetic V Blocks',
      'Hardened & Ground V Block With Clamp',
      'Parallel Blocks & Support Screw Jacks',
      'Precision Grinding Vice & Sine Vice',
      'Sine Bar & Sine Table',
      'Permanent Magnetic Lifter & Sweeper',
      'Heavy-Duty Dial Indicator Stand & Magnetic Base',
      'Black Granite Surface Plate & Angle Plates',
    ],
  },
  {
    slug: 'machine-tool-accessories',
    name: 'Machine Tool Accessories',
    shortTitle: 'Machine Accessories',
    seoTitle: 'Machine Tool Accessories Bangalore | BT/ISO/SK Adaptors & Collets',
    seoDescription:
      'CNC tool holder locking devices, optical edge finders, ER collets, ER nuts, BT/ISO/SK adaptors, and dead centres in Bengaluru.',
    summary:
      'CNC and lathe workholding and toolholding accessories: BT/ISO/SK adaptors, ER collets & nuts, optical edge finders, and tool holder locking fixtures.',
    detailedDescription:
      'Assisting tools for CNC machining centres and conventional lathes engineered for rigid tool holding, concentricity, and accurate spindle-to-workpiece edge referencing.',
    heroImage: '/assets/sunrise/new4-scaled.webp',
    bannerImage: '/assets/sunrise/new4-scaled.webp',
    bannerPosition: 'right center',
    subItems: [
      'Tool Holder Locking Device',
      'Dead Centre & Drill Sleeves',
      'ER Nuts & ER Spanners',
      'BT / ISO / SK Adaptors',
      'Machine Collets',
      'Optical & Mechanical Edge Finders',
    ],
  },
  {
    slug: 'ndt-instruments',
    name: 'NDT Instruments',
    shortTitle: 'NDT Instruments',
    seoTitle: 'NDT Instruments & Electronic Testing Equipment Bengaluru | Sunrise Enterprises',
    seoDescription:
      'Coating thickness gauges, portable hardness testers, ultrasonic thickness gauges, infrared thermometers, Fluke meters, and tachometers in Bengaluru.',
    summary:
      'Non-destructive testing and electronic diagnostic meters: coating thickness gauges, metal hardness testers, tachometers, clamp meters, and IR thermometers.',
    detailedDescription:
      'Compact non-destructive testing and diagnostic instruments used to evaluate coating thickness, wall thickness, hardness, RPM, vibration, temperature, moisture, sound level, and electrical parameters without damaging components.',
    heroImage: '/assets/sunrise/Elcometer-456-Coating-Thickness-Gauges.webp',
    bannerImage: '/assets/banners/banner_ndt_inspection.webp',
    bannerPosition: 'right center',
    subItems: [
      'Coating Thickness Gauges',
      'Digital Portable Metal Hardness Tester',
      'Wall Thickness & Vibration Meters',
      'Non-Contact Tachometers & Stroboscopes',
      'Infrared Thermometers & Temperature Meters',
      'Electrical Multimeters & Clamp Meters',
      'Shore Hardness, Sound, pH & Moisture Meters',
    ],
  },
  {
    slug: 'hand-tools',
    name: 'Hand Tools',
    shortTitle: 'Hand Tools',
    seoTitle: 'Industrial Hand Tools Supplier Bangalore | Workshop & Maintenance Tools',
    seoDescription:
      'Industrial spanners, socket sets, pliers, bench vices, hammers, allen keys, gear pullers, tool trolleys, and non-sparking tools in Bengaluru.',
    summary:
      'Industrial maintenance hand tools including adjustable spanners, socket sets, bench vices, pliers, screwdrivers, allen keys, gear pullers, and non-sparking tools.',
    detailedDescription:
      'Foundational maintenance and assembly tools across industrial workshops, plant utilities, automotive bays, and fabrication floors, available across metric and imperial sizing.',
    heroImage: '/assets/sunrise/new1-scaled.webp',
    bannerImage: '/assets/sunrise/new1-scaled.webp',
    bannerPosition: 'right center',
    subItems: [
      'Adjustable Spanners & Combination Spanners',
      'Pliers & Mini Pliers',
      'Screw Drivers, Bits & Tool Sets',
      'Sockets & Socket Accessories',
      'Pipe Wrenches & Bench Vices',
      'Hammers, Clamps, Chisels & Punches',
      'Allen Keys, Gear Pullers & Tool Trolleys',
      'Non-Sparking Tools',
    ],
  },
];

export const PRODUCTS: ProductItem[] = [
  // Precision Measuring Instruments
  {
    slug: 'outside-micrometers',
    name: 'Precision Outside & Depth Micrometers',
    categorySlug: 'precision-measuring-instruments',
    categoryName: 'Precision Measuring Instruments',
    shortDescription: 'Analog and digital micrometers for external diameter, thickness, and depth metrology.',
    detailedOverview:
      'Precision screw-thread micrometers engineered for machining floor and QC lab verification of external diameters and step depths, supplied in standard metric ranges.',
    image: '/assets/sunrise/Images_002_292_543-683.webp',
    gallery: ['/assets/sunrise/Images_002_292_543-683.webp', '/assets/sunrise/new-scaled.webp'],
    verifiedTypes: ['Outside Micrometer', 'Depth Micrometer', 'Digital Micrometer'],
    applications: ['Shaft & pin diameter inspection', 'Machining first-article verification', 'Quality control laboratories'],
    featured: true,
    model3dId: 'micrometer',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/YAMAYO-MEASURING-INSTRUMENTS.pdf',
  },
  {
    slug: 'vernier-and-digital-calipers',
    name: 'Vernier & Digital Calipers',
    categorySlug: 'precision-measuring-instruments',
    categoryName: 'Precision Measuring Instruments',
    shortDescription: 'Hardened stainless steel vernier, dial, and digital calipers for internal, external, and depth checks.',
    detailedOverview:
      'Multi-purpose shop-floor and inspection calipers designed for external, internal, step, and depth measurements across workshops, production lines, and engineering institutes.',
    image: '/assets/sunrise/new-scaled.webp',
    gallery: ['/assets/sunrise/new-scaled.webp', '/assets/sunrise/ydtzm_2g-scaled.webp'],
    verifiedTypes: ['Vernier Caliper', 'Digital Caliper', 'Dial Caliper'],
    applications: ['Machined component checking', 'Workshop layout & QC', 'Technical training laboratories'],
    featured: true,
    model3dId: 'caliper',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/YAMAYO-MEASURING-INSTRUMENTS.pdf',
  },
  {
    slug: 'precision-bore-gauges',
    name: 'Precision Inside Diameter & Bore Gauges',
    categorySlug: 'precision-measuring-instruments',
    categoryName: 'Precision Measuring Instruments',
    shortDescription: 'Three-point internal micrometers and dial bore gauges for accurate internal cylinder inspection.',
    detailedOverview:
      'Inside diameter measuring instruments and bore gauges engineered for checking ovality, taper, and bore tolerances in machined housings, engine blocks, and sleeves.',
    image: '/assets/sunrise/mitutoyo_precision_bore_gauge_hole_test_.webp',
    gallery: ['/assets/sunrise/mitutoyo_precision_bore_gauge_hole_test_.webp', '/assets/sunrise/1699Q.webp'],
    verifiedTypes: ['Dial Bore Gauge', 'Holtest / Three-Point Inside Micrometer', 'Inside Diameter Measuring Instruments'],
    applications: ['Cylinder & bearing housing inspection', 'Hydraulic valve bore tolerance checks'],
    featured: true,
  },
  {
    slug: 'dial-and-lever-dial-gauges',
    name: 'Lever Dial & Plunger Dial Indicators',
    categorySlug: 'precision-measuring-instruments',
    categoryName: 'Precision Measuring Instruments',
    shortDescription: 'High-sensitivity dial gauges and flexible magnetic stands for runout, alignment, and flatness checks.',
    detailedOverview:
      'Precision dial test indicators and plunger dial gauges paired with universal magnetic stands for lathe centring, CNC spindle alignment, and surface plate inspection.',
    image: '/assets/sunrise/Flexi_Universal_Magnetic_Stand.webp',
    gallery: ['/assets/sunrise/Flexi_Universal_Magnetic_Stand.webp', '/assets/sunrise/new-scaled.webp'],
    verifiedTypes: ['Plunger Dial Indicator', 'Lever Dial Test Indicator', 'Flexible & Universal Magnetic Stand'],
    applications: ['Lathe chuck centring', 'Runout & concentricity inspection', 'Fixture alignment'],
    model3dId: 'dial-indicator',
  },
  {
    slug: 'height-gauges-and-force-gauges',
    name: 'Height Gauges, Radius Gauges & Digital Force Gauges',
    categorySlug: 'precision-measuring-instruments',
    categoryName: 'Precision Measuring Instruments',
    shortDescription: 'Vernier/digital height gauges, slip gauge sets, radius gauges, and Imada digital force gauges.',
    detailedOverview:
      'Vertical layout and scribing height gauges, radius profile gauge leaves, calibration slip gauge blocks, and push/pull digital force gauges for mechanical testing.',
    image: '/assets/sunrise/Height-gauge-pictures-2.webp',
    gallery: [
      '/assets/sunrise/Height-gauge-pictures-2.webp',
      '/assets/sunrise/Digital-Force-Gauge_Imada_DS2-50N.webp',
      '/assets/sunrise/Radius-Gauge-_Mitutoyo_186-105.webp',
    ],
    verifiedTypes: ['Height Gauge', 'Digital Force Gauge', 'Radius Gauge', 'Slip Gauges'],
    applications: ['Surface plate layout & scribing', 'Spring & tensile force testing', 'Fillet & corner radius verification'],
  },

  // Carbide Cutting Tools
  {
    slug: 'solid-carbide-endmills',
    name: 'Solid Carbide Endmills (2FL / 4FL / SQ / BN)',
    categorySlug: 'carbide-cutting-tools',
    categoryName: 'Carbide Cutting Tools',
    shortDescription: '2-flute, 4-flute, square-end, ball-nose, and rougher solid carbide endmills for CNC milling.',
    detailedOverview:
      'Sub-micron grain solid carbide endmills engineered for high-speed CNC milling on hardened steels, stainless steel, cast iron, and aerospace alloys where HSS reaches thermal limits.',
    image: '/assets/sunrise/Carbide-end-mills.webp',
    gallery: ['/assets/sunrise/Carbide-end-mills.webp', '/assets/sunrise/new3-scaled.webp'],
    verifiedTypes: ['2-Flute Endmill', '4-Flute Endmill', 'Square Endmill (SQ)', 'Ball Nose Endmill (BN)', 'Rougher Endmill'],
    applications: ['CNC profile & pocket milling', 'Die & mould 3D contouring', 'High-hardness alloy machining'],
    featured: true,
    model3dId: 'end-mill',
  },
  {
    slug: 'carbide-inserts-and-holders',
    name: 'Carbide Inserts & Insert Holders',
    categorySlug: 'carbide-cutting-tools',
    categoryName: 'Carbide Cutting Tools',
    shortDescription: 'Indexable carbide turning/milling inserts and rigid toolholders for CNC lathes and VMCs.',
    detailedOverview:
      'Comprehensive range of indexable carbide inserts and precision toolholders suited for high-removal turning, boring, grooving, and face milling operations.',
    image: '/assets/sunrise/INSERT.webp',
    gallery: ['/assets/sunrise/INSERT.webp', '/assets/sunrise/INSERT3.webp', '/assets/sunrise/cta_prod_photo.webp'],
    verifiedTypes: ['Turning Carbide Inserts', 'Milling Carbide Inserts', 'Indexable Insert Holders'],
    applications: ['CNC turning centres', 'Face milling & heavy roughing', 'Batch automotive component production'],
  },
  {
    slug: 'solid-carbide-drills-and-reamers',
    name: 'Solid Carbide Drills, Through-Coolant Drills & Reamers',
    categorySlug: 'carbide-cutting-tools',
    categoryName: 'Carbide Cutting Tools',
    shortDescription: 'Solid carbide drills, through-coolant carbide drills, carbide-tipped drills, and precision reamers.',
    detailedOverview:
      'High-rigidity solid carbide drills, internal through-coolant drills, and finishing reamers designed for tight hole tolerances and extended tool life in continuous production.',
    image: '/assets/sunrise/rohit-carbide-through-coolant-drill-250x250-1.webp',
    gallery: ['/assets/sunrise/rohit-carbide-through-coolant-drill-250x250-1.webp', '/assets/sunrise/mta_prod_photo.webp'],
    verifiedTypes: ['Solid Carbide Drills', 'Through-Coolant Carbide Drills', 'Carbide Tipped Drills', 'Solid Carbide Reamers'],
    applications: ['Deep-hole CNC drilling', 'Precision H7 bore finishing', 'Automated production cells'],
  },

  // Inspection Thread & Plain Gauges
  {
    slug: 'thread-plug-and-ring-gauges',
    name: 'Go / No-Go Thread Plug & Thread Ring Gauges',
    categorySlug: 'inspection-thread-plain-gauges',
    categoryName: 'Inspection Thread & Plain Gauges',
    shortDescription: 'Precision Go & No-Go thread plug and ring gauges manufactured to customer tolerance specifications.',
    detailedOverview:
      'Hardened and ground Go / No-Go thread gauges used by inspection departments to verify internal and external screw threads on machined shafts, fasteners, and housings.',
    image: '/assets/sunrise/thread-plug-ring-gauges_10770193_250x250.webp',
    gallery: ['/assets/sunrise/thread-plug-ring-gauges_10770193_250x250.webp', '/assets/sunrise/Plain_Plug_Gauges.webp'],
    verifiedTypes: ['Thread Plug Gauge (Go / No-Go)', 'Thread Ring Gauge', '3 Wire / 2 Wire Thread Measuring Unit'],
    applications: ['Internal & external thread verification', 'Incoming & final QC inspection', 'Custom pitch & tolerance inspection'],
    featured: true,
    model3dId: 'thread-gauge',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/UNITY-AIM-THREAD-INSPECTION-ENGINEERING-TOOLS.pdf',
  },
  {
    slug: 'plain-plug-ring-and-snap-gauges',
    name: 'Plain Plug, Plain Ring & Snap Gauges',
    categorySlug: 'inspection-thread-plain-gauges',
    categoryName: 'Inspection Thread & Plain Gauges',
    shortDescription: 'Plain limit plug & ring gauges, adjustable/fixed snap gauges, dial snap gauges, and measuring pins.',
    detailedOverview:
      'Attribute gauges and dial snap gauges for rapid Go/No-Go checking of plain bores, shaft diameters, and small precision holes on production lines.',
    image: '/assets/sunrise/snap-gauges-541936.webp',
    gallery: ['/assets/sunrise/snap-gauges-541936.webp', '/assets/sunrise/ppg.webp', '/assets/sunrise/Plain_Plug_Gauges.webp'],
    verifiedTypes: ['Plain Plug Gauge', 'Plain Ring Gauge', 'Adjustable & Fixed Snap Gauge', 'Dial Snap Gauge', 'Measuring Pins'],
    applications: ['Shaft OD tolerance checking', 'Small bore pin gauging', 'High-volume shop-floor sorting'],
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/UNITY-AIM-THREAD-INSPECTION-ENGINEERING-TOOLS.pdf',
  },
  {
    slug: 'air-gauge-and-comparator-stands',
    name: 'Air Gauge Units & Dial Comparator Stands',
    categorySlug: 'inspection-thread-plain-gauges',
    categoryName: 'Inspection Thread & Plain Gauges',
    shortDescription: 'Pneumatic air gauge units and rigid dial comparator stands for micron-level repetitive gauging.',
    detailedOverview:
      'Non-contact pneumatic air gauge units and precision comparator stands built for high-speed comparative bore and shaft tolerance inspection in QC labs.',
    image: '/assets/sunrise/prod_airgaug_pfl-480x666-1.webp',
    gallery: ['/assets/sunrise/prod_airgaug_pfl-480x666-1.webp', '/assets/sunrise/Dial_Comparator_Stand.webp', '/assets/sunrise/Ultra_tisk-36-i3.webp'],
    verifiedTypes: ['Air Gauge Unit', 'Dial Comparator Stand'],
    applications: ['High-volume bore & taper gauging', 'Comparative height & thickness inspection'],
  },

  // Engineering Gauges
  {
    slug: 'engineering-scales-and-combination-squares',
    name: 'Kristeel Steel Scales, Protractors & Combination Squares',
    categorySlug: 'engineering-gauges',
    categoryName: 'Engineering Gauges',
    shortDescription: 'Precision stainless steel scales, 2PC/4PC combination sets, universal bevel protractors, and engineer squares.',
    detailedOverview:
      'Economical, durable layout and angular gauges designed for shop-floor technicians, fabrication workshops, and technical training institutes.',
    image: '/assets/sunrise/1501.webp',
    gallery: ['/assets/sunrise/1501.webp', '/assets/sunrise/1505.webp', '/assets/sunrise/1511A.webp', '/assets/sunrise/1515.webp'],
    verifiedTypes: ['Steel Scales', 'Steel Protractors', 'Combination Try & Metric Square (2PC / 4PC)', 'Universal Bevel Protractor', 'Engineer’s Square'],
    applications: ['Workshop marking & layout', 'Squareness & angle checking', 'Engineering & polytechnic labs'],
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/KRISTEEL-ENGINEERING-GAUGES-1.pdf',
  },
  {
    slug: 'welding-pitch-and-cnc-setting-gauges',
    name: 'Welding, Feeler, Screw Pitch & CNC Tool Setting Gauges',
    categorySlug: 'engineering-gauges',
    categoryName: 'Engineering Gauges',
    shortDescription: 'Hi-Lo welding gauges, pipe pit gauges, screw pitch & feeler gauges, wire gauges, and CNC tool setting gauges.',
    detailedOverview:
      'Specialized inspection leaves and gauges for weld fillet/root inspection, thread pitch identification, gap checking, and CNC tool height setting.',
    image: '/assets/sunrise/AUWG.webp',
    gallery: ['/assets/sunrise/AUWG.webp', '/assets/sunrise/1515.webp'],
    verifiedTypes: ['Hi-Lo Welding Gauge', 'Weld Gauge cum Radius Gauge', 'Feeler & Screw Pitch Gauges', 'Wire & Drill Gauges', 'CNC Tool Setting Gauge'],
    applications: ['Structural & pipe welding QC', 'CNC tool offset verification', 'Sheet & wire gauge identification'],
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/KRISTEEL-ENGINEERING-GAUGES-1.pdf',
  },

  // Deburring Tools
  {
    slug: 'cp-hand-deburring-tools-and-kits',
    name: 'CP Grat-Ex Hand Deburring Tools, Blades & Kits',
    categorySlug: 'deburring-tools',
    categoryName: 'Deburring Tools',
    shortDescription: 'Ergonomic handle deburrers, replaceable HSS/carbide blades, countersinks, and complete burr removal kits.',
    detailedOverview:
      'Fast, clean, and economical hand deburring tools engineered to remove machining burrs from cross-holes, straight edges, internal bores, and slots without manual filing.',
    image: '/assets/sunrise/51-scaled.webp',
    gallery: ['/assets/sunrise/51-scaled.webp', '/assets/sunrise/cp.webp', '/assets/sunrise/DeburrBladesButton135.webp', '/assets/sunrise/Untitled.webp'],
    verifiedTypes: ['Deburring Tools with Handles', 'Deburring Tool Kits', 'Deburring Blades', 'Rigid Deburring Tool', 'Scraper Handles & Holders'],
    applications: ['Post-CNC hole & edge deburring', 'Aluminium & steel burr removal', 'Plastic & brass edge finishing'],
    featured: true,
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/CP-DEBURRING-TOOLS.pdf',
  },
  {
    slug: 'sheet-rib-deburrers-and-countersinks',
    name: 'Sheet / Rib Deburrers, Countersinks & Carbide Burrs',
    categorySlug: 'deburring-tools',
    categoryName: 'Deburring Tools',
    shortDescription: 'V-shaped sheet/rib deburrer sets, key-way slot deburrers, rotary carbide burrs, and chamfer countersinks.',
    detailedOverview:
      'Specialized dual-edge sheet deburrers, slot deburring blades, and countersink chamfer cutters for sheet metal fabrication and precision machined parts.',
    image: '/assets/sunrise/sheet_-_rib_deburrer_set_sdt.webp',
    gallery: ['/assets/sunrise/sheet_-_rib_deburrer_set_sdt.webp', '/assets/sunrise/csk.webp', '/assets/sunrise/CARBIDE-BUR-3.webp'],
    verifiedTypes: ['Sheet / Rib Deburrer Set', 'V-Shaped Sheet / Rib Deburrer', 'Key-Way-Slot Deburrer Set', 'Countersink Tools', 'Carbide Rotary Burrs'],
    applications: ['Sheet metal dual-edge deburring', 'Keyway & slot edge chamfering', 'Countersinking drilled holes'],
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/CP-DEBURRING-TOOLS.pdf',
  },

  // Torque Tools & Accessories
  {
    slug: 'click-dial-and-digital-torque-wrenches',
    name: 'Click, Dial & Digital Torque Wrenches',
    categorySlug: 'torque-tool-accessories',
    categoryName: 'Torque Tools & Accessories',
    shortDescription: 'Precision click-type, dial-indicating, interchangeable head, and Eclatorq digital torque wrenches.',
    detailedOverview:
      'Calibrated torque wrenches ensuring fasteners are tightened to exact engineering specifications, preventing bolt fatigue, stripped threads, or under-clamped assemblies.',
    image: '/assets/sunrise/norbar-torque-wrench-1-2in-drive-ratchet-tru-torque-tt50-8-54nm-13265-600x516.webp',
    gallery: [
      '/assets/sunrise/norbar-torque-wrench-1-2in-drive-ratchet-tru-torque-tt50-8-54nm-13265-600x516.webp',
      '/assets/sunrise/dial-indicating-torque-wrench-567005-600x600.webp',
      '/assets/sunrise/new2-scaled.webp',
    ],
    verifiedTypes: ['Click Type Torque Wrench', 'Digital Torque Wrench', 'Dial Type Torque Wrench', 'Interchangeable Head Torque Wrench'],
    applications: ['Automotive assembly & servicing', 'Engine & gearbox bolting', 'Industrial machinery maintenance'],
    featured: true,
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ECLATORQ-DIGITAL-TORQUE-WRENCH.pdf',
  },
  {
    slug: 'torque-screwdrivers-multipliers-and-sockets',
    name: 'Torque Screwdrivers, Multipliers & Impact Sockets',
    categorySlug: 'torque-tool-accessories',
    categoryName: 'Torque Tools & Accessories',
    shortDescription: 'Click/slip and digital torque screwdrivers, heavy-duty torque multipliers, and Cr-V impact sockets.',
    detailedOverview:
      'Low-torque precision screwdrivers for electronics and instrumentation, alongside high-torque mechanical multipliers and chrome vanadium / impact socket sets.',
    image: '/assets/sunrise/impact_sockets_group.webp',
    gallery: ['/assets/sunrise/impact_sockets_group.webp', '/assets/sunrise/2-handtorque.webp', '/assets/sunrise/torque.webp', '/assets/sunrise/torque-2.webp'],
    verifiedTypes: ['Click / Slip Type Torque Screwdriver', 'Digital Torque Screwdriver', 'Torque Multiplier', 'Chrome Vanadium & Impact Sockets'],
    applications: ['Electrical panel & instrumentation assembly', 'Heavy flange & structural bolting', 'Impact wrench socket drives'],
  },

  // Magnetic & Non-Magnetic Tools
  {
    slug: 'magnetic-v-blocks-and-lifters',
    name: 'Ultra Magnetic V-Blocks, Stands & Permanent Lifters',
    categorySlug: 'magnetic-non-magnetic-tools',
    categoryName: 'Magnetic & Non-Magnetic Tools',
    shortDescription: 'Hardened & ground magnetic V-blocks, V-blocks with clamps, heavy-duty dial stands, and magnetic lifters.',
    detailedOverview:
      'Precision-ground magnetic holding blocks and permanent magnetic lifting devices built for tool rooms, grinding operations, and safe steel plate handling.',
    image: '/assets/sunrise/permanent-magnetic-lifter.webp',
    gallery: ['/assets/sunrise/permanent-magnetic-lifter.webp', '/assets/sunrise/mvb-250x250-1.webp', '/assets/sunrise/50-scaled.webp'],
    verifiedTypes: ['Hardened & Ground Magnetic V-Blocks', 'V-Block With Clamp', 'Permanent Magnetic Lifter', 'Magnetic Sweeper & Separator', 'Heavy-Duty Magnetic Base'],
    applications: ['Cylindrical grinding & inspection setup', 'Steel plate & billet lifting', 'Shop-floor ferrous scrap sweeping'],
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ULTRA-MAGNETIC-NON-MAGNETIC-TOOL-ROOM-PRODUCTS.pdf',
  },
  {
    slug: 'granite-surface-plates-and-sine-vices',
    name: 'Granite Surface Plates, Sine Vices & Angle Plates',
    categorySlug: 'magnetic-non-magnetic-tools',
    categoryName: 'Magnetic & Non-Magnetic Tools',
    shortDescription: 'Black granite surface plates, precision grinding & sine vices, sine bars, sine tables, and angle plates.',
    detailedOverview:
      'Lapped black granite reference planes, hardened grinding vices, and precision angular sine tooling for metrology laboratories and surface grinding.',
    image: '/assets/sunrise/lightened-black-granite-surface-plate-454259.webp',
    gallery: ['/assets/sunrise/lightened-black-granite-surface-plate-454259.webp', '/assets/sunrise/Sine-Vice-Screw-type-.webp', '/assets/sunrise/ANGLE-PLATE.webp'],
    verifiedTypes: ['Black Granite Surface Plate', 'Precision Grinding Vice', 'Sine Vice & Sine Bar', 'Sine Table', 'Angle Plate & Parallel Blocks'],
    applications: ['Metrology lab flatness reference', 'Precision angular grinding setup', 'Component layout & scribing'],
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ULTRA-MAGNETIC-NON-MAGNETIC-TOOL-ROOM-PRODUCTS.pdf',
  },

  // Machine Tool Accessories
  {
    slug: 'cnc-toolholders-collets-and-edge-finders',
    name: 'BT/ISO/SK Toolholders, ER Collets & Optical Edge Finders',
    categorySlug: 'machine-tool-accessories',
    categoryName: 'Machine Tool Accessories',
    shortDescription: 'CNC spindle adaptors, ER collets & nuts, optical edge finders, dead centres, and tool holder locking fixtures.',
    detailedOverview:
      'Precision workholding and toolholding accessories engineered for CNC machining centres and lathes to maintain spindle concentricity and speed tool changes.',
    image: '/assets/sunrise/new4-scaled.webp',
    gallery: ['/assets/sunrise/new4-scaled.webp', '/assets/sunrise/Ecoma-Optical-Edge-Finder-SOE-32L.webp', '/assets/sunrise/edge-finder.webp', '/assets/sunrise/tool-holder-locking-device-1.webp'],
    verifiedTypes: ['BT / ISO / SK Adaptors', 'Machine Collets & ER Nuts', 'ER Spanners', 'Optical Edge Finder', 'Tool Holder Locking Device', 'Dead Centre & Drill Sleeves'],
    applications: ['VMC & HMC spindle tooling', 'Workpiece zero-point edge finding', 'Toolholder assembly bench locking'],
    featured: true,
  },

  // NDT Instruments
  {
    slug: 'coating-thickness-and-hardness-testers',
    name: 'Elcometer Coating Thickness Gauges & Hardness Testers',
    categorySlug: 'ndt-instruments',
    categoryName: 'NDT Instruments',
    shortDescription: 'Non-destructive coating thickness meters, portable digital metal hardness testers, and Shore testers.',
    detailedOverview:
      'Non-destructive material evaluation instruments for measuring paint/plating film thickness on ferrous & non-ferrous substrates and testing metal or elastomer hardness.',
    image: '/assets/sunrise/Elcometer-456-Coating-Thickness-Gauges.webp',
    gallery: ['/assets/sunrise/Elcometer-456-Coating-Thickness-Gauges.webp', '/assets/sunrise/Digital-Portable-Metal-Hardness-Tester.webp', '/assets/sunrise/main_large.webp'],
    verifiedTypes: ['Coating Thickness Gauge', 'Digital Portable Metal Hardness Tester', 'Shore Hardness Tester', 'Ultrasonic Wall Thickness Gauge'],
    applications: ['Powder coating & anodizing QC', 'Heat-treated steel hardness checks', 'Corrosion & wall thickness inspection'],
    featured: true,
  },
  {
    slug: 'electrical-tachometers-and-ir-thermometers',
    name: 'Fluke Meters, Non-Contact Tachometers & IR Thermometers',
    categorySlug: 'ndt-instruments',
    categoryName: 'NDT Instruments',
    shortDescription: 'Fluke digital multimeters & clamp meters, optical RPM tachometers, infrared thermometers, and environmental meters.',
    detailedOverview:
      'Diagnostic instruments for industrial plant maintenance, motor speed verification, thermal monitoring, electrical testing, sound level, humidity, and gas leak detection.',
    image: '/assets/sunrise/Fluke-117a.webp',
    gallery: ['/assets/sunrise/Fluke-117a.webp', '/assets/sunrise/FLUKE-373.webp', '/assets/sunrise/Digital-Non-Contact-Tachometer-Tc811-Series.webp', '/assets/sunrise/infrared_thermometer.webp'],
    verifiedTypes: ['Digital Multimeters & Clamp Meters', 'Non-Contact RPM Tachometer & Stroboscope', 'Infrared Thermometer', 'Vibration, Sound & Air Velocity Meters'],
    applications: ['Plant electrical diagnostics', 'Spindle & motor RPM checks', 'Non-contact thermal maintenance'],
  },

  // HSS Cutting Tools
  {
    slug: 'hss-drills-taps-and-milling-cutters',
    name: 'HSS Twist Drills, Ground Thread Taps & Milling Cutters',
    categorySlug: 'hss-cutting-tools',
    categoryName: 'HSS Cutting Tools',
    shortDescription: 'High-speed steel twist drills, centre drills, ground thread taps & dies, reamers, and milling cutters.',
    detailedOverview:
      'Heat-treated HSS cutting tools (above HRC 60) offering reliable toughness and abrasion resistance for conventional and CNC drilling, threading, and milling.',
    image: '/assets/sunrise/new5-scaled.webp',
    gallery: ['/assets/sunrise/new5-scaled.webp', '/assets/sunrise/drill.webp', '/assets/sunrise/taps.webp'],
    verifiedTypes: ['Twist Drills & Centre Drills', 'Ground Thread Taps & Dies', 'HSS Endmills & Milling Cutters', 'HSS Slitting Saws & Reamers'],
    applications: ['General engineering machining', 'Internal & external threading', 'Slotting & keyway milling'],
  },
  {
    slug: 'hss-tool-bits-and-holesaw-cutters',
    name: 'JK HSS Tool Bits, Holesaw Cutters & Bimetallic Blades',
    categorySlug: 'hss-cutting-tools',
    categoryName: 'HSS Cutting Tools',
    shortDescription: 'Single-point HSS lathe tool bits, holesaw cutters, and HSS/bimetallic hacksaw blades.',
    detailedOverview:
      'Lathe turning tool bits, bimetallic hole saws, and power/hand hacksaw blades designed for workshop cutting and maintenance fabrication.',
    image: '/assets/sunrise/JK_HSS_TOOL_BITS-01.webp',
    gallery: ['/assets/sunrise/JK_HSS_TOOL_BITS-01.webp', '/assets/sunrise/holesaw-cutter-250x250-1.webp', '/assets/sunrise/490319_41bab964b095662900a1dc728f586e21.webp'],
    verifiedTypes: ['HSS Tool Bits', 'Holesaw Cutters', 'HSS & Bimetallic Hacksaw Blades'],
    applications: ['Conventional lathe turning', 'Sheet & pipe hole cutting', 'Metal sawing & fabrication'],
  },

  // Hand Tools
  {
    slug: 'industrial-socket-sets-and-spanners',
    name: 'Industrial Socket Sets, Spanners & Allen Keys',
    categorySlug: 'hand-tools',
    categoryName: 'Hand Tools',
    shortDescription: '32-piece socket sets, adjustable & combination spanners, pliers, screwdrivers, and allen key sets.',
    detailedOverview:
      'Industrial-grade maintenance hand tools and complete tool kits built for daily plant maintenance, assembly stations, and service engineers.',
    image: '/assets/sunrise/Tool-Kit-32-Pc-Socket-Set-Hand-Tools.webp',
    gallery: ['/assets/sunrise/Tool-Kit-32-Pc-Socket-Set-Hand-Tools.webp', '/assets/sunrise/Hand_Tool_Kit_3C.webp', '/assets/sunrise/new1-scaled.webp'],
    verifiedTypes: ['Socket Sets & Accessories', 'Adjustable & Combination Spanners', 'Pliers & Mini Pliers', 'Screwdrivers, Bits & Allen Keys'],
    applications: ['Factory equipment maintenance', 'Mechanical assembly stations', 'Service engineer tool kits'],
  },
  {
    slug: 'bench-vices-trolleys-and-non-sparking-tools',
    name: 'Bench Vices, Tool Trolleys & Non-Sparking Tools',
    categorySlug: 'hand-tools',
    categoryName: 'Hand Tools',
    shortDescription: 'Heavy-duty bench vices, pipe wrenches, hammers, clamps, gear pullers, tool trolleys, and non-sparking tools.',
    detailedOverview:
      'Heavy-duty workshop clamping vices, mobile tool trolleys, mechanical gear pullers, and specialized non-sparking safety tools for hazardous industrial environments.',
    image: '/assets/sunrise/big_bench_vices.webp',
    gallery: ['/assets/sunrise/big_bench_vices.webp', '/assets/sunrise/handtools_03.webp', '/assets/sunrise/93d173f11a2a5f002fc1d5c873d0.webp'],
    verifiedTypes: ['Bench Vices & Pipe Wrenches', 'Hammers, Clamps, Chisels & Punches', 'Gear Pullers & Tool Trolleys', 'Non-Sparking Tools'],
    applications: ['Workshop bench clamping', 'Bearing & gear extraction', 'Hazardous-zone safety maintenance'],
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((c) => c.slug === slug || c.legacySlug === slug);
}

export function getProductBySlug(categorySlug: string, productSlug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.categorySlug === categorySlug && p.slug === productSlug);
}

export function getProductsByCategory(categorySlug: string): ProductItem[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}
