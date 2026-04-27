'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { useTranslation } from '@/hooks/useTranslation';

function ContactForm() {
  const { t } = useTranslation();
  const cp = (key: string) => t(`contactPage.${key}`) as string;
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    message: '',
    langPref: 'English',
  });

  useEffect(() => {
    const product = searchParams.get('product');
    if (product) {
      setFormData((prev) => ({
        ...prev,
        message: `I would like to inquire about: ${product}`,
      }));
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Inquiry from ${formData.name} - ${formData.company}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nCompany: ${formData.company}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nPreferred Language: ${formData.langPref}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:info@desertrose-trading.ae?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <InputField name="name" label={cp('name')} value={formData.name} onChange={handleChange} required />
        <InputField name="company" label={cp('company')} value={formData.company} onChange={handleChange} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <InputField name="phone" label={cp('phone')} value={formData.phone} onChange={handleChange} type="tel" />
        <InputField name="email" label={cp('email')} value={formData.email} onChange={handleChange} type="email" required />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-heading font-semibold text-navy mb-2">{cp('message')}</label>
        <textarea
          id="message" name="message" rows={5} value={formData.message} onChange={handleChange} required
          className="w-full px-4 py-3 text-sm text-neutral-900 bg-neutral-50 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all resize-none font-body"
        />
      </div>
      <div>
        <label htmlFor="langPref" className="block text-sm font-heading font-semibold text-navy mb-2">{cp('langPref')}</label>
        <select
          id="langPref" name="langPref" value={formData.langPref} onChange={handleChange}
          className="w-full px-4 py-3 text-sm text-neutral-900 bg-neutral-50 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all font-body"
        >
          <option value="English">English</option>
          <option value="Chinese">中文</option>
          <option value="Filipino">Filipino</option>
          <option value="Arabic">العربية</option>
        </select>
      </div>
      <button type="submit" id="contact-submit" className="btn-primary w-full sm:w-auto text-base px-10 py-3.5">
        {cp('submit')}
      </button>
    </form>
  );
}

export default function ContactPage() {
  const { t } = useTranslation();
  const cp = (key: string) => t(`contactPage.${key}`) as string;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80"
            alt="Contact Desert Rose General Trading"
            fill className="object-cover" priority sizes="100vw"
          />
          <div className="absolute inset-0 bg-navy/70" />
        </div>
        <div className="relative z-10 text-center page-container">
          <p className="section-label text-teal/90 mb-4">Desert Rose General Trading</p>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white tracking-tight">{cp('heroHeadline')}</h1>
          <p className="text-lg text-white/60 mt-4 font-body">{cp('heroSub')}</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 lg:py-32">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <div>
              <p className="section-label mb-4">{cp('formLabel')}</p>
              <h2 className="section-heading mb-8">{cp('formHeadline')}</h2>
              <Suspense fallback={<div className="h-96 animate-pulse bg-neutral-100 rounded-lg" />}>
                <ContactForm />
              </Suspense>
            </div>

            {/* Info Side */}
            <div>
              <p className="section-label mb-4">{cp('infoLabel')}</p>
              <h2 className="section-heading mb-8">{cp('infoHeadline')}</h2>

              <div className="space-y-6 mb-10">
                <ContactInfoItem
                  icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>}
                  label="Address" value={cp('address')}
                />
                <ContactInfoItem
                  icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>}
                  label="Phone" value={cp('phoneNum')} href="tel:+97167448343"
                />
                <ContactInfoItem
                  icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                  label="Working Hours" value={cp('hours')}
                />
              </div>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/+97167448343" target="_blank" rel="noopener noreferrer" id="contact-whatsapp"
                className="inline-flex items-center gap-3 w-full sm:w-auto justify-center px-8 py-4 bg-[#25D366] text-white font-heading font-semibold rounded-md hover:bg-[#20BD5A] transition-all duration-300 hover:-translate-y-0.5 mb-10"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
                {cp('whatsapp')}
              </a>

              {/* Google Map */}
              <div>
                <h3 className="text-sm font-heading font-semibold text-navy mb-4">{cp('mapTitle')}</h3>
                <div className="rounded-lg overflow-hidden h-[280px] border border-neutral-200">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.7!2d55.5!3d25.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sChina+Mall+Al+Jerf+Ajman!5e0!3m2!1sen!2sae!4v1"
                    width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade" title="Desert Rose Trading Location Map"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function InputField({ name, label, value, onChange, type = 'text', required = false }: {
  name: string; label: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string; required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-heading font-semibold text-navy mb-2">{label}</label>
      <input
        type={type} id={name} name={name} value={value} onChange={onChange} required={required}
        className="w-full px-4 py-3 text-sm text-neutral-900 bg-neutral-50 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all font-body"
      />
    </div>
  );
}

function ContactInfoItem({ icon, label, value, href }: {
  icon: React.ReactNode; label: string; value: string; href?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-md bg-teal/10 flex items-center justify-center text-teal flex-shrink-0">{icon}</div>
      <div>
        <p className="text-xs font-heading font-semibold text-neutral-400 uppercase tracking-wider mb-1">{label}</p>
        {href ? (
          <a href={href} className="text-sm text-navy hover:text-teal transition-colors font-medium">{value}</a>
        ) : (
          <p className="text-sm text-navy font-medium">{value}</p>
        )}
      </div>
    </div>
  );
}
