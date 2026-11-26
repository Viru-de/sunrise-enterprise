export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  image: string;
  imageAlt: string;
  imagePositionClass?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  brand: string;
  issuingOrganization: string;
  category: 'Dealership Certificate' | 'Distributor Authorization' | 'ISO / Quality' | 'Other';
  image: string;
  summary: string;
  cataloguePdf?: string;
}

export type DownloadCategory = 'Product Catalogues' | 'Technical Specifications' | 'Reference Guides';

export interface DownloadDocument {
  id: string;
  title: string;
  category: DownloadCategory;
  brandOrTopic: string;
  description: string;
  fileUrl: string;
  fileName: string;
  fileSizeBytes: number;
  fileSizeLabel: string;
  coverImage?: string;
}

export interface SocialChannel {
  id: string;
  platform: 'Facebook' | 'Instagram';
  label: string;
  description: string;
  url: string;
  note: string;
}

export interface BrandAuthorization {
  id: string;
  name: string;
  title: string;
  focus: string;
  cataloguePdf?: string;
  coverImage?: string;
}

export interface CatalogueItem {
  id: string;
  title: string;
  brand: string;
  coverImage: string;
  pdfUrl: string;
  categorySlug?: string;
}

export interface TechnicalReferencePdf {
  id: string;
  title: string;
  topic: string;
  pdfUrl: string;
}

export interface IndustrySector {
  id: string;
  name: string;
  summary: string;
  keyCategories: string[];
  image: string;
}

export function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function getWhatsAppEnquiryUrl(customMessage?: string): string {
  const message = customMessage || COMPANY_INFO.whatsapp.defaultMessage;
  return `https://wa.me/${COMPANY_INFO.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const COMPANY_INFO = {
  name: 'Sunrise Enterprises',
  tagline: 'House of Engineering Items',
  foundedYear: 1985,
  founder: 'Mr. Murtaza Kalangi',
  leadership: [
    { name: 'Mr. Juzer Kalangi', credential: 'B.E. (Mechanical)' },
    { name: 'Mr. Hamza Kalangi', credential: 'B.Com' },
  ],
  canonicalUrl: 'https://sunriseenterprise.net/',
  logoUrl: '/assets/sunrise/output-onlinepngtools-1.webp',
  heroImage: '/assets/sunrise/Untitled-design-scaled.webp',
  exhibitionImage: '/assets/sunrise/14-scaled.webp',
  yamayoDisplayImage: '/assets/sunrise/ydtzm_2g-scaled.webp',
  addressPrimary: {
    line1: 'No. 6, K.S Lane (Krishna Singh Lane)',
    line2: 'S.P. Road Cross',
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560002',
    country: 'India',
    formatted: 'No. 6, K.S Lane (Krishna Singh Lane), S.P. Road Cross, Bengaluru - 560002, Karnataka, India',
  },
  addressSecondary: {
    line1: 'No. 1/1, Yakoob Complex',
    line2: 'S.P. Road 4th Cross, Dodpete, Nagarathpete',
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560002',
    country: 'India',
    formatted: 'No. 1/1, Yakoob Complex, S.P. Road 4th Cross, Dodpete, Nagarathpete, Bengaluru - 560002',
  },
  phones: [
    { label: 'Primary Enquiries', display: '+(91)-9916032463', href: 'tel:+919916032463' },
    { label: 'Enquiries', display: '+(91)-9886885827', href: 'tel:+919886885827' },
    { label: 'Direct Landline', display: '+(91)-(80)-41247853', href: 'tel:+918041247853' },
  ],
  whatsapp: {
    number: ((import.meta.env?.VITE_WHATSAPP_NUMBER as string | undefined) || '919916032463').replace(/[^\d]/g, '') || '919916032463',
    defaultMessage:
      'Hello Sunrise Enterprises, I visited your website and would like to enquire about your industrial products. Please assist me.',
  },
  emails: [
    { label: 'Primary Email', address: 'contact@sunriseenterprise.net', href: 'mailto:contact@sunriseenterprise.net' },
    { label: 'Sales Desk', address: 'mbkalangi@gmail.com', href: 'mailto:mbkalangi@gmail.com' },
  ],
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=No.+6,+K.S+Lane,+S.P.+Road+Cross,+Bengaluru,+Karnataka+560002',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=S.P.%20Road%20Cross%2C%20Nagarathpete%2C%20Bengaluru%2C%20Karnataka%20560002&t=&z=16&ie=UTF8&iwloc=&output=embed',
  aboutParagraphs: [
    'Sunrise Enterprises was started by Mr. Murtaza Kalangi in 1985 in Bangalore with sheer willpower and hard work, building the firm into what it is today. It is now headed by his sons Mr. Juzer Kalangi (BE Mech) and Mr. Hamza Kalangi (B.Com), combining their father’s vast experience with their own technical expertise, educational background, and technological knowledge.',
    'As a premier dealer and supplier of diverse industrial engineering equipment, we place a premium on the quality of our tools as well as their performance under industrial conditions. We supply and trade varied brand names across precision measuring instruments, cutting tools, engineering gauges, and workshop equipment.',
    'Our primary competitive advantage lies in supplying industrial equipment with customized specifications to meet end-user requirements. Each industry’s tooling requirement is distinct, and we maintain an established vendor network to source both standard and custom-specification equipment for private, government, defence, and institutional buyers.',
  ],
  vendorCommitments: [
    {
      title: '01. Evaluated Vendor Standards',
      detail: 'We select vendors following careful evaluation of equipment quality standards and servicing capabilities.',
    },
    {
      title: '02. Qualitative Superiority',
      detail: 'Only qualitatively dependable engineering instruments and cutting tools are sourced and supplied.',
    },
    {
      title: '03. Competitive Commercial Terms',
      detail: 'Structured pricing policies designed to remain competitive and practical for industrial procurement teams.',
    },
    {
      title: '04. Custom-Specification Sourcing',
      detail: 'Capability to procure gauges, carbide tools, and inspection equipment tailored to specific drawing tolerances.',
    },
  ],
  bengaluruServiceCorridors: [
    {
      area: 'Peenya Industrial Area',
      focus: 'CNC machining clusters, precision job shops, sheet metal fabrication, and engineering tool rooms.',
    },
    {
      area: 'Bommasandra Industrial Area',
      focus: 'Automotive component manufacturing, precision metrology, and production assembly lines.',
    },
    {
      area: 'Electronic City',
      focus: 'Industrial electronics, instrumentation laboratories, ESD/NDT inspection, and R&D workshops.',
    },
    {
      area: 'Jigani Industrial Area',
      focus: 'Heavy engineering fabrication, cutting tools, torque assembly, and quality inspection units.',
    },
    {
      area: 'Bidadi Industrial Area',
      focus: 'Automotive OEM plants, tier-1 suppliers, calibrated torque tools, and inspection gauges.',
    },
    {
      area: 'Whitefield & Mahadevapura',
      focus: 'Aerospace sub-assemblies, engineering design centres, and precision manufacturing facilities.',
    },
    {
      area: 'Rajajinagar & Yeshwanthpur',
      focus: 'Tool & die makers, machine tool accessories, HSS/carbide tooling, and industrial maintenance.',
    },
    {
      area: 'S.P. Road & Central Bengaluru',
      focus: 'Our established headquarters and technical counter serving walk-in engineering and institutional procurement.',
    },
  ],
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'welcome-sunrise',
    eyebrow: 'Bengaluru, Karnataka · Established 1985',
    headline: 'Welcome to Sunrise Enterprises',
    subtitle: 'House of Engineering & Precision Tools',
    description:
      'Premier dealer and industrial supplier of precision measuring instruments, cutting tools, gauges, and workshop equipment across Bengaluru and India.',
    ctaLabel: 'Explore Products',
    ctaHref: '/products/',
    secondaryCtaLabel: 'Request a Quote',
    secondaryCtaHref: '/request-a-quote/',
    image: '/assets/sunrise/Untitled-design-scaled.webp',
    imageAlt: 'CNC precision turning and milling operation with industrial cutting tools at Sunrise Enterprises',
    imagePositionClass: 'object-center md:object-[62%_center]',
  },
  {
    id: 'precision-modern-industry',
    eyebrow: 'Yamayo · Kristeel · AIM Gauges · Calibrated Metrology',
    headline: 'Precision Tools for Modern Industry',
    subtitle: 'Engineering Gauges, Measuring Instruments and Industrial Solutions',
    description:
      'Micrometers, vernier and digital calipers, dial bore gauges, Go/No-Go thread gauges, and surface plates engineered for strict dimensional inspection.',
    ctaLabel: 'Measuring Instruments',
    ctaHref: '/products/precision-measuring-instruments/',
    secondaryCtaLabel: 'Browse Catalog',
    secondaryCtaHref: '/products/',
    image: '/assets/sunrise/new-scaled.webp',
    imageAlt: 'Precision measuring instruments including micrometers, vernier calipers, and dial gauges',
    imagePositionClass: 'object-center md:object-right',
  },
  {
    id: 'engineering-technology',
    eyebrow: 'S.P. Road Cross, Bengaluru · Custom & Standard Tooling',
    headline: 'Focusing on Engineering and Technology',
    subtitle: 'Your Industrial Tools Partner in Bengaluru',
    description:
      'Serving automotive, aerospace, defence, sheet metal, tool rooms, and engineering colleges with solid carbide tooling, HSS tools, and NDT instruments.',
    ctaLabel: 'View Cutting Tools',
    ctaHref: '/products/carbide-cutting-tools/',
    secondaryCtaLabel: 'Contact Bengaluru Desk',
    secondaryCtaHref: '/contact-us/',
    image: '/assets/sunrise/SLIDER2-scaled.webp',
    imageAlt: 'Multi-spindle carbide drills, coated endmills, and precision machined components',
    imagePositionClass: 'object-center md:object-[65%_center]',
  },
  {
    id: 'calibrated-torque-workshop',
    eyebrow: 'Eclatorq · CP Grat-Ex · Ultra · Industrial Maintenance',
    headline: 'Built for Accuracy on Every Production Floor',
    subtitle: 'Torque Wrenches, Deburring Kits & Machine Tool Accessories',
    description:
      'Digital and click-type torque wrenches, CP Grat-Ex burr removal systems, BT/ISO/SK spindle adaptors, and magnetic workholding solutions.',
    ctaLabel: 'Request a Quote',
    ctaHref: '/request-a-quote/',
    secondaryCtaLabel: 'Technical Downloads',
    secondaryCtaHref: '/downloads/',
    image: '/assets/sunrise/new3-scaled.webp',
    imageAlt: 'Solid carbide endmills, reamers, carbide inserts, and industrial cutting tooling',
    imagePositionClass: 'object-center md:object-right',
  },
];

export const BRAND_AUTHORIZATIONS: BrandAuthorization[] = [
  {
    id: 'cp-grat-ex',
    name: 'CP Grat-Ex',
    title: 'CP Grat-Ex Dealership',
    focus: 'Industrial hand deburring tools, scraper holders, countersinks, and sheet/rib burr removal kits.',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/CP-DEBURRING-TOOLS.pdf',
    coverImage: '/assets/sunrise/CP-DEBURRING-TOOLS-COVER-PIC.webp',
  },
  {
    id: 'kristeel',
    name: 'Kristeel',
    title: 'Kristeel Dealership',
    focus: 'Stainless steel scales, protractors, screw pitch gauges, bevel gauges, feeler gauges, and engineering rules.',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/KRISTEEL-ENGINEERING-GAUGES-1.pdf',
    coverImage: '/assets/sunrise/KRISTEEL-SHINWA-COVER-PAGE.webp',
  },
  {
    id: 'aim-gauges',
    name: 'AIM Gauges',
    title: 'AIM Gauges Dealership',
    focus: 'Go/No-Go thread plug & ring gauges, plain plug & ring gauges, snap gauges, and custom tolerance gauges.',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/UNITY-AIM-THREAD-INSPECTION-ENGINEERING-TOOLS.pdf',
    coverImage: '/assets/sunrise/UNITY-AIM-THREAD-INSPECTION-COVER-PAGE.webp',
  },
  {
    id: 'ultra',
    name: 'Ultra',
    title: 'Ultra Dealership',
    focus: 'Magnetic V-blocks, permanent magnetic lifters, grinding vices, sine bars, and precision tool room equipment.',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ULTRA-MAGNETIC-NON-MAGNETIC-TOOL-ROOM-PRODUCTS.pdf',
    coverImage: '/assets/sunrise/ULTRA-MAGNETIC-AND-NON-MAGNETIC-COVER-PAGE.webp',
  },
  {
    id: 'yamayo',
    name: 'Yamayo',
    title: 'Yamayo Dealership',
    focus: 'Precision measuring instruments, digital calipers, micrometers, and Bliss NDT & inspection instruments.',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/YAMAYO-MEASURING-INSTRUMENTS.pdf',
    coverImage: '/assets/sunrise/YAMAYO-COVER-PAGE.webp',
  },
  {
    id: 'smith',
    name: 'Smith',
    title: 'Smith Dealership',
    focus: 'Industrial workshop vices, pipe & bench hand tools, and engineering equipment.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-yamayo',
    title: 'Yamayo Authorised Sale Agent Certificate',
    brand: 'Yamayo',
    issuingOrganization: 'Yamayo Precision Measuring Instruments',
    category: 'Dealership Certificate',
    image: '/assets/certificates/8482fb3767424ce5a1edba9bd9c1d651-0001-scaled.webp',
    summary:
      'Certifies Sunrise Enterprises, Bengaluru as an authorised sales agent for marketing sales, practical demonstration, and after-sales service of Yamayo Precision Measuring Instruments across India.',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/YAMAYO-MEASURING-INSTRUMENTS.pdf',
  },
  {
    id: 'cert-aim',
    title: 'AIM Gauges & Instruments Dealership Certificate',
    brand: 'AIM Gauges',
    issuingOrganization: 'Aim Gauges & Instruments, Pune',
    category: 'Dealership Certificate',
    image: '/assets/certificates/AIM-DEALERSHIP-scaled.webp',
    summary:
      'Authorises M/s Sunrise Enterprises (Bengaluru) as an authorised dealer for AIM brand thread gauges, plain gauges, snap gauges, measuring pins, and special drawing-based gauges across government, public, and private sectors.',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/UNITY-AIM-THREAD-INSPECTION-ENGINEERING-TOOLS.pdf',
  },
  {
    id: 'cert-cp-gratex',
    title: 'CP Grat-Ex Authorized Distributor Certificate',
    brand: 'CP Grat-Ex',
    issuingOrganization: 'CP Grat-Ex Manufacturing Company, Mumbai',
    category: 'Distributor Authorization',
    image: '/assets/certificates/c02a1d62c826429f814075dee12d73a9-0001-scaled.webp',
    summary:
      'Official distributor authorization issued to M/s Sunrise Enterprises for CP Grat-Ex deburring and countersink tools in the Bengaluru region.',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/CP-DEBURRING-TOOLS.pdf',
  },
  {
    id: 'cert-kristeel',
    title: 'Kristeel - Shinwa Authorized Stockist Certificate',
    brand: 'Kristeel-Shinwa',
    issuingOrganization: 'Kristeel - Shinwa Industries Ltd., Mumbai',
    category: 'Dealership Certificate',
    image: '/assets/certificates/KRISTEEL-DEALERSHIP-scaled.webp',
    summary:
      'Certifies M/s Sunrise Enterprises, Bengaluru as an authorized stockist for the Kristeel-Shinwa range of precision stainless steel rules, measuring instruments, and engineering gauges.',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/KRISTEEL-ENGINEERING-GAUGES-1.pdf',
  },
  {
    id: 'cert-ultra',
    title: 'ULTRA Brand Authorized Dealer Certificate',
    brand: 'Ultra',
    issuingOrganization: 'Uptech Engineering, Pune (ULTRA Brand)',
    category: 'Dealership Certificate',
    image: '/assets/certificates/ULTRA-DEALERSHIP-scaled.webp',
    summary:
      'Certifies M/s Sunrise Enterprises as an authorized dealer for ULTRA brand inspection instruments, magnetic tools, and precision machine shop aids.',
    cataloguePdf: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ULTRA-MAGNETIC-NON-MAGNETIC-TOOL-ROOM-PRODUCTS.pdf',
  },
  {
    id: 'cert-smith',
    title: 'SMITH Brand Authorised Stockist Certificate',
    brand: 'Smith Tools',
    issuingOrganization: 'Smith Tools Co. / Smith Enterprises, Jalandhar',
    category: 'Dealership Certificate',
    image: '/assets/certificates/SMITH-DEALERSHIP-scaled.webp',
    summary:
      'Certifies M/s Sunrise Enterprises, Bengaluru as an authorised stockist for SMITH brand hand tools and industrial vices.',
  },
];

export const CATALOGUES: CatalogueItem[] = [
  {
    id: 'sunrise-general',
    title: 'Sunrise Enterprises Product Catalogue',
    brand: 'Sunrise Enterprises',
    coverImage: '/assets/sunrise/SUNRISE-ENTERPRISES-CATALOGUE-COVER-PAGE-scaled.webp',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/SUNRISE-ENTERPRISES-2017-CATALOGUE.pdf',
  },
  {
    id: 'yamayo-measuring',
    title: 'Yamayo Measuring Instruments Catalogue',
    brand: 'Yamayo',
    coverImage: '/assets/sunrise/YAMAYO-COVER-PAGE.webp',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/YAMAYO-MEASURING-INSTRUMENTS.pdf',
    categorySlug: 'precision-measuring-instruments',
  },
  {
    id: 'eclatorq-torque',
    title: 'Eclatorq Digital Torque Wrench Catalogue',
    brand: 'Eclatorq',
    coverImage: '/assets/sunrise/ECLATORQ-DIGITAL-TORQUE-WRENCH-COVER-PAGE.webp',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ECLATORQ-DIGITAL-TORQUE-WRENCH.pdf',
    categorySlug: 'torque-tool-accessories',
  },
  {
    id: 'cp-deburring',
    title: 'CP Deburring Tools Catalogue',
    brand: 'CP Grat-Ex',
    coverImage: '/assets/sunrise/CP-DEBURRING-TOOLS-COVER-PIC.webp',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/CP-DEBURRING-TOOLS.pdf',
    categorySlug: 'deburring-tools',
  },
  {
    id: 'ultra-magnetic',
    title: 'Ultra Magnetic & Non-Magnetic Tool Room Products',
    brand: 'Ultra',
    coverImage: '/assets/sunrise/ULTRA-MAGNETIC-AND-NON-MAGNETIC-COVER-PAGE.webp',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ULTRA-MAGNETIC-NON-MAGNETIC-TOOL-ROOM-PRODUCTS.pdf',
    categorySlug: 'magnetic-non-magnetic-tools',
  },
  {
    id: 'unity-aim',
    title: 'Unity & AIM Thread Inspection Engineering Tools',
    brand: 'AIM Gauges & Unity',
    coverImage: '/assets/sunrise/UNITY-AIM-THREAD-INSPECTION-COVER-PAGE.webp',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/UNITY-AIM-THREAD-INSPECTION-ENGINEERING-TOOLS.pdf',
    categorySlug: 'inspection-thread-plain-gauges',
  },
  {
    id: 'kristeel-gauges',
    title: 'Kristeel Engineering Gauges Catalogue',
    brand: 'Kristeel',
    coverImage: '/assets/sunrise/KRISTEEL-SHINWA-COVER-PAGE.webp',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/KRISTEEL-ENGINEERING-GAUGES-1.pdf',
    categorySlug: 'engineering-gauges',
  },
];

export const TECHNICAL_DOWNLOADS: TechnicalReferencePdf[] = [
  {
    id: 'bolt-tightening',
    title: 'Bolt Tightening Reference Guide',
    topic: 'Torque & Fasteners',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Bolt-Tightening.pdf',
  },
  {
    id: 'torque-conversion',
    title: 'Torque Conversion Chart',
    topic: 'Torque & Fasteners',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Torque-conversion-chart.pdf',
  },
  {
    id: 'basics-of-torque',
    title: 'Basics of Torque',
    topic: 'Torque & Fasteners',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Basics-of-Torque.pdf',
  },
  {
    id: 'recommended-torque',
    title: 'Recommended Torque for Bolts',
    topic: 'Torque & Fasteners',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Recommended-torque-for-bolts.pdf',
  },
  {
    id: 'screws-and-torque',
    title: 'Screws and Torque Technical Note',
    topic: 'Torque & Fasteners',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Screws-and-torque.pdf',
  },
  {
    id: 'metric-go-nogo',
    title: 'Metric Go / No-Go Pitch Diameter Chart',
    topic: 'Thread Inspection',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Metric-go-nogo-pitch-diameter-chart.pdf',
  },
  {
    id: 'three-wire',
    title: 'How to Use Three-Wire Thread Measuring Units',
    topic: 'Thread Inspection',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/How-to-use-Three-Wire.pdf',
  },
  {
    id: 'iso-tolerances',
    title: 'ISO Tolerances for Holes & Shafts',
    topic: 'Metrology & Fits',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ISO-Tolerances-for-Holes-Shafts.pdf',
  },
  {
    id: 'quick-guide-measuring',
    title: 'Quick Guide to Precision Measuring Instruments',
    topic: 'Metrology & Inspection',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Quick-Guide-to-precision-measuring-instruments.pdf',
  },
  {
    id: 'engineers-pocket-book',
    title: 'Comprehensive Engineers Pocket Book',
    topic: 'General Engineering',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Comprehensive-Engineers-pocket-book.pdf',
  },
  {
    id: 'engineers-data-charts',
    title: "Engineer's Reference Data Charts",
    topic: 'General Engineering',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Engineers-Reference-Data-Charts.pdf',
  },
  {
    id: 'general-conversion',
    title: 'General Conversion Table',
    topic: 'General Engineering',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/General-Conversion-table.pdf',
  },
  {
    id: 'wire-gauge-chart',
    title: 'Wire Gauge Chart',
    topic: 'Gauges & Dimensional',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Wire-gauge-chart.pdf',
  },
  {
    id: 'flanges-ansi',
    title: 'Dimension of Flanges as per ANSI B 16.5 & BS10',
    topic: 'Mechanical Standards',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Dimension-of-Flanges-as-per-ANSI-B-16.5-BS10.pdf',
  },
  {
    id: 'fastener-weight',
    title: 'Fastener Weight Chart',
    topic: 'Mechanical Standards',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Fastener-weight-chart.pdf',
  },
  {
    id: 'ms-structural-steel',
    title: 'Weight of MS Structural Steel',
    topic: 'Mechanical Standards',
    pdfUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Weight-of-MS-Structural-steel.pdf',
  },
];

const RAW_DOWNLOAD_DOCUMENTS: Omit<DownloadDocument, 'fileSizeLabel'>[] = [
  // Product Catalogues (7)
  {
    id: 'sunrise-general',
    title: 'Sunrise Enterprises Product Catalogue',
    category: 'Product Catalogues',
    brandOrTopic: 'Sunrise Enterprises',
    description: 'Comprehensive company product overview covering measuring instruments, gauges, cutting tools, and workshop equipment.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/SUNRISE-ENTERPRISES-2017-CATALOGUE.pdf',
    fileName: 'SUNRISE-ENTERPRISES-2017-CATALOGUE.pdf',
    fileSizeBytes: 4734972,
    coverImage: '/assets/sunrise/SUNRISE-ENTERPRISES-CATALOGUE-COVER-PAGE-scaled.webp',
  },
  {
    id: 'yamayo-measuring',
    title: 'Yamayo Measuring Instruments Catalogue',
    category: 'Product Catalogues',
    brandOrTopic: 'Yamayo',
    description: 'Digital calipers, micrometers, dial indicators, height gauges, and precision measuring equipment catalogue.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/YAMAYO-MEASURING-INSTRUMENTS.pdf',
    fileName: 'YAMAYO-MEASURING-INSTRUMENTS.pdf',
    fileSizeBytes: 1343239,
    coverImage: '/assets/sunrise/YAMAYO-COVER-PAGE.webp',
  },
  {
    id: 'eclatorq-torque',
    title: 'Eclatorq Digital Torque Wrench Catalogue',
    category: 'Product Catalogues',
    brandOrTopic: 'Eclatorq',
    description: 'Digital torque wrenches, torque angle adaptors, and precision tightening systems specifications.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ECLATORQ-DIGITAL-TORQUE-WRENCH.pdf',
    fileName: 'ECLATORQ-DIGITAL-TORQUE-WRENCH.pdf',
    fileSizeBytes: 2585868,
    coverImage: '/assets/sunrise/ECLATORQ-DIGITAL-TORQUE-WRENCH-COVER-PAGE.webp',
  },
  {
    id: 'cp-deburring',
    title: 'CP Deburring Tools Catalogue',
    category: 'Product Catalogues',
    brandOrTopic: 'CP Grat-Ex',
    description: 'Hand deburring blades, holders, countersinks, internal scrapers, and sheet/rib burr removal kits.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/CP-DEBURRING-TOOLS.pdf',
    fileName: 'CP-DEBURRING-TOOLS.pdf',
    fileSizeBytes: 4810950,
    coverImage: '/assets/sunrise/CP-DEBURRING-TOOLS-COVER-PIC.webp',
  },
  {
    id: 'ultra-magnetic',
    title: 'Ultra Magnetic & Non-Magnetic Tool Room Products',
    category: 'Product Catalogues',
    brandOrTopic: 'Ultra',
    description: 'Magnetic V-blocks, permanent magnetic lifters, demagnetizers, sine bars, and precision tool room workholding.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ULTRA-MAGNETIC-NON-MAGNETIC-TOOL-ROOM-PRODUCTS.pdf',
    fileName: 'ULTRA-MAGNETIC-NON-MAGNETIC-TOOL-ROOM-PRODUCTS.pdf',
    fileSizeBytes: 17633747,
    coverImage: '/assets/sunrise/ULTRA-MAGNETIC-AND-NON-MAGNETIC-COVER-PAGE.webp',
  },
  {
    id: 'unity-aim',
    title: 'Unity & AIM Thread Inspection Engineering Tools',
    category: 'Product Catalogues',
    brandOrTopic: 'AIM Gauges & Unity',
    description: 'Thread plug gauges, thread ring gauges, plain plug/ring gauges, snap gauges, and thread measuring pins.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/UNITY-AIM-THREAD-INSPECTION-ENGINEERING-TOOLS.pdf',
    fileName: 'UNITY-AIM-THREAD-INSPECTION-ENGINEERING-TOOLS.pdf',
    fileSizeBytes: 1497815,
    coverImage: '/assets/sunrise/UNITY-AIM-THREAD-INSPECTION-COVER-PAGE.webp',
  },
  {
    id: 'kristeel-gauges',
    title: 'Kristeel Engineering Gauges Catalogue',
    category: 'Product Catalogues',
    brandOrTopic: 'Kristeel',
    description: 'Stainless steel engineering rules, bevel protractors, screw pitch gauges, radius gauges, and feeler gauges.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/KRISTEEL-ENGINEERING-GAUGES-1.pdf',
    fileName: 'KRISTEEL-ENGINEERING-GAUGES-1.pdf',
    fileSizeBytes: 73535147,
    coverImage: '/assets/sunrise/KRISTEEL-SHINWA-COVER-PAGE.webp',
  },

  // Technical Specifications (9)
  {
    id: 'iso-tolerances',
    title: 'ISO Tolerances for Holes & Shafts',
    category: 'Technical Specifications',
    brandOrTopic: 'Metrology & Fits',
    description: 'Standard ISO tolerance grades, hole-basis and shaft-basis fit tables for plug/ring gauge selection.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/ISO-Tolerances-for-Holes-Shafts.pdf',
    fileName: 'ISO-Tolerances-for-Holes-Shafts.pdf',
    fileSizeBytes: 120212,
  },
  {
    id: 'metric-go-nogo',
    title: 'Metric Go / No-Go Pitch Diameter Chart',
    category: 'Technical Specifications',
    brandOrTopic: 'Thread Inspection',
    description: 'Metric ISO thread pitch diameter limits for Go and No-Go inspection thread plug and ring gauges.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Metric-go-nogo-pitch-diameter-chart.pdf',
    fileName: 'Metric-go-nogo-pitch-diameter-chart.pdf',
    fileSizeBytes: 10749,
  },
  {
    id: 'torque-conversion',
    title: 'Torque Conversion Chart',
    category: 'Technical Specifications',
    brandOrTopic: 'Torque & Fasteners',
    description: 'Quick-reference conversion chart across Nm, kgf·m, lbf·ft, and lbf·in torque measurement units.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Torque-conversion-chart.pdf',
    fileName: 'Torque-conversion-chart.pdf',
    fileSizeBytes: 46035,
  },
  {
    id: 'recommended-torque',
    title: 'Recommended Torque for Bolts',
    category: 'Technical Specifications',
    brandOrTopic: 'Torque & Fasteners',
    description: 'Recommended tightening torque tables by bolt diameter, thread pitch, and fastener property class.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Recommended-torque-for-bolts.pdf',
    fileName: 'Recommended-torque-for-bolts.pdf',
    fileSizeBytes: 125028,
  },
  {
    id: 'flanges-ansi',
    title: 'Dimension of Flanges as per ANSI B 16.5 & BS10',
    category: 'Technical Specifications',
    brandOrTopic: 'Mechanical Standards',
    description: 'Standard industrial flange dimensional tables and bolt circle specifications under ANSI B 16.5 and BS10.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Dimension-of-Flanges-as-per-ANSI-B-16.5-BS10.pdf',
    fileName: 'Dimension-of-Flanges-as-per-ANSI-B-16.5-BS10.pdf',
    fileSizeBytes: 198005,
  },
  {
    id: 'wire-gauge-chart',
    title: 'Wire Gauge Chart',
    category: 'Technical Specifications',
    brandOrTopic: 'Gauges & Dimensional',
    description: 'SWG and AWG wire and sheet thickness gauge conversion reference chart in millimetres and inches.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Wire-gauge-chart.pdf',
    fileName: 'Wire-gauge-chart.pdf',
    fileSizeBytes: 93771,
  },
  {
    id: 'general-conversion',
    title: 'General Conversion Table',
    category: 'Technical Specifications',
    brandOrTopic: 'General Engineering',
    description: 'Workshop unit conversion factors for length, area, mass, force, pressure, and temperature.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/General-Conversion-table.pdf',
    fileName: 'General-Conversion-table.pdf',
    fileSizeBytes: 38059,
  },
  {
    id: 'fastener-weight',
    title: 'Fastener Weight Chart',
    category: 'Technical Specifications',
    brandOrTopic: 'Mechanical Standards',
    description: 'Approximate weight reference charts for hex bolts, nuts, and standard industrial fasteners.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Fastener-weight-chart.pdf',
    fileName: 'Fastener-weight-chart.pdf',
    fileSizeBytes: 74985,
  },
  {
    id: 'ms-structural-steel',
    title: 'Weight of MS Structural Steel',
    category: 'Technical Specifications',
    brandOrTopic: 'Mechanical Standards',
    description: 'Standard mild steel sections, flats, angles, channels, and plate weight-per-metre reference tables.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Weight-of-MS-Structural-steel.pdf',
    fileName: 'Weight-of-MS-Structural-steel.pdf',
    fileSizeBytes: 115459,
  },

  // Reference Guides (7)
  {
    id: 'quick-guide-measuring',
    title: 'Quick Guide to Precision Measuring Instruments',
    category: 'Reference Guides',
    brandOrTopic: 'Metrology & Inspection',
    description: 'Illustrated guide to reading, handling, and caring for vernier calipers, micrometers, and dial indicators.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Quick-Guide-to-precision-measuring-instruments.pdf',
    fileName: 'Quick-Guide-to-precision-measuring-instruments.pdf',
    fileSizeBytes: 11181592,
  },
  {
    id: 'engineers-pocket-book',
    title: 'Comprehensive Engineers Pocket Book',
    category: 'Reference Guides',
    brandOrTopic: 'General Engineering',
    description: 'Shop-floor mechanical engineering pocket reference covering threads, machining allowances, and workshop formulae.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Comprehensive-Engineers-pocket-book.pdf',
    fileName: 'Comprehensive-Engineers-pocket-book.pdf',
    fileSizeBytes: 730703,
  },
  {
    id: 'engineers-data-charts',
    title: "Engineer's Reference Data Charts",
    category: 'Reference Guides',
    brandOrTopic: 'General Engineering',
    description: 'Compiled engineering data charts for tapping drill sizes, tolerances, and workshop calculations.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Engineers-Reference-Data-Charts.pdf',
    fileName: 'Engineers-Reference-Data-Charts.pdf',
    fileSizeBytes: 1216182,
  },
  {
    id: 'bolt-tightening',
    title: 'Bolt Tightening Reference Guide',
    category: 'Reference Guides',
    brandOrTopic: 'Torque & Fasteners',
    description: 'Engineering guidelines for bolted joint preload, friction coefficients, and calibrated torque wrench practice.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Bolt-Tightening.pdf',
    fileName: 'Bolt-Tightening.pdf',
    fileSizeBytes: 655329,
  },
  {
    id: 'basics-of-torque',
    title: 'Basics of Torque',
    category: 'Reference Guides',
    brandOrTopic: 'Torque & Fasteners',
    description: 'Fundamentals of torque measurement, click vs digital wrenches, and calibration intervals for assembly lines.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Basics-of-Torque.pdf',
    fileName: 'Basics-of-Torque.pdf',
    fileSizeBytes: 703257,
  },
  {
    id: 'screws-and-torque',
    title: 'Screws and Torque Technical Note',
    category: 'Reference Guides',
    brandOrTopic: 'Torque & Fasteners',
    description: 'Technical handbook examining fastener thread engagement, seating torque, and assembly repeatability.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Screws-and-torque.pdf',
    fileName: 'Screws-and-torque.pdf',
    fileSizeBytes: 1545334,
  },
  {
    id: 'three-wire',
    title: 'How to Use Three-Wire Thread Measuring Units',
    category: 'Reference Guides',
    brandOrTopic: 'Thread Inspection',
    description: 'Step-by-step instructions and wire size selection for measuring pitch diameter with three-wire sets.',
    fileUrl: 'https://sunriseenterprise.net/wp-content/uploads/2021/07/How-to-use-Three-Wire.pdf',
    fileName: 'How-to-use-Three-Wire.pdf',
    fileSizeBytes: 271900,
  },
];

export const DOWNLOAD_DOCUMENTS: DownloadDocument[] = RAW_DOWNLOAD_DOCUMENTS.map((doc) => ({
  ...doc,
  fileSizeLabel: formatFileSize(doc.fileSizeBytes),
}));

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'facebook',
    platform: 'Facebook',
    label: 'Facebook Profile',
    description: 'Official Facebook link listed on Sunrise Enterprises (sunriseenterprise.net).',
    url: 'https://www.facebook.com',
    note: 'Direct social link published on sunriseenterprise.net',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    label: 'Instagram Profile',
    description: 'Official Instagram link listed on Sunrise Enterprises (sunriseenterprise.net).',
    url: 'https://www.instagram.com/',
    note: 'Direct social link published on sunriseenterprise.net',
  },
];

export const INDUSTRIES_SERVED: IndustrySector[] = [
  {
    id: 'automobile',
    name: 'Automobile & Automotive Components',
    summary:
      'High-repeatability calibrated torque tools, solid carbide cutting tools, Go/No-Go thread inspection gauges, and precision micrometers for powertrain, chassis, and tier-1 component manufacturing.',
    keyCategories: ['Torque Tools & Accessories', 'Carbide Cutting Tools', 'Inspection Thread & Plain Gauges'],
    image: '/assets/sunrise/new2-scaled.webp',
  },
  {
    id: 'aerospace',
    name: 'Aerospace Manufacturing',
    summary:
      'Tight-tolerance metrology instruments, bore gauges, ultrasonic & coating thickness NDT instruments, and specialized carbide endmills for high-integrity structural and turbine machining.',
    keyCategories: ['Precision Measuring Instruments', 'NDT Instruments', 'Carbide Cutting Tools'],
    image: '/assets/sunrise/Untitled-design-scaled.webp',
  },
  {
    id: 'defence',
    name: 'Defence & Government Establishments',
    summary:
      'Custom-specification inspection gauges, traceable measuring tools, and workshop equipment procured for public-sector, defence, and government manufacturing units.',
    keyCategories: ['Inspection Thread & Plain Gauges', 'Precision Measuring Instruments', 'Hand Tools'],
    image: '/assets/sunrise/new-scaled.webp',
  },
  {
    id: 'sheet-metal',
    name: 'Sheet Metal Industries',
    summary:
      'Heavy-duty sheet and rib deburrers, steel rules, protractors, weld & radius gauges, and magnetic lifters designed for sheet metal fabrication and finishing lines.',
    keyCategories: ['Deburring Tools', 'Engineering Gauges', 'Magnetic & Non-Magnetic Tools'],
    image: '/assets/sunrise/51-scaled.webp',
  },
  {
    id: 'workshops',
    name: 'Engineering Workshops & Tool Rooms',
    summary:
      'Magnetic V-blocks, granite surface plates, sine vices, BT/ISO/SK machine tool adaptors, ER collets, and HSS cutting tools for daily machining and tool-room inspection.',
    keyCategories: ['Machine Tool Accessories', 'Magnetic & Non-Magnetic Tools', 'HSS Cutting Tools'],
    image: '/assets/sunrise/new4-scaled.webp',
  },
  {
    id: 'institutions',
    name: 'Polytechnic & Engineering Colleges',
    summary:
      'Durable engineering gauges, steel scales, combination squares, vernier calipers, micrometers, and foundational hand tool kits for mechanical labs and technical training institutes.',
    keyCategories: ['Engineering Gauges', 'Precision Measuring Instruments', 'Hand Tools'],
    image: '/assets/sunrise/new1-scaled.webp',
  },
];
