'use client';

import Link from 'next/link';
import { useTranslation } from '@/hooks/useTranslation';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer id="site-footer" className="bg-navy text-white/70">
      {/* Main Footer */}
      <div className="page-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-8 h-8 rounded-md bg-teal/15 border border-teal/30 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-teal">
                  <path d="M12 4C12.5 6 13 7 14.5 8.5C16 10 18 10.5 18 12C18 14 16.5 15.5 15 16C13.5 16.5 13 17 12 19C11 17 10.5 16.5 9 16C7.5 15.5 6 14 6 12C6 10.5 8 10 9.5 8.5C11 7 11.5 6 12 4Z" fill="currentColor"/>
                </svg>
              </div>
              <span className="text-lg font-heading font-bold text-white tracking-wide">Desert Rose</span>
            </Link>
            <p className="text-sm leading-relaxed text-white/50 max-w-xs">
              {t('footer.desc') as string}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-heading font-semibold uppercase tracking-label text-teal mb-5">
              {t('footer.quickLinks') as string}
            </h4>
            <ul className="space-y-3">
              <FooterLink href="/" label={t('nav.home') as string} />
              <FooterLink href="/about" label={t('nav.about') as string} />
              <FooterLink href="/who-we-serve" label={t('nav.serve') as string} />
              <FooterLink href="/contact" label={t('nav.contact') as string} />
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs font-heading font-semibold uppercase tracking-label text-teal mb-5">
              {t('footer.products') as string}
            </h4>
            <ul className="space-y-3">
              <FooterLink href="/products/poultry" label={t('nav.poultry') as string} />
              <FooterLink href="/products/beef" label={t('nav.beef') as string} />
              <FooterLink href="/products/seafood" label={t('nav.seafood') as string} />
              <FooterLink href="/products/filipino" label={t('nav.filipino') as string} />
              <FooterLink href="/products/dry-food" label={t('nav.dryFood') as string} />
              <FooterLink href="/products/chilled" label={t('nav.chilled') as string} />
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-heading font-semibold uppercase tracking-label text-teal mb-5">
              {t('footer.contactInfo') as string}
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-teal mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span className="text-white/50">{t('footer.address') as string}</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-teal flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <a href="tel:+97167448343" className="text-white/50 hover:text-teal transition-colors">
                  +971 6 744 8343
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-teal flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                </svg>
                <a href="https://wa.me/+97167448343" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-teal transition-colors">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/8">
        <div className="page-container py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} Desert Rose General Trading LLC. {t('footer.rights') as string}
          </p>
          <p className="text-xs text-white/25">
            Ajman, United Arab Emirates
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-white/50 hover:text-teal transition-colors duration-300 inline-flex items-center gap-1.5 group"
      >
        <span className="w-0 group-hover:w-2 h-px bg-teal transition-all duration-300" />
        {label}
      </Link>
    </li>
  );
}
