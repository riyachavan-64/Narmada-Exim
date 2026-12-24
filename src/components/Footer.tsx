import { useState } from 'react';
import { MessageCircle, Mail, Phone } from 'lucide-react';
import { BRAND_IMAGES, CATEGORIES } from '../data/catalogue';
import {
  COMPANY_CONFIG,
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  getDisplayValue,
} from '../data/companyConfig';
import { RiverDivider } from './RiverDivider';

interface FooterProps {
  onNavigate: (hash: string) => void;
  onNotify: (message: string) => void;
}

export function Footer({ onNavigate, onNotify }: FooterProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const currentYear = new Date().getFullYear();

  const waUrl = buildWhatsAppUrl('Hello Narmada Exim, I would like to enquire about your ingredient portfolio.');
  const mailUrl = buildMailtoUrl('Ingredient Enquiry – Narmada Exim');
  const telUrl = buildTelUrl();

  function handleNav(e: React.MouseEvent<HTMLAnchorElement>, hash: string) {
    e.preventDefault();
    onNavigate(hash);
  }

  function handleUnconfigured(e: React.MouseEvent<HTMLAnchorElement>, label: string) {
    e.preventDefault();
    onNotify(`Official ${label} is not yet configured. Update src/data/companyConfig.ts to enable direct links.`);
  }

  return (
    <footer className="bg-[#0f3a42] text-[#e6f2f4] relative">
      <div className="bg-[#f4fafa]">
        <RiverDivider fill="#0f3a42" variant="footer" />
      </div>

      <div className="max-w-[1200px] mx-auto px-5 pt-12 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr_1.1fr] gap-8">
          {/* Brand Column */}
          <div>
            <a
              href="#/"
              onClick={(e) => handleNav(e, '#/')}
              aria-label="Narmada Exim Home"
              className="inline-block bg-white px-3 py-2 rounded-[6px] mb-4"
            >
              {logoFailed ? (
                <span className="font-heading text-lg font-extrabold tracking-tight text-[#0f3a42]">
                  Narmada <span className="text-[#e27a3f]">Exim</span>
                </span>
              ) : (
                <img
                  src={BRAND_IMAGES.logo}
                  alt="Narmada Exim"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="h-14 w-auto object-contain"
                />
              )}
            </a>
            <p className="text-[14.5px] leading-relaxed text-[#b6d0d4] max-w-[300px] m-0">
              B2B supplier of food, dairy, sports nutrition, nutraceutical and functional ingredients for manufacturers and nutrition brands.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-[15px] font-bold text-white mb-4 pb-2 relative">
              Quick Links
              <span className="absolute left-0 bottom-0 w-7 h-[2px] bg-[#e27a3f]" aria-hidden="true" />
            </h3>
            <ul className="flex flex-col gap-2 list-none m-0 p-0 text-[14.5px]">
              {[
                { label: 'Home', href: '#/' },
                { label: 'About Us', href: '#/about' },
                { label: 'Products', href: '#/products' },
                { label: 'Applications', href: '#/applications' },
                { label: 'Contact Us', href: '#/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="text-[#e6f2f4] hover:text-[#e27a3f] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-heading text-[15px] font-bold text-white mb-4 pb-2 relative">
              Product Categories
              <span className="absolute left-0 bottom-0 w-7 h-[2px] bg-[#e27a3f]" aria-hidden="true" />
            </h3>
            <ul className="flex flex-col gap-2 list-none m-0 p-0 text-[14.5px]">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#/products?category=${cat.id}`}
                    onClick={(e) => handleNav(e, `#/products?category=${cat.id}`)}
                    className="text-[#e6f2f4] hover:text-[#e27a3f] transition-colors"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-heading text-[15px] font-bold text-white mb-4 pb-2 relative">
              Contact Information
              <span className="absolute left-0 bottom-0 w-7 h-[2px] bg-[#e27a3f]" aria-hidden="true" />
            </h3>
            <ul className="flex flex-col gap-3 list-none m-0 p-0 text-[14.5px]">
              <li className="flex items-start gap-2.5 text-[#e6f2f4]">
                <MessageCircle className="w-[18px] h-[18px] text-[#e27a3f] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  WhatsApp:{' '}
                  {waUrl ? (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e6f2f4] hover:text-[#e27a3f] underline underline-offset-2"
                    >
                      {getDisplayValue(COMPANY_CONFIG.whatsappNumber)}
                    </a>
                  ) : (
                    <a
                      href="#/contact"
                      onClick={(e) => handleUnconfigured(e, 'WhatsApp number')}
                      className="text-[#b6d0d4] hover:text-[#e27a3f] transition-colors"
                    >
                      {getDisplayValue(COMPANY_CONFIG.whatsappNumber)}
                    </a>
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[#e6f2f4]">
                <Mail className="w-[18px] h-[18px] text-[#e27a3f] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Email:{' '}
                  {mailUrl ? (
                    <a
                      href={mailUrl}
                      className="text-[#e6f2f4] hover:text-[#e27a3f] underline underline-offset-2"
                    >
                      {getDisplayValue(COMPANY_CONFIG.email)}
                    </a>
                  ) : (
                    <a
                      href="#/contact"
                      onClick={(e) => handleUnconfigured(e, 'business email')}
                      className="text-[#b6d0d4] hover:text-[#e27a3f] transition-colors"
                    >
                      {getDisplayValue(COMPANY_CONFIG.email)}
                    </a>
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[#e6f2f4]">
                <Phone className="w-[18px] h-[18px] text-[#e27a3f] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Phone:{' '}
                  {telUrl ? (
                    <a
                      href={telUrl}
                      className="text-[#e6f2f4] hover:text-[#e27a3f] underline underline-offset-2"
                    >
                      {getDisplayValue(COMPANY_CONFIG.phone)}
                    </a>
                  ) : (
                    <a
                      href="#/contact"
                      onClick={(e) => handleUnconfigured(e, 'phone number')}
                      className="text-[#b6d0d4] hover:text-[#e27a3f] transition-colors"
                    >
                      {getDisplayValue(COMPANY_CONFIG.phone)}
                    </a>
                  )}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 mt-10 pt-5 flex flex-wrap items-center justify-between gap-3 text-[13.5px] text-[#b6d0d4]">
          <span>© {currentYear} Narmada Exim. All rights reserved.</span>
          <span>Informational B2B Ingredient Catalogue</span>
        </div>
      </div>
    </footer>
  );
}
