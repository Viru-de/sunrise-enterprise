import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { HeroSlider } from '../components/HeroSlider';
import { EnquiryForm } from '../components/EnquiryForm';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/catalog';
import {
  BRAND_AUTHORIZATIONS,
  COMPANY_INFO,
  INDUSTRIES_SERVED,
} from '../data/company';
import { SUNRISE_FAQS } from '../data/faq';

const Product3DViewer = lazy(() =>
  import('../components/Product3DViewer').then((m) => ({ default: m.Product3DViewer }))
);

export function HomePage() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const viewer3DAnchorRef = useRef<HTMLDivElement>(null);
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  useEffect(() => {
    if (shouldMount3D) return;
    const node = viewer3DAnchorRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldMount3D(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldMount3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMount3D]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SUNRISE_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Sunrise Enterprises | Precision Engineering & Industrial Tools in Bengaluru"
        description="Established in 1985, Sunrise Enterprises is a trusted supplier of precision measuring instruments, carbide & HSS cutting tools, engineering gauges, torque tools, and NDT instruments in Bengaluru."
        canonicalPath="/"
        jsonLd={[faqSchema]}
      />

      {/* 1. FULL-WIDTH HERO SLIDER */}
      <HeroSlider />

      {/* 2. PRODUCT CATEGORY SHOWCASE (All 11 Verified Categories) */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#0065B3]">
                Complete Industrial Supply Range
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#231F20] [text-wrap:balance]">
                Industrial Tools &amp; Metrology Categories
              </h2>
              <p className="text-sm sm:text-base text-[#4A5565] leading-relaxed">
                Explore all 11 specialized product divisions supplied from Bengaluru to manufacturers, tool rooms, and laboratories.
              </p>
            </div>
            <Link
              to="/products/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0065B3] hover:text-[#004E8C] whitespace-nowrap shrink-0"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {PRODUCT_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={`/products/${category.slug}/`}
                className="group flex flex-col rounded-xl border border-[#DCE5EF] bg-white hover:border-[#0065B3] hover:shadow-[0_10px_28px_rgba(0,101,179,0.08)] transition-all duration-200 overflow-hidden"
              >
                <div className="aspect-[4/3] bg-[#F3F7FB] border-b border-[#DCE5EF] overflow-hidden flex items-center justify-center p-3">
                  <SafeImage
                    src={category.heroImage}
                    alt={`${category.name} supplied by Sunrise Enterprises Bengaluru`}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-[#231F20] group-hover:text-[#0065B3] transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-[#4A5565] line-clamp-3 leading-relaxed">
                      {category.summary}
                    </p>
                  </div>
                  <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold text-[#0065B3]">
                    <span>Explore Products</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 3D PRODUCT STUDIO */}
      <section id="interactive-3d" className="py-16 sm:py-20 bg-[#F3F7FB] bg-precision-grid border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#0065B3]">
                Interactive 3D Engineering Inspection
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#231F20] [text-wrap:balance]">
                Inspect Precision Tools in 3D
              </h2>
              <p className="text-sm sm:text-base text-[#4A5565] leading-relaxed">
                Rotate, zoom, and inspect exploded sub-assemblies of representative measuring instruments, carbide end mills, and inspection thread gauges alongside verified product photos.
              </p>
            </div>
            <Link
              to="/request-a-quote/"
              className="btn-brand-secondary px-4 py-2.5 text-sm whitespace-nowrap shrink-0"
            >
              <span>Request Technical Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div ref={viewer3DAnchorRef}>
            {shouldMount3D ? (
              <Suspense
                fallback={
                  <div className="h-[520px] rounded-2xl border border-[#DCE5EF] bg-[#07192E] text-slate-300 flex items-center justify-center text-sm">
                    Loading interactive 3D inspection studio...
                  </div>
                }
              >
                <Product3DViewer initialToolId="micrometer" />
              </Suspense>
            ) : (
              <div className="h-[520px] rounded-2xl border border-[#DCE5EF] bg-[#07192E] text-slate-200 flex flex-col items-center justify-center gap-4 p-6 text-center">
                <p className="text-sm text-slate-300 max-w-md">
                  Interactive 3D metrology &amp; cutting tool inspection studio loads automatically as you scroll into view.
                </p>
                <button
                  type="button"
                  onClick={() => setShouldMount3D(true)}
                  className="btn-brand-primary px-5 py-2.5 text-sm cursor-pointer"
                >
                  Load 3D Inspection Studio
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#0065B3]">
                Verified Industrial Lineup
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#231F20] [text-wrap:balance]">
                Featured Instruments &amp; Tooling
              </h2>
              <p className="text-sm sm:text-base text-[#4A5565]">
                Core measuring instruments, cutting tools, gauges, and workshop systems supplied to buyers across Bengaluru.
              </p>
            </div>
            <Link
              to="/products/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0065B3] hover:text-[#004E8C] whitespace-nowrap shrink-0"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.slug}
                className="flex flex-col rounded-xl border border-[#DCE5EF] bg-white overflow-hidden hover:border-[#0065B3] hover:shadow-[0_10px_28px_rgba(0,101,179,0.08)] transition-all"
              >
                <Link
                  to={`/products/${product.categorySlug}/${product.slug}/`}
                  className="aspect-[4/3] bg-[#F3F7FB] border-b border-[#DCE5EF] p-4 flex items-center justify-center overflow-hidden"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#0065B3]">{product.categoryName}</p>
                    <h3 className="text-base font-semibold text-[#231F20] leading-snug">
                      <Link
                        to={`/products/${product.categorySlug}/${product.slug}/`}
                        className="hover:text-[#0065B3] transition-colors"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#4A5565] line-clamp-2 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#DCE5EF] flex items-center justify-between gap-2">
                    <Link
                      to={`/products/${product.categorySlug}/${product.slug}/`}
                      className="text-xs font-semibold text-[#231F20] hover:text-[#0065B3] whitespace-nowrap transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      to={`/request-a-quote/?product=${encodeURIComponent(product.name)}`}
                      className="btn-brand-primary px-3 py-1.5 text-xs whitespace-nowrap"
                    >
                      Request a Quote
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE SUNRISE ENTERPRISES + GEO ENTITY CLARITY */}
      <section className="py-16 sm:py-20 bg-brand-banner text-white border-b border-[#163A63]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#F48221]">
                Established 1985 · Bengaluru
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                Focused on Engineering Reliability &amp; Custom Sourcing
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Founded by {COMPANY_INFO.founder} in 1985 and led by {COMPANY_INFO.leadership[0].name} ({COMPANY_INFO.leadership[0].credential}) and {COMPANY_INFO.leadership[1].name} ({COMPANY_INFO.leadership[1].credential}), Sunrise Enterprises supports industrial procurement from S.P. Road, Bengaluru.
              </p>
              <div className="rounded-xl overflow-hidden border border-[#19426F] bg-[#0D2542]">
                <SafeImage
                  src={COMPANY_INFO.exhibitionImage}
                  alt="Sunrise Enterprises exhibition booth showcasing Aim Gauges, Bliss NDT Instruments, and tool room equipment"
                  className="w-full h-56 object-cover"
                />
                <p className="px-4 py-2.5 text-xs text-slate-300">
                  Sunrise Enterprises industrial tools and inspection gauges showcase.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {COMPANY_INFO.vendorCommitments.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#19426F] bg-[#0D2542]/80 p-6 space-y-2.5"
                >
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-200 leading-relaxed">{item.detail}</p>
                </div>
              ))}
              <div className="sm:col-span-2 rounded-xl border border-[#19426F] bg-[#07192E]/75 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-white">
                    Need custom tolerance gauges or non-standard carbide tooling?
                  </h3>
                  <p className="text-sm text-slate-300">
                    Share your drawing specifications or brand requirement with our S.P. Road technical sales desk.
                  </p>
                </div>
                <Link
                  to="/about-us/"
                  className="btn-brand-accent px-4 py-2.5 text-sm whitespace-nowrap shrink-0"
                >
                  <span>About Our Company</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES SERVED */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#0065B3]">
                Sector Applications
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#231F20] [text-wrap:balance]">
                Industries We Supply
              </h2>
              <p className="text-sm sm:text-base text-[#4A5565]">
                Serving private manufacturers, public-sector undertakings, defence establishments, workshops, and engineering colleges.
              </p>
            </div>
            <Link
              to="/industries/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0065B3] hover:text-[#004E8C] whitespace-nowrap shrink-0"
            >
              <span>Explore Sector Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_SERVED.map((sector) => (
              <div
                key={sector.id}
                className="rounded-xl border border-[#DCE5EF] bg-white overflow-hidden flex flex-col hover:border-[#0065B3] transition-colors"
              >
                <div className="aspect-[16/9] bg-[#F3F7FB] overflow-hidden">
                  <SafeImage
                    src={sector.image}
                    alt={`${sector.name} industrial tooling`}
                    className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div className="p-5 space-y-2.5 flex-1">
                  <h3 className="text-base font-semibold text-[#231F20]">{sector.name}</h3>
                  <p className="text-sm text-[#4A5565] leading-relaxed">{sector.summary}</p>
                  <p className="text-xs text-[#647080] pt-1">
                    {sector.keyCategories.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. VERIFIED AUTHORIZATIONS & BRANDS */}
      <section className="py-16 sm:py-20 bg-[#F3F7FB] border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#0065B3]">
                Authorized Dealerships &amp; Catalogues
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#231F20] [text-wrap:balance]">
                Verified Brand Authorizations
              </h2>
              <p className="text-sm sm:text-base text-[#4A5565]">
                Authorized dealerships and technical product catalogues maintained by Sunrise Enterprises.
              </p>
            </div>
            <Link
              to="/authorizations/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0065B3] hover:text-[#004E8C] whitespace-nowrap shrink-0"
            >
              <span>View Authorizations &amp; PDFs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BRAND_AUTHORIZATIONS.map((brand) => (
              <div
                key={brand.id}
                className="rounded-xl border border-[#DCE5EF] bg-white p-5 flex flex-col justify-between gap-4 hover:border-[#0065B3] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#231F20]">{brand.name}</h3>
                    <ShieldCheck className="w-5 h-5 text-[#0065B3] shrink-0" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-medium text-[#647080]">{brand.title}</p>
                  <p className="text-sm text-[#4A5565] leading-relaxed">{brand.focus}</p>
                </div>

                {brand.cataloguePdf && (
                  <a
                    href={brand.cataloguePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0065B3] hover:text-[#004E8C] pt-2 border-t border-[#DCE5EF]"
                  >
                    <span>Download Brand Catalogue (PDF)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BENGALURU INDUSTRIAL SUPPLY COVERAGE (Local SEO + GEO) */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-10">
            <p className="text-xs font-semibold tracking-wide text-[#0065B3]">
              Bengaluru Industrial Supply Network
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#231F20] [text-wrap:balance]">
              Supplying Industrial Estates Across Bengaluru &amp; Karnataka
            </h2>
            <p className="text-sm sm:text-base text-[#4A5565] leading-relaxed">
              Operating from our headquarters on S.P. Road Cross in central Bengaluru, we supply precision measuring instruments, cutting tools, gauges, and workshop hardware to manufacturing units across Bengaluru’s major industrial hubs and nationwide.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMPANY_INFO.bengaluruServiceCorridors.map((corridor) => (
              <div
                key={corridor.area}
                className="rounded-xl border border-[#DCE5EF] bg-[#F3F7FB] p-4 space-y-1.5"
              >
                <h3 className="text-sm font-semibold text-[#231F20]">{corridor.area}</h3>
                <p className="text-xs text-[#4A5565] leading-relaxed">{corridor.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. AEO FAQ SECTION */}
      <section className="py-16 sm:py-20 bg-[#F3F7FB] border-b border-[#DCE5EF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-8">
            <p className="text-xs font-semibold tracking-wide text-[#0065B3]">
              Procurement &amp; Technical Answers
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#231F20]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#DCE5EF] border border-[#DCE5EF] rounded-xl bg-white overflow-hidden">
            {SUNRISE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F3F7FB] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#231F20]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0065B3] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#4A5565] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. CONVERSION-FOCUSED CONTACT & ENQUIRY SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-wide text-[#0065B3]">
                  Direct Industrial Enquiries
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#231F20] [text-wrap:balance]">
                  Request a Quotation or Technical Consultation
                </h2>
                <p className="text-sm sm:text-base text-[#4A5565] leading-relaxed">
                  Share your tool category, part tolerances, or quantity requirements. Our Bengaluru sales team responds directly with availability and quotation details.
                </p>
              </div>

              <div className="space-y-4 pt-2 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#0065B3] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#231F20]">Sunrise Enterprises (Bengaluru)</p>
                    <p className="text-[#4A5565]">{COMPANY_INFO.addressPrimary.formatted}</p>
                    <a
                      href={COMPANY_INFO.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0065B3] hover:text-[#004E8C] mt-1"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#0065B3] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1 tabular-nums">
                    {COMPANY_INFO.phones.map((p) => (
                      <div key={p.display}>
                        <span className="text-[#647080] text-xs">{p.label}: </span>
                        <a href={p.href} className="font-medium text-[#231F20] hover:text-[#0065B3]">
                          {p.display}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#0065B3] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#647080]">Email</p>
                    <a
                      href={COMPANY_INFO.emails[0].href}
                      className="font-medium text-[#231F20] hover:text-[#0065B3]"
                    >
                      {COMPANY_INFO.emails[0].address}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#DCE5EF] bg-[#F3F7FB] p-6 sm:p-8">
              <EnquiryForm sourcePage="homepage" compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
