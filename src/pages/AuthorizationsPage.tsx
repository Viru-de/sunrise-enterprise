import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileDown,
  Maximize2,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import {
  BRAND_AUTHORIZATIONS,
  CERTIFICATES,
  type CertificateItem,
} from '../data/company';

export function AuthorizationsPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Authorizations & Certifications', url: '/authorizations/' },
  ];

  const selectedCert: CertificateItem | null =
    selectedIndex !== null ? CERTIFICATES[selectedIndex] ?? null : null;

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
    setZoom(1);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx - 1 + CERTIFICATES.length) % CERTIFICATES.length
    );
    setZoom(1);
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx + 1) % CERTIFICATES.length
    );
    setZoom(1);
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  return (
    <>
      <SeoHead
        title="Authorizations & Certifications | Sunrise Enterprises Bengaluru"
        description="Official brand dealership certificates and distributor authorizations held by Sunrise Enterprises Bengaluru for Yamayo, AIM Gauges, CP Grat-Ex, Kristeel-Shinwa, Ultra, and Smith Tools."
        canonicalPath="/authorizations/"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Verified Dealerships & Official Letters"
        title="Authorizations & Certifications"
        description="Genuine dealership certificates and authorised distributor documentation issued to Sunrise Enterprises, Bengaluru by leading metrology, gauge, and industrial tool manufacturers."
        breadcrumbs={breadcrumbs}
        backgroundImage="/assets/banners/banner_engineering_metrology_desk.webp"
        imageAlt="Precision engineering metrology laboratory and tooling inspection counter"
        objectPosition="right center"
      />

      {/* Genuine Certificate Scans Gallery */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-bold text-[#231F20]">
                Dealership &amp; Distributor Certificates
              </h2>
              <p className="text-sm text-[#4A5565]">
                Click any certificate scan to inspect full details in high resolution with zoom controls.
              </p>
            </div>
            <Link
              to="/downloads/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0065B3] hover:text-[#004E8C] whitespace-nowrap shrink-0"
            >
              <FileDown className="w-4 h-4" />
              <span>Browse Technical Downloads &amp; Catalogues</span>
            </Link>
          </div>

          {CERTIFICATES.length === 0 ? (
            <div className="rounded-xl border border-[#DCE5EF] bg-[#F3F7FB] p-10 text-center space-y-2">
              <p className="text-base font-semibold text-[#231F20]">
                Certificate records are currently being updated
              </p>
              <p className="text-sm text-[#4A5565]">
                Please contact our Bengaluru sales office at{' '}
                <a href="mailto:contact@sunriseenterprise.net" className="text-[#0065B3] underline">
                  contact@sunriseenterprise.net
                </a>{' '}
                for official authorization letters required for vendor registration.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CERTIFICATES.map((cert, index) => (
                <article
                  key={cert.id}
                  className="rounded-xl border border-[#DCE5EF] bg-white overflow-hidden flex flex-col hover:border-[#0065B3] hover:shadow-[0_10px_28px_rgba(0,101,179,0.08)] transition-all"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIndex(index);
                      setZoom(1);
                    }}
                    className="group relative aspect-[4/3] bg-[#F3F7FB] border-b border-[#DCE5EF] overflow-hidden p-3 flex items-center justify-center cursor-pointer text-left"
                    aria-label={`View certificate: ${cert.title}`}
                  >
                    <SafeImage
                      src={cert.image}
                      alt={`${cert.title} issued by ${cert.issuingOrganization}`}
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#07192E]/90 text-white text-xs font-medium group-hover:bg-[#0065B3] transition-colors">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#0065B3]">
                        {cert.category} · {cert.brand}
                      </p>
                      <h3 className="text-base font-semibold text-[#231F20] leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-medium text-[#647080]">
                        Issued by: {cert.issuingOrganization}
                      </p>
                      <p className="text-sm text-[#4A5565] leading-relaxed">{cert.summary}</p>
                    </div>

                    <div className="pt-3 border-t border-[#DCE5EF] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedIndex(index);
                          setZoom(1);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0065B3] hover:text-[#004E8C] cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                      </button>

                      <div className="flex items-center gap-3">
                        <a
                          href={cert.image}
                          download
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#4A5565] hover:text-[#231F20]"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Scan</span>
                        </a>
                        {cert.cataloguePdf && (
                          <a
                            href={cert.cataloguePdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#231F20] hover:text-[#0065B3]"
                          >
                            <FileDown className="w-3.5 h-3.5" />
                            <span>Catalogue PDF</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Brand Dealership Overview */}
      <section className="py-14 sm:py-16 bg-[#F3F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold text-[#231F20]">
              Authorized Brand Portfolio &amp; Product Scope
            </h2>
            <p className="text-sm text-[#4A5565]">
              Official supply lines backed by manufacturer catalogues and Bengaluru stock support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BRAND_AUTHORIZATIONS.map((brand) => (
              <div
                key={brand.id}
                className="rounded-xl border border-[#DCE5EF] bg-white p-6 flex flex-col justify-between gap-4 hover:border-[#0065B3] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-[#231F20]">{brand.name}</h3>
                    <ShieldCheck className="w-5 h-5 text-[#0065B3]" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-medium text-[#647080]">{brand.title}</p>
                  <p className="text-sm text-[#4A5565] leading-relaxed">{brand.focus}</p>
                </div>
                {brand.cataloguePdf ? (
                  <a
                    href={brand.cataloguePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0065B3] hover:text-[#004E8C] pt-2 border-t border-[#DCE5EF]"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Download Brand Catalogue (PDF)</span>
                  </a>
                ) : (
                  <Link
                    to={`/request-a-quote/?product=${encodeURIComponent(`${brand.name} Tools`)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0065B3] hover:text-[#004E8C] pt-2 border-t border-[#DCE5EF]"
                  >
                    <span>Enquire About {brand.name} Range</span>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal with Zoom Support */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          className="fixed inset-0 z-50 bg-[#07192E]/90 backdrop-blur-xs flex flex-col p-4 sm:p-6"
          onClick={closeModal}
        >
          <div
            className="max-w-5xl w-full mx-auto bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-[#DCE5EF] flex flex-wrap items-center justify-between gap-3 bg-[#F3F7FB]">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0065B3]">
                  {selectedCert.category} · {selectedCert.issuingOrganization}
                </p>
                <h2 className="text-base sm:text-lg font-bold text-[#231F20] truncate">
                  {selectedCert.title}
                </h2>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                  className="p-2 rounded-lg border border-[#DCE5EF] bg-white text-[#231F20] hover:bg-[#F3F7FB] disabled:opacity-40 cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="px-2 text-xs font-semibold text-[#231F20] tabular-nums min-w-[48px] text-center">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                  disabled={zoom >= 2.5}
                  aria-label="Zoom in"
                  className="p-2 rounded-lg border border-[#DCE5EF] bg-white text-[#231F20] hover:bg-[#F3F7FB] disabled:opacity-40 cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="p-2 rounded-lg border border-[#DCE5EF] bg-white text-[#231F20] hover:bg-[#F3F7FB] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                  className="ml-2 p-2 rounded-lg border border-[#DCE5EF] bg-white text-[#231F20] hover:bg-[#F3F7FB] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Zoom Canvas */}
            <div className="flex-1 overflow-auto bg-[#F3F7FB] p-4 sm:p-6 flex items-center justify-center">
              <div
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: 'center center',
                  transition: 'transform 180ms ease-out',
                }}
                className="max-w-full"
              >
                <SafeImage
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  eager
                  className="max-h-[65vh] w-auto object-contain rounded-lg shadow-sm bg-white"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3.5 border-t border-[#DCE5EF] bg-white flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DCE5EF] text-xs font-semibold text-[#231F20] hover:bg-[#F3F7FB] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DCE5EF] text-xs font-semibold text-[#231F20] hover:bg-[#F3F7FB] cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={selectedCert.image}
                  download
                  className="btn-brand-secondary px-3.5 py-2 text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Certificate</span>
                </a>
                {selectedCert.cataloguePdf && (
                  <a
                    href={selectedCert.cataloguePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brand-primary px-3.5 py-2 text-xs"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Brand Catalogue PDF</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
