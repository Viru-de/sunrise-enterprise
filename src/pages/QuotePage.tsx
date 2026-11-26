import { useSearchParams } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { EnquiryForm } from '../components/EnquiryForm';
import { PRODUCT_CATEGORIES } from '../data/catalog';
import { COMPANY_INFO } from '../data/company';

export function QuotePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedProduct = searchParams.get('product') || '';

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Request a Quote', url: '/request-a-quote/' },
  ];

  const handleQuickSelect = (categoryName: string) => {
    setSearchParams({ product: categoryName }, { replace: true });
  };

  return (
    <>
      <SeoHead
        title="Request a Quote | Industrial Tools & Precision Instruments — Sunrise Enterprises Bengaluru"
        description="Submit a Request for Quotation (RFQ) for precision measuring instruments, carbide cutting tools, engineering gauges, torque wrenches, and NDT instruments in Bengaluru."
        canonicalPath="/request-a-quote/"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="B2B Quotation & Technical Sourcing"
        title="Request a Quotation"
        description="Provide part specifications, tool sizes, brand preferences, and required quantities. Our Bengaluru team prepares commercial quotations for standard and custom-specification orders."
        breadcrumbs={breadcrumbs}
        backgroundImage={COMPANY_INFO.heroImage}
        imageAlt="Precision CNC machining and industrial cutting tools supplied for manufacturing RFQs"
        objectPosition="right center"
      />

      <section className="py-12 sm:py-16 bg-[#F3F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 rounded-2xl border border-[#DCE5EF] bg-white p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#231F20]">Quick-Select Tool Category (Optional)</h2>
              <div className="flex flex-wrap gap-2">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => handleQuickSelect(cat.name)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                      selectedProduct === cat.name
                        ? 'bg-[#0065B3] border-[#0065B3] text-white'
                        : 'bg-[#F3F7FB] border-[#DCE5EF] text-[#231F20] hover:border-[#0065B3]'
                    }`}
                  >
                    {cat.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#DCE5EF]">
              <EnquiryForm defaultProduct={selectedProduct} sourcePage="request-a-quote" />
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-xl border border-[#DCE5EF] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#231F20]">Procurement Assistance</h2>
              <p className="text-sm text-[#4A5565] leading-relaxed">
                For urgent plant breakdowns, multi-line BOM quotations, or custom gauge drawings, reach our Bengaluru sales counter directly.
              </p>
              <div className="space-y-2.5 text-sm pt-2 border-t border-[#DCE5EF]">
                <a
                  href={COMPANY_INFO.phones[0].href}
                  className="flex items-center gap-2 font-semibold text-[#231F20] hover:text-[#0065B3] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0065B3]" aria-hidden="true" />
                  <span>{COMPANY_INFO.phones[0].display}</span>
                </a>
                <a
                  href={COMPANY_INFO.phones[2].href}
                  className="flex items-center gap-2 font-medium text-[#4A5565] hover:text-[#0065B3] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0065B3]" aria-hidden="true" />
                  <span>{COMPANY_INFO.phones[2].display}</span>
                </a>
                <a
                  href={COMPANY_INFO.emails[0].href}
                  className="flex items-center gap-2 font-medium text-[#4A5565] hover:text-[#0065B3]"
                >
                  <Mail className="w-4 h-4 text-[#0065B3]" aria-hidden="true" />
                  <span>{COMPANY_INFO.emails[0].address}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
