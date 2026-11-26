import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, FileDown } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { getCategoryBySlug, getProductBySlug, PRODUCTS } from '../data/catalog';
import { COMPANY_INFO } from '../data/company';
import { NotFoundPage } from './NotFoundPage';

const Product3DViewer = lazy(() =>
  import('../components/Product3DViewer').then((m) => ({ default: m.Product3DViewer }))
);

export function ProductDetailPage() {
  const { categorySlug = '', productSlug = '' } = useParams();
  const product = getProductBySlug(categorySlug, productSlug);
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
    }
  }, [product]);

  if (!product) {
    return <NotFoundPage />;
  }

  const parentCategory = getCategoryBySlug(product.categorySlug);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.slug !== product.slug && (p.categorySlug === product.categorySlug || p.featured)
  ).slice(0, 3);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products/' },
    { name: product.categoryName, url: `/products/${product.categorySlug}/` },
    { name: product.name, url: `/products/${product.categorySlug}/${product.slug}/` },
  ];

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.detailedOverview,
    category: product.categoryName,
    image: product.gallery.map((img) => `https://sunriseenterprise.net${img}`),
    brand: {
      '@type': 'Brand',
      name: 'Sunrise Enterprises Supply',
    },
  };

  return (
    <>
      <SeoHead
        title={`${product.name} | ${product.categoryName} in Bengaluru — Sunrise Enterprises`}
        description={`${product.shortDescription} Supplied by Sunrise Enterprises in Bengaluru, Karnataka. Request a formal B2B quotation.`}
        canonicalPath={`/products/${product.categorySlug}/${product.slug}/`}
        ogImage={`https://sunriseenterprise.net${product.image}`}
        breadcrumbs={breadcrumbs}
        jsonLd={[productSchema]}
      />

      <PageBanner
        eyebrow={`${product.categoryName} · Bengaluru Supply`}
        title={product.name}
        description={product.shortDescription}
        breadcrumbs={breadcrumbs}
        backgroundImage={parentCategory?.bannerImage || '/assets/sunrise/new-scaled.webp'}
        imageAlt={`${product.name} — ${product.categoryName} industrial supply banner`}
        objectPosition={parentCategory?.bannerPosition || 'right center'}
      />

      <section className="bg-[#F3F7FB] border-b border-[#DCE5EF] py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-6 space-y-3">
              <div className="aspect-[4/3] rounded-2xl border border-[#DCE5EF] bg-white p-6 flex items-center justify-center overflow-hidden">
                <SafeImage
                  src={activeImage || product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                  eager
                />
              </div>

              {product.gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {product.gallery.map((imgUrl, i) => (
                    <button
                      key={imgUrl}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      className={`aspect-[4/3] rounded-lg border bg-white p-2 flex items-center justify-center overflow-hidden cursor-pointer transition-colors ${
                        (activeImage || product.image) === imgUrl
                          ? 'border-[#0065B3] ring-2 ring-[#0065B3]/20'
                          : 'border-[#DCE5EF] hover:border-[#0065B3]/60'
                      }`}
                    >
                      <SafeImage
                        src={imgUrl}
                        alt={`${product.name} view ${i + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-wide text-[#0065B3]">
                  Technical Overview &amp; Procurement
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#231F20] [text-wrap:balance]">
                  {product.name} Specifications
                </h2>
                <p className="text-sm sm:text-base text-[#4A5565] leading-relaxed pt-1">
                  {product.detailedOverview}
                </p>
              </div>

              {/* Pricing / Quotation Callout */}
              <div className="rounded-xl border border-[#DCE5EF] bg-white p-5 space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-[#DCE5EF] pb-3">
                  <div>
                    <p className="text-xs text-[#647080]">Commercial Pricing</p>
                    <p className="text-base font-semibold text-[#231F20]">Request a Quote</p>
                  </div>
                  <p className="text-xs text-[#647080] text-right">
                    Standard &amp; custom sizes available
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/request-a-quote/?product=${encodeURIComponent(product.name)}`}
                    className="btn-brand-primary px-5 py-3 text-sm"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={COMPANY_INFO.phones[0].href}
                    className="btn-brand-secondary px-4 py-3 text-sm tabular-nums"
                  >
                    Call {COMPANY_INFO.phones[0].display}
                  </a>
                </div>

                {product.cataloguePdf && (
                  <a
                    href={product.cataloguePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0065B3] hover:text-[#004E8C] pt-1"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Download Related Brand Catalogue (PDF)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Verified Types & Applications Table */}
              <div className="rounded-xl border border-[#DCE5EF] bg-white overflow-hidden">
                <div className="px-5 py-3 bg-[#F3F7FB] border-b border-[#DCE5EF]">
                  <h2 className="text-sm font-semibold text-[#231F20]">
                    Verified Configurations &amp; Industrial Applications
                  </h2>
                </div>
                <div className="divide-y divide-[#DCE5EF] text-sm">
                  <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <span className="font-medium text-[#647080]">Available Types</span>
                    <ul className="sm:col-span-2 space-y-1 text-[#231F20]">
                      {product.verifiedTypes.map((type) => (
                        <li key={type}>• {type}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <span className="font-medium text-[#647080]">Applications</span>
                    <ul className="sm:col-span-2 space-y-1 text-[#231F20]">
                      {product.applications.map((app) => (
                        <li key={app}>• {app}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <span className="font-medium text-[#647080]">Supply Location</span>
                    <span className="sm:col-span-2 text-[#231F20]">
                      S.P. Road Cross, Bengaluru, Karnataka (Supplying Bengaluru &amp; India)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Interactive 3D Inspection for Supported Tools */}
      {product.model3dId && (
        <section className="py-12 sm:py-16 bg-white border-b border-[#DCE5EF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#0065B3]">
                Interactive 3D Technical View
              </p>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#231F20]">
                Explore {product.name} in 3D
              </h2>
              <p className="text-sm text-[#4A5565]">
                Rotate, zoom, and use the Exploded View slider to inspect key mechanical features. This 3D representation is illustrative and paired with our verified photography above.
              </p>
            </div>
            <Suspense
              fallback={
                <div className="h-[480px] rounded-2xl border border-[#DCE5EF] bg-[#07192E] text-slate-300 flex items-center justify-center text-sm">
                  Loading 3D inspection view...
                </div>
              }
            >
              <Product3DViewer initialToolId={product.model3dId} lockSelector heightClass="h-[460px] sm:h-[520px]" />
            </Suspense>
          </div>
        </section>
      )}

      {/* Related Products */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-xl font-bold text-[#231F20]">Related Industrial Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.slug}
                to={`/products/${rel.categorySlug}/${rel.slug}/`}
                className="group rounded-xl border border-[#DCE5EF] bg-white overflow-hidden hover:border-[#0065B3] hover:shadow-[0_10px_28px_rgba(0,101,179,0.08)] transition-all"
              >
                <div className="aspect-[4/3] bg-[#F3F7FB] border-b border-[#DCE5EF] p-4 flex items-center justify-center">
                  <SafeImage src={rel.image} alt={rel.name} className="w-full h-full object-contain" />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-xs text-[#0065B3] font-semibold">{rel.categoryName}</p>
                  <h3 className="text-sm font-semibold text-[#231F20] group-hover:text-[#0065B3] transition-colors">{rel.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
