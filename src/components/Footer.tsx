import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/catalog';
import { COMPANY_INFO, SOCIAL_CHANNELS } from '../data/company';
import { VisitorCounter } from './VisitorCounter';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-[#0065B3] bg-[#F3F7FB] text-[#231F20]">
      {/* Upper Footer: Light Precision Surface Preserving Original Logo Appearance */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Company & Genuine Logo */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-block focus-visible:rounded-md"
              aria-label="Sunrise Enterprises Home"
            >
              <img
                src={COMPANY_INFO.logoUrl}
                alt="Sunrise Enterprises — House of Engineering Items"
                width={5916}
                height={3117}
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#4A5565] leading-relaxed max-w-sm">
              Established in 1985 in Bengaluru, Karnataka, Sunrise Enterprises supplies precision measuring instruments,
              carbide and HSS cutting tools, engineering gauges, torque tools, and NDT instruments across India.
            </p>
            <div className="flex items-start gap-2.5 text-sm text-[#231F20] pt-1">
              <MapPin className="w-4 h-4 text-[#0065B3] shrink-0 mt-0.5" aria-hidden="true" />
              <span className="text-[#4A5565]">{COMPANY_INFO.addressPrimary.formatted}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-sm font-bold text-[#07192E] tracking-tight">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#4A5565] hover:text-[#0065B3] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-us/" className="text-[#4A5565] hover:text-[#0065B3] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products/" className="text-[#4A5565] hover:text-[#0065B3] transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/industries/" className="text-[#4A5565] hover:text-[#0065B3] transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/contact-us/" className="text-[#4A5565] hover:text-[#0065B3] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/request-a-quote/" className="font-semibold text-[#0065B3] hover:text-[#004E8C] transition-colors">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-bold text-[#07192E] tracking-tight">Resources</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/downloads/" className="text-[#4A5565] hover:text-[#0065B3] transition-colors">
                  Downloads
                </Link>
              </li>
              <li>
                <Link to="/authorizations/" className="text-[#4A5565] hover:text-[#0065B3] transition-colors">
                  Authorizations &amp; Certifications
                </Link>
              </li>
              <li>
                <Link
                  to="/downloads/?category=Product+Catalogues"
                  className="text-[#4A5565] hover:text-[#0065B3] transition-colors"
                >
                  Product Catalogues
                </Link>
              </li>
              <li>
                <Link
                  to="/downloads/?category=Technical+Specifications"
                  className="text-[#4A5565] hover:text-[#0065B3] transition-colors"
                >
                  Technical Datasheets
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy/" className="text-[#4A5565] hover:text-[#0065B3] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-bold text-[#07192E] tracking-tight">Connect</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/social-media/" className="text-[#0065B3] hover:text-[#004E8C] transition-colors font-semibold">
                  Social Media Directory
                </Link>
              </li>
              <li className="flex flex-wrap items-center gap-2.5 pt-0.5">
                {SOCIAL_CHANNELS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#231F20] hover:text-[#0065B3] border border-[#DCE5EF] bg-white hover:border-[#0065B3] px-3 py-1.5 rounded-md transition-colors"
                  >
                    <span>{social.platform}</span>
                    <ExternalLink className="w-3 h-3 text-[#0065B3]" aria-hidden="true" />
                  </a>
                ))}
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-[#0065B3] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1 tabular-nums text-xs sm:text-sm">
                  <a href={COMPANY_INFO.phones[0].href} className="font-medium text-[#231F20] hover:text-[#0065B3] transition-colors">
                    {COMPANY_INFO.phones[0].display}
                  </a>
                  <a href={COMPANY_INFO.phones[1].href} className="text-[#4A5565] hover:text-[#0065B3] transition-colors">
                    {COMPANY_INFO.phones[1].display}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0065B3] shrink-0" aria-hidden="true" />
                <a href={COMPANY_INFO.emails[0].href} className="text-[#231F20] hover:text-[#0065B3] transition-colors">
                  {COMPANY_INFO.emails[0].address}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0065B3] hover:text-[#004E8C] transition-colors text-xs font-semibold pt-1"
                >
                  <span>Google Maps Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Product Categories Directory Strip */}
        <div className="mt-10 pt-6 border-t border-[#DCE5EF] flex flex-col sm:flex-row sm:items-baseline gap-3">
          <span className="text-xs font-bold text-[#07192E] whitespace-nowrap shrink-0">
            Product Categories:
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4A5565]">
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/products/${cat.slug}/`}
                className="hover:text-[#0065B3] transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar: Deep Midnight Cobalt derived from logo */}
      <div className="bg-[#07192E] text-slate-300 border-t border-[#0065B3]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs">
          <p className="text-slate-300">© {year} Sunrise Enterprises. All Rights Reserved.</p>

          <VisitorCounter />

          <p className="text-slate-300">
            Designed &amp; Developed by{' '}
            <a
              href="https://klyiatechnology.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#F48221] font-semibold underline underline-offset-4 decoration-[#0065B3] hover:decoration-[#F48221] transition-colors"
            >
              Klyia Technology
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
