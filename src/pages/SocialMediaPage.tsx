import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { COMPANY_INFO, SOCIAL_CHANNELS } from '../data/company';

export function SocialMediaPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Social Media', url: '/social-media/' },
  ];

  return (
    <>
      <SeoHead
        title="Connect with Sunrise Enterprises | Official Channels & Bengaluru Desk"
        description="Connect with Sunrise Enterprises, Bengaluru through our official channels, direct engineering sales lines, email, and S.P. Road Cross showroom."
        canonicalPath="/social-media/"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Official Communication Channels"
        title="Connect with Sunrise Enterprises"
        description="Verified social media links listed by Sunrise Enterprises alongside direct phone, email, and Bengaluru showroom contacts for fast industrial support."
        breadcrumbs={breadcrumbs}
        backgroundImage={COMPANY_INFO.exhibitionImage}
        imageAlt="Sunrise Enterprises exhibition stall showcasing precision tools and NDT equipment"
        objectPosition="center 35%"
      />

      <section className="py-14 sm:py-16 bg-white border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-bold text-[#231F20]">
              Verified Social Links
            </h2>
            <p className="text-sm text-[#4A5565] leading-relaxed">
              The social platforms below reflect the verified links listed on sunriseenterprise.net. For immediate product availability, technical datasheets, or RFQ pricing, reach our Bengaluru sales desk directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SOCIAL_CHANNELS.map((channel) => (
              <div
                key={channel.id}
                className="rounded-xl border border-[#DCE5EF] bg-[#F3F7FB] p-6 flex flex-col justify-between gap-5 hover:border-[#0065B3] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-lg bg-[#07192E] text-white inline-flex items-center justify-center">
                        <Globe className="w-4 h-4 text-[#F48221]" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-[#231F20]">{channel.platform}</h3>
                        <p className="text-xs text-[#647080]">{channel.note}</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-[#4A5565] leading-relaxed">{channel.description}</p>
                </div>

                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-secondary px-4 py-2.5 text-sm w-fit"
                >
                  <span>Visit {channel.platform}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct B2B Communication Channels */}
      <section className="py-14 sm:py-16 bg-[#F3F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold text-[#231F20]">
              Direct Bengaluru Procurement &amp; Technical Contacts
            </h2>
            <p className="text-sm text-[#4A5565]">
              Speak directly with our S.P. Road engineering supply team for quotations, specifications, or counter pickup.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-[#DCE5EF] bg-white p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#EBF4FC] text-[#0065B3] inline-flex items-center justify-center">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#231F20]">Phone Lines</h3>
              <div className="space-y-1.5 text-sm tabular-nums">
                {COMPANY_INFO.phones.map((phone) => (
                  <div key={phone.display}>
                    <span className="text-xs text-[#647080] block">{phone.label}</span>
                    <a
                      href={phone.href}
                      className="font-medium text-[#231F20] hover:text-[#0065B3] transition-colors"
                    >
                      {phone.display}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#DCE5EF] bg-white p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#EBF4FC] text-[#0065B3] inline-flex items-center justify-center">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#231F20]">Email Enquiries</h3>
              <div className="space-y-2 text-sm">
                {COMPANY_INFO.emails.map((email) => (
                  <div key={email.address}>
                    <span className="text-xs text-[#647080] block">{email.label}</span>
                    <a
                      href={email.href}
                      className="font-medium text-[#231F20] hover:text-[#0065B3] transition-colors break-all"
                    >
                      {email.address}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#DCE5EF] bg-white p-6 space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#EBF4FC] text-[#0065B3] inline-flex items-center justify-center">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-[#231F20]">Bengaluru Office</h3>
                <p className="text-sm text-[#4A5565] leading-relaxed">
                  {COMPANY_INFO.addressPrimary.formatted}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={COMPANY_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0065B3] hover:text-[#004E8C]"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <Link
                  to="/request-a-quote/"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#231F20] hover:text-[#0065B3]"
                >
                  <span>Send Online RFQ</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
