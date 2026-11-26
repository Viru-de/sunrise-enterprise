import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';

export function NotFoundPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Page Not Found', url: '/404' },
  ];

  return (
    <>
      <SeoHead
        title="Page Not Found | Sunrise Enterprises Bengaluru"
        description="The requested page could not be found. Browse our industrial tools and precision measuring instruments catalog."
        canonicalPath="/404"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="404 · Page Not Found"
        title="We couldn’t find that page"
        description="The link may have moved during our catalog redesign. Explore our 11 industrial product categories or return to the homepage."
        breadcrumbs={breadcrumbs}
        backgroundImage="/assets/banners/banner_engineering_metrology_desk.webp"
        imageAlt="Sunrise Enterprises precision engineering tools backdrop"
        objectPosition="right center"
      />

      <section className="py-16 bg-[#F3F7FB] min-h-[38vh] flex items-center">
        <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
          <p className="text-base text-[#4A5565]">
            Looking for a specific micrometer, carbide endmill, Go/No-Go gauge, or brand catalogue? Browse our full catalog or return home.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              to="/"
              className="btn-brand-primary px-5 py-2.5 text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/products/"
              className="btn-brand-secondary px-5 py-2.5 text-sm"
            >
              <Search className="w-4 h-4" />
              <span>Browse Products</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
