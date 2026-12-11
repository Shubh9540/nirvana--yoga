'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ContactData } from '@/types/templates.types';

interface ContactProps {
  data?: ContactData;
}

export function Contact({ data }: ContactProps) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  if (!data) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    router.push('/thank-you');
  };

  return (
    <section
      id="contact"
      className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] border-t border-[var(--color-border)] overflow-hidden"
    >
      <div className="max-w-[920px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-8 lg:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[var(--color-heading)] tracking-tight">
            {data.titleWhite} {data.titleAccent} {data.titleEnd}
          </h2>
          {data.subtitle && (
            <p className="mt-2.5 text-xs sm:text-sm text-[var(--color-text-muted)] max-w-xl mx-auto">
              {data.subtitle}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium text-[var(--color-text)] mb-1.5 pl-2"
              >
                {data.namePlaceholder}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-full bg-[var(--color-card)] border border-[var(--color-border)] px-5 py-3 text-sm text-[var(--color-heading)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium text-[var(--color-text)] mb-1.5 pl-2"
              >
                {data.emailPlaceholder}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-full bg-[var(--color-card)] border border-[var(--color-border)] px-5 py-3 text-sm text-[var(--color-heading)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="block text-xs font-medium text-[var(--color-text)] mb-1.5 pl-2"
              >
                {data.phonePlaceholder}
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-full bg-[var(--color-card)] border border-[var(--color-border)] px-5 py-3 text-sm text-[var(--color-heading)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium text-[var(--color-text)] mb-1.5 pl-2"
            >
              {data.subjectPlaceholder}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={data.messagePlaceholder}
              required
              className="w-full rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] px-5 py-4 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] resize-none"
            />
          </div>

          {status === 'success' && (
            <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs sm:text-sm font-medium text-emerald-900 text-center">
              {data.successMessage}
            </p>
          )}

          {status === 'error' && (
            <p className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs sm:text-sm font-medium text-rose-900 text-center">
              {data.errorMessage}
            </p>
          )}

          <div className="pt-2 text-center">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-10 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-colors cursor-pointer"
            >
              {data.submitLabel}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
