import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { COMPANY_INFO, INDUSTRIES_SERVED } from '../data/company';

export function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'About Us', url: '/about-us/' },
  ];

  return (
    <>
      <SeoHead
        title="About Sunrise Enterprises | Industrial Tools Supplier in Bengaluru Since 1985"
        description="Founded in 1985 by Mr. Murtaza Kalangi in Bengaluru, Sunrise Enterprises is led by Mr. Juzer Kalangi (BE Mech) and Mr. Hamza Kalangi (B.Com), supplying engineering and precision tools."
        canonicalPath="/about-us/"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Established 1985 · S.P. Road, Bengaluru"
        title="About Sunrise Enterprises"
        description="House of Engineering Items — serving manufacturing industries, engineering workshops, defence, and technical institutions from Bengaluru since 1985."
        breadcrumbs={breadcrumbs}
        backgroundImage={COMPANY_INFO.yamayoDisplayImage}
        imageAlt="Sunrise Enterprises precision micrometers, bore gauges, and vernier calipers exhibition table"
        objectPosition="center 48%"
      />

      <section className="py-14 sm:py-16 bg-white border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl font-bold tracking-tight text-[#231F20]">
              Our Heritage &amp; Leadership
            </h2>
            {COMPANY_INFO.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base text-[#4A5565] leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#DCE5EF] bg-[#F3F7FB] p-5 space-y-1">
                <p className="text-xs font-medium text-[#647080]">Founder (1985)</p>
                <p className="text-base font-semibold text-[#231F20]">{COMPANY_INFO.founder}</p>
                <p className="text-xs text-[#4A5565]">Established Sunrise Enterprises in Bengaluru</p>
              </div>
              <div className="rounded-xl border border-[#DCE5EF] bg-[#F3F7FB] p-5 space-y-1">
                <p className="text-xs font-medium text-[#647080]">Current Leadership</p>
                <p className="text-base font-semibold text-[#231F20]">
                  {COMPANY_INFO.leadership[0].name} ({COMPANY_INFO.leadership[0].credential})
                </p>
                <p className="text-sm font-medium text-[#231F20]">
                  {COMPANY_INFO.leadership[1].name} ({COMPANY_INFO.leadership[1].credential})
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl overflow-hidden border border-[#DCE5EF] bg-[#F3F7FB]">
              <SafeImage
                src={COMPANY_INFO.exhibitionImage}
                alt="Sunrise Enterprises team at industrial exhibition stall M141"
                className="w-full h-64 sm:h-72 object-cover"
              />
              <div className="p-4 border-t border-[#DCE5EF] text-xs text-[#4A5565]">
                Sunrise Enterprises exhibition stall displaying Aim Gauges, Bliss NDT Instruments by Yamayo, and tool room instruments.
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#DCE5EF] bg-[#F3F7FB]">
              <SafeImage
                src={COMPANY_INFO.yamayoDisplayImage}
                alt="Precision micrometers, bore gauges, and vernier calipers display"
                className="w-full h-56 object-cover"
              />
              <div className="p-4 border-t border-[#DCE5EF] text-xs text-[#4A5565]">
                Precision measuring instruments display including outside micrometers, depth micrometers, dial bore gauges, and digital calipers.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F3F7FB] border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-[#231F20]">
              Vendor Evaluation &amp; Procurement Commitments
            </h2>
            <p className="text-sm sm:text-base text-[#4A5565]">
              Our policy towards selecting manufacturing partners pivots around two commitments: qualitative superiority and competitive, practical pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPANY_INFO.vendorCommitments.map((item) => (
              <div key={item.title} className="rounded-xl border border-[#DCE5EF] bg-white p-5 space-y-2">
                <ShieldCheck className="w-5 h-5 text-[#0065B3]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#231F20]">{item.title}</h3>
                <p className="text-sm text-[#4A5565] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0065B3]">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Bengaluru Headquarters</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#231F20]">
              Serving {INDUSTRIES_SERVED.length}+ Industrial Sectors Across India
            </h2>
            <p className="text-sm sm:text-base text-[#4A5565]">
              Visit us at {COMPANY_INFO.addressPrimary.formatted} or reach out online to discuss custom tooling or bulk procurement.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/products/"
              className="btn-brand-primary px-5 py-3 text-sm"
            >
              <span>Browse Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact-us/"
              className="btn-brand-secondary px-5 py-3 text-sm"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
