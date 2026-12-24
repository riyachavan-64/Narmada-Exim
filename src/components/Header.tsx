import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_IMAGES } from '../data/catalogue';

export type NavRoute = 'home' | 'about' | 'products' | 'applications' | 'contact';

interface HeaderProps {
  activeRoute: NavRoute;
  onNavigate: (hash: string) => void;
}

const NAV_ITEMS: { label: string; route: NavRoute; href: string }[] = [
  { label: 'Home', route: 'home', href: '#/' },
  { label: 'About Us', route: 'about', href: '#/about' },
  { label: 'Products', route: 'products', href: '#/products' },
  { label: 'Applications', route: 'applications', href: '#/applications' },
];

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  function handleLinkClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  }

  return (
    <header className="sticky top-0 z-50 h-[84px] md:h-[92px] bg-white/95 backdrop-blur-md border-b border-[#d8e6e8]">
      <div className="max-w-[1200px] mx-auto px-5 h-full flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '#/')}
          aria-label="Narmada Exim Home"
          className="inline-flex items-center shrink-0 whitespace-nowrap"
        >
          {logoFailed ? (
            <span className="font-heading text-xl font-extrabold tracking-tight text-[#0f3a42] whitespace-nowrap shrink-0">
              Narmada <span className="text-[#e27a3f]">Exim</span>
            </span>
          ) : (
            <img
              src={BRAND_IMAGES.logo}
              alt="Narmada Exim"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="h-[64px] md:h-[74px] w-auto object-contain"
            />
          )}
        </a>

        {/* Zone 2 & 3: Desktop navigation links + primary Contact action */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          <ul className="flex items-center gap-6 list-none m-0 p-0">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <li key={item.route}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative font-heading text-[15px] font-semibold py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'text-[#118a99]'
                        : 'text-[#0f3a42] hover:text-[#118a99]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] bg-[#e27a3f] rounded-full"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#/contact"
            onClick={(e) => handleLinkClick(e, '#/contact')}
            aria-current={activeRoute === 'contact' ? 'page' : undefined}
            className={`inline-flex items-center justify-center font-heading text-sm font-semibold px-[1.1rem] min-h-[40px] rounded-[6px] text-white whitespace-nowrap shrink-0 transition-colors duration-150 ${
              activeRoute === 'contact'
                ? 'bg-[#0f3a42]'
                : 'bg-[#b3561f] hover:bg-[#994718]'
            }`}
          >
            Contact Us
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="nav-mobile-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#d8e6e8] bg-white text-[#0f3a42] hover:border-[#118a99] hover:text-[#118a99] transition-colors shrink-0 cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="nav-mobile-drawer"
          aria-label="Mobile navigation"
          className="md:hidden fixed top-[84px] left-0 right-0 bg-white border-b border-[#d8e6e8] shadow-[0_12px_32px_rgba(15,58,66,0.12)] p-5 z-40"
        >
          <ul className="flex flex-col gap-2 list-none m-0 p-0">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <li key={item.route}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block px-3 py-3 rounded-[6px] font-heading font-semibold text-base whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#f4fafa] text-[#118a99]'
                        : 'text-[#0f3a42] hover:bg-[#f4fafa] hover:text-[#118a99]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href="#/contact"
                onClick={(e) => handleLinkClick(e, '#/contact')}
                aria-current={activeRoute === 'contact' ? 'page' : undefined}
                className={`flex items-center justify-center w-full min-h-[44px] rounded-[6px] font-heading font-semibold text-[15px] text-white whitespace-nowrap transition-colors ${
                  activeRoute === 'contact'
                    ? 'bg-[#0f3a42]'
                    : 'bg-[#b3561f] hover:bg-[#994718]'
                }`}
              >
                Contact Us
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
