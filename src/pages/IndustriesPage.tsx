import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { COMPANY_INFO, INDUSTRIES_SERVED } from '../data/company';

export function IndustriesPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Industries Served', url: '/industries/' },
  ];

  return (
    <>
      <SeoHead
        title="Industries Served | Automotive, Aerospace, Defence & Workshops — Sunrise Enterprises Bengaluru"
        description="Sunrise Enterprises supplies industrial tooling, precision metrology, and cutting tools to automotive, aerospace, defence, sheet metal, workshops, and engineering colleges in Bengaluru and India."
        canonicalPath="/industries/"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Industrial Sector Supply"
        title="Industries Served Across Bengaluru & India"
        description="Supporting government, defence, private manufacturing, automotive, aerospace, sheet metal, and technical education institutions with specialized engineering tooling."
        breadcrumbs={breadcrumbs}
        backgroundImage="/assets/sunrise/slider1.webp"
        imageAlt="Industrial machining and engineering equipment supplied across manufacturing sectors"
        objectPosition="right center"
      />

      <section className="py-14 sm:py-16 bg-white border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INDUSTRIES_SERVED.map((sector) => (
              <div
                key={sector.id}
                className="rounded-2xl border border-[#DCE5EF] bg-white overflow-hidden flex flex-col hover:border-[#0065B3] transition-colors"
              >
                <div className="aspect-[16/9] bg-[#F3F7FB] overflow-hidden">
                  <SafeImage
                    src={sector.image}
                    alt={`${sector.name} industrial tools`}
                    className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-[#231F20]">{sector.name}</h2>
                    <p className="text-sm text-[#4A5565] leading-relaxed">{sector.summary}</p>
                  </div>
                  <div className="pt-4 border-t border-[#DCE5EF] flex items-center justify-between gap-4">
                    <span className="text-xs text-[#647080]">
                      {sector.keyCategories.join(' · ')}
                    </span>
                    <Link
                      to={`/request-a-quote/?product=${encodeURIComponent(`${sector.name} Tooling`)}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0065B3] hover:text-[#004E8C] whitespace-nowrap shrink-0"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F3F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-[#231F20]">
              Bengaluru Industrial Coverage from S.P. Road
            </h2>
            <p className="text-sm sm:text-base text-[#4A5565]">
              All supplies and enquiries are coordinated from our Bengaluru office at S.P. Road Cross, serving procurement teams across major Karnataka manufacturing zones.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMPANY_INFO.bengaluruServiceCorridors.map((c) => (
              <div key={c.area} className="rounded-xl border border-[#DCE5EF] bg-white p-4 space-y-1">
                <h3 className="text-sm font-semibold text-[#231F20]">{c.area}</h3>
                <p className="text-xs text-[#4A5565] leading-relaxed">{c.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
