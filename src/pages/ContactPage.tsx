import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { EnquiryForm } from '../components/EnquiryForm';
import { COMPANY_INFO } from '../data/company';

export function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Contact Us', url: '/contact-us/' },
  ];

  return (
    <>
      <SeoHead
        title="Contact Sunrise Enterprises | S.P. Road, Bengaluru — Phone, Email & Map"
        description="Contact Sunrise Enterprises at No. 6, K.S Lane, S.P. Road Cross, Bengaluru 560002. Call +(91)-9916032463 or email contact@sunriseenterprise.net for industrial tools & gauges."
        canonicalPath="/contact-us/"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Bengaluru Industrial Tools Counter & Sales Desk"
        title="Contact Sunrise Enterprises"
        description="Reach our Bengaluru sales and procurement desk by phone, email, or in person near S.P. Road Cross."
        breadcrumbs={breadcrumbs}
        backgroundImage="/assets/sunrise/new-scaled.webp"
        imageAlt="Precision measuring instruments, micrometers, and calipers supplied at Sunrise Enterprises Bengaluru"
        objectPosition="right center"
      />

      <section className="py-14 sm:py-16 bg-white border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* NAP & Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#DCE5EF] bg-[#F3F7FB] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0065B3] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2 text-sm">
                  <h2 className="font-bold text-[#231F20]">Bengaluru Location</h2>
                  <div>
                    <p className="font-medium text-[#231F20]">Primary Address</p>
                    <p className="text-[#4A5565]">{COMPANY_INFO.addressPrimary.formatted}</p>
                  </div>
                  <div className="pt-1">
                    <p className="font-medium text-[#231F20]">Complex Address</p>
                    <p className="text-[#4A5565]">{COMPANY_INFO.addressSecondary.formatted}</p>
                  </div>
                  <a
                    href={COMPANY_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0065B3] hover:text-[#004E8C] pt-1"
                  >
                    <span>Get Google Maps Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#DCE5EF] bg-[#F3F7FB] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0065B3] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2 text-sm">
                  <h2 className="font-bold text-[#231F20]">Telephone &amp; Direct Line</h2>
                  <div className="space-y-1.5 tabular-nums">
                    {COMPANY_INFO.phones.map((p) => (
                      <div key={p.display}>
                        <span className="text-xs text-[#647080]">{p.label}: </span>
                        <a href={p.href} className="font-semibold text-[#231F20] hover:text-[#0065B3]">
                          {p.display}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#DCE5EF] flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#0065B3] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5 text-sm">
                  <h2 className="font-bold text-[#231F20]">Email Addresses</h2>
                  {COMPANY_INFO.emails.map((em) => (
                    <div key={em.address}>
                      <span className="text-xs text-[#647080]">{em.label}: </span>
                      <a href={em.href} className="font-semibold text-[#231F20] hover:text-[#0065B3]">
                        {em.address}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="rounded-xl border border-[#DCE5EF] overflow-hidden bg-[#F3F7FB]">
              <iframe
                title="Sunrise Enterprises S.P. Road Bengaluru Map"
                src={COMPANY_INFO.mapsEmbedUrl}
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[#DCE5EF] bg-[#F3F7FB] p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#231F20]">Send a Business Enquiry</h2>
              <p className="text-sm text-[#4A5565]">
                Tell us about your industrial tooling, measuring instrument, or calibration gauge requirement.
              </p>
            </div>
            <EnquiryForm sourcePage="contact-us" />
          </div>
        </div>
      </section>
    </>
  );
}
