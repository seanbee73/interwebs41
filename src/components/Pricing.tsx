import React, { useState } from 'react';
import { Briefcase, Mail, Phone, Link as LinkIcon, Check, ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

interface PricingProps {
  onSelectPackage: (packageName: string, estimatedPrice: number) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPackage }) => {
  const { content } = useSiteContent();
  const pricingPackages = content.pricing || [];
  const contactInfo = content.contactInfo || { email: 'admin@interwebs41.com', phone: '647-894-6964' };

  const [selectedPackageId, setSelectedPackageId] = useState<string>(pricingPackages[0]?.id || 'essentials');

  const handleApplyPackage = (title: string, priceStr: string) => {
    const numPrice = parseInt(priceStr.replace(/[^0-9]/g, '')) || 1000;
    onSelectPackage(`${title} (${priceStr})`, numPrice);

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="section relative z-10 container-custom">
      <div className="section-tag mb-4">Services &amp; Packages</div>
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--text)] mb-4">
        Pricing &amp; Investment
      </h2>
      <p className="text-base sm:text-lg text-[var(--text-muted)] mb-8 max-w-2xl font-light">
        Transparent investment options built to turn website visitors into booked calls and appointments. All prices are in Canadian Dollars.
      </p>

      {/* Direct Contact Bar */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-12 p-4 rounded-xl bg-[var(--glass)] border border-[var(--glass-border)] text-sm text-[var(--text-muted)]">
        <a
          href={`mailto:${contactInfo.email}`}
          className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
        >
          <Mail className="w-4 h-4 text-[var(--accent)]" />
          <span>{contactInfo.email}</span>
        </a>
        <span className="hidden sm:inline text-[var(--glass-border)]">|</span>
        <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors">
          <Phone className="w-4 h-4 text-[var(--accent)]" />
          <span>{contactInfo.phone}</span>
        </a>
        <span className="hidden sm:inline text-[var(--glass-border)]">|</span>
        <a
          href="https://www.facebook.com/interwebs41"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
        >
          <LinkIcon className="w-4 h-4 text-[var(--accent)]" />
          <span>facebook.com/interwebs41</span>
        </a>
      </div>

      {/* Pricing Grid — Leads with Basic ($1,000) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {pricingPackages.map((pkg, idx) => {
          const isLeadOffer = pkg.id === 'essentials' || idx === 0;
          const isSelected = selectedPackageId === pkg.id;
          const kickerText =
            pkg.badgeLabel ||
            (isLeadOffer
              ? 'Start Here · Launch in 7 Days'
              : pkg.id === 'classic'
              ? 'Upsell · Shop & SEO Growth'
              : pkg.id === 'bespoke'
              ? 'Custom · Inbound Only'
              : 'Add to Any Build · Monthly Plan');

          return (
            <div
              key={pkg.id}
              onClick={() => setSelectedPackageId(pkg.id)}
              className={`glass-card p-6 sm:p-7 rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                isLeadOffer
                  ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/40 bg-[var(--accent)]/5 shadow-[0_0_30px_rgba(59,130,246,0.08)]'
                  : isSelected
                  ? 'border-[var(--accent)]/60'
                  : 'hover:border-[var(--glass-border)]'
              }`}
            >
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] mb-2">
                  {kickerText}
                </div>
                <div className="flex items-center gap-2.5 mb-2">
                  <Briefcase className="w-5 h-5 text-[var(--accent)] shrink-0" />
                  <h3 className="font-display text-xl font-bold text-[var(--text)] leading-snug">{pkg.title}</h3>
                </div>
                <p className="text-xs text-[var(--text-muted)] font-light min-h-[54px] mb-4 leading-relaxed">
                  {pkg.subtitle}
                </p>

                <div className="mb-6 border-b border-[var(--glass-border)] pb-5">
                  {(() => {
                    const fromMatch = pkg.price.match(/^(from)\s+(.*)$/i);
                    const isFrom = !!fromMatch;
                    const mainPrice = fromMatch ? fromMatch[2] : pkg.price;
                    const periodMatch = mainPrice.match(/^(.*?)(\s*\/\s*(?:month|mo))$/i);
                    const amount = periodMatch ? periodMatch[1] : mainPrice;
                    const period = periodMatch ? periodMatch[2] : '';

                    return (
                      <div className="flex flex-col">
                        <span className="font-display text-3xl font-extrabold text-[var(--accent)] flex flex-wrap items-baseline gap-1.5 tabular-nums">
                          {isFrom && (
                            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                              FROM
                            </span>
                          )}
                          <span>{amount}</span>
                          {period && (
                            <span className="text-xs font-mono font-normal text-[var(--text-muted)] lowercase">
                              {period}
                            </span>
                          )}
                        </span>
                        {pkg.id === 'growth-maintenance' && (
                          <span className="text-[11px] font-mono text-[var(--text-dim)] mt-1">
                            Offered to every client · Retainer
                          </span>
                        )}
                        {isLeadOffer && (
                          <span className="text-[11px] font-mono text-[var(--text-dim)] mt-1">
                            Lead package · Launch in 7 Days
                          </span>
                        )}
                      </div>
                    );
                  })()}
                </div>

                <ul className="space-y-3 text-xs text-[var(--text)] font-light mb-8">
                  {pkg.features.map((feat, fIdx) => {
                    const cleanFeat = feat.replace(/^\\\([✓\w]+\\\)\s*/, '').replace(/^✓\s*/, '');
                    const parts = cleanFeat.split(/\s+[–—\-]\s+/);
                    return (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">
                          {parts.length > 1 ? (
                            <>
                              <strong className="font-semibold text-[var(--text)]">{parts[0]}</strong>
                              <span className="text-[var(--text-muted)]"> – {parts.slice(1).join(' – ')}</span>
                            </>
                          ) : (
                            <span className="text-[var(--text-muted)]">{cleanFeat}</span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleApplyPackage(pkg.title, pkg.price);
                }}
                className={`w-full py-3 px-4 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                  isLeadOffer
                    ? 'bg-[var(--accent)] text-[#060606] shadow-lg hover:shadow-[0_0_20px_var(--accent-glow)]'
                    : 'bg-[var(--glass)] border border-[var(--glass-border)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                <span>{isLeadOffer ? 'Start with Basic' : 'Select Package'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
