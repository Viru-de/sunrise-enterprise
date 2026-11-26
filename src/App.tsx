import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActionHub } from './components/FloatingActionHub';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ProductsPage = lazy(() => import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage })));
const CategoryPage = lazy(() => import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage').then((m) => ({ default: m.IndustriesPage })));
const AuthorizationsPage = lazy(() => import('./pages/AuthorizationsPage').then((m) => ({ default: m.AuthorizationsPage })));
const DownloadsPage = lazy(() => import('./pages/DownloadsPage').then((m) => ({ default: m.DownloadsPage })));
const SocialMediaPage = lazy(() => import('./pages/SocialMediaPage').then((m) => ({ default: m.SocialMediaPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const QuotePage = lazy(() => import('./pages/QuotePage').then((m) => ({ default: m.QuotePage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#231F20]">
        <Navbar />
        <main className="flex-1">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center bg-[#F3F7FB] text-sm text-[#4A5565]">
                Loading page...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about-us" element={<AboutPage />} />
              <Route path="/about-us/" element={<AboutPage />} />

              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/" element={<ProductsPage />} />
              <Route path="/products/:categorySlug" element={<CategoryPage />} />
              <Route path="/products/:categorySlug/" element={<CategoryPage />} />
              <Route path="/products/:categorySlug/:productSlug" element={<ProductDetailPage />} />
              <Route path="/products/:categorySlug/:productSlug/" element={<ProductDetailPage />} />

              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/industries/" element={<IndustriesPage />} />

              <Route path="/authorizations" element={<AuthorizationsPage />} />
              <Route path="/authorizations/" element={<AuthorizationsPage />} />
              <Route path="/brands" element={<Navigate to="/authorizations/" replace />} />

              <Route path="/downloads" element={<DownloadsPage />} />
              <Route path="/downloads/" element={<DownloadsPage />} />
              <Route path="/catalogues" element={<Navigate to="/downloads/" replace />} />
              <Route path="/catalogues/" element={<Navigate to="/downloads/" replace />} />

              <Route path="/social-media" element={<SocialMediaPage />} />
              <Route path="/social-media/" element={<SocialMediaPage />} />

              <Route path="/contact-us" element={<ContactPage />} />
              <Route path="/contact-us/" element={<ContactPage />} />
              <Route path="/request-a-quote" element={<QuotePage />} />
              <Route path="/request-a-quote/" element={<QuotePage />} />

              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/privacy-policy/" element={<PrivacyPolicyPage />} />
              <Route path="/terms-conditions" element={<Navigate to="/privacy-policy/" replace />} />
              <Route path="/terms-conditions/" element={<Navigate to="/privacy-policy/" replace />} />

              {/* Legacy WordPress category redirects from sunriseenterprise.net */}
              <Route path="/carbide-cutting-tools/*" element={<Navigate to="/products/carbide-cutting-tools/" replace />} />
              <Route path="/deburring-tools/*" element={<Navigate to="/products/deburring-tools/" replace />} />
              <Route path="/engineering-gauges/*" element={<Navigate to="/products/engineering-gauges/" replace />} />
              <Route path="/hand-tools/*" element={<Navigate to="/products/hand-tools/" replace />} />
              <Route path="/hss-cutting-tools/*" element={<Navigate to="/products/hss-cutting-tools/" replace />} />
              <Route path="/machine-tool-accessories/*" element={<Navigate to="/products/machine-tool-accessories/" replace />} />
              <Route path="/ndt-instruments/*" element={<Navigate to="/products/ndt-instruments/" replace />} />
              <Route path="/torque-tool-accessories/*" element={<Navigate to="/products/torque-tool-accessories/" replace />} />
              <Route path="/precision-measuring-instruments/*" element={<Navigate to="/products/precision-measuring-instruments/" replace />} />
              <Route path="/magnetic-non-magnetic-tools/*" element={<Navigate to="/products/magnetic-non-magnetic-tools/" replace />} />
              <Route path="/inspection-thread-plain-gauges/*" element={<Navigate to="/products/inspection-thread-plain-gauges/" replace />} />

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <FloatingActionHub />
      </div>
    </BrowserRouter>
  );
}
