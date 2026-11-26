import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/catalog';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCat = searchParams.get('category') || 'all';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCat);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products/' },
  ];

  const handleQueryChange = (val: string) => {
    setQuery(val);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) next.set('q', val);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    const next = new URLSearchParams(searchParams);
    if (slug !== 'all') next.set('category', slug);
    else next.delete('category');
    setSearchParams(next, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.verifiedTypes.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const matchingCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCT_CATEGORIES.filter((c) => {
      if (selectedCategory !== 'all' && c.slug !== selectedCategory) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.subItems.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  return (
    <>
      <SeoHead
        title="Industrial Tools & Precision Measuring Instruments Catalog | Sunrise Enterprises Bengaluru"
        description="Browse 11 industrial product categories: precision measuring instruments, carbide & HSS cutting tools, engineering gauges, thread gauges, deburring tools, torque tools, and NDT meters in Bengaluru."
        canonicalPath="/products/"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="11 Verified Industrial Divisions"
        title="Industrial Product Catalog"
        description="Search by instrument, cutting tool, gauge type, or filter across our 11 industrial product categories in Bengaluru."
        breadcrumbs={breadcrumbs}
        backgroundImage="/assets/sunrise/SLIDER2-scaled.webp"
        imageAlt="Multi-spindle carbide drills, coated endmills, and precision machined components"
        objectPosition="right center"
        alignRightSlotEnd
        rightSlot={
          <div className="w-full relative">
            <Search className="w-4 h-4 text-slate-300 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search micrometer, endmill, thread gauge..."
              aria-label="Search products by name or category"
              className="w-full pl-10 pr-10 py-3 text-sm bg-[#0D2542]/95 border border-[#19426F] focus:border-[#F48221] focus:outline-none rounded-lg text-white placeholder:text-slate-300 shadow-lg"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        }
      />

      <section className="py-10 sm:py-14 bg-[#F3F7FB] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Interactive Category Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filter by product category">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#07192E] text-white'
                  : 'bg-white text-[#231F20] border border-[#DCE5EF] hover:border-[#0065B3]'
              }`}
            >
              All Categories ({PRODUCT_CATEGORIES.length})
            </button>
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleCategoryChange(cat.slug)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-[#0065B3] text-white'
                    : 'bg-white text-[#231F20] border border-[#DCE5EF] hover:border-[#0065B3]'
                }`}
              >
                {cat.shortTitle}
              </button>
            ))}
          </div>

          {/* Matching Categories Overview */}
          {matchingCategories.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#231F20]">
                  Product Categories ({matchingCategories.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {matchingCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/products/${cat.slug}/`}
                    className="group flex items-center gap-4 rounded-xl border border-[#DCE5EF] bg-white p-4 hover:border-[#0065B3] hover:shadow-[0_10px_28px_rgba(0,101,179,0.08)] transition-all"
                  >
                    <div className="w-20 h-20 rounded-lg bg-[#F3F7FB] border border-[#DCE5EF] p-2 shrink-0 overflow-hidden flex items-center justify-center">
                      <SafeImage
                        src={cat.heroImage}
                        alt={cat.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <h3 className="text-sm font-semibold text-[#231F20] group-hover:text-[#0065B3] truncate transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-[#4A5565] line-clamp-2">{cat.summary}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0065B3] pt-0.5">
                        <span>View Category</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#231F20]">
                Individual Products &amp; Lineups ({filteredProducts.length})
              </h2>
              {(query || selectedCategory !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    handleQueryChange('');
                    handleCategoryChange('all');
                  }}
                  className="text-xs font-semibold text-[#0065B3] hover:text-[#004E8C] cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-xl border border-[#DCE5EF] bg-white p-10 text-center space-y-3">
                <p className="text-base font-semibold text-[#231F20]">No matching products found</p>
                <p className="text-sm text-[#4A5565] max-w-md mx-auto">
                  We source standard and custom-specification tooling across all industrial brands. Submit a quotation request if you need a specific part number.
                </p>
                <div className="pt-2 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      handleQueryChange('');
                      handleCategoryChange('all');
                    }}
                    className="btn-brand-secondary px-4 py-2 text-sm cursor-pointer"
                  >
                    Show All Products
                  </button>
                  <Link
                    to={`/request-a-quote/?product=${encodeURIComponent(query || 'Custom Tooling')}`}
                    className="btn-brand-primary px-4 py-2 text-sm"
                  >
                    Request Custom Quote
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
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
                        <p className="text-xs font-semibold text-[#0065B3]">
                          {product.categoryName}
                          {product.model3dId ? ' · 3D View Available' : ''}
                        </p>
                        <h3 className="text-base font-semibold text-[#231F20]">
                          <Link
                            to={`/products/${product.categorySlug}/${product.slug}/`}
                            className="hover:text-[#0065B3] transition-colors"
                          >
                            {product.name}
                          </Link>
                        </h3>
                        <p className="text-sm text-[#4A5565] leading-relaxed">
                          {product.shortDescription}
                        </p>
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
                          className="btn-brand-primary px-3 py-1.5 text-xs whitespace-nowrap"
                        >
                          Request a Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
