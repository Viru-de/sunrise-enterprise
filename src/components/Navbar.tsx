import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/catalog';
import { COMPANY_INFO } from '../data/company';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
    setMobileProductsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setProductsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
      isActive ? 'text-[#0065B3]' : 'text-[#231F20] hover:text-[#0065B3]'
    } after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:transition-all after:duration-200 ${
      isActive
        ? 'after:w-full after:bg-[#F48221]'
        : 'after:w-0 after:bg-[#0065B3] hover:after:w-full'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 border-t-2 border-t-[#0065B3] border-b ${
        scrolled
          ? 'bg-white/97 backdrop-blur-md border-b-[#DCE5EF] shadow-[0_4px_18px_rgba(7,25,46,0.07)]'
          : 'bg-white border-b-[#DCE5EF]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] sm:h-20 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Complete Genuine Sunrise Enterprises Logo */}
        <Link
          to="/"
          className="flex items-center py-1 shrink-0 whitespace-nowrap focus-visible:rounded-md"
          aria-label="Sunrise Enterprises Home"
        >
          <img
            src={COMPANY_INFO.logoUrl}
            alt="Sunrise Enterprises — House of Engineering Items"
            width={5916}
            height={3117}
            className="h-10 sm:h-11 lg:h-12 w-auto object-contain"
          />
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about-us/" className={navLinkClass}>
            About
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <div className="flex items-center gap-0.5">
              <NavLink to="/products/" className={navLinkClass}>
                Products
              </NavLink>
              <button
                type="button"
                onClick={() => setProductsMenuOpen((v) => !v)}
                aria-expanded={productsMenuOpen}
                aria-label="Toggle product categories menu"
                className="p-1 text-[#4A5565] hover:text-[#0065B3] rounded transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    productsMenuOpen ? 'rotate-180 text-[#0065B3]' : ''
                  }`}
                />
              </button>
            </div>

            {productsMenuOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px]">
                <div className="bg-white border border-[#DCE5EF] rounded-xl shadow-[0_18px_40px_rgba(7,25,46,0.14)] p-5 grid grid-cols-2 gap-x-6 gap-y-1.5">
                  <div className="col-span-2 pb-2.5 mb-1.5 border-b border-[#DCE5EF] flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wide text-[#4A5565]">
                      Industrial Product Categories
                    </span>
                    <Link
                      to="/products/"
                      className="text-xs font-semibold text-[#0065B3] hover:text-[#004E8C] whitespace-nowrap"
                    >
                      View Full Catalog &rarr;
                    </Link>
                  </div>
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/products/${cat.slug}/`}
                      className="flex items-center justify-between py-1.5 px-2.5 rounded-lg text-sm text-[#231F20] hover:bg-[#F3F7FB] hover:text-[#0065B3] transition-colors"
                    >
                      <span className="truncate">{cat.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/industries/" className={navLinkClass}>
            Industries
          </NavLink>
          <NavLink to="/authorizations/" className={navLinkClass}>
            Authorizations
          </NavLink>
          <NavLink to="/downloads/" className={navLinkClass}>
            Downloads
          </NavLink>
          <NavLink to="/contact-us/" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Zone 3: Single Primary Brand CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/request-a-quote/"
            className="hidden sm:inline-flex btn-brand-primary px-4 py-2.5 text-sm whitespace-nowrap shrink-0"
          >
            Request a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE5EF] text-[#231F20] hover:bg-[#F3F7FB] hover:border-[#0065B3] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Backdrop & Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <div className="relative z-10 w-full max-h-[calc(100vh-72px)] sm:max-h-[calc(100vh-80px)] mt-[72px] sm:mt-20 bg-white border-t border-[#DCE5EF] shadow-2xl overflow-y-auto flex flex-col">
            <div className="px-5 py-3.5 border-b border-[#DCE5EF] flex items-center justify-between bg-[#F3F7FB]">
              <span className="text-xs font-semibold tracking-wider text-[#647080]">
                NAVIGATION MENU
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg text-[#231F20] hover:bg-white hover:text-[#0065B3] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="p-5 flex flex-col gap-1.5" aria-label="Mobile navigation">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3.5 text-base font-semibold text-[#231F20] rounded-lg hover:bg-[#F3F7FB] hover:text-[#0065B3] transition-colors"
              >
                Home
              </Link>
              <Link
                to="/about-us/"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3.5 text-base font-semibold text-[#231F20] rounded-lg hover:bg-[#F3F7FB] hover:text-[#0065B3] transition-colors"
              >
                About Us
              </Link>

              {/* Mobile Products Accordion */}
              <div className="rounded-lg border border-[#DCE5EF] bg-[#F3F7FB] overflow-hidden">
                <div className="flex items-center justify-between px-3.5 py-3">
                  <Link
                    to="/products/"
                    onClick={() => setMobileOpen(false)}
                    className="text-base font-semibold text-[#231F20] hover:text-[#0065B3]"
                  >
                    Products Catalog
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileProductsOpen((v) => !v)}
                    aria-expanded={mobileProductsOpen}
                    aria-label="Toggle product categories list"
                    className="p-2 text-[#4A5565] hover:text-[#0065B3] rounded-md transition-colors cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${
                        mobileProductsOpen ? 'rotate-180 text-[#0065B3]' : ''
                      }`}
                    />
                  </button>
                </div>

                {mobileProductsOpen && (
                  <div className="px-3 pb-3 pt-1 border-t border-[#DCE5EF] bg-white grid grid-cols-1 gap-1">
                    <Link
                      to="/products/"
                      onClick={() => setMobileOpen(false)}
                      className="py-2.5 px-3 text-xs font-semibold text-[#0065B3] hover:underline"
                    >
                      View All Products &rarr;
                    </Link>
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/products/${cat.slug}/`}
                        onClick={() => setMobileOpen(false)}
                        className="py-2.5 px-3 text-sm text-[#231F20] hover:bg-[#F3F7FB] hover:text-[#0065B3] rounded-md transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/industries/"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3.5 text-base font-semibold text-[#231F20] rounded-lg hover:bg-[#F3F7FB] hover:text-[#0065B3] transition-colors"
              >
                Industries Served
              </Link>
              <Link
                to="/authorizations/"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3.5 text-base font-semibold text-[#231F20] rounded-lg hover:bg-[#F3F7FB] hover:text-[#0065B3] transition-colors"
              >
                Authorizations &amp; Certifications
              </Link>
              <Link
                to="/downloads/"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3.5 text-base font-semibold text-[#231F20] rounded-lg hover:bg-[#F3F7FB] hover:text-[#0065B3] transition-colors"
              >
                Downloads &amp; Catalogues
              </Link>
              <Link
                to="/social-media/"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3.5 text-base font-semibold text-[#231F20] rounded-lg hover:bg-[#F3F7FB] hover:text-[#0065B3] transition-colors"
              >
                Social Media
              </Link>
              <Link
                to="/contact-us/"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3.5 text-base font-semibold text-[#231F20] rounded-lg hover:bg-[#F3F7FB] hover:text-[#0065B3] transition-colors"
              >
                Contact Us
              </Link>

              <div className="pt-4 mt-3 border-t border-[#DCE5EF] flex flex-col gap-3">
                <Link
                  to="/request-a-quote/"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-3.5 px-4 text-sm font-semibold btn-brand-primary text-center"
                >
                  Request a Quote
                </Link>
                <a
                  href={COMPANY_INFO.phones[0].href}
                  className="w-full py-3 px-4 text-sm font-semibold btn-brand-secondary text-center tabular-nums"
                >
                  Call {COMPANY_INFO.phones[0].display}
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
