import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, FileDown } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import {
  getCategoryBySlug,
  getProductsByCategory,
  PRODUCT_CATEGORIES,
} from '../data/catalog';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { categorySlug = '' } = useParams();
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return <NotFoundPage />;
  }

  const categoryProducts = getProductsByCategory(category.slug);
  const relatedCategories = PRODUCT_CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 4);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products/' },
    { name: category.name, url: `/products/${category.slug}/` },
  ];

  return (
    <>
      <SeoHead
        title={category.seoTitle}
        description={category.seoDescription}
        canonicalPath={`/products/${category.slug}/`}
        ogImage={`https://sunriseenterprise.net${category.heroImage}`}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Sunrise Enterprises · Bengaluru, Karnataka"
        title={category.name}
        description={category.detailedDescription}
        breadcrumbs={breadcrumbs}
        backgroundImage={category.bannerImage}
        imageAlt={`${category.name} industrial tools and equipment banner`}
        objectPosition={category.bannerPosition || 'right center'}
        actions={
          <>
            <Link
              to={`/request-a-quote/?product=${encodeURIComponent(category.name)}`}
              className="btn-brand-primary px-5 py-3 text-sm"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {category.cataloguePdf && (
              <a
                href={category.cataloguePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-dark-outline px-5 py-3 text-sm"
              >
                <FileDown className="w-4 h-4 text-[#F48221]" />
                <span>Download Brand Catalogue (PDF)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </>
        }
        rightSlot={
          <div className="rounded-xl bg-white p-4 border border-[#19426F] aspect-[4/3] flex items-center justify-center overflow-hidden shadow-lg">
            <SafeImage
              src={category.heroImage}
              alt={category.name}
              className="w-full h-full object-contain"
              eager
            />
          </div>
        }
      />

      {/* Verified Product Sub-Items Range */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#231F20]">
              Available {category.name} Range
            </h2>
            <p className="text-sm text-[#4A5565]">
              Tool types and configurations supplied from our Bengaluru stock and vendor network.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {category.subItems.map((item) => (
              <div
                key={item}
                className="flex items-center justify-between gap-3 rounded-lg border border-[#DCE5EF] bg-[#F3F7FB] px-4 py-3 hover:border-[#0065B3] transition-colors"
              >
                <span className="text-sm font-medium text-[#231F20]">{item}</span>
                <Link
                  to={`/request-a-quote/?product=${encodeURIComponent(item)}`}
                  className="text-xs font-semibold text-[#0065B3] hover:text-[#004E8C] shrink-0"
                >
                  Enquire
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Lineups in Category */}
      <section className="py-12 sm:py-16 bg-[#F3F7FB] border-b border-[#DCE5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#231F20]">
              Featured {category.name} Lineups
            </h2>
            <p className="text-sm text-[#4A5565]">
              Select a product group to view detailed applications, image gallery, and request pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryProducts.map((product) => (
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
                    <h3 className="text-base font-semibold text-[#231F20]">
                      <Link
                        to={`/products/${product.categorySlug}/${product.slug}/`}
                        className="hover:text-[#0065B3] transition-colors"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#4A5565] leading-relaxed">{product.shortDescription}</p>
                  </div>
                  <div className="pt-3 border-t border-[#DCE5EF] flex items-center justify-between gap-2">
                    <Link
                      to={`/products/${product.categorySlug}/${product.slug}/`}
                      className="text-xs font-semibold text-[#231F20] hover:text-[#0065B3] transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      to={`/request-a-quote/?product=${encodeURIComponent(product.name)}`}
                      className="btn-brand-primary px-3 py-1.5 text-xs"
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

      {/* Related Categories */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-lg font-bold text-[#231F20]">Other Industrial Tool Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedCategories.map((rel) => (
              <Link
                key={rel.slug}
                to={`/products/${rel.slug}/`}
                className="rounded-xl border border-[#DCE5EF] p-4 hover:border-[#0065B3] transition-colors space-y-1.5"
              >
                <h3 className="text-sm font-semibold text-[#231F20]">{rel.name}</h3>
                <p className="text-xs text-[#4A5565] line-clamp-2">{rel.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
