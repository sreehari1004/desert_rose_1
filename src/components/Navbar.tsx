'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation, Locale } from '@/hooks/useTranslation';

const LANGUAGES: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'tl', label: 'Filipino' },
];

const PRODUCT_LINKS = [
  { href: '/products/poultry', key: 'nav.poultry' },
  { href: '/products/beef', key: 'nav.beef' },
  { href: '/products/seafood', key: 'nav.seafood' },
  { href: '/products/filipino', key: 'nav.filipino' },
  { href: '/products/dry-food', key: 'nav.dryFood' },
  { href: '/products/chilled', key: 'nav.chilled' },
];

export default function Navbar() {
  const { t, locale, setLocale } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const pathname = usePathname();
  const productsRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (productsRef.current && !productsRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const navSolid = scrolled || !isHome || mobileOpen;

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        navSolid ? 'navbar-solid' : 'navbar-transparent'
      }`}
    >
      <div className="page-container">
        <nav className="flex items-center justify-between h-[72px] md:h-[80px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" id="nav-logo">
            <div className="w-9 h-9 rounded-md bg-teal/15 border border-teal/30 flex items-center justify-center group-hover:bg-teal/25 transition-colors duration-300">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-teal">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor" opacity="0.3"/>
                <path d="M12 4C12.5 6 13 7 14.5 8.5C16 10 18 10.5 18 12C18 14 16.5 15.5 15 16C13.5 16.5 13 17 12 19C11 17 10.5 16.5 9 16C7.5 15.5 6 14 6 12C6 10.5 8 10 9.5 8.5C11 7 11.5 6 12 4Z" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <span className="text-lg font-heading font-bold text-white tracking-wide">
                Desert Rose
              </span>
              <span className="hidden sm:block text-[10px] text-white/50 font-body tracking-widest uppercase -mt-0.5">
                General Trading
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            <NavLink href="/" label={t('nav.home') as string} active={pathname === '/'} />
            <NavLink href="/about" label={t('nav.about') as string} active={pathname === '/about'} />
            <NavLink href="/who-we-serve" label={t('nav.serve') as string} active={pathname === '/who-we-serve'} />

            {/* Products Dropdown */}
            <div ref={productsRef} className="relative">
              <button
                id="nav-products-dropdown"
                onClick={() => setProductsOpen(!productsOpen)}
                className={`px-4 py-2 text-sm font-body font-medium transition-colors duration-300 rounded-md flex items-center gap-1.5 ${
                  pathname.startsWith('/products')
                    ? 'text-teal'
                    : 'text-white/80 hover:text-white hover:bg-white/5'
                }`}
              >
                {t('nav.products') as string}
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {productsOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-navy/95 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl py-2 animate-fade-in">
                  <Link
                    href="/products"
                    className="block px-4 py-2.5 text-sm text-white/70 hover:text-teal hover:bg-white/5 transition-colors font-medium border-b border-white/5 mb-1"
                  >
                    {t('productsPage.headline') as string}
                  </Link>
                  {PRODUCT_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm text-white/70 hover:text-teal hover:bg-white/5 transition-colors"
                    >
                      {t(link.key) as string}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink href="/contact" label={t('nav.contact') as string} active={pathname === '/contact'} />
          </div>

          {/* Right Side: Language + WhatsApp + Hamburger */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div ref={langRef} className="relative">
              <button
                id="language-toggle"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-heading font-semibold text-white/80 hover:text-white border border-white/15 hover:border-white/30 rounded-md transition-all duration-300"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                </svg>
                {LANGUAGES.find(l => l.code === locale)?.label}
                <svg className={`w-3 h-3 transition-transform ${langOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {langOpen && (
                <div className="absolute top-full right-0 mt-2 w-36 bg-navy/95 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl py-1 animate-fade-in z-50">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => { setLocale(lang.code); setLangOpen(false); }}
                      className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        locale === lang.code
                          ? 'text-teal bg-white/5'
                          : 'text-white/70 hover:text-teal hover:bg-white/5'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* WhatsApp CTA - Desktop */}
            <a
              href="https://wa.me/+97167448343"
              target="_blank"
              rel="noopener noreferrer"
              id="nav-whatsapp-cta"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-teal text-white text-xs font-heading font-semibold rounded-md hover:bg-teal-dark transition-all duration-300 hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.75.75 0 00.913.912l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.683-6.427-1.863l-.448-.277-3.07 1.029 1.029-3.07-.277-.448A9.956 9.956 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
              </svg>
              {t('nav.whatsapp') as string}
            </a>

            {/* Mobile Hamburger */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2 group"
              aria-label="Toggle menu"
            >
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-out ${
          mobileOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(10, 31, 60, 0.98)' }}
      >
        <div className="page-container py-6 space-y-1 border-t border-white/10">
          <MobileLink href="/" label={t('nav.home') as string} onClick={() => setMobileOpen(false)} />
          <MobileLink href="/about" label={t('nav.about') as string} onClick={() => setMobileOpen(false)} />
          <MobileLink href="/who-we-serve" label={t('nav.serve') as string} onClick={() => setMobileOpen(false)} />

          {/* Mobile Products Accordion */}
          <div>
            <button
              onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
              className="flex items-center justify-between w-full px-4 py-3 text-white/80 hover:text-teal text-sm font-medium transition-colors rounded-md"
            >
              {t('nav.products') as string}
              <svg className={`w-4 h-4 transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {mobileProductsOpen && (
              <div className="pl-4 space-y-0.5 animate-fade-in">
                <MobileLink href="/products" label={t('productsPage.headline') as string} onClick={() => setMobileOpen(false)} sub />
                {PRODUCT_LINKS.map((link) => (
                  <MobileLink key={link.href} href={link.href} label={t(link.key) as string} onClick={() => setMobileOpen(false)} sub />
                ))}
              </div>
            )}
          </div>

          <MobileLink href="/contact" label={t('nav.contact') as string} onClick={() => setMobileOpen(false)} />

          {/* Mobile WhatsApp */}
          <div className="pt-4 border-t border-white/10">
            <a
              href="https://wa.me/+97167448343"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 bg-teal text-white text-sm font-heading font-semibold rounded-md hover:bg-teal-dark transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              </svg>
              {t('nav.whatsapp') as string}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={`px-4 py-2 text-sm font-body font-medium transition-colors duration-300 rounded-md ${
        active ? 'text-teal' : 'text-white/80 hover:text-white hover:bg-white/5'
      }`}
    >
      {label}
    </Link>
  );
}

function MobileLink({ href, label, onClick, sub }: { href: string; label: string; onClick: () => void; sub?: boolean }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`block px-4 py-3 text-sm transition-colors rounded-md ${
        sub
          ? 'text-white/60 hover:text-teal pl-6'
          : 'text-white/80 hover:text-teal font-medium'
      }`}
    >
      {label}
    </Link>
  );
}
